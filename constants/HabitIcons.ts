export const HABIT_ICONS = [
	{ icon: "Droplet", keywords: ["water", "drink", "hydrat"] },
	{
		icon: "Footprints",
		keywords: ["run", "jogg", "cardio", "sprint", "walk", "step", "stroll", "hike"],
	},
	{ icon: "Dumbbell", keywords: ["gym", "lift", "workout", "weight", "strength"] },
	{ icon: "Sparkles", keywords: ["meditat", "yoga", "mindful", "breath", "relax"] },
	{ icon: "Book", keywords: ["read", "book", "study", "learn"] },
	{ icon: "PenTool", keywords: ["write", "journal", "diary", "note"] },
	{ icon: "Target", keywords: ["goal", "focus", "target", "habit"] },
	{
		icon: "Apple",
		keywords: [
			"eat",
			"diet",
			"food",
			"fruit",
			"vegetable",
			"nutrition",
			"salad",
			"healthy",
			"vegan",
			"meal",
		],
	},
	{ icon: "Moon", keywords: ["sleep", "rest", "nap", "bed"] },
	{ icon: "Pill", keywords: ["medicine", "vitamin", "supplement", "pill"] },
	{ icon: "Bike", keywords: ["bike", "cycl", "ride"] },
	{
		icon: "Brush",
		keywords: ["clean", "tidy", "organiz", "declutter", "draw", "paint", "art", "sketch", "creat"],
	},
	{ icon: "Code2", keywords: ["code", "program", "develop", "react", "swift"] },
	{ icon: "Music", keywords: ["guitar", "music", "instrument", "play"] },
	{ icon: "MessageSquare", keywords: ["language", "speak", "practice", "spanish", "english"] },
	{ icon: "Brain", keywords: ["think", "brain", "memory", "chess", "puzzle"] },
	{ icon: "Sprout", keywords: ["nature", "outside", "garden", "plant"] },
	{ icon: "Coins", keywords: ["money", "save", "budget", "finance", "invest"] },
	{ icon: "Smartphone", keywords: ["phone", "screen", "social", "digital"] },
	{ icon: "Activity", keywords: ["stretch", "flex", "mobility", "warm"] },
	{ icon: "Coffee", keywords: ["coffee", "tea", "morning", "caffeine"] },
	{ icon: "Briefcase", keywords: ["work", "job", "office"] },
	{ icon: "Heart", keywords: ["heart", "love", "care"] },
	{ icon: "Flame", keywords: ["fire", "flame", "burn", "streak"] },
];

export const PRESET_COLORS = [
	"#0d9488",
	"#059669",
	"#2563eb",
	"#7c3aed",
	"#db2777",
	"#ea580c",
	"#ca8a04",
	"#dc2626",
];

export function getSuggestedIcons(title: string): string[] {
	if (!title.trim()) return HABIT_ICONS.slice(0, 6).map((i) => i.icon);
	const lower = title.toLowerCase();
	const matched = HABIT_ICONS.filter((item) => item.keywords.some((kw) => lower.includes(kw))).map(
		(i) => i.icon,
	);
	const unmatched = HABIT_ICONS.filter(
		(item) => !item.keywords.some((kw) => lower.includes(kw)),
	).map((i) => i.icon);
	const result = [...new Set([...matched, ...unmatched])];
	return result.slice(0, 6);
}
