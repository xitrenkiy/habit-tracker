import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface Tag {
	id: string;
	user_id: string;
	name: string;
	color: string;
	created_at: string;
}

export interface HabitTag {
	habit_id: string;
	tag_id: string;
}

interface TagsContextType {
	tags: Tag[];
	habitTags: HabitTag[];
	loading: boolean;
	refetch: () => Promise<void>;
	addTag: (name: string, color: string) => Promise<{ success: boolean; error?: string }>;
	updateTag: (id: string, name: string, color: string) => Promise<{ success: boolean; error?: string }>;
	deleteTag: (id: string) => Promise<{ success: boolean; error?: string }>;
	toggleHabitTag: (habitId: string, tagId: string) => Promise<{ success: boolean; error?: string }>;
	getTagIdsForHabit: (habitId: string) => string[];
	getTagsForHabit: (habitId: string) => Tag[];
}

const TagsContext = createContext<TagsContextType | null>(null);

export function TagsProvider({ children }: { children: React.ReactNode }) {
	const [tags, setTags] = useState<Tag[]>([]);
	const [habitTags, setHabitTags] = useState<HabitTag[]>([]);
	const [loading, setLoading] = useState(true);

	async function fetchTags() {
		try {
			setLoading(true);
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) {
				setTags([]);
				setHabitTags([]);
				return;
			}

			const [{ data: tagsData, error: tagsError }, { data: habitTagsData, error: habitTagsError }] =
				await Promise.all([
					supabase
						.from("tags")
						.select("*")
						.eq("user_id", user.id)
						.order("created_at", { ascending: false }),
					supabase.from("habit_tags").select("habit_id, tag_id"),
				]);

			if (tagsError) throw tagsError;
			if (habitTagsError) throw habitTagsError;

			setTags(tagsData ?? []);
			setHabitTags(habitTagsData ?? []);
		} catch (error) {
			console.error(error);
		} finally {
			setLoading(false);
		}
	}

	async function addTag(name: string, color: string) {
		try {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			const user = session?.user;
			if (!user) throw new Error("No user");

			const { data, error } = await supabase
				.from("tags")
				.insert([{ user_id: user.id, name, color }])
				.select()
				.single();
			if (error) throw error;
			if (data) setTags((prev) => [data, ...prev]);
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function updateTag(id: string, name: string, color: string) {
		try {
			const { data, error } = await supabase
				.from("tags")
				.update({ name, color })
				.eq("id", id)
				.select()
				.single();
			if (error) throw error;
			if (data) setTags((prev) => prev.map((tag) => (tag.id === id ? data : tag)));
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function deleteTag(id: string) {
		try {
			await supabase.from("habit_tags").delete().eq("tag_id", id);
			const { error } = await supabase.from("tags").delete().eq("id", id);
			if (error) throw error;
			setTags((prev) => prev.filter((tag) => tag.id !== id));
			setHabitTags((prev) => prev.filter((item) => item.tag_id !== id));
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	async function toggleHabitTag(habitId: string, tagId: string) {
		try {
			const exists = habitTags.some((item) => item.habit_id === habitId && item.tag_id === tagId);
	
			if (exists) {
				const { error } = await supabase
					.from("habit_tags")
					.delete()
					.eq("habit_id", habitId)
					.eq("tag_id", tagId);
				if (error) throw error;
				setHabitTags((prev) =>
					prev.filter((item) => !(item.habit_id === habitId && item.tag_id === tagId))
				);
			} else {
				const next = { habit_id: habitId, tag_id: tagId };
				const { error } = await supabase.from("habit_tags").insert([next]);
				if (error) throw error;
				setHabitTags((prev) => [...prev, next]);
			}
	
			return { success: true };
		} catch (error: any) {
			return { success: false, error: error.message };
		}
	}

	function getTagIdsForHabit(habitId: string) {
		return habitTags.filter((item) => item.habit_id === habitId).map((item) => item.tag_id);
	}

	function getTagsForHabit(habitId: string) {
		const ids = new Set(getTagIdsForHabit(habitId));
		return tags.filter((tag) => ids.has(tag.id));
	}

	useEffect(() => {
		fetchTags();

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, session) => {
			if (session?.user) {
				fetchTags();
			} else {
				setTags([]);
				setHabitTags([]);
			}
		});

		return () => subscription.unsubscribe();
	}, []);

	return (
		<TagsContext.Provider
			value={{
				tags,
				habitTags,
				loading,
				refetch: fetchTags,
				addTag,
				updateTag,
				deleteTag,
				toggleHabitTag,
				getTagIdsForHabit,
				getTagsForHabit,
			}}
		>
			{children}
		</TagsContext.Provider>
	);
}

export function useTags() {
	const context = useContext(TagsContext);
	if (!context) throw new Error("useTags must be used within TagsProvider");
	return context;
}
