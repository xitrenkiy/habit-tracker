import React from "react";
import {
	Book,
	Dumbbell,
	Sparkles,
	Footprints,
	Droplet,
	Apple,
	Moon,
	Brain,
	Briefcase,
	Target,
	Palette,
	Music,
	Sprout,
	Heart,
	Flame,
} from "lucide-react-native";

const ICON_MAP: Record<string, React.ComponentType<{ size: number; color: string }>> = {
	book: Book,
	dumbbell: Dumbbell,
	sparkles: Sparkles,
	footprints: Footprints,
	droplet: Droplet,
	apple: Apple,
	moon: Moon,
	brain: Brain,
	briefcase: Briefcase,
	target: Target,
	palette: Palette,
	music: Music,
	sprout: Sprout,
	heart: Heart,
	flame: Flame,
};

export const CATEGORY_ICONS = Object.keys(ICON_MAP);

interface CategoryIconProps {
	name: string;
	size?: number;
	color?: string;
}

export default function CategoryIcon({ name, size = 24, color = "#0d9488" }: CategoryIconProps) {
	const IconComponent = ICON_MAP[name] || Target;

	return <IconComponent size={size} color={color} />;
}
