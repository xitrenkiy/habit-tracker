import { View, Text, TouchableOpacity } from "react-native";
import { MoreVertical, Tag as TagIcon } from "lucide-react-native";
import { hexToRgba } from "@/utils/colors";
import { Tag } from "@/hooks/useTags";
import HabitIcon from "./HabitIcon";
import ProgressCircle from "./ProgressCircle";

interface HabitCardContentProps {
	title: string;
	icon: string;
	activeColor: string;
	isCompleted: boolean;
	currentCount: number;
	targetCount: number;
	isLocked: boolean;
	compact?: boolean;
	assignedTags?: Tag[];
	onPress?: () => void;
	onToggle?: () => void;
	onOpenMenu: () => void;
}

function getStatusLabel({
	isLocked,
	isCompleted,
	currentCount,
	targetCount,
}: Pick<HabitCardContentProps, "isLocked" | "isCompleted" | "currentCount" | "targetCount">) {
	if (isLocked) return "Locked";
	if (isCompleted) return "Completed";
	if (targetCount > 1) return `${currentCount}/${targetCount}`;

	return "Pending";
}

export default function HabitCardContent({
	title,
	icon,
	activeColor,
	isCompleted,
	currentCount,
	targetCount,
	isLocked,
	compact = false,
	assignedTags = [],
	onPress,
	onToggle,
	onOpenMenu,
}: HabitCardContentProps) {
	const iconSize = compact ? 34 : 40;
	const iconRadius = compact ? 14 : 16;

	return (
		<TouchableOpacity
			onPress={onPress}
			activeOpacity={0.7}
			style={{ borderColor: hexToRgba(activeColor, 0.2), opacity: isLocked ? 0.6 : 1 }}
			className={`w-[48%] bg-white border rounded-3xl ${compact ? "p-3 mb-3" : "p-4 mb-4"}`}
		>
			<View className={`flex-row justify-between items-start ${compact ? "mb-2" : "mb-3"}`}>
				<View
					style={{
						backgroundColor: hexToRgba(activeColor, 0.12),
						width: iconSize,
						height: iconSize,
						borderRadius: iconRadius,
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<HabitIcon name={icon} size={compact ? 18 : 20} color={activeColor} />
				</View>
				<TouchableOpacity
					onPress={onOpenMenu}
					hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
				>
					<MoreVertical size={18} color="#94a3b8" />
				</TouchableOpacity>
			</View>

			<Text
				style={{ fontFamily: "PoppinsBold" }}
				className={`text-slate-800 mb-1 ${compact ? "text-sm" : "text-base"}`}
				numberOfLines={2}
			>
				{title}
			</Text>

			{assignedTags.length > 0 ? (
				<View className="flex-row flex-wrap items-center gap-1.5 mt-2">
					<TagIcon size={compact ? 10 : 12} color="#94a3b8" />
					{assignedTags.slice(0, compact ? 1 : 2).map((tag) => (
						<View
							key={tag.id}
							style={{ backgroundColor: `${tag.color}18`, borderColor: `${tag.color}30` }}
							className="px-2 py-1 rounded-full border"
						>
							<Text
								style={{ fontFamily: "PoppinsSemiBold", color: tag.color }}
								className={compact ? "text-[9px]" : "text-[10px]"}
								numberOfLines={1}
							>
								#{tag.name}
							</Text>
						</View>
					))}
					{assignedTags.length > (compact ? 1 : 2) ? (
						<View className="px-2 py-1 rounded-full bg-slate-100 border border-slate-100">
							<Text
								style={{ fontFamily: "PoppinsSemiBold" }}
								className={compact ? "text-[9px] text-slate-400" : "text-[10px] text-slate-400"}
							>
								+{assignedTags.length - (compact ? 1 : 2)}
							</Text>
						</View>
					) : null}
				</View>
			) : null}

			<View className={`flex-row justify-between items-center ${compact ? "mt-1" : "mt-2"}`}>
				<Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-xs">
					{getStatusLabel({ isLocked, isCompleted, currentCount, targetCount })}
				</Text>
				<TouchableOpacity
					onPress={onToggle}
					disabled={isLocked}
					hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
				>
					<ProgressCircle current={currentCount} target={targetCount} color={activeColor} />
				</TouchableOpacity>
			</View>
		</TouchableOpacity>
	);
}
