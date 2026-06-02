import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, Pressable } from "react-native";
import * as LucideIcons from "lucide-react-native";
import { PRESET_COLORS } from "@/constants/HabitIcons";
import { ColorPickerModal } from "./ColorPickerModal";

interface IconColorPickerProps {
	selectedIcon: string;
	selectedColor: string;
	suggestedIcons: string[];
	onSelectIcon: (icon: string) => void;
	onSelectColor: (color: string) => void;
	disabled?: boolean;
}

function DynamicLucideIcon({
	name,
	size = 24,
	color = "#64748b",
}: {
	name: string;
	size?: number;
	color?: string;
}) {
	const IconComponent = (LucideIcons as any)[name] || LucideIcons.Target;
	return <IconComponent size={size} color={color} />;
}

export default function IconColorPicker({
	selectedIcon,
	selectedColor,
	suggestedIcons,
	onSelectIcon,
	onSelectColor,
	disabled,
}: IconColorPickerProps) {
	const [showColorModal, setShowColorModal] = useState(false);

	const isCustomSelected = !PRESET_COLORS.includes(selectedColor);

	return (
		<View className="mb-6">
			<Text
				style={{ fontFamily: "PoppinsSemiBold" }}
				className="text-slate-600 text-sm mb-3 uppercase tracking-wider"
			>
				Icon & Color
			</Text>

			<View className="flex-row flex-wrap gap-2 mb-4">
				{suggestedIcons.map((iconName) => {
					const isSelected = selectedIcon === iconName;
					return (
						<TouchableOpacity
							key={iconName}
							onPress={() => onSelectIcon(iconName)}
							disabled={disabled}
							style={{
								backgroundColor: isSelected ? selectedColor : "#f1f5f9",
							}}
							className="w-12 h-12 rounded-2xl items-center justify-center"
						>
							<DynamicLucideIcon
								name={iconName}
								size={22}
								color={isSelected ? "#fff" : "#64748b"}
							/>
						</TouchableOpacity>
					);
				})}
			</View>

			<View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
				<View style={{ flexDirection: "row", justifyContent: "space-between", flex: 1 }}>
					{PRESET_COLORS.map((color) => (
						<TouchableOpacity
							key={color}
							onPress={() => onSelectColor(color)}
							disabled={disabled}
							style={{
								backgroundColor: color,
								width: 32,
								height: 32,
								borderRadius: 16,
								alignItems: "center",
								justifyContent: "center",
								borderWidth: 1,
								borderColor: "rgba(0,0,0,0.05)",
							}}
						>
							{selectedColor === color && (
								<View style={{ width: 10, height: 10, backgroundColor: "#fff", borderRadius: 5 }} />
							)}
						</TouchableOpacity>
					))}
				</View>

				<TouchableOpacity
					onPress={() => setShowColorModal(true)}
					disabled={disabled}
					style={{
						width: 32,
						height: 32,
						borderRadius: 16,
						backgroundColor: isCustomSelected ? selectedColor : "#f1f5f9",
						borderWidth: 1.5,
						borderColor: isCustomSelected ? selectedColor : "#cbd5e1",
						borderStyle: "dashed",
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<Text style={{ fontSize: 14, color: isCustomSelected ? "#fff" : "#94a3b8" }}>+</Text>
				</TouchableOpacity>
			</View>

			<Modal
				visible={showColorModal}
				transparent
				animationType="slide"
				onRequestClose={() => setShowColorModal(false)}
			>
				<Pressable
					style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
					onPress={() => setShowColorModal(false)}
				>
					<Pressable onPress={(e) => e.stopPropagation()}>
						<ColorPickerModal
							initialColor={isCustomSelected ? selectedColor : "#FF6B6B"}
							onApply={onSelectColor}
							onClose={() => setShowColorModal(false)}
						/>
					</Pressable>
				</Pressable>
			</Modal>
		</View>
	);
}
