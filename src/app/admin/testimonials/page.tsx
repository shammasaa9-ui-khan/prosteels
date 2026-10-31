// /* eslint-disable react-hooks/set-state-in-effect */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import React, { useEffect, useState } from "react";
// import AdminLayout from "@/components/admin/AdminLayout";
// import ImageUpload from "@/components/admin/ImageUpload";
// import { createClient } from "@/lib/supabase/client";
// import { TestimonialItem } from "@/types/database";
// import {
//   DEFAULT_MALE_AVATAR,
//   DEFAULT_FEMALE_AVATAR,
//   getTestimonialAvatar,
// } from "@/Data/testimonial.data";
// import {
//   Plus,
//   Pencil,
//   Trash2,
//   Loader2,
//   Star,
//   Quote,
//   CheckCircle,
//   XCircle,
// } from "lucide-react";

// export default function AdminTestimonialsPage() {
//   const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null);

//   // Form states
//   const [formData, setFormData] = useState({
//     name: "",
//     company: "",
//     rating: 5,
//     review: "",
//     image_url: "",
//     gender: "male" as "male" | "female",
//     display_order: 0,
//     is_active: true,
//   });

//   const [isSaving, setIsSaving] = useState(false);
//   const supabase = React.useMemo(() => createClient(), []);

//   const fetchTestimonials = React.useCallback(async () => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const { data, error: fetchErr } = await supabase
//         .from("testimonials")
//         .select("*")
//         .order("display_order", { ascending: true });

//       if (fetchErr) {
//         if (
//           fetchErr.code === "42P01" ||
//           fetchErr.message?.includes("does not exist") ||
//           fetchErr.message?.includes("relation") ||
//           (fetchErr as any).status === 404 ||
//           (fetchErr as any).code === "404"
//         ) {
//           setError(
//             "Database table 'testimonials' is missing in Supabase. Please copy and run the SQL query below in your Supabase SQL Editor."
//           );
//         } else {
//           setError(fetchErr.message || "Failed to load testimonials.");
//         }
//         setTestimonials([]);
//       } else {
//         setTestimonials(data || []);
//       }
//     } catch {
//       setError(
//         "Unable to connect to Supabase testimonials table. Please ensure the table exists."
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   }, [supabase]);

//   useEffect(() => {
//     fetchTestimonials();
//   }, [fetchTestimonials]);

//   const handleOpenAddModal = () => {
//     setEditingItem(null);
//     setFormData({
//       name: "",
//       company: "",
//       rating: 5,
//       review: "",
//       image_url: "",
//       gender: "male",
//       display_order: testimonials.length + 1,
//       is_active: true,
//     });
//     setIsModalOpen(true);
//   };

//   const handleOpenEditModal = (item: TestimonialItem) => {
//     setEditingItem(item);
//     setFormData({
//       name: item.name || "",
//       company: item.company || "",
//       rating: item.rating || 5,
//       review: item.review || "",
//       image_url: item.image_url || "",
//       gender: (item.gender as "male" | "female") || "male",
//       display_order: item.display_order ?? 0,
//       is_active: item.is_active ?? true,
//     });
//     setIsModalOpen(true);
//   };

//   const handleSave = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.name.trim() || !formData.review.trim()) {
//       alert("Please fill in Name and Review text.");
//       return;
//     }

//     setIsSaving(true);

//     try {
//       const defaultAvatar =
//         formData.gender === "female" ? DEFAULT_FEMALE_AVATAR : DEFAULT_MALE_AVATAR;

//       const finalImageUrl = formData.image_url.trim() || defaultAvatar;

//       const payload: Record<string, any> = {
//         name: formData.name.trim(),
//         company: formData.company.trim(),
//         rating: Number(formData.rating) || 5,
//         review: formData.review.trim(),
//         image_url: finalImageUrl,
//         gender: formData.gender,
//         display_order: Number(formData.display_order) || 0,
//         is_active: formData.is_active,
//       };

//       if (editingItem) {
//         const { error: updateErr } = await supabase
//           .from("testimonials")
//           .update(payload)
//           .eq("id", editingItem.id);

//         if (updateErr) {
//           if (updateErr.message?.includes("gender")) {
//             delete payload.gender;
//             const { error: retryErr } = await supabase
//               .from("testimonials")
//               .update(payload)
//               .eq("id", editingItem.id);
//             if (retryErr) throw retryErr;
//           } else {
//             throw updateErr;
//           }
//         }
//       } else {
//         const { error: insertErr } = await supabase
//           .from("testimonials")
//           .insert([payload]);

//         if (insertErr) {
//           if (insertErr.message?.includes("gender")) {
//             delete payload.gender;
//             const { error: retryErr } = await supabase
//               .from("testimonials")
//               .insert([payload]);
//             if (retryErr) throw retryErr;
//           } else {
//             throw insertErr;
//           }
//         }
//       }

//       setIsModalOpen(false);
//       fetchTestimonials();
//     } catch (err: any) {
//       const msg =
//         err?.code === "42P01" || err?.message?.includes("does not exist")
//           ? "Database table 'testimonials' does not exist in Supabase yet. Please run the SQL schema in Supabase SQL Editor first."
//           : err?.message || "Failed to save testimonial.";
//       alert(msg);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure you want to delete this testimonial?")) return;

//     try {
//       const { error: deleteErr } = await supabase
//         .from("testimonials")
//         .delete()
//         .eq("id", id);

//       if (deleteErr) throw deleteErr;

//       setTestimonials(testimonials.filter((item) => item.id !== id));
//     } catch (err: any) {
//       alert(err?.message || "Failed to delete testimonial.");
//     }
//   };

//   const handleToggleActive = async (item: TestimonialItem) => {
//     try {
//       const newStatus = !item.is_active;
//       const { error: updateErr } = await supabase
//         .from("testimonials")
//         .update({ is_active: newStatus })
//         .eq("id", item.id);

//       if (updateErr) throw updateErr;

//       setTestimonials(
//         testimonials.map((t) =>
//           t.id === item.id ? { ...t, is_active: newStatus } : t
//         )
//       );
//     } catch (err: any) {
//       alert(err?.message || "Failed to update status.");
//     }
//   };

//   return (
//     <AdminLayout title="Testimonials Management">
//       {/* Top Action Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-lg">
//         <div>
//           <h2 className="text-xl font-bold text-white flex items-center gap-2">
//             <Quote className="w-6 h-6 text-amber-500" />
//             Customer Testimonials
//           </h2>
//           <p className="text-xs text-zinc-400 mt-1">
//             Add, update, or remove customer reviews displayed on the website homepage.
//           </p>
//         </div>
//         <button
//           onClick={handleOpenAddModal}
//           className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl text-sm transition shadow-lg shadow-amber-500/10 cursor-pointer"
//         >
//           <Plus className="w-4 h-4" />
//           Add New Testimonial
//         </button>
//       </div>

//       {/* Error Alert / Setup helper */}
//       {error && (
//         <div className="p-5 bg-amber-950/30 border border-amber-900/50 rounded-2xl text-amber-200 text-sm space-y-3">
//           <div className="flex items-center gap-2 font-bold text-amber-400">
//             <span>⚠️ Supabase Setup Notice</span>
//           </div>
//           <p className="text-xs text-amber-200/80 leading-relaxed">
//             {error}
//           </p>
//           <div className="bg-black/80 p-4 rounded-xl border border-zinc-800 text-xs font-mono overflow-x-auto text-zinc-300">
//             <p className="text-amber-500 font-bold mb-1">-- Copy and run this SQL query in your Supabase Dashboard &gt; SQL Editor:</p>
//             <pre className="text-zinc-300 whitespace-pre-wrap">{`CREATE TABLE IF NOT EXISTS public.testimonials (
//     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
//     name TEXT NOT NULL,
//     company TEXT,
//     rating INTEGER DEFAULT 5 NOT NULL,
//     review TEXT NOT NULL,
//     image_url TEXT,
//     gender TEXT DEFAULT 'male',
//     display_order INTEGER DEFAULT 0 NOT NULL,
//     is_active BOOLEAN DEFAULT TRUE NOT NULL,
//     created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
//     updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
// );

// ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
// DROP POLICY IF EXISTS "Allow public select testimonials" ON public.testimonials;
// CREATE POLICY "Allow public select testimonials" ON public.testimonials FOR SELECT USING (TRUE);
// DROP POLICY IF EXISTS "Allow authenticated full testimonials" ON public.testimonials;
// CREATE POLICY "Allow authenticated full testimonials" ON public.testimonials FOR ALL TO authenticated USING (TRUE);`}</pre>
//           </div>
//         </div>
//       )}

//       {/* Loading state */}
//       {isLoading ? (
//         <div className="flex h-64 items-center justify-center">
//           <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
//         </div>
//       ) : testimonials.length === 0 ? (
//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-400">
//           <Quote className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
//           <p className="text-base font-semibold text-white">No Testimonials Found</p>
//           <p className="text-xs mt-1 text-zinc-400">
//             Click &ldquo;Add New Testimonial&rdquo; above to create your first customer review.
//           </p>
//         </div>
//       ) : (
//         /* Testimonials Table / Grid */
//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm text-zinc-300">
//               <thead className="bg-zinc-950 text-xs uppercase text-zinc-400 border-b border-zinc-800">
//                 <tr>
//                   <th className="px-6 py-4">Customer</th>
//                   <th className="px-6 py-4">Company / Role</th>
//                   <th className="px-6 py-4">Rating</th>
//                   <th className="px-6 py-4">Review</th>
//                   <th className="px-6 py-4 text-center">Status</th>
//                   <th className="px-6 py-4 text-right">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-zinc-850">
//                 {testimonials.map((item) => (
//                   <tr key={item.id} className="hover:bg-zinc-850/50 transition-colors">
//                     <td className="px-6 py-4 font-semibold text-white flex items-center gap-3">
//                       {/* Avatar */}
//                       {/* eslint-disable-next-line @next/next/no-img-element */}
//                       <img
//                         src={getTestimonialAvatar(item.image_url, item.gender, item.name)}
//                         alt={item.name}
//                         className="w-10 h-10 rounded-full object-cover border border-zinc-700 bg-zinc-800"
//                       />
//                       <div>
//                         <span>{item.name}</span>
//                         <div className="text-[10px] text-zinc-500 font-mono">
//                           Order: {item.display_order}
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-zinc-400">
//                       {item.company || "N/A"}
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-0.5 text-amber-400">
//                         {[...Array(item.rating || 5)].map((_, i) => (
//                           <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
//                         ))}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-zinc-300 max-w-xs truncate">
//                       &ldquo;{item.review}&rdquo;
//                     </td>
//                     <td className="px-6 py-4 text-center">
//                       <button
//                         onClick={() => handleToggleActive(item)}
//                         className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition ${
//                           item.is_active
//                             ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
//                             : "bg-zinc-800 text-zinc-500 border-zinc-700 hover:bg-zinc-700"
//                         }`}
//                       >
//                         {item.is_active ? (
//                           <>
//                             <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
//                             Active
//                           </>
//                         ) : (
//                           <>
//                             <XCircle className="w-3.5 h-3.5 text-zinc-500" />
//                             Disabled
//                           </>
//                         )}
//                       </button>
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <div className="flex items-center justify-end gap-2">
//                         <button
//                           onClick={() => handleOpenEditModal(item)}
//                           className="p-2 text-zinc-400 hover:text-amber-400 hover:bg-zinc-800 rounded-lg transition"
//                           title="Edit Testimonial"
//                         >
//                           <Pencil className="w-4 h-4" />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(item.id)}
//                           className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition"
//                           title="Delete Testimonial"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Add / Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
//           <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 space-y-6 my-auto max-h-[90vh] flex flex-col">
//             <div className="flex items-center justify-between border-b border-zinc-800 pb-4 shrink-0">
//               <h3 className="text-lg font-bold text-white">
//                 {editingItem ? "Edit Testimonial" : "Add New Testimonial"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-zinc-400 hover:text-white text-xl font-bold cursor-pointer"
//               >
//                 &times;
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                   Customer Name *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   placeholder="e.g. Muhammed Ali"
//                   className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                   Company / Role / Location
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.company}
//                   onChange={(e) => setFormData({ ...formData, company: e.target.value })}
//                   placeholder="e.g. Ali Constructions, Chatipparamba"
//                   className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                     Star Rating (1 - 5)
//                   </label>
//                   <select
//                     value={formData.rating}
//                     onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
//                     className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                   >
//                     <option value={5}>5 Stars ★★★★★</option>
//                     <option value={4}>4 Stars ★★★★☆</option>
//                     <option value={3}>3 Stars ★★★☆☆</option>
//                     <option value={2}>2 Stars ★★☆☆☆</option>
//                     <option value={1}>1 Star ★☆☆☆☆</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                     Display Order
//                   </label>
//                   <input
//                     type="number"
//                     value={formData.display_order}
//                     onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
//                     className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
//                   Gender / Default Avatar Icon *
//                 </label>
//                 <div className="flex items-center gap-3">
//                   <button
//                     type="button"
//                     onClick={() => setFormData({ ...formData, gender: "male" })}
//                     className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
//                       formData.gender === "male"
//                         ? "bg-amber-500/20 border-amber-500 text-amber-400"
//                         : "bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
//                     }`}
//                   >
//                     <span>👨</span> Man / Male Icon
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setFormData({ ...formData, gender: "female" })}
//                     className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
//                       formData.gender === "female"
//                         ? "bg-pink-500/20 border-pink-500 text-pink-400"
//                         : "bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
//                     }`}
//                   >
//                     <span>👩</span> Lady / Female Icon
//                   </button>
//                 </div>
//               </div>

//               <div>
//                 <ImageUpload
//                   value={formData.image_url}
//                   onChange={(url) => setFormData({ ...formData, image_url: url })}
//                   bucket="product-images"
//                   label="Customer Photo / Profile Image (Optional)"
//                 />
//                 <div className="mt-2">
//                   <span className="text-[11px] text-zinc-500 font-medium">Or enter image URL directly:</span>
//                   <input
//                     type="url"
//                     value={formData.image_url}
//                     onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
//                     placeholder="https://images.unsplash.com/..."
//                     className="w-full mt-1 px-3 py-1.5 bg-black border border-zinc-800 rounded-lg text-white text-xs focus:outline-none focus:border-amber-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                   Customer Review *
//                 </label>
//                 <textarea
//                   required
//                   rows={4}
//                   value={formData.review}
//                   onChange={(e) => setFormData({ ...formData, review: e.target.value })}
//                   placeholder="Enter the customer testimonial review..."
//                   className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
//                 />
//               </div>

//               <div className="flex items-center gap-2 pt-2">
//                 <input
//                   type="checkbox"
//                   id="is_active"
//                   checked={formData.is_active}
//                   onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
//                   className="w-4 h-4 accent-amber-500 rounded"
//                 />
//                 <label htmlFor="is_active" className="text-xs text-zinc-300 cursor-pointer font-medium">
//                   Active (Visible on Homepage)
//                 </label>
//               </div>

//               <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800 shrink-0 sticky bottom-0 bg-zinc-900 z-10 pb-1">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-lg transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving}
//                   className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition disabled:opacity-50 flex items-center gap-2"
//                 >
//                   {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
//                   {editingItem ? "Save Changes" : "Create Testimonial"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }


/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import React, { useEffect, useState } from "react";
// import AdminLayout from "@/components/admin/AdminLayout";
// import ImageUpload from "@/components/admin/ImageUpload";
// import { createClient } from "@/lib/supabase/client";
// import { TestimonialItem } from "@/types/database";
// import { getTestimonialAvatar } from "@/Data/testimonial.data";
// import {
//   Plus,
//   Pencil,
//   Trash2,
//   Loader2,
//   Star,
//   Quote,
//   CheckCircle,
//   XCircle,
// } from "lucide-react";

// // Local public folder images
// export const DEFAULT_MALE_AVATAR = "/images/men.png";
// export const DEFAULT_FEMALE_AVATAR = "/images/lady.png";

// export default function AdminTestimonialsPage() {
//   const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null);

//   // Form states
//   const [formData, setFormData] = useState({
//     name: "",
//     company: "",
//     rating: 5,
//     review: "",
//     image_url: "",
//     gender: "male" as "male" | "female",
//     display_order: 0,
//     is_active: true,
//   });

//   const [isSaving, setIsSaving] = useState(false);
//   const supabase = React.useMemo(() => createClient(), []);

//   const fetchTestimonials = React.useCallback(async () => {
//     setIsLoading(true);
//     setError(null);

//     try {
//       const { data, error: fetchErr } = await supabase
//         .from("testimonials")
//         .select("*")
//         .order("display_order", { ascending: true });

//       if (fetchErr) {
//         if (
//           fetchErr.code === "42P01" ||
//           fetchErr.message?.includes("does not exist") ||
//           fetchErr.message?.includes("relation") ||
//           (fetchErr as any).status === 404 ||
//           (fetchErr as any).code === "404"
//         ) {
//           setError(
//             "Database table 'testimonials' is missing in Supabase. Please copy and run the SQL query below in your Supabase SQL Editor."
//           );
//         } else {
//           setError(fetchErr.message || "Failed to load testimonials.");
//         }
//         setTestimonials([]);
//       } else {
//         setTestimonials(data || []);
//       }
//     } catch {
//       setError(
//         "Unable to connect to Supabase testimonials table. Please ensure the table exists."
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   }, [supabase]);

//   useEffect(() => {
//     fetchTestimonials();
//   }, [fetchTestimonials]);

//   const handleOpenAddModal = () => {
//     setEditingItem(null);
//     setFormData({
//       name: "",
//       company: "",
//       rating: 5,
//       review: "",
//       image_url: "",
//       gender: "male",
//       display_order: testimonials.length + 1,
//       is_active: true,
//     });
//     setIsModalOpen(true);
//   };

//   const handleOpenEditModal = (item: TestimonialItem) => {
//     setEditingItem(item);
//     setFormData({
//       name: item.name || "",
//       company: item.company || "",
//       rating: item.rating || 5,
//       review: item.review || "",
//       image_url: item.image_url || "",
//       gender: (item.gender as "male" | "female") || "male",
//       display_order: item.display_order ?? 0,
//       is_active: item.is_active ?? true,
//     });
//     setIsModalOpen(true);
//   };

//   const handleSave = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.name.trim() || !formData.review.trim()) {
//       alert("Please fill in Name and Review text.");
//       return;
//     }

//     setIsSaving(true);

//     try {
//       const defaultAvatar =
//         formData.gender === "female" ? DEFAULT_FEMALE_AVATAR : DEFAULT_MALE_AVATAR;

//       const finalImageUrl = formData.image_url.trim() || defaultAvatar;

//       const payload: Record<string, any> = {
//         name: formData.name.trim(),
//         company: formData.company.trim(),
//         rating: Number(formData.rating) || 5,
//         review: formData.review.trim(),
//         image_url: finalImageUrl,
//         gender: formData.gender,
//         display_order: Number(formData.display_order) || 0,
//         is_active: formData.is_active,
//       };

//       if (editingItem) {
//         const { error: updateErr } = await supabase
//           .from("testimonials")
//           .update(payload)
//           .eq("id", editingItem.id);

//         if (updateErr) {
//           if (updateErr.message?.includes("gender")) {
//             delete payload.gender;
//             const { error: retryErr } = await supabase
//               .from("testimonials")
//               .update(payload)
//               .eq("id", editingItem.id);
//             if (retryErr) throw retryErr;
//           } else {
//             throw updateErr;
//           }
//         }
//       } else {
//         const { error: insertErr } = await supabase
//           .from("testimonials")
//           .insert([payload]);

//         if (insertErr) {
//           if (insertErr.message?.includes("gender")) {
//             delete payload.gender;
//             const { error: retryErr } = await supabase
//               .from("testimonials")
//               .insert([payload]);
//             if (retryErr) throw retryErr;
//           } else {
//             throw insertErr;
//           }
//         }
//       }

//       setIsModalOpen(false);
//       fetchTestimonials();
//     } catch (err: any) {
//       const msg =
//         err?.code === "42P01" || err?.message?.includes("does not exist")
//           ? "Database table 'testimonials' does not exist in Supabase yet. Please run the SQL schema in Supabase SQL Editor first."
//           : err?.message || "Failed to save testimonial.";
//       alert(msg);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!confirm("Are you sure you want to delete this testimonial?")) return;

//     try {
//       const { error: deleteErr } = await supabase
//         .from("testimonials")
//         .delete()
//         .eq("id", id);

//       if (deleteErr) throw deleteErr;

//       setTestimonials(testimonials.filter((item) => item.id !== id));
//     } catch (err: any) {
//       alert(err?.message || "Failed to delete testimonial.");
//     }
//   };

//   const handleToggleActive = async (item: TestimonialItem) => {
//     try {
//       const newStatus = !item.is_active;
//       const { error: updateErr } = await supabase
//         .from("testimonials")
//         .update({ is_active: newStatus })
//         .eq("id", item.id);

//       if (updateErr) throw updateErr;

//       setTestimonials(
//         testimonials.map((t) =>
//           t.id === item.id ? { ...t, is_active: newStatus } : t
//         )
//       );
//     } catch (err: any) {
//       alert(err?.message || "Failed to update status.");
//     }
//   };

//   return (
//     <AdminLayout title="Testimonials Management">
//       {/* Top Action Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-lg">
//         <div>
//           <h2 className="text-xl font-bold text-white flex items-center gap-2">
//             <Quote className="w-6 h-6 text-amber-500" />
//             Customer Testimonials
//           </h2>
//           <p className="text-xs text-zinc-400 mt-1">
//             Add, update, or remove customer reviews displayed on the website homepage.
//           </p>
//         </div>
//         <button
//           onClick={handleOpenAddModal}
//           className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl text-sm transition shadow-lg shadow-amber-500/10 cursor-pointer"
//         >
//           <Plus className="w-4 h-4" />
//           Add New Testimonial
//         </button>
//       </div>

//       {/* Error Alert / Setup helper */}
//       {error && (
//         <div className="p-5 bg-amber-950/30 border border-amber-900/50 rounded-2xl text-amber-200 text-sm space-y-3">
//           <div className="flex items-center gap-2 font-bold text-amber-400">
//             <span>⚠️ Supabase Setup Notice</span>
//           </div>
//           <p className="text-xs text-amber-200/80 leading-relaxed">
//             {error}
//           </p>
//           <div className="bg-black/80 p-4 rounded-xl border border-zinc-800 text-xs font-mono overflow-x-auto text-zinc-300">
//             <p className="text-amber-500 font-bold mb-1">-- Copy and run this SQL query in your Supabase Dashboard &gt; SQL Editor:</p>
//             <pre className="text-zinc-300 whitespace-pre-wrap">{`CREATE TABLE IF NOT EXISTS public.testimonials (
//     id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
//     name TEXT NOT NULL,
//     company TEXT,
//     rating INTEGER DEFAULT 5 NOT NULL,
//     review TEXT NOT NULL,
//     image_url TEXT,
//     gender TEXT DEFAULT 'male',
//     display_order INTEGER DEFAULT 0 NOT NULL,
//     is_active BOOLEAN DEFAULT TRUE NOT NULL,
//     created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
//     updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
// );

// ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
// DROP POLICY IF EXISTS "Allow public select testimonials" ON public.testimonials;
// CREATE POLICY "Allow public select testimonials" ON public.testimonials FOR SELECT USING (TRUE);
// DROP POLICY IF EXISTS "Allow authenticated full testimonials" ON public.testimonials;
// CREATE POLICY "Allow authenticated full testimonials" ON public.testimonials FOR ALL TO authenticated USING (TRUE);`}</pre>
//           </div>
//         </div>
//       )}

//       {/* Loading state */}
//       {isLoading ? (
//         <div className="flex h-64 items-center justify-center">
//           <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
//         </div>
//       ) : testimonials.length === 0 ? (
//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-400">
//           <Quote className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
//           <p className="text-base font-semibold text-white">No Testimonials Found</p>
//           <p className="text-xs mt-1 text-zinc-400">
//             Click &ldquo;Add New Testimonial&rdquo; above to create your first customer review.
//           </p>
//         </div>
//       ) : (
//         /* Testimonials Table / Grid */
//         <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm text-zinc-300">
//               <thead className="bg-zinc-950 text-xs uppercase text-zinc-400 border-b border-zinc-800">
//                 <tr>
//                   <th className="px-6 py-4">Customer</th>
//                   <th className="px-6 py-4">Company / Role</th>
//                   <th className="px-6 py-4">Rating</th>
//                   <th className="px-6 py-4">Review</th>
//                   <th className="px-6 py-4 text-center">Status</th>
//                   <th className="px-6 py-4 text-right">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-zinc-850">
//                 {testimonials.map((item) => (
//                   <tr key={item.id} className="hover:bg-zinc-850/50 transition-colors">
//                     <td className="px-6 py-4 font-semibold text-white flex items-center gap-3">
//                       {/* Avatar */}
//                       {/* eslint-disable-next-line @next/next/no-img-element */}
//                       <img
//                         src={getTestimonialAvatar(item.image_url, item.gender, item.name)}
//                         alt={item.name}
//                         className="w-10 h-10 rounded-full object-cover border border-zinc-700 bg-zinc-800"
//                       />
//                       <div>
//                         <span>{item.name}</span>
//                         <div className="text-[10px] text-zinc-500 font-mono">
//                           Order: {item.display_order}
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-zinc-400">
//                       {item.company || "N/A"}
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="flex items-center gap-0.5 text-amber-400">
//                         {[...Array(item.rating || 5)].map((_, i) => (
//                           <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
//                         ))}
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-zinc-300 max-w-xs truncate">
//                       &ldquo;{item.review}&rdquo;
//                     </td>
//                     <td className="px-6 py-4 text-center">
//                       <button
//                         onClick={() => handleToggleActive(item)}
//                         className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition ${
//                           item.is_active
//                             ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
//                             : "bg-zinc-800 text-zinc-500 border-zinc-700 hover:bg-zinc-700"
//                         }`}
//                       >
//                         {item.is_active ? (
//                           <>
//                             <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
//                             Active
//                           </>
//                         ) : (
//                           <>
//                             <XCircle className="w-3.5 h-3.5 text-zinc-500" />
//                             Disabled
//                           </>
//                         )}
//                       </button>
//                     </td>
//                     <td className="px-6 py-4 text-right">
//                       <div className="flex items-center justify-end gap-2">
//                         <button
//                           onClick={() => handleOpenEditModal(item)}
//                           className="p-2 text-zinc-400 hover:text-amber-400 hover:bg-zinc-800 rounded-lg transition"
//                           title="Edit Testimonial"
//                         >
//                           <Pencil className="w-4 h-4" />
//                         </button>
//                         <button
//                           onClick={() => handleDelete(item.id)}
//                           className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition"
//                           title="Delete Testimonial"
//                         >
//                           <Trash2 className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Add / Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
//           <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 space-y-6 my-auto max-h-[90vh] flex flex-col">
//             <div className="flex items-center justify-between border-b border-zinc-800 pb-4 shrink-0">
//               <h3 className="text-lg font-bold text-white">
//                 {editingItem ? "Edit Testimonial" : "Add New Testimonial"}
//               </h3>
//               <button
//                 type="button"
//                 onClick={() => setIsModalOpen(false)}
//                 className="text-zinc-400 hover:text-white text-xl font-bold cursor-pointer"
//               >
//                 &times;
//               </button>
//             </div>

//             <form onSubmit={handleSave} className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                   Customer Name *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   placeholder="e.g. Muhammed Ali"
//                   className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                   Company / Role / Location
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.company}
//                   onChange={(e) => setFormData({ ...formData, company: e.target.value })}
//                   placeholder="e.g. Ali Constructions, Chatipparamba"
//                   className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                     Star Rating (1 - 5)
//                   </label>
//                   <select
//                     value={formData.rating}
//                     onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
//                     className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                   >
//                     <option value={5}>5 Stars ★★★★★</option>
//                     <option value={4}>4 Stars ★★★★☆</option>
//                     <option value={3}>3 Stars ★★★☆☆</option>
//                     <option value={2}>2 Stars ★★☆☆☆</option>
//                     <option value={1}>1 Star ★☆☆☆☆</option>
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                     Display Order
//                   </label>
//                   <input
//                     type="number"
//                     value={formData.display_order}
//                     onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
//                     className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
//                   Gender / Default Avatar Icon *
//                 </label>
//                 <div className="flex items-center gap-3">
//                   <button
//                     type="button"
//                     onClick={() => setFormData({ ...formData, gender: "male" })}
//                     className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
//                       formData.gender === "male"
//                         ? "bg-amber-500/20 border-amber-500 text-amber-400"
//                         : "bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
//                     }`}
//                   >
//                     <span>👨</span> Man / Male Icon
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => setFormData({ ...formData, gender: "female" })}
//                     className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
//                       formData.gender === "female"
//                         ? "bg-pink-500/20 border-pink-500 text-pink-400"
//                         : "bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
//                     }`}
//                   >
//                     <span>👩</span> Lady / Female Icon
//                   </button>
//                 </div>
//               </div>

//               <div>
//                 <ImageUpload
//                   value={formData.image_url}
//                   onChange={(url) => setFormData({ ...formData, image_url: url })}
//                   bucket="product-images"
//                   label="Customer Photo / Profile Image (Optional)"
//                 />
//                 <div className="mt-2">
//                   <span className="text-[11px] text-zinc-500 font-medium">Or enter image URL directly:</span>
//                   <input
//                     type="url"
//                     value={formData.image_url}
//                     onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
//                     placeholder="https://images.unsplash.com/..."
//                     className="w-full mt-1 px-3 py-1.5 bg-black border border-zinc-800 rounded-lg text-white text-xs focus:outline-none focus:border-amber-500"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-xs font-semibold text-zinc-300 mb-1">
//                   Customer Review *
//                 </label>
//                 <textarea
//                   required
//                   rows={4}
//                   value={formData.review}
//                   onChange={(e) => setFormData({ ...formData, review: e.target.value })}
//                   placeholder="Enter the customer testimonial review..."
//                   className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
//                 />
//               </div>

//               <div className="flex items-center gap-2 pt-2">
//                 <input
//                   type="checkbox"
//                   id="is_active"
//                   checked={formData.is_active}
//                   onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
//                   className="w-4 h-4 accent-amber-500 rounded"
//                 />
//                 <label htmlFor="is_active" className="text-xs text-zinc-300 cursor-pointer font-medium">
//                   Active (Visible on Homepage)
//                 </label>
//               </div>

//               <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800 shrink-0 sticky bottom-0 bg-zinc-900 z-10 pb-1">
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(false)}
//                   className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-lg transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={isSaving}
//                   className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition disabled:opacity-50 flex items-center gap-2"
//                 >
//                   {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
//                   {editingItem ? "Save Changes" : "Create Testimonial"}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ImageUpload from "@/components/admin/ImageUpload";
import { createClient } from "@/lib/supabase/client";
import { TestimonialItem } from "@/types/database";
import { getTestimonialAvatar } from "@/Data/testimonial.data";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  Star,
  Quote,
  CheckCircle,
  XCircle,
} from "lucide-react";

// Local public folder images updated
export const DEFAULT_MALE_AVATAR = "/images/men2.png";
export const DEFAULT_FEMALE_AVATAR = "/images/lady2.png";

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<TestimonialItem | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    rating: 5,
    review: "",
    image_url: "",
    gender: "male" as "male" | "female",
    display_order: 0,
    is_active: true,
  });

  const [isSaving, setIsSaving] = useState(false);
  const supabase = React.useMemo(() => createClient(), []);

  const fetchTestimonials = React.useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchErr } = await supabase
        .from("testimonials")
        .select("*")
        .order("display_order", { ascending: true });

      if (fetchErr) {
        if (
          fetchErr.code === "42P01" ||
          fetchErr.message?.includes("does not exist") ||
          fetchErr.message?.includes("relation") ||
          (fetchErr as any).status === 404 ||
          (fetchErr as any).code === "404"
        ) {
          setError(
            "Database table 'testimonials' is missing in Supabase. Please copy and run the SQL query below in your Supabase SQL Editor."
          );
        } else {
          setError(fetchErr.message || "Failed to load testimonials.");
        }
        setTestimonials([]);
      } else {
        setTestimonials(data || []);
      }
    } catch {
      setError(
        "Unable to connect to Supabase testimonials table. Please ensure the table exists."
      );
    } finally {
      setIsLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchTestimonials();
  }, [fetchTestimonials]);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({
      name: "",
      company: "",
      rating: 5,
      review: "",
      image_url: "",
      gender: "male",
      display_order: testimonials.length + 1,
      is_active: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: TestimonialItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name || "",
      company: item.company || "",
      rating: item.rating || 5,
      review: item.review || "",
      image_url: item.image_url || "",
      gender: (item.gender as "male" | "female") || "male",
      display_order: item.display_order ?? 0,
      is_active: item.is_active ?? true,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.review.trim()) {
      alert("Please fill in Name and Review text.");
      return;
    }

    setIsSaving(true);

    try {
      const defaultAvatar =
        formData.gender === "female" ? DEFAULT_FEMALE_AVATAR : DEFAULT_MALE_AVATAR;

      const finalImageUrl = formData.image_url.trim() || defaultAvatar;

      const payload: Record<string, any> = {
        name: formData.name.trim(),
        company: formData.company.trim(),
        rating: Number(formData.rating) || 5,
        review: formData.review.trim(),
        image_url: finalImageUrl,
        gender: formData.gender,
        display_order: Number(formData.display_order) || 0,
        is_active: formData.is_active,
      };

      if (editingItem) {
        const { error: updateErr } = await supabase
          .from("testimonials")
          .update(payload)
          .eq("id", editingItem.id);

        if (updateErr) {
          if (updateErr.message?.includes("gender")) {
            delete payload.gender;
            const { error: retryErr } = await supabase
              .from("testimonials")
              .update(payload)
              .eq("id", editingItem.id);
            if (retryErr) throw retryErr;
          } else {
            throw updateErr;
          }
        }
      } else {
        const { error: insertErr } = await supabase
          .from("testimonials")
          .insert([payload]);

        if (insertErr) {
          if (insertErr.message?.includes("gender")) {
            delete payload.gender;
            const { error: retryErr } = await supabase
              .from("testimonials")
              .insert([payload]);
            if (retryErr) throw retryErr;
          } else {
            throw insertErr;
          }
        }
      }

      setIsModalOpen(false);
      fetchTestimonials();
    } catch (err: any) {
      const msg =
        err?.code === "42P01" || err?.message?.includes("does not exist")
          ? "Database table 'testimonials' does not exist in Supabase yet. Please run the SQL schema in Supabase SQL Editor first."
          : err?.message || "Failed to save testimonial.";
      alert(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;

    try {
      const { error: deleteErr } = await supabase
        .from("testimonials")
        .delete()
        .eq("id", id);

      if (deleteErr) throw deleteErr;

      setTestimonials(testimonials.filter((item) => item.id !== id));
    } catch (err: any) {
      alert(err?.message || "Failed to delete testimonial.");
    }
  };

  const handleToggleActive = async (item: TestimonialItem) => {
    try {
      const newStatus = !item.is_active;
      const { error: updateErr } = await supabase
        .from("testimonials")
        .update({ is_active: newStatus })
        .eq("id", item.id);

      if (updateErr) throw updateErr;

      setTestimonials(
        testimonials.map((t) =>
          t.id === item.id ? { ...t, is_active: newStatus } : t
        )
      );
    } catch (err: any) {
      alert(err?.message || "Failed to update status.");
    }
  };

  return (
    <AdminLayout title="Testimonials Management">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-lg">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Quote className="w-6 h-6 text-amber-500" />
            Customer Testimonials
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Add, update, or remove customer reviews displayed on the website homepage.
          </p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-xl text-sm transition shadow-lg shadow-amber-500/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Testimonial
        </button>
      </div>

      {/* Error Alert / Setup helper */}
      {error && (
        <div className="p-5 bg-amber-950/30 border border-amber-900/50 rounded-2xl text-amber-200 text-sm space-y-3">
          <div className="flex items-center gap-2 font-bold text-amber-400">
            <span>⚠️ Supabase Setup Notice</span>
          </div>
          <p className="text-xs text-amber-200/80 leading-relaxed">
            {error}
          </p>
          <div className="bg-black/80 p-4 rounded-xl border border-zinc-800 text-xs font-mono overflow-x-auto text-zinc-300">
            <p className="text-amber-500 font-bold mb-1">-- Copy and run this SQL query in your Supabase Dashboard &gt; SQL Editor:</p>
            <pre className="text-zinc-300 whitespace-pre-wrap">{`CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    rating INTEGER DEFAULT 5 NOT NULL,
    review TEXT NOT NULL,
    image_url TEXT,
    gender TEXT DEFAULT 'male',
    display_order INTEGER DEFAULT 0 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public select testimonials" ON public.testimonials;
CREATE POLICY "Allow public select testimonials" ON public.testimonials FOR SELECT USING (TRUE);
DROP POLICY IF EXISTS "Allow authenticated full testimonials" ON public.testimonials;
CREATE POLICY "Allow authenticated full testimonials" ON public.testimonials FOR ALL TO authenticated USING (TRUE);`}</pre>
          </div>
        </div>
      )}

      {/* Loading state */}
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
        </div>
      ) : testimonials.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 text-center text-zinc-400">
          <Quote className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
          <p className="text-base font-semibold text-white">No Testimonials Found</p>
          <p className="text-xs mt-1 text-zinc-400">
            Click &ldquo;Add New Testimonial&rdquo; above to create your first customer review.
          </p>
        </div>
      ) : (
        /* Testimonials Table / Grid */
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-300">
              <thead className="bg-zinc-950 text-xs uppercase text-zinc-400 border-b border-zinc-800">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Company / Role</th>
                  <th className="px-6 py-4">Rating</th>
                  <th className="px-6 py-4">Review</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850">
                {testimonials.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-850/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-white flex items-center gap-3">
                      {/* Avatar */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={getTestimonialAvatar(item.image_url, item.gender, item.name)}
                        alt={item.name}
                        className="w-10 h-10 rounded-full object-cover border border-zinc-700 bg-zinc-800"
                      />
                      <div>
                        <span>{item.name}</span>
                        <div className="text-[10px] text-zinc-500 font-mono">
                          Order: {item.display_order}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-400">
                      {item.company || "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(item.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-300 max-w-xs truncate">
                      &ldquo;{item.review}&rdquo;
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleActive(item)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition ${
                          item.is_active
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
                            : "bg-zinc-800 text-zinc-500 border-zinc-700 hover:bg-zinc-700"
                        }`}
                      >
                        {item.is_active ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            Active
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5 text-zinc-500" />
                            Disabled
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEditModal(item)}
                          className="p-2 text-zinc-400 hover:text-amber-400 hover:bg-zinc-800 rounded-lg transition"
                          title="Edit Testimonial"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition"
                          title="Delete Testimonial"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
          <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 space-y-6 my-auto max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 shrink-0">
              <h3 className="text-lg font-bold text-white">
                {editingItem ? "Edit Testimonial" : "Add New Testimonial"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-400 hover:text-white text-xl font-bold cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Muhammed Ali"
                  className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Company / Role / Location
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="e.g. Ali Constructions, Chatipparamba"
                  className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Star Rating (1 - 5)
                  </label>
                  <select
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★☆</option>
                    <option value={3}>3 Stars ★★★☆☆</option>
                    <option value={2}>2 Stars ★★☆☆☆</option>
                    <option value={1}>1 Star ★☆☆☆☆</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Gender / Default Avatar Icon *
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, gender: "male" })}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      formData.gender === "male"
                        ? "bg-amber-500/20 border-amber-500 text-amber-400"
                        : "bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                    }`}
                  >
                    <span>👨</span> Man / Male Icon
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, gender: "female" })}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                      formData.gender === "female"
                        ? "bg-pink-500/20 border-pink-500 text-pink-400"
                        : "bg-black border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                    }`}
                  >
                    <span>👩</span> Lady / Female Icon
                  </button>
                </div>
              </div>

              <div>
                <ImageUpload
                  value={formData.image_url}
                  onChange={(url) => setFormData({ ...formData, image_url: url })}
                  bucket="product-images"
                  label="Customer Photo / Profile Image (Optional)"
                />
                <div className="mt-2">
                  <span className="text-[11px] text-zinc-500 font-medium">Or enter image URL directly:</span>
                  <input
                    type="url"
                    value={formData.image_url}
                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full mt-1 px-3 py-1.5 bg-black border border-zinc-800 rounded-lg text-white text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Customer Review *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.review}
                  onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                  placeholder="Enter the customer testimonial review..."
                  className="w-full px-3 py-2 bg-black border border-zinc-800 rounded-lg text-white text-sm focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_active"
                  checked={formData.is_active}
                  onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  className="w-4 h-4 accent-amber-500 rounded"
                />
                <label htmlFor="is_active" className="text-xs text-zinc-300 cursor-pointer font-medium">
                  Active (Visible on Homepage)
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800 shrink-0 sticky bottom-0 bg-zinc-900 z-10 pb-1">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-bold rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition disabled:opacity-50 flex items-center gap-2"
                >
                  {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  {editingItem ? "Save Changes" : "Create Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
