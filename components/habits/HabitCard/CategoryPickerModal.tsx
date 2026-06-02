import { View, Text, TouchableOpacity, Modal, Pressable } from "react-native";
import { Check, X } from "lucide-react-native";
import { Category } from "@/hooks/useCategories";
import HabitIcon from "./HabitIcon";

interface CategoryPickerModalProps {
	visible: boolean;
	onClose: () => void;
	categories: Category[];
	currentCategoryId?: string | null;
	onSelect: (id: string | null) => void;
}

export default function CategoryPickerModal({
	visible,
	onClose,
	categories,
	currentCategoryId,
	onSelect,
}: CategoryPickerModalProps) {
	return (
		<Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
			<Pressable
				style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
				onPress={onClose}
			>
				<Pressable onPress={(e) => e.stopPropagation()}>
					<View
						style={{
							backgroundColor: "#fff",
							borderTopLeftRadius: 28,
							borderTopRightRadius: 28,
							paddingBottom: 36,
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
						<Text
							style={{
								fontFamily: "PoppinsBold",
								fontSize: 18,
								color: "#1e293b",
								marginBottom: 16,
							}}
						>
							Add to Category
						</Text>

						<View style={{ backgroundColor: "#f8fafc", borderRadius: 20, overflow: "hidden" }}>
							<TouchableOpacity
								onPress={() => {
									onSelect(null);
									onClose();
								}}
								style={{
									flexDirection: "row",
									alignItems: "center",
									justifyContent: "space-between",
									paddingVertical: 14,
									paddingHorizontal: 18,
									borderBottomWidth: 1,
									borderColor: "#f1f5f9",
								}}
								activeOpacity={0.6}
							>
								<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
									<View
										style={{
											width: 36,
											height: 36,
											borderRadius: 12,
											backgroundColor: "#f1f5f9",
											alignItems: "center",
											justifyContent: "center",
										}}
									>
										<X size={18} color="#475569" />
									</View>
									<Text style={{ fontFamily: "PoppinsSemiBold", fontSize: 14, color: "#475569" }}>
										No Category
									</Text>
								</View>
								{!currentCategoryId && <Check size={18} color="#0d9488" />}
							</TouchableOpacity>

							{categories.map((cat, index) => (
								<TouchableOpacity
									key={cat.id}
									onPress={() => {
										onSelect(cat.id);
										onClose();
									}}
									style={{
										flexDirection: "row",
										alignItems: "center",
										justifyContent: "space-between",
										paddingVertical: 14,
										paddingHorizontal: 18,
										borderBottomWidth: index < categories.length - 1 ? 1 : 0,
										borderColor: "#f1f5f9",
									}}
									activeOpacity={0.6}
								>
									<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
										<View
											style={{
												width: 36,
												height: 36,
												borderRadius: 12,
												backgroundColor: "#f0fdfa",
												alignItems: "center",
												justifyContent: "center",
												flexShrink: 0,
											}}
										>
											<HabitIcon name={cat.icon} size={18} color="#0d9488" />
										</View>
										<Text style={{ fontFamily: "PoppinsSemiBold", fontSize: 14, color: "#1e293b" }}>
											{cat.name}
										</Text>
									</View>
									{currentCategoryId === cat.id && <Check size={18} color="#0d9488" />}
								</TouchableOpacity>
							))}
						</View>
					</View>
				</Pressable>
			</Pressable>
		</Modal>
	);
}
