import { Category } from "@/hooks/useCategories";
import { Tag } from "@/hooks/useTags";

export interface HabitCardProps {
	title: string;
	icon?: string;
	color?: string;
	isCompleted?: boolean;
	currentCount?: number;
	targetCount?: number;
	categoryId?: string | null;
	categories?: Category[];
	tags?: Tag[];
	selectedTagIds?: string[];
	onToggle?: () => void;
	onPress?: () => void;
	onEdit?: () => void;
	onDelete?: () => void;
	onStats?: () => void;
	onAssignCategory?: (categoryId: string | null) => void;
	onRemoveCategory?: () => void;
	onToggleTag?: (tagId: string) => void;
	isLocked?: boolean;
	compact?: boolean;
}
