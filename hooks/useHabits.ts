import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export function useHabits() {
	const [habits, setHabits] = useState<any[]>([]);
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

	async function addHabit(title: string, frequency: string, color: string) {
		try {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;

			if (!user) {
				throw new Error("User session not found");
			}

			const { data, error } = await supabase
				.from("habits")
				.insert([
					{
						user_id: user.id,
						title,
						frequency,
						metadata: { color },
					},
				])
				.select();

			if (error) throw error;

			await fetchHabits();
			return { success: true };
		} catch (error: any) {
			console.error(error);
			return { success: false, error: error.message };
		}
	}

	useEffect(() => {
		fetchHabits();
	}, []);

	return { habits, loading, refetch: fetchHabits, addHabit };
}
