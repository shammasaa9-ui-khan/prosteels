// components/Testimonials.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { testimonials } from "@/Data/testimonial.data";

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-20 bg-white text-[#14252a] overflow-hidden">
            <div className="mx-auto max-w-7xl px-6 md:px-12">
                <div className="text-center max-w-2xl mx-auto mb-16">
                   
                    <h2 className="text-3xl md:text-4xl font-extrabold mt-2 tracking-tight">
                        Testimonials
                    </h2>
                    
                </div>

                <div className="relative max-w-4xl mx-auto bg-black border border-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-2xl overflow-hidden border-2 border-[#dc2626]/40 shadow-md">
                            <Image
                                src={testimonials[currentIndex].image}
                                alt={testimonials[currentIndex].name}
                                fill
                                sizes="(max-width: 768px) 96px, 128px"
                                className="object-cover"
                            />
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <div className="flex justify-center md:justify-start gap-1 mb-3 text-amber-400">
                                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                    <span key={i} className="text-lg">★</span>
                                ))}
                            </div>

                            <p className="text-slate-200 text-base md:text-lg italic leading-relaxed mb-6">
                                &ldquo;{testimonials[currentIndex].review}&rdquo;
                            </p>

                            <div>
                                <h4 className="font-bold text-lg text-white">
                                    {testimonials[currentIndex].name}
                                </h4>
                                <p className="text-xs md:text-sm text-[#dc2626] font-semibold mt-0.5">
                                    {testimonials[currentIndex].company}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === index ? "w-8 bg-[#dc2626]" : "w-2.5 bg-slate-600 hover:bg-slate-500"
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}