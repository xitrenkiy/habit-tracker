import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Session } from "@supabase/supabase-js";
import {
	useFonts,
	Poppins_400Regular,
	Poppins_600SemiBold,
	Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import * as SplashScreen from "expo-splash-screen";
import { HabitsProvider } from "@/context/HabitsContext";
import { SettingsProvider } from "@/context/SettingsContext";
import { TagsProvider } from "@/context/TagsContext";
import { syncActiveReminders } from "@/lib/reminders";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [session, setSession] = useState<Session | null>(null);
	const [initialized, setInitialized] = useState(false);
	const segments = useSegments();
	const router = useRouter();

	const [fontsLoaded, fontError] = useFonts({
		PoppinsRegular: Poppins_400Regular,
		PoppinsSemiBold: Poppins_600SemiBold,
		PoppinsBold: Poppins_700Bold,
	});

	useEffect(() => {
		supabase.auth.getSession().then(({ data: { session } }) => {
			setSession(session);
			setInitialized(true);
		});

		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			setSession(session);
		});

		return () => subscription.unsubscribe();
	}, []);

	useEffect(() => {
		if (fontsLoaded || fontError) {
			SplashScreen.hideAsync();
		}
	}, [fontsLoaded, fontError]);

	useEffect(() => {
		if (!initialized || !fontsLoaded) return;
		const inAuthGroup = segments[0] === "(auth)";
		if (!session && !inAuthGroup) {
			router.replace("/(auth)/register");
		} else if (session && inAuthGroup) {
			router.replace("/(tabs)");
		}
	}, [session, initialized, segments, fontsLoaded]);

	useEffect(() => {
		if (session) {
			syncActiveReminders();
		}
	}, [session]);

	if (!initialized || !fontsLoaded) {
		return null;
	}

	return (
		<SettingsProvider>
			<TagsProvider>
				<HabitsProvider>
					<Stack screenOptions={{ headerShown: false }}>
						<Stack.Screen name="(tabs)" />
						<Stack.Screen name="(auth)" />
					</Stack>
				</HabitsProvider>
			</TagsProvider>
		</SettingsProvider>
	);
}