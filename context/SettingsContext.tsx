import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_STORAGE_KEY = "habit-tracker:settings";

export interface AppSettings {
	dailySummary: boolean;
	motivationNudges: boolean;
	compactCards: boolean;
}

interface SettingsContextType {
	settings: AppSettings;
	loading: boolean;
	setSetting: <Key extends keyof AppSettings>(key: Key, value: AppSettings[Key]) => Promise<void>;
}

const DEFAULT_SETTINGS: AppSettings = {
	dailySummary: true,
	motivationNudges: true,
	compactCards: false,
};

const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
	const [settings, setSettings] = useState(DEFAULT_SETTINGS);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		loadSettings();
	}, []);

	async function loadSettings() {
		try {
			const raw = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
			if (raw) {
				setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
			}
		} catch (error) {
			console.error("Failed to load app settings", error);
		} finally {
			setLoading(false);
		}
	}

	async function setSetting<Key extends keyof AppSettings>(key: Key, value: AppSettings[Key]) {
		const next = { ...settings, [key]: value };
		setSettings(next);
		await AsyncStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next));
	}

	return (
		<SettingsContext.Provider value={{ settings, loading, setSetting }}>
			{children}
		</SettingsContext.Provider>
	);
}

export function useAppSettings() {
	const context = useContext(SettingsContext);
	if (!context) throw new Error("useAppSettings must be used within SettingsProvider");
	return context;
}
