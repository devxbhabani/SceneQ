import React, { useRef, useState, useEffect } from "react";
import {
	CheckIcon,
	CloseIcon,
	MapPinIcon,
	SearchIcon,
	LocateIcon,
} from "../ui/Icons";

import { CITIES } from "../../data/cities";
import { SHOWS } from "../../data/shows";
import { searchCitiesApi } from "../../api/searchApi";

function getDistance(lat1, lng1, lat2, lng2) {
	const toRad = (deg) => (deg * Math.PI) / 180;
	const R = 6371;
	const dLat = toRad(lat2 - lat1);
	const dLng = toRad(lng2 - lng1);

	const a =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
	return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function findNearestCityWithShows(latitude, longitude, cities, shows) {
	// keep only cities that have at least one show
	const activeCityIds = new Set(shows.flatMap((show) => show.cities));
	const availableCities = cities.filter(
		(city) =>
			activeCityIds.has(city.id) && city.lat != null && city.lng != null,
	);

	if (availableCities.length === 0) return null;

	// pick closest city among those with shows
	let nearest = availableCities[0];
	let minDist = Infinity;

	for (const city of availableCities) {
		const dist = getDistance(latitude, longitude, city.lat, city.lng);
		if (dist < minDist) {
			minDist = dist;
			nearest = city;
		}
	}
	return { city: nearest, distance: Math.round(minDist) };
}

export default function CityModal({
	cities,
	shows = SHOWS,
	selectedCity,
	onSelectCity,
	onClose,
	// searchQuery,
	// onSearchChange,
}) {
	const searchInputRef = useRef(null);

	const [detecting, setDetecting] = useState(false);
	const [locationError, setLocationError] = useState("");

	const [cityQuery, setCityQuery] = useState("");
	const cityList = cities?.length ? cities : CITIES;

	const [remoteCities, setRemoteCitites] = useState({ q: "", items: null });
	const trimmedQuery = cityQuery.trim();

	useEffect(() => {
		if (!trimmedQuery) return;
		let cancelled = false;

		const timer = setTimeout(async () => {
			try {
				const items = await searchCitiesApi({ q: trimmedQuery });
				if (!cancelled) setRemoteCitites({ q: trimmedQuery, items });
			} catch {
				if (!cancelled) setRemoteCitites({ q: trimmedQuery, items: null });
			}
		}, 250);

		return () => {
			cancelled = true;
			clearTimeout(timer);
		};
	}, [trimmedQuery]);

	const filteredCities = !trimmedQuery
		? cityList
		: remoteCities.q === trimmedQuery && remoteCities.items
			? remoteCities.items
			: cityList.filter((city) =>
					city.name.toLowerCase().includes(trimmedQuery.toLowerCase()),
				);

	const handleDetectLocation = () => {
		setLocationError("");
		if (!navigator.geolocation) {
			setLocationError("Geolocation is not supported by your browser.");
			return;
		}

		setDetecting(true);
		navigator.geolocation.getCurrentPosition(
			async (pos) => {
				const { latitude, longitude } = pos.coords;
				try {
					const nearby = await searchCitiesApi({
						lat: latitude,
						lng: longitude,
					});
					const activeCityIds = new Set(
						shows.flatMap((show) => show.cities || []),
					);
					const match =
						nearby.find((city) => activeCityIds.has(city.id)) ||
						nearby[0];

					if (!match) {
						setLocationError(
							"No cities with active shows found right now.",
						);
						return;
					}

					onSelectCity(match);
					onClose();
				} catch {
					const fallback = findNearestCityWithShows(
						latitude,
						longitude,
						cityList,
						shows,
					);

					if (!fallback) {
						setLocationError(
							"No cities with active shows found right now.",
						);
						return;
					}

					onSelectCity(fallback.city);
					onClose();
				} finally {
					setDetecting(false);
				}
			},
			(err) => {
				setDetecting(false);
				setLocationError(
					err.code === err.PERMISSION_DENIED
						? "Location Permission Denied. Pick a city below."
						: "Unable to detect location. Pick a city manually.",
				);
			},
			{ enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 },
		);
	};

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
			onClick={onClose}
		>
			<div
				className="w-full max-w-md overflow-hidden rounded-3xl border border-zinc-200 bg-white p-5 shadow-2xl"
				onClick={(e) => e.stopPropagation()}
			>
				<div className="flex items-center justify-between">
					<div>
						<h2 className="font-display text-lg font-bold text-zinc-900">
							Choose Your City
						</h2>
						<p className="mt-0.5 text-[11px] text-zinc-500">
							Discover movies, concerts, and live scenes near you.
						</p>
					</div>
					<button
						type="button"
						onClick={onClose}
						aria-label="Close city picker"
						className="rounded-full p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
					>
						<CloseIcon className="h-5 w-5" />
					</button>
				</div>

				{/* Search & Detect Location */}
				<div className="mt-4 space-y-2.5">
					<div className="relative flex items-center">
						<SearchIcon className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-zinc-400" />
						<input
							ref={searchInputRef}
							type="text"
							value={cityQuery ?? ""}
							onChange={(e) => setCityQuery(e.target.value)}
							placeholder="Search for your city..."
							className="w-full rounded-full border border-zinc-200 bg-zinc-100/80 py-2 pl-9 pr-10 text-xs text-zinc-900 placeholder-zinc-500 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
						/>
						{cityQuery ? (
							<button
								type="button"
								onClick={() => setCityQuery("")}
								aria-label="Clear search"
								className="absolute right-3 rounded-full p-1 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-800 cursor-pointer"
							>
								<CloseIcon className="h-3.5 w-3.5" />
							</button>
						) : (
							<span className="pointer-events-none absolute right-3 rounded border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
								/
							</span>
						)}
					</div>

					<button
						type="button"
						onClick={handleDetectLocation}
						disabled={detecting}
						className="group flex w-full items-center justify-between rounded-2xl border border-rose-200/80 px-3.5 py-2.5 text-left transition hover:border-[#DF1827]/50  cursor-pointer"
					>
						<div className="flex items-center gap-3">
							<span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#DF1827] shadow-xs ring-1 ring-rose-100 transition group-hover:bg-[#DF1827] group-hover:text-white">
								<LocateIcon className="h-4 w-4" />
							</span>
							<div>
								<span className="block text-xs font-bold text-[#DF1827]">
									{detecting
										? "Finding nearest shows..."
										: "Detect my location"}
								</span>
								{/* <span className="block text-[10px] text-zinc-500">
									Use GPS to find events near you
								</span> */}
							</div>
						</div>
						<span className="text-xs font-bold text-[#DF1827] transition group-hover:translate-x-0.5">
							→
						</span>
					</button>

					{locationError && (
						<p className="text-[11px] font-semibold text-[#DF1827]">
							{locationError}
						</p>
					)}
				</div>

				{filteredCities.length > 0 ? (
					<div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
						{filteredCities.map((city) => {
							const active = city.id === selectedCity?.id;
							return (
								<button
									key={city.id}
									type="button"
									onClick={() => {
										onSelectCity(city);
										onClose();
									}}
									className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition cursor-pointer ${
										active
											? "border-[#DF1827] bg-rose-50 text-zinc-900"
											: "border-zinc-200 bg-zinc-50/70 text-zinc-800 hover:border-[#DF1827]/40 hover:bg-rose-50/40"
									}`}
								>
									<div className="flex items-center gap-3">
										<div
											className={`flex h-9 w-9 items-center justify-center rounded-xl ${
												active
													? "bg-[#DF1827] text-white"
													: "bg-white text-zinc-600 shadow-xs"
											}`}
										>
											<MapPinIcon className="h-4 w-4" />
										</div>
										<div>
											<div className="text-xs font-bold">
												{city.name}
											</div>
											<div className="text-[11px] text-zinc-500">
												{city.tag}
											</div>
										</div>
									</div>
									{active && (
										<CheckIcon className="h-4 w-4 text-[#DF1827]" />
									)}
								</button>
							);
						})}
					</div>
				) : (
					<p className="mt-4 rounded-2xl border border-dashed border-zinc-200 py-6 text-center text-xs text-zinc-500">
						No matching city found for &ldquo;{cityQuery}&rdquo;.
					</p>
				)}
			</div>
		</div>
	);
}
