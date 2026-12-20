import React, { useState } from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import CityModal from "./components/modals/CityModal";
import ListShowModal from "./components/modals/ListShowModal";
import PassesModal from "./components/modals/PassesModal";
import { AuthProvider } from "./context/AuthContext";
import { CityProvider } from "./context/CityContext";
import { PassesProvider } from "./context/PassesContext";
import { SHOWS } from "./data/shows";
import { useCity } from "./hooks/useCity";
import { usePasses } from "./hooks/usePasses";
import { useShowsFilter } from "./hooks/useShowsFilter";
import Home from "./pages/Home";
// import PreviousHome from "./pages/PreviousHome";
import Footer from "./components/layout/Footer";

function AppShell() {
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
	} = useShowsFilter(SHOWS, selectedCity.id);

	const [cityModalOpen, setCityModalOpen] = useState(false);
	const [passesModalOpen, setPassesModalOpen] = useState(false);
	const [listShowModalOpen, setListShowModalOpen] = useState(false);

	return (
		<>
			<Navbar
				selectedCity={selectedCity}
				onOpenCityModal={() => setCityModalOpen(true)}
				searchQuery={searchQuery}
				onSearchChange={setSearchQuery}
				activeCategory={activeCategory}
				onSelectCategory={setActiveCategory}
				passesCount={passes.length}
				onOpenPasses={() => setPassesModalOpen(true)}
				onOpenListShow={() => setListShowModalOpen(true)}
			/>

			<Routes>
				<Route
					exact
					path="/"
					element={
						<Home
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

				{/* <Route exact path="/classic" element={<PreviousHome />} /> */}
			</Routes>
			<Footer
				onSelectCity={setSelectedCity}
				onSelectCategory={setActiveCategory}
				onOpenListShow={() => setListShowModalOpen(true)}
				onOpenPasses={() => setPassesModalOpen(true)}
			/>

			{cityModalOpen && (
				<CityModal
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
