import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

import { Habit } from "@/types/habit";

interface HabitsContextType {
	habits: Habit[];
	loading: boolean;
	refetch: () => Promise<void>;
}

const HabitsContext = createContext<HabitsContextType | null>(null);

export function HabitsProvider({ children }: { children: React.ReactNode }) {
	const [habits, setHabits] = useState<Habit[]>([]);
	const [loading, setLoading] = useState(true);

	async function fetchHabits() {
		try {
			setLoading(true);
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) return;

			const { data, error } = await supabase
				.from("habits")
				.select("*")
				.eq("user_id", user.id)
				.order("created_at", { ascending: false });

			if (error) throw error;
			if (data) setHabits(data);
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		fetchHabits();
	}, []);

	return (
		<HabitsContext.Provider value={{ habits, loading, refetch: fetchHabits }}>
			{children}
		</HabitsContext.Provider>
	);
}

export function useHabitsContext() {
	const context = useContext(HabitsContext);
	if (!context) throw new Error("useHabitsContext must be used within HabitsProvider");
	return context;
}
