import * as LucideIcons from "lucide-react-native";

interface HabitIconProps {
	name: string;
	size?: number;
	color?: string;
}

export default function HabitIcon({ name, size = 22, color = "#0d9488" }: HabitIconProps) {
	const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
	const IconComponent = (LucideIcons as any)[formattedName] || LucideIcons.Target;

	return <IconComponent size={size} color={color} />;
}
