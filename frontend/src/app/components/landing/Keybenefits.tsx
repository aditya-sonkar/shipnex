"use client";

import { useRef } from "react";
import Image from "next/image";
import { useSectionReveal } from "./useSectionReveal";



interface BenefitItem {
    id: string;
    icon: string;
    title: string;
    description: string;
}

const benefits: BenefitItem[] = [
    {
        id: "01",
        icon: "/images/svg/insurance.svg",
        title: "INSURANCE COVERAGE",
        description:
            "Comprehensive cargo coverage protecting shipments against transit loss and damage.",
    },
    {
        id: "02",
        icon: "/images/svg/vehicle_time.svg",
        title: "ON-TIME GUARANTEED",
        description:
            "Punctual arrivals guaranteed with optimized route schedules and priority dispatch.",
    },
    {
        id: "03",
        icon: "/images/svg/call_support.svg",
        title: "24/7 DEDICATED SUPPORT",
        description:
            "Dedicated logistics support available around the clock to resolve any urgent inquiry.",
    },
    {
        id: "04",
        icon: "/images/svg/paperwork.svg",
        title: "HASSLE-FREE PAPERWORK",
        description:
            "Automated customs filing and digital clearances to eliminate export delays.",
    },
];


export default function Benefits() {
    const sectionRef = useRef<HTMLElement>(null);
    const tagRef = useRef<HTMLSpanElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useSectionReveal({ sectionRef, tagRef, headingRef, descRef, itemsRef: gridRef });

    return (
        <section
            ref={sectionRef}
            className="overflow-hidden bg-[#F9F9FB] px-4 py-8 text-black sm:px-8 md:px-10 lg:px-12 lg:py-10"
        >
            <div className="mx-auto w-full max-w-[1720px]">
                {/* Header */}
                <div className="mb-10 grid grid-cols-1 gap-6 sm:mb-14 sm:gap-8 md:grid-cols-2 lg:mb-20">
                    <div>
                        <span
                            ref={tagRef}
                            className="mb-4 sm:mb-6 lg:mb-8 flex items-center gap-2 text-xs font-medium tracking-wider text-neutral-600 uppercase"
                        >
                            <span className="h-1.5 w-1.5 bg-neutral-600" />
                            KEY BENEFITS
                        </span>

                        <h2
                            ref={headingRef}
                            className="max-w-none text-3xl sm:text-4xl md:text-5xl lg:text-[clamp(3.25rem,4.2vw,4.5rem)] font-semibold leading-[1.05] lg:leading-[0.95] tracking-[-0.04em] will-change-[clip-path,transform]"
                        >
                            Benefits of our all freight services
                        </h2>
                    </div>

                    <p
                        ref={descRef}
                        className="max-w-md text-sm sm:text-base leading-[1.6] text-neutral-700 md:ml-auto md:mt-12 md:self-start lg:mt-16 will-change-[clip-path,transform]"
                    >
                        Unlock operational efficiency, cost savings, and smarter business decisions with reliable transit, transparent pricing, and real-time shipment tracking.
                    </p>
                </div>

                <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-[1fr_0.7fr_0.3fr_0.7fr_1fr] w-full min-w-0">
                    {benefits.map((benefit) => (
                        <div
                            key={benefit.id}
                            className={`group flex flex-col justify-between border border-neutral-200 bg-white p-3.5 sm:p-5 lg:p-6 transition-colors hover:bg-neutral-50/50 w-full min-w-0 max-w-full aspect-square lg:aspect-[5/4] ${benefit.id === "01"
                                ? "order-2 lg:order-2 col-span-1 lg:col-span-2"
                                : benefit.id === "02"
                                    ? "order-3 lg:order-3 col-span-1 lg:col-span-1"
                                    : benefit.id === "03"
                                        ? "order-5 lg:order-4 col-span-1 lg:col-span-1"
                                        :
                                        "order-6 lg:order-5 col-span-1 lg:col-span-2"
                                }`}
                        >
                            <div className="flex h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 items-center justify-center bg-neutral-100">
                                <img
                                    src={benefit.icon}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    decoding="async"
                                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 object-contain"
                                />
                            </div>
                            <div className="mt-2 sm:mt-auto">
                                <h3 className="mb-1 sm:mb-2 text-xs sm:text-base lg:text-lg xl:text-xl font-semibold uppercase tracking-[-0.02em] leading-snug">
                                    {benefit.title}
                                </h3>

                                <p className="text-[11px] sm:text-sm leading-relaxed text-black/70 max-w-sm line-clamp-3 sm:line-clamp-4 lg:line-clamp-none">
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    ))}
                    <div className="relative aspect-square sm:aspect-[2/1] lg:aspect-auto lg:h-full overflow-hidden order-1 lg:order-1 col-span-2 lg:col-span-2">
                        <Image
                            src="https://res.cloudinary.com/fqbuycsc/image/upload/f_auto,q_auto:best/v1795954181/freight_benefits.jpg"
                            alt="Cargo Delivery"
                            fill
                            loading="lazy"
                            decoding="async"
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>

                    <div className="relative aspect-square sm:aspect-[2/1] lg:aspect-auto lg:h-full overflow-hidden order-4 lg:order-6 col-span-2 lg:col-span-2">
                        <Image
                            src="https://res.cloudinary.com/fqbuycsc/image/upload/f_auto,q_auto:best/v1795954173/flight_benefits.jpg"
                            alt="Flight Freight"
                            fill
                            loading="lazy"
                            decoding="async"
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
