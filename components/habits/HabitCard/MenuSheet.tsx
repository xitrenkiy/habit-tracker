import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, Pressable, Alert } from "react-native";
import { Pencil, Trash2, BarChart2, FolderPlus, FolderMinus, Tags } from "lucide-react-native";
import { Category } from "@/hooks/useCategories";
import { Tag } from "@/hooks/useTags";
import { hexToRgba } from "@/utils/colors";
import CategoryPickerModal from "./CategoryPickerModal";
import TagPickerModal from "./TagPickerModal";
import HabitIcon from "./HabitIcon";

interface MenuItem {
	label: string;
	icon: React.ReactNode;
	onPress: () => void;
	danger?: boolean;
}

interface MenuSheetProps {
	visible: boolean;
	onClose: () => void;
	title: string;
	icon: string;
	color: string;
	categoryId?: string | null;
	categories?: Category[];
	tags?: Tag[];
	selectedTagIds?: string[];
	onEdit?: () => void;
	onDelete?: () => void;
	onStats?: () => void;
	onAssignCategory?: (id: string | null) => void;
	onRemoveCategory?: () => void;
	onToggleTag?: (tagId: string) => void;
}

export default function MenuSheet({
	visible,
	onClose,
	title,
	icon,
	color,
	categoryId,
	categories,
	tags,
	selectedTagIds,
	onEdit,
	onDelete,
	onStats,
	onAssignCategory,
	onRemoveCategory,
	onToggleTag,
}: MenuSheetProps) {
	const [categoryPickerVisible, setCategoryPickerVisible] = useState(false);
	const [tagPickerVisible, setTagPickerVisible] = useState(false);

	const menuItems: MenuItem[] = [
		{
			label: "Edit",
			icon: <Pencil size={18} color="#475569" />,
			onPress: () => {
				onClose();
				onEdit?.();
			},
		},
		{
			label: "Add to Category",
			icon: <FolderPlus size={18} color="#475569" />,
			onPress: () => setCategoryPickerVisible(true),
		},
		...(onToggleTag
			? [
					{
						label: "Manage Tags",
						icon: <Tags size={18} color="#475569" />,
						onPress: () => setTagPickerVisible(true),
					},
				]
			: []),
		...(categoryId && onRemoveCategory
			? [
					{
						label: "Remove from Category",
						icon: <FolderMinus size={18} color="#475569" />,
						onPress: () => {
							onClose();
							onRemoveCategory();
						},
					},
				]
			: []),
		{
			label: "View Stats",
			icon: <BarChart2 size={18} color="#475569" />,
			onPress: () => {
				onClose();
				onStats?.();
			},
		},
		{
			label: "Delete",
			icon: <Trash2 size={18} color="#ef4444" />,
			onPress: () => {
				onClose();
				Alert.alert("Delete Habit", `Are you sure you want to delete "${title}"?`, [
					{ text: "Cancel", style: "cancel" },
					{ text: "Delete", style: "destructive", onPress: onDelete },
				]);
			},
			danger: true,
		},
	];

	return (
		<>
			<Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
				<Pressable
					style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "flex-end" }}
					onPress={onClose}
				>
					<Pressable onPress={(e) => e.stopPropagation()}>
						<View
							style={{
								backgroundColor: "#fff",
								borderTopLeftRadius: 28,
								borderTopRightRadius: 28,
								paddingBottom: 32,
								paddingHorizontal: 24,
							}}
						>
							<View
								style={{
									width: 36,
									height: 4,
									backgroundColor: "#e2e8f0",
									borderRadius: 2,
									alignSelf: "center",
									marginVertical: 12,
								}}
							/>

							<View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 20 }}>
								<View
									style={{
										backgroundColor: hexToRgba(color, 0.12),
										width: 44,
										height: 44,
										borderRadius: 16,
										alignItems: "center",
										justifyContent: "center",
									}}
								>
									<HabitIcon name={icon} size={22} color={color} />
								</View>
								<Text
									style={{ fontFamily: "PoppinsSemiBold", fontSize: 16, color: "#1e293b", flex: 1 }}
									numberOfLines={1}
								>
									{title}
								</Text>
							</View>

							<View style={{ backgroundColor: "#f8fafc", borderRadius: 20, overflow: "hidden" }}>
								{menuItems.map((item, index) => (
									<React.Fragment key={item.label}>
										<TouchableOpacity
											onPress={item.onPress}
											style={{
												flexDirection: "row",
												alignItems: "center",
												gap: 14,
												paddingVertical: 16,
												paddingHorizontal: 20,
											}}
											activeOpacity={0.6}
										>
											{item.icon}
											<Text
												style={{
													fontFamily: "PoppinsSemiBold",
													fontSize: 15,
													color: item.danger ? "#ef4444" : "#1e293b",
												}}
											>
												{item.label}
											</Text>
										</TouchableOpacity>
										{index < menuItems.length - 1 && (
											<View style={{ height: 1, backgroundColor: "#f1f5f9", marginHorizontal: 20 }} />
										)}
									</React.Fragment>
								))}
							</View>
						</View>
					</Pressable>
				</Pressable>
			</Modal>

			<CategoryPickerModal
				visible={categoryPickerVisible}
				onClose={() => {
					setCategoryPickerVisible(false);
					onClose();
				}}
				categories={categories ?? []}
				currentCategoryId={categoryId}
				onSelect={(id) => onAssignCategory?.(id)}
			/>

			<TagPickerModal
				visible={tagPickerVisible}
				onClose={() => setTagPickerVisible(false)}
				tags={tags ?? []}
				selectedTagIds={selectedTagIds ?? []}
				onToggleTag={(tagId) => onToggleTag?.(tagId)}
			/>
		</>
	);
}
