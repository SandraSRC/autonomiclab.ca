"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQItem({ question, answer }) {
	const [open, setOpen] = useState(false);

	return (
		<div className="border-b border-slate-200 dark:border-slate-700">
			<button
				className="w-full flex items-center justify-between py-4 text-left font-semibold text-neutral-dark dark:text-slate-100 hover:text-primary dark:hover:text-primary transition-colors"
				onClick={() => setOpen((prev) => !prev)}
				aria-expanded={open}
			>
				<span>{question}</span>
				<ChevronDown
					className={`flex-shrink-0 ml-4 transition-transform ${open ? "rotate-180" : ""}`}
					size={20}
				/>
			</button>
			{open && (
				<div className="pb-4 text-neutral-gray dark:text-slate-300 leading-relaxed">
					{answer}
				</div>
			)}
		</div>
	);
}
