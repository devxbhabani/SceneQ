import React from "react";
import { Link, useParams } from "react-router-dom";
import { fetchEventDetails, submitEventReview } from "../api/eventApi";
import BookingModal from "../components/modals/BookingModal";
import { useAuth } from "../context/AuthContext";
import { usePasses } from "../hooks/usePasses";
import {
	StarIcon,
	CalendarIcon,
	MapPinIcon,
	TicketIcon,
} from "../components/ui/Icons";
import { useState } from "react";
import { useEffect } from "react";

function EventDetails({ onOpenAuth }) {
	const { id } = useParams();
	const { user, token } = useAuth();
	const { addPass } = usePasses();

	const [page, setPage] = useState(1);
	const requestKey = `${id}:${page}`;
	const [result, setResult] = useState({ key: "", data: null, error: "" });
	const [bookingOpen, setBookingOpen] = useState(false);

	const loading = result.key !== requestKey;
	const data = loading ? null : result.data;
	const error = loading ? "" : result.error;

	//Review from states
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
				if (!cancelled)
					setResult({ key: requestKey, data: res, error: "" });
			} catch (err) {
				if (!cancelled)
					setResult({ key: requestKey, data: null, error: err.message });
			}
		})();

		return () => {
			cancelled = true;
		};
	}, [id, page, requestKey]);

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
		} catch (error) {
			setReviewError(error.message);
		} finally {
			setSubmitting(false);
		}
	};

	if (loading) {
		return (
			<div className="flex min-h-[60vh] items-center justify-center">
				<div className="h-8 w-8 animate-spin rounded-full border-3 border-rose-200 border-t-[#DF1827]"></div>
			</div>
		);
	}

	if (error || !data) {
		return (
			<div className="mx-auto max-w-3xl px-4 py-16 text-center">
				<p className="text-sm font-semibold text-[#DF1827]">
					{error || "Event not Found."}
				</p>
				<Link
					to="/"
					className="mt-4 inline-block rounded-full bg-[#DF1827] px-5 py-2 text-xs font-bold text-white"
				>
					Back to Home
				</Link>
			</div>
		);
	}

	const { show, details, reviews, pagination } = data;
	const totalPages = Math.max(
		1,
		Math.ceil((pagination?.total || 0) / (pagination?.limit || 10)),
	);

	return (
		<main className="mx-auto max-w-6xl px-4 py-8 smpx6 lg:px-8">
			{/* hero banner */}
			<section className="relative overflow-hidden rounded-3xl border border-zinc-900 text-white shadow-xl">
				<img
					src={details.bannerImage || show.image}
					alt={show.title}
					className="h-72 w-full object-cover opacity-55 sm:h-80"
				/>
				<div className="absolute inset-0 bg-linear-to-t from-black/90 via-black-40 to-transparent"></div>
				<div className="absolute inset-x-0 bottom-0 dlex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
					<div>
						<span className="rounded-full bg-[#DF1827] px-3 py-1 text-[11px] font-bold uppercase">
							{show.format}
						</span>
						<h1 className="font-display mt-2 text-2xl font-bold sm:text-4xl">
							{show.title}
						</h1>
						{details.tagline && (
							<p className="mt-1 text-xs text-rose-100">
								{details.tagline}
							</p>
						)}
						<div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-200">
							<span className="inline-flex items-center gap-1">
								<StarIcon className="h-3.5 w-3.5 text-amber-400" />
								{details.ratingSummary?.count
									? `${details.ratingSummary.average}/5 (${details.ratingSummary.count})`
									: `${show.rating}/10`}
							</span>
							<span className="inline-flex items-center gap-1">
								<CalendarIcon className="h-3.5 w-3.5 text-[#ff6b76]" />
								{show.dateText}
							</span>
							<span className="inline-flex items-center gap-1">
								<MapPinIcon className="h-3.5 w-3.5 text-[#ff6b76" />
								{show.venue}
							</span>
						</div>
					</div>
					<button
						type="buttom"
						onClick={() => setBookingOpen(true)}
						className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DF1827] px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#c51422] cursor-pointer"
					>
						<TicketIcon className="h-4 w-4" />
						Book • ₹{show.price.toLocaleString("en-IN")}+
					</button>
				</div>
			</section>

			{/* about & highlights */}
			<section className="mt-8">
				<h2 className="font-display text-lg font-bold text-zinc-900">
					About
				</h2>
				<p className="mt-2 text-sm leading-relaxed text-zinc-600">
					{details.synopsis || show.description}
				</p>
				{details.highlights?.length > 0 && (
					<div className="mt-4 flex flec-wrap gap-2">
						{details.highlights.map((h) => (
							<span
								key={h}
								className="rounded-full border border-rose-50 px-3 py-1 text-xs font-semibold text-[#DF1827]"
							>
								{h}
							</span>
						))}
					</div>
				)}
			</section>

			{/* cast / crew/ artist */}
			{details.castAndCrew?.length > 0 && (
				<section className="mt-10">
					<h2 className="font-display text-lg font-bold text-zinc-900">
						Cast, Crew &amp; Artists
					</h2>
					<div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
						{details.castAndCrew.map((person) => (
							<div
								key={`${person.name}-${person.role}`}
								className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs"
							>
								<div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-sm font-bold text-[#DF1827]">
									{person.avatar ? (
										<img
											src={person.avatar}
											alt={person.name}
											className="h-12 w-12 rounded-full object-cover"
										/>
									) : (
										person.name.charAt(0)
									)}
								</div>
								<h3 className="mt-2.5 text-xs font-bold text-zinc-900">
									{person.name}
								</h3>
								<p className="text-[11px] font-medium text-[#DF1827]">
									{person.role}
								</p>
								{person.character && (
									<p className="text-[11px] text-zinc-500">
										as {person.character}
									</p>
								)}
							</div>
						))}
					</div>
				</section>
			)}

			{/* review section */}
			<section className="mt-10">
				<h2 className="font-display text-lg font-bold text-zinc-900">
					Reviews ({details.ratingSummary?.count || 0})
				</h2>

				{user ? (
					<form
						onSubmit={handleSubmit}
						className="mt-4 space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4"
					>
						{reviewError && (
							<p className="text-xs font-semibold text-[#DF1827]">
								{reviewError}
							</p>
						)}
						<div className="flex items-center gap-2">
							<span className="text-xs font-semibold text-zinc-700">
								Rating:
							</span>
							{[1, 2, 3, 4, 5].map((star) => (
								<button
									key={star}
									type="button"
									onClick={() => setRating(star)}
									className={`cursor-pointer text-lg ${star <= rating ? "text-[#DF1827]" : "text-zinc-300"}`}
								>
									*
								</button>
							))}
						</div>
						<input
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="Short headline (optional"
							className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#DF1827] focus:outline-none"
						/>
						<textarea
							required
							rows={3}
							minLength={3}
							value={comment}
							onChange={(e) => setComment(e.target.value)}
							placeholder="Share your experience..."
							className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-[#DF1827] focus:outline-none"
						/>
						<button
							type="submit"
							disabled={submitting}
							className="rounded-full bg-[#DF1827] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#c51422] disabled:opacity-60 cursor-pointer"
						>
							{submitting ? "Posting..." : "Post Review"}
						</button>
					</form>
				) : (
					<button
						type="button"
						onClick={() => onOpenAuth?.("login")}
						className="mt-3 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-[#DF1827] cursor-pointer"
					>
						Log in to write a review
					</button>
				)}

				<div className="mt-4 space-y-3">
					{reviews.map((r) => (
						<article
							key={r._id}
							className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs"
						>
							<div className="flex items-center justify-between">
								<span className="text-xs font-bold text-zinc-900">
									{r.userName}
								</span>
								<span className="text-xs font-bold text-[#dF1827]">
									{r.rating}
								</span>
							</div>
							{r.title && (
								<h4 className="mt-1 text-xs font-bold text-zinc-800">
									{r.title}
								</h4>
							)}
							<p className="mt-1 text-xs text-zinc-600">{r.comment}</p>
						</article>
					))}
				</div>

				{totalPages > 1 && (
					<div className="mt-4 flex items-center justify-center gap-3 text-xs ">
						<button
							type="button"
							disabled={page <= 1}
							onClick={() => setPage((p) => p - 1)}
							className="rounded-full border border-zinc-200 px-3 py-1 disabled:opacity-40 cursor-pointer"
						>
							Prev
						</button>
						<span className="text-zinc-500">
							Page {page} of {totalPages}
						</span>
						<button
							type="button"
							disabled={page >= totalPages}
							onClick={() => setPage((p) => p + 1)}
							className="rounded-full border border-zinc-200 px-3 py-1 disabled:opacity-40 cursor-pointer"
						>
							Next
						</button>
					</div>
				)}
			</section>

			{bookingOpen && (
				<BookingModal
					show={show}
					onClose={() => setBookingOpen(false)}
					onConfirmBooking={addPass}
				/>
			)}
		</main>
	);
}

export default EventDetails;
