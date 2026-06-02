import { useState } from "react";
import { useAppSettings } from "@/context/SettingsContext";
import HabitCardContent from "./HabitCardContent";
import MenuSheet from "./MenuSheet";
import { HabitCardProps } from "./types";

export default function HabitCard({
	title,
	icon = "Target",
	color = "#0d9488",
	isCompleted = false,
	currentCount = 0,
	targetCount = 1,
	categoryId,
	categories = [],
	tags = [],
	selectedTagIds = [],
	onToggle,
	onPress,
	onEdit,
	onDelete,
	onStats,
	onAssignCategory,
	onRemoveCategory,
	onToggleTag,
	isLocked = false,
	compact,
}: HabitCardProps) {
	const { settings } = useAppSettings();
	const [menuVisible, setMenuVisible] = useState(false);
	const activeColor = isLocked ? "#94a3b8" : color;
	const isCompact = compact ?? settings.compactCards;
	const assignedTags = tags.filter((tag) => selectedTagIds.includes(tag.id));

	return (
		<>
			<HabitCardContent
				title={title}
				icon={icon}
				activeColor={activeColor}
				isCompleted={isCompleted}
				currentCount={currentCount}
				targetCount={targetCount}
				isLocked={isLocked}
				compact={isCompact}
				assignedTags={assignedTags}
				onPress={onPress}
				onToggle={onToggle}
				onOpenMenu={() => setMenuVisible(true)}
			/>

			<MenuSheet
				visible={menuVisible}
				onClose={() => setMenuVisible(false)}
				title={title}
				icon={icon}
				color={color}
				categoryId={categoryId}
				categories={categories}
				tags={tags}
				selectedTagIds={selectedTagIds}
				onEdit={onEdit}
				onDelete={onDelete}
				onStats={onStats}
				onAssignCategory={onAssignCategory}
				onRemoveCategory={onRemoveCategory}
				onToggleTag={onToggleTag}
			/>
		</>
	);
}
