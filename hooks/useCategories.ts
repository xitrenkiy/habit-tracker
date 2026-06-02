import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export interface Category {
	id: string;
	user_id: string;
	name: string;
	icon: string;
	created_at: string;
}

export function useCategories() {
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);

	async function fetchCategories() {
		try {
			setLoading(true);
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) return;
			const { data, error } = await supabase
				.from("categories")
				.select("*")
				.eq("user_id", user.id)
				.order("created_at", { ascending: false });
			if (error) throw error;
			if (data) setCategories(data);
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	}

	async function addCategory(name: string, icon: string) {
		try {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) throw new Error("No user");
			const { error } = await supabase
				.from("categories")
				.insert([{ user_id: user.id, name, icon }]);
			if (error) throw error;
			await fetchCategories();
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function updateCategory(id: string, name: string, icon: string) {
		try {
			const { error } = await supabase.from("categories").update({ name, icon }).eq("id", id);
			if (error) throw error;
			await fetchCategories();
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function deleteCategory(id: string) {
		try {
			await supabase.from("habits").update({ category_id: null }).eq("category_id", id);
			const { error } = await supabase.from("categories").delete().eq("id", id);
			if (error) throw error;
			await fetchCategories();
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	useEffect(() => {
		fetchCategories();
	}, []);

	return {
		categories,
		loading,
		refetch: fetchCategories,
		addCategory,
		updateCategory,
		deleteCategory,
	};
}
