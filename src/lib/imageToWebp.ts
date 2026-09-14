/**
 * Converts an uploaded image file (JPG, JPEG, PNG, etc.) to high-quality .webp format in browser.
 * SVG files are preserved as-is.
 */
export async function convertToWebP(
  file: File,
  quality = 0.88
): Promise<File> {
  if (file.type === "image/svg+xml") {
    return file;
  }

  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = document.createElement("img");

      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = img.naturalWidth || img.width;
          canvas.height = img.naturalHeight || img.height;

          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(file);
            return;
          }

          ctx.drawImage(img, 0, 0);

          canvas.toBlob(
            (blob) => {
              if (!blob) {
                resolve(file);
                return;
              }

              const baseName =
                file.name.substring(0, file.name.lastIndexOf(".")) ||
                file.name;
              const webpFileName = `${baseName}.webp`;

              const webpFile = new File([blob], webpFileName, {
                type: "image/webp",
                lastModified: Date.now(),
              });

              resolve(webpFile);
            },
            "image/webp",
            quality
          );
        } catch (canvasErr) {
          console.warn("Canvas WebP conversion error, fallback to original:", canvasErr);
          resolve(file);
        }
      };

      img.onerror = () => {
        resolve(file);
      };

      if (event.target?.result) {
        img.src = event.target.result as string;
      } else {
        resolve(file);
      }
    };

    reader.onerror = () => {
      resolve(file);
    };

    reader.readAsDataURL(file);
  });
}
