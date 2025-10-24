"use client";
import React from "react";
import { FaArrowRight, FaMapMarkedAlt, FaTicketAlt, FaPlaneDeparture } from "react-icons/fa";

const steps = [
	{
		id: 1,
		Icon: FaMapMarkedAlt,
		title: "Find Your Destination",
		text:
			"Choose your destination based on weather, activities, and budget. Check travel advisories, visa requirements, and safety concerns.",
		variant: "pink",
	},
	{
		id: 2,
		Icon: FaTicketAlt,
		title: "Book a Ticket",
		text:
			"Choose reputable platforms or book directly. Read reviews and understand cancellation policies.",
		variant: "mint",
	},
	{
		id: 3,
		Icon: FaPlaneDeparture,
		title: "Pay and Go",
		text:
			"Ensure secure transactions. Save and print confirmation emails. Consider travel insurance for unforeseen events.",
		variant: "blue",
	},
];

const variantBg = {
	pink: "bg-[#ff7eb3]/20", // شفاف للخلفية
	mint: "bg-[#42e6c0]/20",
	blue: "bg-[#6a8cff]/20",
};

const variantAccent = {
	pink: "bg-[#ff7eb3]", // قوي للأيقونة والبار
	mint: "bg-[#42e6c0]",
	blue: "bg-[#6a8cff]",
};

export default function StepsWorke() {
	return (
		<section className="relative overflow-hidden lg:py-[100px] lg:px-[40px] py-12 px-4">
			{/* الخط كصورة خلف العناصر */}
			<img
				src="/line.png"
				alt=""
				className=" absolute inset-0 m-auto w-full h-auto object-contain -z-1"
			/>

			{/* محتوى فوق الصورة -> ز-index أعلى */}
			<div className="max-w-[1200px] mx-auto  relative z-10 flex flex-col lg:flex-row items-start gap-16">
				{/* Left images */}
				<div className="steps-left flex-1 flex flex-col items-center gap-6">
					<div className="w-full max-w-[420px] rounded-[25px] overflow-hidden shadow-lg">
						<img
							src="/pepole.png"
							alt="people"
							className="w-full h-auto object-cover"
						/>
					</div>

					<div className="flex gap-4">
						<div className="w-[200px] rounded-lg overflow-hidden shadow">
							<img
								src="/card.png"
								alt="card"
								className="w-full h-full object-cover"
							/>
						</div>
						<div className="w-[140px] overflow-hidden">
                            <div className=" ">
	                        <img
								src="/giral.png"
								alt="girl"
								className="w-full h-full rounded-lg object-cover"
							/>
                            <div className="-mt-8 flex justify-center">
                             <img
                                src="/mog.png"
                                alt="girl"
								className="w-2/3 h-1/2 object-cover"/>
                            </div>
                     
                            </div>
						
             
						</div>
					</div>
				</div>

				{/* Right cards */}
				<div className="steps-right z-10  flex-1 flex flex-col gap-5">
					{steps.map((s) => (
						<article
							key={s.id}
							className={`group relative z-20 overflow-hidden rounded-[18px] ${variantBg[s.variant]} p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,0,0,0.12)]`}
						>
							{/* decorative right bar */}
							<span
								className={`absolute z-10   top-0 right-0 h-full w-1 transition-all duration-300 ${variantAccent[s.variant]} group-hover:w-2`}
								aria-hidden
							/>

							<div className="flex items-start gap-4">
								<div
									className={`icon w-[70px] h-[70px] rounded-xl flex items-center justify-center ${variantAccent[s.variant]}`}
								>
									<s.Icon className="text-white w-6 h-6" aria-hidden />
								</div>

								<div className="flex-1">
									<h3 className="text-[20px] font-semibold text-black mb-2">
										{s.title}
									</h3>
									<p className="text-sm text-gray-700 mb-3 leading-6 line-clamp-3">
										{s.text}
									</p>

									<a
										className="inline-flex items-center gap-2 text-[#ff5722] font-semibold text-sm"
										href="#"
									>
										Learn More <FaArrowRight />
									</a>
								</div>
							</div>
						</article>
					))}
				</div>
			</div>

			{/* zigzag image */}
			
		</section>
	);
}