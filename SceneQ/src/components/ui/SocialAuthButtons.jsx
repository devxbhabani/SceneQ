import { useAuth as useClerkAuth, useClerk, useSignIn, useSignUp } from "@clerk/react";

function GoogleIcon() {
	return (
		<svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
			<path
				fill="#4285F4"
				d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
			/>
			<path
				fill="#34A853"
				d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
			/>
			<path
				fill="#FBBC05"
				d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
			/>
			<path
				fill="#EA4335"
				d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
			/>
		</svg>
	);
}

export function SocialAuthButtons({
	label = "Continue With Google",
	onError,
	onLoadingChange,
	onSuccess,
}) {
	const clerk = useClerk();
	const { isSignedIn } = useClerkAuth();
	const { signIn } = useSignIn();
	const { signUp } = useSignUp();

	const handleOAuth = async (strategy) => {
		onError?.("");

		if (isSignedIn || clerk.session) {
			onSuccess?.();
			return;
		}

		const width = 500;
		const height = 640;
		const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
		const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
		const popup = window.open(
			"about:blank",
			"sceneq_oauth_popup",
			`width=${width},height=${height},left=${left},top=${top},popup=yes`,
		);

		if (!popup) {
			onError?.("Popup blocked. Please allow popups for this site and try again.");
			return;
		}

		onLoadingChange?.(true);
		try {
			const { error } = await signIn.sso({
				popup,
				strategy,
				redirectUrl: "/",
				redirectCallbackUrl: "/sso-callback",
			});
			if (error) {
				onError?.(error.message);
				return;
			}

			// Reload client state so we don't read stale React closure snapshots
			await clerk.client?.fetch?.().catch(() => {});

			if (clerk.session) {
				onSuccess?.();
				return;
			}

			const liveSignIn = clerk.client?.signIn;
			const liveSignUp = clerk.client?.signUp;
			const noopNavigate = async () => {};

			if (liveSignIn?.status === "complete" && liveSignIn.createdSessionId) {
				await clerk.setActive({
					session: liveSignIn.createdSessionId,
					navigate: noopNavigate,
				});
				onSuccess?.();
				return;
			}

			if (liveSignIn?.firstFactorVerification?.status === "transferable") {
				const transferRes = await signUp.create({ transfer: true });
				if (transferRes?.error) {
					onError?.(transferRes.error.message);
					return;
				}
				const createdSessionId =
					clerk.client?.signUp?.createdSessionId || clerk.session?.id;
				if (createdSessionId) {
					await clerk.setActive({
						session: createdSessionId,
						navigate: noopNavigate,
					});
					onSuccess?.();
					return;
				}
			}

			if (liveSignUp?.status === "complete" && liveSignUp.createdSessionId) {
				await clerk.setActive({
					session: liveSignUp.createdSessionId,
					navigate: noopNavigate,
				});
				onSuccess?.();
				return;
			}

			if (liveSignUp?.status === "missing_requirements") {
				const missing = liveSignUp.missingFields?.join(", ") || "additional details";
				onError?.(`Account setup needs ${missing} in Clerk settings.`);
				return;
			}

			if (clerk.client?.sessions?.length) {
				await clerk.setActive({
					session: clerk.client.sessions[0].id,
					navigate: noopNavigate,
				});
				onSuccess?.();
				return;
			}

			onError?.("Google sign-in did not complete. Please try again.");
		} catch (error) {
			onError?.(error.message || "OAuth SignIn Failed");
		} finally {
			if (!popup.closed) popup.close();
			onLoadingChange?.(false);
		}
	};

	return (
		<button
			type="button"
			onClick={() => handleOAuth("oauth_google")}
			className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-xs transition hover:border-zinc-300 hover:bg-zinc-50 cursor-pointer"
		>
			<GoogleIcon />
			<span>{label}</span>
		</button>
	);
}
