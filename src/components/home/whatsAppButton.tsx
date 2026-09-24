"use client";

import Image from "next/image";

export default function WhatsAppButton() {
  const phoneNumber = "919747973134";

  const message = encodeURIComponent(
    "Hello Prosteels, I would like to know more about your products."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Prosteels on WhatsApp"
      className="
        fixed
        right-6
        bottom-36
        z-[9999]
        transition-transform
        duration-300
        hover:scale-110
      "
    >
      <Image
        src="/images/app.webp"
        alt="WhatsApp"
        width={75}
        height={75}
        priority
        className="h-[75px] w-[75px] object-contain"
      />
    </a>
  );
}