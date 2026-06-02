import { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { hsvToHex, hexToHsv } from "@/utils/colors";
import SaturationValueBox from "./SaturationValueBox";
import HueSlider from "./HueSlider";

export function ColorPickerModal({
	initialColor,
	onApply,
	onClose,
}: {
	initialColor: string;
	onApply: (hex: string) => void;
	onClose: () => void;
}) {
	const safe = /^#[0-9A-Fa-f]{6}$/.test(initialColor) ? initialColor : "#FF6B6B";
	const initial = hexToHsv(safe);
	const [hue, setHue] = useState(initial.h);
	const [sat, setSat] = useState(initial.s);
	const [val, setVal] = useState(initial.v);

	const currentHex = hsvToHex(hue, sat, val);

	return (
		<View
			style={{
				backgroundColor: "#fff",
				borderTopLeftRadius: 28,
				borderTopRightRadius: 28,
				padding: 24,
			}}
		>
			<Text
				style={{ fontFamily: "PoppinsSemiBold", fontSize: 16, color: "#1e293b", marginBottom: 4 }}
			>
				Pick a color
			</Text>
			<Text
				style={{ fontFamily: "PoppinsRegular", fontSize: 12, color: "#94a3b8", marginBottom: 20 }}
			>
				Drag to find your perfect shade
			</Text>

			<View style={{ gap: 16 }}>
				<SaturationValueBox
					hue={hue}
					sat={sat}
					val={val}
					onChange={(s, v) => {
						setSat(s);
						setVal(v);
					}}
				/>
				<HueSlider hue={hue} onChange={setHue} />
				<View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
					<View
						style={{
							width: 44,
							height: 44,
							borderRadius: 14,
							backgroundColor: currentHex,
							borderWidth: 1,
							borderColor: "rgba(0,0,0,0.08)",
						}}
					/>
					<Text style={{ fontFamily: "PoppinsRegular", fontSize: 16, color: "#475569" }}>
						{currentHex.toUpperCase()}
					</Text>
				</View>
			</View>

			<View style={{ flexDirection: "row", gap: 12, marginTop: 24 }}>
				<TouchableOpacity
					onPress={onClose}
					style={{
						flex: 1,
						paddingVertical: 14,
						borderRadius: 16,
						alignItems: "center",
						backgroundColor: "#f1f5f9",
					}}
				>
					<Text style={{ fontFamily: "PoppinsSemiBold", color: "#64748b" }}>Cancel</Text>
				</TouchableOpacity>
				<TouchableOpacity
					onPress={() => {
						onApply(currentHex);
						onClose();
					}}
					style={{
						flex: 1,
						paddingVertical: 14,
						borderRadius: 16,
						alignItems: "center",
						backgroundColor: currentHex,
					}}
				>
					<Text style={{ fontFamily: "PoppinsSemiBold", color: "#fff" }}>Apply</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}