import { z } from "zod";

const emojiRegex = /^[\p{Extended_Pictographic}\p{Emoji_Presentation}]+$/u;

export const isOnlyEmoji = (text: string): boolean => {
	if (!text) return true;
	return emojiRegex.test(text);
};

export const habitSchema = z
	.object({
		title: z.string().trim().min(1, "Please enter a habit title"),
		frequency: z.enum(["daily", "custom"]),
		customDays: z.array(z.string()),
	})
	.refine(
		(data) => {
			if (data.frequency === "custom" && data.customDays.length === 0) {
				return false;
			}
			return true;
		},
		{
			message: "Please select at least one day",
			path: ["customDays"],
		},
	);

export type HabitFormData = z.infer<typeof habitSchema>;
