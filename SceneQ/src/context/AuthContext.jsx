import React, { useState, useCallback } from "react";
import { AuthContext } from "./contexts";
import { useContext } from "react";
import { useClerk } from "@clerk/react";

export function AuthProvider({ children }) {
	const { signOut } = useClerk();

	const [user, setUser] = useState(() => {
		try {
			const saved = localStorage.getItem("sceneq_user");
			return saved ? JSON.parse(saved) : null;
		} catch (e) {
			console.error(e);
		}
	});

	const [token, setToken] = useState(() => {
		return localStorage.getItem("sceneq_token");
	});

	const handleLoginSuccess = (userData, userToken) => {
		setUser(userData);
		setToken(userToken);
		localStorage.setItem("sceneq_user", JSON.stringify(userData));
		localStorage.setItem("sceneq_token", userToken);
	};

	const handleLogout = useCallback(async () => {
		setUser(null);
		setToken(null);
		localStorage.removeItem("sceneq_user");
		localStorage.removeItem("sceneq_token");
		try {
			await signOut();
			//eslint-disable-next-line
		} catch {}
	}, [signOut]);

	return (
		<AuthContext.Provider
			value={{ user, setUser, token, handleLoginSuccess, handleLogout }}
		>
			{children}
		</AuthContext.Provider>
	);
}

//eslint-disable-next-line
export const useAuth = () => useContext(AuthContext);
