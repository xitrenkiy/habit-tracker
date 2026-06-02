import { View, Text, TouchableOpacity, Modal, Pressable } from "react-native";
import { Check, Tag as TagIcon } from "lucide-react-native";
import { Tag } from "@/hooks/useTags";

interface TagPickerModalProps {
	visible: boolean;
	onClose: () => void;
	tags: Tag[];
	selectedTagIds: string[];
	onToggleTag: (tagId: string) => void;
}

export default function TagPickerModal({
	visible,
	onClose,
	tags,
	selectedTagIds,
	onToggleTag,
}: TagPickerModalProps) {
	return (
		<Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
			<Pressable
				style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "flex-end" }}
				onPress={onClose}
			>
				<Pressable onPress={(event) => event.stopPropagation()}>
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
							Manage Tags
						</Text>

						{tags.length === 0 ? (
							<View style={{ backgroundColor: "#f8fafc", borderRadius: 20, padding: 20 }}>
								<Text
									style={{
										fontFamily: "PoppinsRegular",
										fontSize: 13,
										color: "#64748b",
										textAlign: "center",
									}}
								>
									Create tags in Settings first.
								</Text>
							</View>
						) : (
							<View style={{ backgroundColor: "#f8fafc", borderRadius: 20, overflow: "hidden" }}>
								{tags.map((tag, index) => {
									const selected = selectedTagIds.includes(tag.id);

									return (
										<TouchableOpacity
											key={tag.id}
											onPress={() => onToggleTag(tag.id)}
											style={{
												flexDirection: "row",
												alignItems: "center",
												justifyContent: "space-between",
												paddingVertical: 14,
												paddingHorizontal: 18,
												borderBottomWidth: index < tags.length - 1 ? 1 : 0,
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
														backgroundColor: `${tag.color}20`,
														alignItems: "center",
														justifyContent: "center",
													}}
												>
													<TagIcon size={18} color={tag.color} />
												</View>
												<Text
													style={{
														fontFamily: "PoppinsSemiBold",
														fontSize: 14,
														color: "#1e293b",
													}}
												>
													{tag.name}
												</Text>
											</View>
											{selected ? <Check size={18} color="#0d9488" /> : null}
										</TouchableOpacity>
									);
								})}
							</View>
						)}
					</View>
				</Pressable>
			</Pressable>
		</Modal>
	);
}
