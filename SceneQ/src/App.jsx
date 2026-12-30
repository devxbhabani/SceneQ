import React, { useEffect, useState } from "react";
import "./App.css";
import {
	BrowserRouter as Router,
	Route,
	Routes,
	useNavigate,
} from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import CityModal from "./components/modals/CityModal";
import ListShowModal from "./components/modals/ListShowModal";
import PassesModal from "./components/modals/PassesModal";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CityProvider } from "./context/CityContext";
import { PassesProvider } from "./context/PassesContext";
import {
	// SHOWS,
	CATEGORIES,
	CURATED_COLLECTIONS,
	HERO_SPOTLIGHTS,
	QUICK_FILTERS,
	UPCOMING_DROPS,
} from "../src/data/shows";
import { useCity } from "./hooks/useCity";
import { usePasses } from "./hooks/usePasses";
import { useShowsFilter } from "./hooks/useShowsFilter";
import Home from "./pages/Home";
// import PreviousHome from "./pages/PreviousHome";
import Footer from "./components/layout/Footer";
import {
	AuthenticateWithRedirectCallback,
	useAuth as useClerkAuth,
} from "@clerk/react";
import LogIn from "./components/modals/Login";
import SignUp from "./components/modals/SignUp";
import { syncOAuthUser } from "./api/authApi";
import { fetchCatalogMeta, fetchShows } from "./api/showsApi";
import EventDetails from "./pages/EventDetails";

function SSOCallbackHandler() {
	const navigate = useNavigate();
	const { isLoaded, isSignedIn } = useClerkAuth();

	useEffect(() => {
		if (!isLoaded || !isSignedIn || window.opener) return;
		navigate("/", { replace: true });
	}, [isLoaded, isSignedIn, navigate]);

	return (
		<div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
			<div className="h-8 w-8 animate-spin rounded-full border-3 border-rose-200 border-t-[#DF1827]" />
			<p className="mt-3 text-xs font-semibold text-zinc-600">
				Completing Google sign-in...
			</p>
			<AuthenticateWithRedirectCallback
				signInFallbackRedirectUrl="/"
				signUpFallbackRedirectUrl="/"
			/>
		</div>
	);
}

function AppShell() {
	const [catalogMeta, setCatalogMeta] = useState({
		categories: CATEGORIES,
		curatedCollections: CURATED_COLLECTIONS,
		heroSpotlights: HERO_SPOTLIGHTS,
		quickFilters: QUICK_FILTERS,
		upcomingDrops: UPCOMING_DROPS,
	});
	const { isSignedIn, getToken } = useClerkAuth();
	const { user, handleLoginSuccess } = useAuth();
	const [shows, setShows] = useState([]);
	const [showsLoading, setShowsLoading] = useState(true);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			try {
				const data = await fetchShows();
				if (!cancelled) setShows(data);
			} finally {
				if (!cancelled) setShowsLoading(false);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	useEffect(() => {
		if (
			window.opener &&
			window.name === "sceneq_oauth_popup" &&
			window.location.pathname === "/"
		) {
			window.close();
		}
	}, []);

	useEffect(() => {
		let cancelled = false;
		(async () => {
			const meta = await fetchCatalogMeta();
			if (!cancelled) setCatalogMeta(meta);
		})();
		return () => {
			cancelled = true;
		};
	}, []);

	const { cities, selectedCity, setSelectedCity } = useCity();
	// const navigate = useNavigate();
	const { passes } = usePasses();
	const {
		activeCategory,
		setActiveCategory,
		quickFilter,
		setQuickFilter,
		searchQuery,
		setSearchQuery,
		filteredShows,
		resetFilters,
	} = useShowsFilter(shows, selectedCity.id);

	const [cityModalOpen, setCityModalOpen] = useState(false);
	const [passesModalOpen, setPassesModalOpen] = useState(false);
	const [listShowModalOpen, setListShowModalOpen] = useState(false);
	const [authModal, setAuthModal] = useState(null);

	useEffect(() => {
		if (!isSignedIn || user) return;
		let cancelled = false;
		(async () => {
			try {
				const clerkToken = await getToken();
				if (!clerkToken || cancelled) return;
				const data = await syncOAuthUser(clerkToken);
				if (!cancelled) handleLoginSuccess(data.user, data.accessToken);
			} catch (error) {
				console.error("OAuth sync failed.", error);
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [isSignedIn, user, getToken, handleLoginSuccess]);

	return (
		<>
			<Navbar
				selectedCity={selectedCity}
				onOpenCityModal={() => setCityModalOpen(true)}
				searchQuery={searchQuery}
				onSearchChange={setSearchQuery}
				searchResults={filteredShows}
				activeCategory={activeCategory}
				onSelectCategory={setActiveCategory}
				passesCount={passes.length}
				onOpenPasses={() => setPassesModalOpen(true)}
				onOpenListShow={() => setListShowModalOpen(true)}
				onOpenAuth={(mode) => setAuthModal(mode)}
			/>

			<Routes>
				<Route
					exact
					path="/"
					element={
						<Home
							shows={shows}
							catalogMeta={catalogMeta}
							showsLoading={showsLoading}
							activeCategory={activeCategory}
							setActiveCategory={setActiveCategory}
							quickFilter={quickFilter}
							setQuickFilter={setQuickFilter}
							searchQuery={searchQuery}
							filteredShows={filteredShows}
							resetFilters={resetFilters}
							onOpenCityModal={() => setCityModalOpen(true)}
							onOpenPassesModal={() => setPassesModalOpen(true)}
							onOpenListShowModal={() => setListShowModalOpen(true)}
						/>
					}
				/>
				{/* <Route
					exact
					path="/login"
					element={
						<LogIn
							onClose={() => navigate("/")}
							onSwitchToSignUp={() => {
								navigate("/signup");
							}}
						/>
					}
				/>
				<Route
					exact
					path="/signup"
					element={
						<SignUp
							onClose={() => navigate("/")}
							onSwitchToLogin={() => {
								navigate("/login");
							}}
						/>
					}
				/> */}

				<Route
					path="/shows/:id"
					element={
						<EventDetails onOpenAuth={(mode) => setAuthModal(mode)} />
					}
				/>
				<Route path="/sso-callback" element={<SSOCallbackHandler />} />

				{/* <Route exact path="/classic" element={<PreviousHome />} /> */}
			</Routes>
			<Footer
				categories={catalogMeta.categories}
				onSelectCity={setSelectedCity}
				onSelectCategory={setActiveCategory}
				onOpenListShow={() => setListShowModalOpen(true)}
				onOpenPasses={() => setPassesModalOpen(true)}
			/>

			{cityModalOpen && (
				<CityModal
					shows={shows}
					cities={cities}
					selectedCity={selectedCity}
					onSelectCity={setSelectedCity}
					onClose={() => setCityModalOpen(false)}
				/>
			)}

			{passesModalOpen && (
				<PassesModal
					passes={passes}
					onClose={() => setPassesModalOpen(false)}
				/>
			)}

			{listShowModalOpen && (
				<ListShowModal onClose={() => setListShowModalOpen(false)} />
			)}

			{authModal === "login" && (
				<LogIn
					onClose={() => setAuthModal(null)}
					onSwitchToSignUp={() => setAuthModal("signup")}
				/>
			)}

			{authModal === "signup" && (
				<SignUp
					onClose={() => setAuthModal(null)}
					onSwitchToLogin={() => setAuthModal("login")}
				/>
			)}
		</>
	);
}

function App() {
	return (
		<Router>
			<AuthProvider>
				<CityProvider>
					<PassesProvider>
						<AppShell />
					</PassesProvider>
				</CityProvider>
			</AuthProvider>
		</Router>
	);
}

export default App;
