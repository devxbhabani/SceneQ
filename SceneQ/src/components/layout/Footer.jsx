import React from "react";
import { CATEGORIES } from "../../data/shows";
// import { CITIES } from "../../data/cities";
import { BrandLogo } from "../ui/Icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useCity } from "../../hooks/useCity";

export default function Footer({
	categories = CATEGORIES,
	onSelectCity,
	onSelectCategory,
	// onOpenClassicHome,
	onOpenListShow,
	onOpenPasses,
}) {
	const { cities } = useCity();
	const navigate = useNavigate();
	const location = useLocation();
	return (
		<footer className="border-t border-[#E5E7EB] bg-[#F8FAFC] text-[#4B5563]">
			<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-8 md:grid-cols-4">
					<div className="md:col-span-2">
						<div
							className="flex items-center gap-2.5 cursor-pointer"
							onClick={() => {
								navigate("/");
								window.scrollTo({ top: 0, behavior: "smooth" });
							}}
						>
							<BrandLogo className="h-8 w-8" />
							<span className="font-display text-xl font-bold text-[#1F2937]">
								Scene<span className="text-[#DF1827]">Q</span>
							</span>
						</div>
						<p className="mt-3 max-w-sm text-xs leading-relaxed text-[#4B5563]">
							SceneQ is your all-in-one entertainment companion to
							discover, book, and experience the best movies, concerts,
							comedy shows, and live events in your city—without ever
							waiting in line.
						</p>
					</div>

					<div>
						<h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
							Explore Cities
						</h4>
						<ul className="mt-3 space-y-2 text-xs text-[#4B5563]">
							{cities.map((city) => (
								<li key={city.id}>
									<button
										type="button"
										onClick={() => {
											onSelectCity(city);
											if (location.pathname !== "/") navigate("/");
											window.scrollTo({
												top: 0,
												behavior: "smooth",
											});
										}}
										className="transition hover:text-[#DF1827] cursor-pointer"
									>
										Shows in {city.name}
									</button>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="text-xs font-bold uppercase tracking-wider text-[#1F2937]">
							Categories
						</h4>
						<ul className="mt-3 space-y-2 text-xs text-[#4B5563]">
							{categories
								.filter((c) => c.id !== "all")
								.map((cat) => (
									<li key={cat.id}>
										<button
											type="button"
											onClick={() => {
												onSelectCategory(cat.id);
												if (location.pathname !== "/") {
													navigate("/");
													setTimeout(() => {
														document
															.getElementById("explore-shows")
															?.scrollIntoView({
																behavior: "smooth",
															});
													}, 60);
													return;
												}
												document
													.getElementById("explore-shows")
													?.scrollIntoView({ behavior: "smooth" });
											}}
											className="transition hover:text-[#DF1827] cursor-pointer"
										>
											{cat.label}
										</button>
									</li>
								))}
						</ul>
					</div>
				</div>

				<div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#4B5563] sm:flex-row">
					<p>
						© {new Date().getFullYear()} SceneQ Entertainment. Skip the
						queue, catch the scene.
					</p>
					<div className="flex items-center gap-4">
						{/* <button
							type="button"
							onClick={onOpenClassicHome}
							className="hover:text-[#DF1827] cursor-pointer"
						>
							Classic Home
						</button> */}
						<button
							type="button"
							onClick={onOpenListShow}
							className="hover:text-[#DF1827] cursor-pointer"
						>
							Partner With Us
						</button>
						<button
							type="button"
							onClick={onOpenPasses}
							className="hover:text-[#DF1827] cursor-pointer"
						>
							Retrieve Passes
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
