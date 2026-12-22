import React, { useEffect, useRef } from "react";
import {
	BrandLogo,
	ChevronDownIcon,
	CloseIcon,
	LoginIcon,
	LogoutIcon,
	MapPinIcon,
	SearchIcon,
	TicketIcon,
	UserIcon,
	UserPlusIcon,
} from "../ui/Icons";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

const NAV_LINKS = [
	{ id: "movies", label: "Movies" },
	{ id: "concerts", label: "Concerts" },
	{ id: "comedy", label: "Comedy" },
	{ id: "experiences", label: "Nightlife" },
	{ id: "sports", label: "Sports" },
];

export default function Navbar({
	selectedCity,
	onOpenCityModal,
	searchQuery,
	onSearchChange,
	activeCategory,
	onSelectCategory,
	// passesCount,
	// onOpenPasses,
	onOpenListShow,
	onOpenAuth,
}) {
	const searchInputRef = useRef(null);
	const navigate = useNavigate();
	const location = useLocation();
	const { user, handleLogout } = useAuth();
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef(null);

	useEffect(() => {
		if (!isOpen) return;

		const handleClickOutside = (e) => {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
				setIsOpen(false);
			}
		};

		const handleEscape = (e) => {
			if (e.key === "Escape") setIsOpen(false);
		};

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleEscape);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isOpen]);

	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
				e.preventDefault();
				searchInputRef.current?.focus();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, []);

	const scrollToExplore = (categoryId) => {
		onSelectCategory(categoryId);
		if (location.pathname !== "/") {
			navigate("/");
			setTimeout(() => {
				document
					.getElementById("explore-shows")
					?.scrollIntoView({ behavior: "smooth", block: "start" });
			}, 60);
			return;
		}
		const el = document.getElementById("explore-shows");
		if (el) {
			el.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	return (
		<header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
				{/* Left: Brand + City */}
				<div className="flex items-center gap-3 sm:gap-5">
					<Link
						to="/"
						onClick={() => {
							window.scrollTo({ top: 0, behavior: "smooth" });
							onSelectCategory("all");
						}}
						className="flex items-center gap-2.5 group focus:outline-none"
					>
						<BrandLogo className="h-9 w-9 transition-transform duration-200 group-hover:scale-105" />
						<div className="flex flex-col leading-none">
							<span className="font-display text-xl font-bold tracking-tight text-zinc-900">
								Scene<span className="text-[#DF1827]">Q</span>
							</span>
							<span className="hidden text-[10px] font-semibold tracking-widest text-zinc-500 uppercase sm:block">
								Skip the Queue
							</span>
						</div>
					</Link>

					<button
						type="button"
						onClick={onOpenCityModal}
						className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-800 transition hover:border-[#DF1827]/40 hover:bg-rose-50/60 sm:text-sm cursor-pointer"
					>
						<MapPinIcon className="h-3.5 w-3.5 text-[#DF1827]" />
						<span>{selectedCity.name}</span>
						<ChevronDownIcon className="h-3.5 w-3.5 text-zinc-500" />
					</button>
				</div>

				{/* Center: Search Bar */}
				<div className="hidden max-w-md flex-1 md:block">
					<div className="relative flex items-center">
						<SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
						<input
							ref={searchInputRef}
							type="text"
							value={searchQuery}
							onChange={(e) => onSearchChange(e.target.value)}
							placeholder="Search movies, concerts, comedy, venues..."
							className="w-full rounded-full border border-zinc-200 bg-zinc-100/80 py-2 pl-10 pr-12 text-sm text-zinc-900 placeholder-zinc-500 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
						/>
						{searchQuery ? (
							<button
								type="button"
								onClick={() => onSearchChange("")}
								aria-label="Clear search"
								className="absolute right-3 rounded-full p-1 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-800"
							>
								<CloseIcon className="h-3.5 w-3.5" />
							</button>
						) : (
							<span className="pointer-events-none absolute right-3 rounded border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
								/
							</span>
						)}
					</div>
				</div>

				{/* Right: Quick Links + Passes + CTA */}
				<div className="flex items-center gap-2 sm:gap-3">
					<nav className="hidden items-center gap-1 xl:flex ">
						{NAV_LINKS.map((link) => {
							const active = activeCategory === link.id;
							return (
								<button
									key={link.id}
									type="button"
									onClick={() => scrollToExplore(link.id)}
									className={`rounded-full px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
										active
											? "bg-rose-50 text-[#DF1827]"
											: "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
									}`}
								>
									{link.label}
								</button>
							);
						})}
					</nav>

					<button
						type="button"
						onClick={onOpenListShow}
						className="hidden rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:border-[#DF1827]/40 hover:bg-rose-50/50 hover:text-[#DF1827] lg:inline-flex cursor-pointer"
					>
						List Your Show
					</button>

					{/* <button
						type="button"
						onClick={onOpenPasses}
						className="relative inline-flex items-center gap-2 rounded-full bg-[#DF1827] px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-[#DF1827]/25 transition hover:bg-[#c51422] sm:px-4 sm:py-2 sm:text-sm cursor-pointer"
					>
						<TicketIcon className="h-4 w-4" />
						<span>My Passes</span>
						{passesCount > 0 && (
							<span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[10px] font-bold text-[#DF1827]">
								{passesCount}
							</span>
						)}
					</button> */}
					<div ref={dropdownRef} className="relative">
						<button
							type="button"
							onClick={() => setIsOpen((prev) => !prev)}
							aria-label="Account menu"
							aria-expanded={isOpen}
							className="relative inline-flex items-center gap-2 rounded-full bg-[#DF1827] px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-[#DF1827]/25 transition hover:bg-[#c51422] sm:px-4 sm:py-2 sm:text-sm cursor-pointer"
						>
							<UserIcon className="h-4 w-4" />
						</button>

						{isOpen && (
							<div className="absolute right-0 top-full z-50 mt-2 min-w-44 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl">
								{user ? (
									<>
										<Link
											to="/profile"
											onClick={() => setIsOpen(false)}
											className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-rose-50 hover:text-[#DF1827]"
										>
											<UserIcon className="h-4 w-4" />
											<span>Profile</span>
										</Link>
										<Link
											to="/MyPasses"
											onClick={() => setIsOpen(false)}
											className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-rose-50 hover:text-[#DF1827]"
										>
											<TicketIcon className="h-4 w-4" />
											<span>My Passes</span>
										</Link>
										<button
											type="button"
											onClick={() => {
												setIsOpen(false);
												handleLogout();
											}}
											className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-[#DF1827] transition hover:bg-[#DF1827] hover:text-white cursor-pointer"
										>
											<LogoutIcon className="h-4 w-4" />
											<span>LogOut</span>
										</button>
									</>
								) : (
									<>
										<button
											type="button"
											onClick={() => {
												setIsOpen(false);
												onOpenAuth("login");
											}}
											className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-rose-50 hover:text-[#DF1827] cursor-pointer"
										>
											<LoginIcon className="h-4 w-4" />
											<span>LogIn</span>
										</button>
										<button
											type="button"
											onClick={() => {
												setIsOpen(false);
												onOpenAuth("signup");
											}}
											className="mt-1 flex w-full items-center gap-2.5 rounded-xl bg-[#DF1827] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#c51422] cursor-pointer"
										>
											<UserPlusIcon className="h-4 w-4" />
											<span>SignIn</span>
										</button>
									</>
								)}
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Mobile Search Row */}
			<div className="border-t border-zinc-100 px-4 py-2.5 md:hidden">
				<div className="relative flex items-center">
					<SearchIcon className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => onSearchChange(e.target.value)}
						placeholder="Search movies, artists, comedy, venues..."
						className="w-full rounded-full border border-zinc-200 bg-zinc-100/80 py-2 pl-10 pr-9 text-xs text-zinc-900 placeholder-zinc-500 focus:border-[#DF1827] focus:bg-white focus:outline-none"
					/>
					{searchQuery && (
						<button
							type="button"
							onClick={() => onSearchChange("")}
							aria-label="Clear search"
							className="absolute right-2.5 rounded-full p-1 text-zinc-400 hover:text-zinc-800"
						>
							<CloseIcon className="h-3.5 w-3.5" />
						</button>
					)}
				</div>
			</div>
		</header>
	);
}
