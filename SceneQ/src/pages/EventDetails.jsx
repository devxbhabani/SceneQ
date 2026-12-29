import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
	Bookmark,
	Check,
	ChevronDown,
	ChevronLeft,
	Clock,
	Info,
	MessageSquare,
	Share2,
	ShieldCheck,
	Sparkles,
	VolumeX,
} from "lucide-react";
import { fetchEventDetails, submitEventReview } from "../api/eventApi";
import BookingModal from "../components/modals/BookingModal";
import { useAuth } from "../context/AuthContext";
import { usePasses } from "../hooks/usePasses";
import {
	CalendarIcon,
	MapPinIcon,
	PlayIcon,
	StarIcon,
	TicketIcon,
} from "../components/ui/Icons";

const SAVED_SHOWS_KEY = "sceneq_saved_shows";
const GENERIC_CHARACTER_TAGS = new Set([
	"CAST",
	"CREW",
	"ARTIST",
	"COMEDIAN",
	"HOST",
]);
const ARTIST_TAGS = new Set(["ARTIST", "COMEDIAN", "HOST"]);
const ARTIST_ROLE_RE =
	/headliner|artist|singer|band|musician|dj|comedian|performer|host/i;
const CREW_ROLE_RE =
	/director|producer|writer|cinematograph|composer|music|editor|choreograph|crew|sound|lighting|visual|designer|manager/i;

function classifyPerson(person) {
	const explicitType = String(person.type || "").toUpperCase();
	if (ARTIST_TAGS.has(explicitType)) return "artist";
	if (explicitType === "CREW") return "crew";
	if (explicitType === "CAST") return "cast";

	const role = String(person.role || "");
	if (ARTIST_ROLE_RE.test(role)) return "artist";
	if (CREW_ROLE_RE.test(role)) return "crew";

	const charTag = String(person.character || "").toUpperCase();
	if (ARTIST_TAGS.has(charTag)) return "artist";
	if (charTag === "CREW") return "crew";

	return "cast";
}

function getInitials(name = "") {
	return name
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part.charAt(0).toUpperCase())
		.join("");
}

function PeopleSection({ title, people }) {
	if (!people.length) return null;

	return (
		<section>
			<div className="flex items-end justify-between">
				<h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
					{title}
				</h2>
				<span className="text-xs font-medium text-zinc-400">
					{people.length} featured
				</span>
			</div>

			<div className="mt-6 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-4 md:grid-cols-5">
				{people.map((person) => {
					const showCharacter =
						person.character &&
						!GENERIC_CHARACTER_TAGS.has(
							String(person.character).toUpperCase(),
						);
					const subtitle = showCharacter ? person.character : person.role;

					return (
						<div
							key={`${person.name}-${person.role}`}
							className="group flex flex-col items-center text-center"
							title={person.bio || undefined}
						>
							<div className="aspect-square w-full max-w-[128px] overflow-hidden rounded-full bg-rose-50 ring-1 ring-zinc-200/80 transition duration-300 group-hover:ring-[#DF1827]/40">
								{person.avatar ? (
									<img
										src={person.avatar}
										alt={person.name}
										className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
									/>
								) : (
									<div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-rose-50 to-rose-100/80 font-display text-2xl font-bold tracking-tight text-[#DF1827] sm:text-3xl">
										{getInitials(person.name)}
									</div>
								)}
							</div>

							<h3 className="mt-3 line-clamp-2 text-xs font-bold leading-snug text-zinc-900 sm:text-sm">
								{person.name}
							</h3>
							{subtitle && (
								<p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-zinc-500 sm:text-xs">
									{subtitle}
								</p>
							)}
						</div>
					);
				})}
			</div>
		</section>
	);
}

function EventDetailsSkeleton() {
	return (
		<div className="min-h-screen bg-white">
			<div className="relative h-[460px] w-full animate-pulse bg-[#141418]">
				<div className="mx-auto flex h-full max-w-7xl items-end gap-6 px-4 pb-10 sm:px-6 lg:px-8">
					<div className="h-44 w-30 shrink-0 rounded-2xl bg-white/10 sm:h-56 sm:w-40" />
					<div className="flex-1 space-y-3 pb-2">
						<div className="h-3 w-40 rounded-full bg-white/10" />
						<div className="h-9 w-2/3 rounded-lg bg-white/10" />
						<div className="mt-4 flex gap-6">
							<div className="h-8 w-24 rounded bg-white/10" />
							<div className="h-8 w-24 rounded bg-white/10" />
							<div className="h-8 w-24 rounded bg-white/10" />
						</div>
					</div>
					<div className="hidden w-52 space-y-2.5 pb-2 sm:block">
						<div className="h-11 w-full rounded-full bg-white/10" />
						<div className="h-11 w-full rounded-full bg-white/10" />
					</div>
				</div>
			</div>
			<div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
				<div className="space-y-4 lg:col-span-8">
					<div className="h-7 w-36 rounded-lg bg-zinc-200/70" />
					<div className="h-4 w-full rounded bg-zinc-200/70" />
					<div className="h-4 w-5/6 rounded bg-zinc-200/70" />
				</div>
				<div className="h-56 rounded-2xl bg-zinc-100 lg:col-span-4" />
			</div>
		</div>
	);
}

function EventDetails({ onOpenAuth }) {
	const { id } = useParams();
	const { user, token } = useAuth();
	const { addPass } = usePasses();

	const [page, setPage] = useState(1);
	const requestKey = `${id}:${page}`;
	const [result, setResult] = useState({ key: "", data: null, error: "" });
	const [bookingOpen, setBookingOpen] = useState(false);
	const [copied, setCopied] = useState(false);
	const [openFaq, setOpenFaq] = useState(0);

	const [savedIds, setSavedIds] = useState(() => {
		try {
			return JSON.parse(localStorage.getItem(SAVED_SHOWS_KEY) || "[]");
		} catch {
			return [];
		}
	});

	const loading = result.key !== requestKey;
	const data = loading ? null : result.data;
	const error = loading ? "" : result.error;
	const isSaved = savedIds.includes(id);

	// Review form states
	const [rating, setRating] = useState(5);
	const [title, setTitle] = useState("");
	const [comment, setComment] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [reviewError, setReviewError] = useState("");

	useEffect(() => {
		let cancelled = false;

		(async () => {
			try {
				const res = await fetchEventDetails(id, { page, limit: 10 });
				if (!cancelled) {
					setResult({ key: requestKey, data: res, error: "" });
				}
			} catch (err) {
				if (!cancelled) {
					setResult({ key: requestKey, data: null, error: err.message });
				}
			}
		})();

		return () => {
			cancelled = true;
		};
	}, [id, page, requestKey]);

	const toggleSave = () => {
		setSavedIds((prev) => {
			const next = prev.includes(id)
				? prev.filter((item) => item !== id)
				: [...prev, id];
			try {
				localStorage.setItem(SAVED_SHOWS_KEY, JSON.stringify(next));
			} catch {
				// Ignore storage quota or private-mode errors
			}
			return next;
		});
	};

	const handleShare = async () => {
		const url = window.location.href;
		try {
			if (navigator.share) {
				await navigator.share({
					title: data?.show?.title || "SceneQ",
					url,
				});
				return;
			}
			await navigator.clipboard.writeText(url);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			// User cancelled share dialog
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!token) {
			onOpenAuth?.("login");
			return;
		}
		setReviewError("");
		setSubmitting(true);
		try {
			await submitEventReview(id, { rating, title, comment }, token);
			const refreshed = await fetchEventDetails(id, { page: 1, limit: 10 });
			setResult({ key: `${id}:1`, data: refreshed, error: "" });
			setPage(1);
			setTitle("");
			setComment("");
		} catch (err) {
			setReviewError(err.message);
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return <EventDetailsSkeleton />;
	}

	if (error || !data) {
		return (
			<div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
				<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-[#DF1827]">
					<Info className="h-6 w-6" />
				</div>
				<h1 className="font-display mt-4 text-xl font-bold text-zinc-900">
					{error || "Event not found"}
				</h1>
				<p className="mt-1.5 text-sm text-zinc-500">
					We couldn&apos;t load details for this show right now.
				</p>
				<Link
					to="/"
					className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#DF1827] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#c51422]"
				>
					<ChevronLeft className="h-3.5 w-3.5" />
					Back to Home
				</Link>
			</div>
		);
	}

	const { show, details = {}, reviews = [], pagination } = data;
	const totalPages = Math.max(
		1,
		Math.ceil((pagination?.total || 0) / (pagination?.limit || 10)),
	);

	const castAndCrew = details.castAndCrew || [];
	const artists = [];
	const castMembers = [];
	const crewMembers = [];

	for (const person of castAndCrew) {
		const group = classifyPerson(person);
		if (group === "artist") artists.push(person);
		else if (group === "crew") crewMembers.push(person);
		else castMembers.push(person);
	}

	const director = castAndCrew.find((p) => /director/i.test(p.role || ""));
	const leadTalent = artists[0] || castMembers[0];

	const topMetaLine = [show.format, show.dateText, show.duration]
		.filter(Boolean)
		.join(" • ");

	const heroMeta = [
		director
			? { label: "DIRECTED BY", value: director.name }
			: leadTalent
				? { label: leadTalent.role.toUpperCase(), value: leadTalent.name }
				: show.venue
					? { label: "VENUE", value: show.venue }
					: null,
		show.genre ? { label: "GENRE", value: show.genre } : null,
		show.language ? { label: "LANGUAGE", value: show.language } : null,
		show.ageRating ? { label: "AGE RATING", value: show.ageRating } : null,
	].filter(Boolean);

	const extraMetadata = Object.entries(details.metadata || {}).filter(
		([, value]) => value !== null && value !== undefined && value !== "",
	);

	const ratingCount = details.ratingSummary?.count || 0;
	const hasCommunityRating = ratingCount > 0;
	const displayScore = hasCommunityRating
		? `${details.ratingSummary.average}`
		: `${show.rating}`;
	const displayScale = hasCommunityRating ? "/5" : "/10";

	return (
		<div className="min-h-screen bg-white">
			{/* Full-bleed cinematic hero */}
			<section className="relative w-full overflow-hidden bg-[#111114] text-white">
				{/* Backdrop layer */}
				<div className="absolute inset-0">
					<img
						src={details.bannerImage || show.image}
						alt={show.title}
						className="h-full w-full object-cover object-center opacity-70"
					/>
					{/* Soft cinematic gradients */}
					<div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-[#111114]" />
					<div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/70 to-transparent" />
					<div className="absolute inset-0 bg-gradient-to-r from-[#111114]/65 via-transparent to-[#111114]/35" />
				</div>

				{/* Top bar controls */}
				<div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 pt-5 sm:px-6 lg:px-8">
					<Link
						to="/"
						className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md transition hover:bg-black/55 hover:text-white"
					>
						<ChevronLeft className="h-3.5 w-3.5" />
						Back
					</Link>

					<div className="flex items-center gap-2">
						{details.trailerUrl && (
							<a
								href={details.trailerUrl}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md transition hover:bg-black/55"
								aria-label="Preview trailer muted"
							>
								<VolumeX className="h-3.5 w-3.5" />
								<span className="hidden sm:inline">Trailer</span>
							</a>
						)}
						<button
							type="button"
							onClick={handleShare}
							className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/35 text-white/90 backdrop-blur-md transition hover:bg-black/55 hover:text-white"
							aria-label="Share event"
							title={copied ? "Link copied!" : "Share event"}
						>
							{copied ? (
								<Check className="h-3.5 w-3.5 text-emerald-400" />
							) : (
								<Share2 className="h-3.5 w-3.5" />
							)}
						</button>
					</div>
				</div>

				{/* Optional centered trailer trigger */}
				<div className="relative z-10 flex h-28 items-center justify-center sm:h-40 lg:h-48">
					{details.trailerUrl && (
						<a
							href={details.trailerUrl}
							target="_blank"
							rel="noreferrer"
							className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#DF1827] hover:border-[#DF1827]"
							aria-label="Watch trailer"
						>
							<PlayIcon className="ml-0.5 h-5 w-5" />
						</a>
					)}
				</div>

				{/* Foreground hero info row */}
				<div className="relative z-10 mx-auto max-w-7xl px-4 pb-9 sm:px-6 sm:pb-11 lg:px-8">
					<div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
						{/* Left: Vertical poster + Title & metadata */}
						<div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-end sm:gap-7">
							<div className="w-28 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-zinc-900 shadow-[0_24px_55px_rgba(0,0,0,0.65)] sm:w-36 md:w-44">
								<img
									src={show.image}
									alt={show.title}
									className="aspect-[2/3] w-full object-cover"
								/>
							</div>

							<div className="min-w-0 pb-1">
								<div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-300">
									<span>{topMetaLine}</span>
									<span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
										<StarIcon className="h-3 w-3 text-amber-400" />
										{displayScore}
										<span className="text-zinc-400">
											{displayScale}
										</span>
									</span>
								</div>

								<h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
									{show.title}
								</h1>

								{details.tagline && (
									<p className="mt-2 max-w-xl text-xs text-zinc-300/90 sm:text-sm">
										{details.tagline}
									</p>
								)}

								{/* Structured metadata columns */}
								{heroMeta.length > 0 && (
									<dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
										{heroMeta.map((item) => (
											<div key={item.label} className="min-w-0">
												<dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
													{item.label}
												</dt>
												<dd className="mt-0.5 truncate text-xs font-semibold text-white sm:text-sm">
													{item.value}
												</dd>
											</div>
										))}
									</dl>
								)}
							</div>
						</div>

						{/* Right: Stacked pill CTAs */}
						<div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-52">
							<button
								type="button"
								onClick={() => setBookingOpen(true)}
								className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#DF1827] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#DF1827]/25 transition hover:bg-[#c51422] sm:text-sm"
							>
								<TicketIcon className="h-4 w-4" />
								Book • ₹{show.price.toLocaleString("en-IN")}+
							</button>

							<button
								type="button"
								onClick={toggleSave}
								className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold backdrop-blur-md transition sm:text-sm ${
									isSaved
										? "border-rose-400/50 bg-[#DF1827]/20 text-rose-100 hover:bg-[#DF1827]/30"
										: "border-white/20 bg-white/10 text-white hover:bg-white/18"
								}`}
							>
								{isSaved ? (
									<>
										<Check className="h-4 w-4" />
										Saved
									</>
								) : (
									<>
										<Bookmark className="h-4 w-4" />
										Save to Watchlist
									</>
								)}
							</button>
						</div>
					</div>
				</div>
			</section>

			{/* Main content area */}
			<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
				<div className="grid gap-10 lg:grid-cols-12">
					{/* Left column: Overview, Cast, Reviews */}
					<div className="space-y-12 lg:col-span-8">
						{/* Overview */}
						<section>
							<h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
								Overview
							</h2>
							<p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-600 sm:text-[15px]">
								{details.synopsis || show.description}
							</p>

							{details.highlights?.length > 0 && (
								<div className="mt-5 flex flex-wrap gap-2">
									{details.highlights.map((item) => (
										<span
											key={item}
											className="inline-flex items-center gap-1.5 rounded-full border border-rose-100 bg-rose-50/80 px-3.5 py-1.5 text-xs font-semibold text-[#DF1827]"
										>
											<Sparkles className="h-3.5 w-3.5" />
											{item}
										</span>
									))}
								</div>
							)}
						</section>

						{/* Artists (exclusive when present) or separate Cast & Crew sections */}
						{artists.length > 0 ? (
							<PeopleSection title="Artists" people={artists} />
						) : (
							<>
								<PeopleSection title="Cast" people={castMembers} />
								<PeopleSection title="Crew" people={crewMembers} />
							</>
						)}

						{/* Reviews */}
						<section id="reviews" className="scroll-mt-24">
							<div className="flex flex-wrap items-center justify-between gap-3">
								<div>
									<h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900">
										Reviews
									</h2>
									<p className="mt-0.5 text-xs text-zinc-500">
										{hasCommunityRating
											? `${ratingCount} verified audience ${ratingCount === 1 ? "review" : "reviews"}`
											: "Be the first to share your experience"}
									</p>
								</div>

								<div className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-3.5 py-2">
									<StarIcon className="h-4 w-4 text-amber-400" />
									<span className="font-display text-base font-bold text-zinc-900">
										{displayScore}
									</span>
									<span className="text-xs font-medium text-zinc-400">
										{displayScale}
									</span>
								</div>
							</div>

							{user ? (
								<form
									onSubmit={handleSubmit}
									className="mt-5 space-y-3.5 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5"
								>
									{reviewError && (
										<p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-[#DF1827]">
											{reviewError}
										</p>
									)}

									<div className="flex flex-wrap items-center gap-2">
										<span className="text-xs font-semibold text-zinc-700">
											Your rating
										</span>
										<div className="flex items-center gap-1">
											{[1, 2, 3, 4, 5].map((star) => (
												<button
													key={star}
													type="button"
													onClick={() => setRating(star)}
													className="cursor-pointer rounded-md p-0.5 transition hover:scale-110"
													aria-label={`Rate ${star} out of 5 stars`}
												>
													<StarIcon
														className={`h-5 w-5 ${
															star <= rating
																? "text-[#DF1827]"
																: "text-zinc-300"
														}`}
													/>
												</button>
											))}
										</div>
										<span className="text-xs font-bold text-zinc-500">
											{rating}/5
										</span>
									</div>

									<input
										type="text"
										value={title}
										onChange={(e) => setTitle(e.target.value)}
										placeholder="Short headline (optional)"
										className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#DF1827] focus:outline-none focus:ring-2 focus:ring-rose-100"
									/>

									<textarea
										required
										rows={3}
										minLength={3}
										value={comment}
										onChange={(e) => setComment(e.target.value)}
										placeholder="Share your thoughts on the show, venue, or performance..."
										className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#DF1827] focus:outline-none focus:ring-2 focus:ring-rose-100"
									/>

									<div className="flex justify-end">
										<button
											type="submit"
											disabled={submitting}
											className="cursor-pointer rounded-full bg-[#DF1827] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#c51422] disabled:cursor-not-allowed disabled:opacity-60"
										>
											{submitting ? "Posting..." : "Post Review"}
										</button>
									</div>
								</form>
							) : (
								<div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-zinc-50/70 px-5 py-4">
									<div className="flex items-center gap-3">
										<div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-50 text-[#DF1827]">
											<MessageSquare className="h-4 w-4" />
										</div>
										<p className="text-xs font-medium text-zinc-600 sm:text-sm">
											Attended this event? Sign in to leave a review.
										</p>
									</div>
									<button
										type="button"
										onClick={() => onOpenAuth?.("login")}
										className="cursor-pointer rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-[#DF1827] transition hover:bg-rose-50"
									>
										Log in to review
									</button>
								</div>
							)}

							{reviews.length > 0 ? (
								<div className="mt-5 space-y-3">
									{reviews.map((r) => (
										<article
											key={r._id}
											className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs"
										>
											<div className="flex items-start justify-between gap-3">
												<div className="flex items-center gap-2.5">
													<div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 text-xs font-bold text-zinc-700">
														{(r.userName || "U")
															.charAt(0)
															.toUpperCase()}
													</div>
													<div>
														<p className="text-sm font-bold text-zinc-900">
															{r.userName}
														</p>
														{r.createdAt && (
															<p className="text-[11px] text-zinc-400">
																{new Date(
																	r.createdAt,
																).toLocaleDateString("en-IN", {
																	day: "numeric",
																	month: "short",
																	year: "numeric",
																})}
															</p>
														)}
													</div>
												</div>
												<div className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-[#DF1827]">
													<StarIcon className="h-3 w-3" />
													{r.rating}/5
												</div>
											</div>

											{r.title && (
												<h4 className="mt-3 text-sm font-bold text-zinc-900">
													{r.title}
												</h4>
											)}
											<p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
												{r.comment}
											</p>
										</article>
									))}
								</div>
							) : (
								<div className="mt-5 rounded-2xl border border-dashed border-zinc-200 py-10 text-center">
									<p className="text-sm font-medium text-zinc-500">
										No reviews yet.
									</p>
								</div>
							)}

							{totalPages > 1 && (
								<div className="mt-6 flex items-center justify-center gap-3 text-xs">
									<button
										type="button"
										disabled={page <= 1}
										onClick={() => setPage((p) => p - 1)}
										className="cursor-pointer rounded-full border border-zinc-200 px-4 py-1.5 font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
									>
										Prev
									</button>
									<span className="font-medium text-zinc-500">
										Page {page} of {totalPages}
									</span>
									<button
										type="button"
										disabled={page >= totalPages}
										onClick={() => setPage((p) => p + 1)}
										className="cursor-pointer rounded-full border border-zinc-200 px-4 py-1.5 font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-40"
									>
										Next
									</button>
								</div>
							)}
						</section>
					</div>

					{/* Right sticky sidebar card (mirrors screenshot's bottom-right panel) */}
					<aside className="space-y-5 lg:col-span-4">
						<div className="sticky top-24 space-y-5">
							<div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-6 shadow-xs">
								<h3 className="font-display text-base font-bold text-zinc-900">
									Event Details
								</h3>

								<ul className="mt-4 space-y-3.5 text-sm">
									<li className="flex items-start gap-3">
										<CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#DF1827]" />
										<div>
											<p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
												Date
											</p>
											<p className="font-semibold text-zinc-900">
												{show.dateText}
											</p>
										</div>
									</li>

									<li className="flex items-start gap-3">
										<MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#DF1827]" />
										<div>
											<p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
												Venue
											</p>
											<p className="font-semibold text-zinc-900">
												{show.venue}
											</p>
										</div>
									</li>

									<li className="flex items-start gap-3">
										<Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#DF1827]" />
										<div>
											<p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
												Duration &amp; Format
											</p>
											<p className="font-semibold text-zinc-900">
												{show.duration} • {show.format}
											</p>
										</div>
									</li>

									{extraMetadata.map(([key, value]) => (
										<li key={key} className="flex items-start gap-3">
											<Info className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
											<div>
												<p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
													{key.replace(/([A-Z])/g, " $1").trim()}
												</p>
												<p className="font-semibold text-zinc-900">
													{String(value)}
												</p>
											</div>
										</li>
									))}
								</ul>

								<div className="mt-6 border-t border-zinc-200 pt-5">
									<div className="flex items-baseline justify-between">
										<span className="text-xs font-medium text-zinc-500">
											Tickets starting at
										</span>
										<span className="font-display text-xl font-bold text-zinc-900">
											₹{show.price.toLocaleString("en-IN")}
										</span>
									</div>

									<button
										type="button"
										onClick={() => setBookingOpen(true)}
										className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#DF1827] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#c51422]"
									>
										<TicketIcon className="h-4 w-4" />
										Book Now
									</button>

									<a
										href="#reviews"
										className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-100"
									>
										<MessageSquare className="h-3.5 w-3.5" />
										Jump to Reviews ({ratingCount})
									</a>
								</div>
							</div>

							{/* Terms & FAQs */}
							{(details.terms?.length > 0 ||
								details.faqs?.length > 0) && (
								<div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
									{details.terms?.length > 0 && (
										<div>
											<h3 className="flex items-center gap-1.5 text-sm font-bold text-zinc-900">
												<ShieldCheck className="h-4 w-4 text-[#DF1827]" />
												Things to Know
											</h3>
											<ul className="mt-3 space-y-2 text-xs leading-relaxed text-zinc-600">
												{details.terms.map((term) => (
													<li key={term} className="flex gap-2">
														<span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
														<span>{term}</span>
													</li>
												))}
											</ul>
										</div>
									)}

									{details.faqs?.length > 0 && (
										<div
											className={
												details.terms?.length > 0
													? "mt-5 border-t border-zinc-100 pt-5"
													: ""
											}
										>
											<h3 className="text-sm font-bold text-zinc-900">
												FAQs
											</h3>
											<div className="mt-3 space-y-2">
												{details.faqs.map((faq, idx) => {
													const isOpen = openFaq === idx;
													return (
														<div
															key={faq.question}
															className="rounded-xl border border-zinc-100 bg-zinc-50/70"
														>
															<button
																type="button"
																onClick={() =>
																	setOpenFaq(isOpen ? -1 : idx)
																}
																className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-zinc-800"
															>
																<span>{faq.question}</span>
																<ChevronDown
																	className={`h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform ${
																		isOpen ? "rotate-180" : ""
																	}`}
																/>
															</button>
															{isOpen && (
																<p className="px-3.5 pb-3 text-xs leading-relaxed text-zinc-600">
																	{faq.answer}
																</p>
															)}
														</div>
													);
												})}
											</div>
										</div>
									)}
								</div>
							)}
						</div>
					</aside>
				</div>
			</main>

			{bookingOpen && (
				<BookingModal
					show={show}
					onClose={() => setBookingOpen(false)}
					onConfirmBooking={addPass}
				/>
			)}
		</div>
	);
}

export default EventDetails;
