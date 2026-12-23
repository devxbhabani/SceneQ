import React from "react";

export function BrandLogo({ className = "h-8 w-8" }) {
	return (
		<svg
			viewBox="0 0 36 36"
			fill="none"
			className={className}
			aria-hidden="true"
		>
			<rect width="36" height="36" rx="10" fill="#DF1827" />
			<path
				d="M11 11.5C11 10.6716 11.6716 10 12.5 10H23.5C24.3284 10 25 10.6716 25 11.5V15.2C23.8954 15.2 23 16.0954 23 17.2C23 18.3046 23.8954 19.2 25 19.2V24.5C25 25.3284 24.3284 26 23.5 26H12.5C11.6716 26 11 25.3284 11 24.5V19.2C12.1046 19.2 13 18.3046 13 17.2C13 16.0954 12.1046 15.2 11 15.2V11.5Z"
				fill="white"
				fillOpacity="0.16"
			/>
			<circle cx="17.5" cy="17.5" r="5" stroke="white" strokeWidth="2.4" />
			<path
				d="M21 21L24.5 24.5"
				stroke="white"
				strokeWidth="2.4"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export function SearchIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<circle cx="11" cy="11" r="7" />
			<path d="m20 20-3.5-3.5" strokeLinecap="round" />
		</svg>
	);
}

export function MapPinIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
			<circle cx="12" cy="11" r="2.2" />
		</svg>
	);
}

export function ChevronDownIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export function ChevronRightIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export function ChevronLeftIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="m15 6-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}

export function StarIcon({ className = "w-3.5 h-3.5" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			className={className}
			aria-hidden="true"
		>
			<path d="m12 2.5 2.9 6.26 6.85.84-5.05 4.74 1.31 6.81L12 17.77l-6.01 3.38 1.31-6.81L2.25 9.6l6.85-.84L12 2.5Z" />
		</svg>
	);
}

export function TicketIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9Z" />
			<path d="M13 7v10" strokeDasharray="2 2" />
		</svg>
	);
}

export function CalendarIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<rect x="3" y="4" width="18" height="17" rx="2" />
			<path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
		</svg>
	);
}

export function SparklesIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path
				d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"
				strokeLinejoin="round"
			/>
			<path
				d="M19 3v3M20.5 4.5h-3M5 17v3M6.5 18.5h-3"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export function BellIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
			<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" strokeLinecap="round" />
		</svg>
	);
}

export function CloseIcon({ className = "w-5 h-5" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
		</svg>
	);
}

export function PlayIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			className={className}
			aria-hidden="true"
		>
			<path d="M7 5.5v13l11-6.5-11-6.5Z" />
		</svg>
	);
}

export function CheckIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.4"
			className={className}
			aria-hidden="true"
		>
			<path
				d="m5 12 5 5L20 7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function QrIcon({ className = "w-5 h-5" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			className={className}
			aria-hidden="true"
		>
			<rect x="3" y="3" width="7" height="7" rx="1" />
			<rect x="14" y="3" width="7" height="7" rx="1" />
			<rect x="3" y="14" width="7" height="7" rx="1" />
			<path
				d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"
				strokeLinecap="round"
			/>
		</svg>
	);
}

export function UserIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<circle cx="12" cy="8" r="4" />
			<path d="M4 20a8 8 0 0 1 16 0" strokeLinecap="round" />
		</svg>
	);
}

export function LogoutIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path
				d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="m16 17 5-5-5-5M21 12H9"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function LoginIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<path
				d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="m10 17 5-5-5-5M15 12H3"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

export function UserPlusIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<circle cx="9" cy="8" r="4" />
			<path d="M2 20a7 7 0 0 1 14 0" strokeLinecap="round" />
			<path d="M19 8v6M16 11h6" strokeLinecap="round" />
		</svg>
	);
}

export function LocateIcon({ className = "w-4 h-4" }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			className={className}
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="7" />
			<circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
			<path
				d="M12 2v3M12 19v3M2 12h3M19 12h3"
				strokeLinecap="round"
			/>
		</svg>
	);
}
