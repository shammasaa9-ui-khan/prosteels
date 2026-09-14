// /* eslint-disable @next/next/no-img-element */
// "use client";

// import React, { useEffect, useState } from "react";
// import Link from "next/link";
// import {
//   Phone,
//   Mail,
//   MapPin,
//   Clock,
//   Building2,
//   ExternalLink,
//   ChevronRight,
//   ShieldCheck,
// } from "lucide-react";
// import { createClient } from "@/lib/supabase/client";
// import { ContactBranch } from "@/types/database";

// const DEFAULT_BRANCHES: ContactBranch[] = [
//   {
//     id: "b1",
//     branch_name: "PROSTEELS-Tubes & Sheets (Chattipparamba)",
//     phone: "+91 97479 73134",
//     whatsapp: "919747973134",
//     email: "chattipparamba@prosteels.com",
//     address: "Main Road, Chattipparamba, Malappuram District, Kerala - 676504",
//     map_url: "https://maps.google.com/?q=Chattiparamba+Malappuram",
//     working_hours: "Mon - Sat: 8:00 AM - 6:30 PM",
//     branch_order: 1,
//   },
//   {
//     id: "b2",
//     branch_name: "PROSTEELS-Tubes & Sheets (Vengara)",
//     phone: "+91 97479 73135",
//     whatsapp: "919747973134",
//     email: "vengara@prosteels.com",
//     address: "Vengara Junction, Main Road, Vengara, Malappuram - 676304",
//     map_url: "https://maps.google.com/?q=Vengara+Malappuram",
//     working_hours: "Mon - Sat: 8:30 AM - 7:00 PM",
//     branch_order: 2,
//   },
//   {
//     id: "b3",
//     branch_name: "PROSTEELS-Building Materials (Nelloli)",
//     phone: "+91 97479 73136",
//     whatsapp: "919747973134",
//     email: "nellyoli@prosteels.com",
//     address: "Bypass Road, Nellyoli, Malappuram District, Kerala - 676505",
//     map_url: "https://maps.google.com/?q=Nelloli+Malappuram",
//     working_hours: "Mon - Sat: 8:00 AM - 6:00 PM",
//     branch_order: 3,
//   },
// ];

// const BADGES: Record<number, { tag: string; desc: string; img: string }> = {
//   1: {
//     tag: "PROSTEELS - CHATTIPPARAMBA",
//     desc: "Central Administrative Hub",
//     img: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?q=80&w=1000&auto=format&fit=crop",
//   },
//   2: {
//     tag: "PROSTEELS - VENGARA",
//     desc: "Retail Display & Direct Orders",
//     img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
//   },
//   3: {
//     tag: "PROSTEELS - NELLOLI",
//     desc: "Steel Storage & Fast Shipping",
//     img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop",
//   },
// };

// export default function BranchesSection() {
//   const [branches, setBranches] = useState<ContactBranch[]>(DEFAULT_BRANCHES);
//   const supabase = createClient();

//   useEffect(() => {
//     async function fetchBranches() {
//       try {
//         const { data, error } = await supabase
//           .from("contact_branches")
//           .select("*")
//           .order("branch_order", { ascending: true });

//         if (!error && data && data.length > 0) {
//           const merged = DEFAULT_BRANCHES.map((def) => {
//             const found = data.find((b: ContactBranch) => b.branch_order === def.branch_order);
//             if (!found) return def;
//             return {
//               ...def,
//               ...found,
//               branch_name: found.branch_name || def.branch_name,
//               phone: found.phone || def.phone,
//               whatsapp: found.whatsapp || def.whatsapp,
//               email: found.email || def.email,
//               address: found.address || def.address,
//               map_url: found.map_url || def.map_url,
//               working_hours: found.working_hours || def.working_hours,
//             };
//           });
//           setBranches(merged);
//         }
//       } catch (err) {
//         console.error("Failed to load branches for homepage section:", err);
//       }
//     }
//     fetchBranches();
//   }, [supabase]);

//   return (
//     <section id="branches" className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* SECTION TITLE */}
//         <div className="text-center max-w-3xl mx-auto mb-16">
//           <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-200 bg-red-50 text-red-600 text-xs font-black uppercase tracking-widest mb-3 shadow-sm">
//             <Building2 className="w-4 h-4 text-red-600" /> 3 Regional Branches
//           </div>
//           <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
//             Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600">Branch Locations</span>
//           </h2>
//           <p className="text-zinc-600 text-sm sm:text-base mt-3 leading-relaxed">
//             Prosteels serves Kerala through 3 fully-equipped branch offices & steel stockyards. Find contact details, location addresses, and support per branch.
//           </p>
//         </div>

//         {/* 3 PORTRAIT CARDS WITH FULL COVER BACKGROUND IMAGES ON WHITE BACKGROUND */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
//           {branches.map((branch) => {
//             const badge = BADGES[branch.branch_order] || BADGES[1];

//             return (
//               <div
//                 key={branch.id || branch.branch_order}
//                 className="group relative flex flex-col justify-between min-h-[420px] rounded-2xl transition-all duration-500 overflow-hidden border-0 shadow-lg hover:shadow-xl hover:scale-[1.005]"
//               >
//                 {/* COVER BACKGROUND IMAGE */}
//                 <img
//                   src={badge.img}
//                   alt={branch.branch_name}
//                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                 />

//                 {/* TRANSPARENT GRADIENT OVERLAY */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/40 group-hover:via-black/60 transition-all duration-500" />

//                 {/* BADGE */}
//                 <div className="relative z-10 p-4 sm:p-5 flex justify-between items-center">
//                   <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider bg-red-600/90 backdrop-blur-md text-white shadow-sm border border-red-500/30">
//                     {badge.tag}
//                   </span>
//                 </div>

//                 {/* CONTENT */}
//                 <div className="relative z-10 p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
//                   <div>
//                     <h3 className="text-xl font-bold text-white leading-tight mb-3 pb-2 border-b border-white/10">{branch.branch_name}</h3>

//                     <div className="space-y-2 text-xs text-zinc-300">
//                       <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 transition hover:bg-black/50 hover:border-white/20">
//                         <Phone className="w-3.5 h-3.5 text-red-400 shrink-0" />
//                         <a href={`tel:${branch.phone}`} className="font-bold text-white hover:text-red-400 transition truncate">
//                           {branch.phone}
//                         </a>
//                       </div>

//                       <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 transition hover:bg-black/50 hover:border-white/20">
//                         <Mail className="w-3.5 h-3.5 text-red-400 shrink-0" />
//                         <a href={`mailto:${branch.email}`} className="font-medium text-zinc-200 hover:text-red-400 transition truncate">
//                           {branch.email}
//                         </a>
//                       </div>

//                       <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 transition hover:bg-black/50 hover:border-white/20">
//                         <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
//                         <span className="line-clamp-2 leading-snug text-zinc-300 text-xs">{branch.address}</span>
//                       </div>

//                       <div className="flex items-center gap-2 text-zinc-300 text-xs p-2 rounded-xl bg-black/30 backdrop-blur-md border border-white/10">
//                         <Clock className="w-3.5 h-3.5 text-red-400 shrink-0" />
//                         <span className="truncate text-[11px]">{branch.working_hours}</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="pt-2 flex items-center justify-between">
//                     {branch.map_url ? (
//                       <a
//                         href={branch.map_url}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 hover:text-red-300 transition"
//                       >
//                         Location Map <ExternalLink className="w-3 h-3" />
//                       </a>
//                     ) : (
//                       <span />
//                     )}

//                     <Link
//                       href="/contact"
//                       className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-red-600 hover:bg-red-500 px-3.5 py-2 rounded-xl transition shadow-md"
//                     >
//                       Branch Details <ChevronRight className="w-3.5 h-3.5 text-white" />
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         <div className="text-center">
//           <Link
//             href="/contact"
//             className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-extrabold text-sm transition shadow-lg shadow-red-600/20"
//           >
//             <ShieldCheck className="w-4 h-4" />
//             <span>View Full Contact Page & Direct Inquiry</span>
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
