import React, { useEffect, useState } from "react";
import { useAuth as useClerkAuth } from "@clerk/react";
import { Eye, EyeOff, Lock, Mail, Phone, User } from "lucide-react";
import { resendOtp, signupUser, verifyOtp } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";
import { BrandLogo, CloseIcon } from "../ui/Icons";
import { SocialAuthButtons } from "../ui/SocialAuthButtons";

export default function SignUp({
	onClose = () => {},
	onSwitchToLogin = () => {},
}) {
	const { handleLoginSuccess } = useAuth();
	const { isSignedIn } = useClerkAuth();

	const [step, setStep] = useState("form"); // "form" | "otp"
	const [showPassword, setShowPassword] = useState(false);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [phone, setPhone] = useState("");
	const [password, setPassword] = useState("");
	const [otp, setOtp] = useState("");
	const [loading, setLoading] = useState(false);
	const [oauthLoading, setOauthLoading] = useState(false);
	const [error, setError] = useState("");
	const [cooldown, setCooldown] = useState(0);

	useEffect(() => {
		if (isSignedIn) onClose();
	}, [isSignedIn, onClose]);

	useEffect(() => {
		if (cooldown <= 0) return;
		const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
		return () => clearTimeout(timer);
	}, [cooldown]);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setLoading(true);
		try {
			if (step === "form") {
				await signupUser({
					name,
					email,
					...(phone.trim() ? { phone: phone.trim() } : {}),
					password,
				});
				setCooldown(60);
				setStep("otp");
			} else {
				const data = await verifyOtp({
					identifier: email,
					purpose: "SIGNUP",
					otp,
				});
				handleLoginSuccess(data.user, data.accessToken);
				onClose();
			}
		} catch (err) {
			setError(err.message || "Something went wrong.");
		} finally {
			setLoading(false);
		}
	};

	const handleResend = async () => {
		if (cooldown > 0 || loading) return;
		setError("");
		try {
			await resendOtp({ identifier: email, purpose: "SIGNUP" });
			setCooldown(60);
		} catch (err) {
			setError(err.message || "Failed to resend OTP.");
		}
	};

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
			onClick={onClose}
		>
			<div
				className="no-scrollbar relative max-h-[92vh] w-full max-w-sm overflow-y-auto rounded-3xl border border-zinc-200 bg-white shadow-2xl"
				onClick={(e) => e.stopPropagation()}
			>
				{/* Header */}
				<div className="relative border-b border-zinc-100 bg-linear-to-r from-rose-50 via-white to-white px-5 pb-4 pt-5">
					<button
						type="button"
						onClick={onClose}
						aria-label="Close signup modal"
						className="absolute right-3.5 top-3.5 rounded-full p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
					>
						<CloseIcon className="h-4 w-4" />
					</button>

					<div className="flex items-center gap-2">
						<BrandLogo className="h-7 w-7" />
						<span className="font-display text-lg font-bold tracking-tight text-zinc-900">
							Scene<span className="text-[#DF1827]">Q</span>
						</span>
					</div>

					<h2 className="font-display mt-3 text-lg font-bold text-zinc-900">
						{oauthLoading
							? "Completing Google sign-in..."
							: step === "form"
								? "Create your account"
								: "Verify your email"}
					</h2>
					<p className="mt-0.5 text-[11px] text-zinc-500">
						{oauthLoading
							? "Finish signing in inside the Google popup window."
							: step === "form"
								? "Discover movies, concerts, comedy nights, and live shows near you."
								: `Enter the 6-digit OTP sent to ${email || "your email"}.`}
					</p>
				</div>

				<div className="p-5">
					{error && (
						<div className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] font-semibold text-[#DF1827]">
							{error}
						</div>
					)}

					{oauthLoading ? (
						<div className="flex flex-col items-center justify-center py-10 text-center">
							<div className="h-8 w-8 animate-spin rounded-full border-3 border-rose-200 border-t-[#DF1827]" />
							<p className="mt-3 text-xs font-semibold text-zinc-700">
								Completing Google sign-in...
							</p>
							<p className="mt-1 text-[11px] text-zinc-400">
								Waiting for Google confirmation
							</p>
						</div>
					) : step === "form" ? (
						<>
							{/* Clerk OAuth Section */}
							<SocialAuthButtons
								label="Sign up with Google"
								onError={setError}
								onLoadingChange={setOauthLoading}
								onSuccess={onClose}
							/>

							{/* Divider */}
							<div className="my-4 flex items-center gap-3">
								<div className="h-px flex-1 bg-zinc-200" />
								<span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
									or sign up with email
								</span>
								<div className="h-px flex-1 bg-zinc-200" />
							</div>

							{/* Manual Signup Form */}
							<form onSubmit={handleSubmit} className="space-y-3">
								<div>
									<label className="block text-[11px] font-semibold text-zinc-700">
										Full Name
									</label>
									<div className="relative mt-1">
										<User className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
										<input
											type="text"
											required
											value={name}
											onChange={(e) => setName(e.target.value)}
											placeholder="Bhabani Shankar"
											className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-xs text-zinc-900 placeholder-zinc-400 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
										/>
									</div>
								</div>

								<div>
									<label className="block text-[11px] font-semibold text-zinc-700">
										Email Address
									</label>
									<div className="relative mt-1">
										<Mail className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
										<input
											type="email"
											required
											value={email}
											onChange={(e) => setEmail(e.target.value)}
											placeholder="you@example.com"
											className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-xs text-zinc-900 placeholder-zinc-400 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
										/>
									</div>
								</div>

								<div>
									<label className="block text-[11px] font-semibold text-zinc-700">
										Phone Number{" "}
										<span className="font-normal text-zinc-400">
											(Optional)
										</span>
									</label>
									<div className="relative mt-1">
										<Phone className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
										<input
											type="tel"
											value={phone}
											onChange={(e) => setPhone(e.target.value)}
											placeholder="+919876543210"
											className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-xs text-zinc-900 placeholder-zinc-400 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
										/>
									</div>
								</div>

								<div>
									<label className="block text-[11px] font-semibold text-zinc-700">
										Password
									</label>
									<div className="relative mt-1">
										<Lock className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
										<input
											type={showPassword ? "text" : "password"}
											required
											minLength={8}
											value={password}
											onChange={(e) => setPassword(e.target.value)}
											placeholder="At least 8 characters"
											className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-9 text-xs text-zinc-900 placeholder-zinc-400 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
										/>
										<button
											type="button"
											onClick={() =>
												setShowPassword((prev) => !prev)
											}
											aria-label={
												showPassword
													? "Hide password"
													: "Show password"
											}
											className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
										>
											{showPassword ? (
												<EyeOff className="h-3.5 w-3.5" />
											) : (
												<Eye className="h-3.5 w-3.5" />
											)}
										</button>
									</div>
								</div>

								<button
									type="submit"
									disabled={loading}
									className="mt-1 w-full rounded-full bg-[#DF1827] py-2.5 text-xs font-bold text-white shadow-md shadow-[#DF1827]/25 transition hover:bg-[#c51422] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
								>
									{loading ? "Sending OTP..." : "Create Account"}
								</button>
							</form>
						</>
					) : (
						/* OTP Verification Step UI */
						<form onSubmit={handleSubmit} className="space-y-3.5">
							<div>
								<label className="block text-[11px] font-semibold text-zinc-700">
									6-Digit Verification Code
								</label>
								<input
									type="text"
									inputMode="numeric"
									maxLength={6}
									required
									value={otp}
									onChange={(e) =>
										setOtp(e.target.value.replace(/\D/g, ""))
									}
									placeholder="• • • • • •"
									className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-center font-mono text-base font-bold tracking-[0.45em] text-zinc-900 placeholder-zinc-400 transition focus:border-[#DF1827] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF1827]/15"
								/>
							</div>

							<button
								type="submit"
								disabled={loading || otp.length !== 6}
								className="w-full rounded-full bg-[#DF1827] py-2.5 text-xs font-bold text-white shadow-md shadow-[#DF1827]/25 transition hover:bg-[#c51422] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
							>
								{loading ? "Verifying..." : "Verify & Finish Sign Up"}
							</button>

							<div className="flex items-center justify-between pt-1 text-[11px]">
								<button
									type="button"
									onClick={() => {
										setError("");
										setStep("form");
									}}
									className="font-semibold text-zinc-500 hover:text-zinc-900 cursor-pointer"
								>
									← Edit details
								</button>
								<button
									type="button"
									onClick={handleResend}
									disabled={cooldown > 0 || loading}
									className="font-semibold text-[#DF1827] hover:underline disabled:cursor-not-allowed disabled:text-zinc-400 disabled:no-underline cursor-pointer"
								>
									{cooldown > 0
										? `Resend in ${cooldown}s`
										: "Resend OTP"}
								</button>
							</div>
						</form>
					)}

					{/* Footer Switch */}
					<p className="mt-5 border-t border-zinc-100 pt-3.5 text-center text-[11px] text-zinc-500">
						Already have an account?{" "}
						<button
							type="button"
							onClick={onSwitchToLogin}
							className="font-bold text-[#DF1827] hover:underline cursor-pointer"
						>
							Log in
						</button>
					</p>
				</div>
			</div>
		</div>
	);
}
