import React, { useRef } from "react";
import { View, PanResponder, LayoutChangeEvent, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const HUE_COLORS = [
	"#FF0000",
	"#FF4000",
	"#FF8000",
	"#FFBF00",
	"#FFFF00",
	"#80FF00",
	"#00FF00",
	"#00FF80",
	"#00FFFF",
	"#0080FF",
	"#0000FF",
	"#8000FF",
	"#FF00FF",
	"#FF0080",
	"#FF0000",
] as const;

interface Props {
	hue: number;
	onChange: (hue: number) => void;
}

export default function HueSlider({ hue, onChange }: Props) {
	const width = useRef(0);
	const offsetX = useRef(0);
	const viewRef = useRef<View>(null);

	const hueColor = `hsl(${hue}, 100%, 50%)`;

	const handle = (pageX: number) => {
		const x = pageX - offsetX.current;
		const newH = Math.max(0, Math.min(360, (x / width.current) * 360));
		onChange(newH);
	};

	const pan = useRef(
		PanResponder.create({
			onStartShouldSetPanResponder: () => true,
			onMoveShouldSetPanResponder: () => true,
			onPanResponderGrant: (e) => handle(e.nativeEvent.pageX),
			onPanResponderMove: (e) => handle(e.nativeEvent.pageX),
		}),
	).current;

	return (
		<View
			ref={viewRef}
			{...pan.panHandlers}
			onLayout={(e: LayoutChangeEvent) => {
				width.current = e.nativeEvent.layout.width;
				viewRef.current?.measure((_x, _y, _w, _h, px) => {
					offsetX.current = px;
				});
			}}
			style={{ height: 28, borderRadius: 14, overflow: "hidden" }}
		>
			<LinearGradient
				colors={HUE_COLORS}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 0 }}
				style={StyleSheet.absoluteFillObject}
			/>
			<View
				style={{
					position: "absolute",
					left: `${(hue / 360) * 100}%` as any,
					top: 0,
					bottom: 0,
					width: 22,
					borderRadius: 11,
					backgroundColor: hueColor,
					borderWidth: 3,
					borderColor: "#fff",
					marginLeft: -11,
					shadowColor: "#000",
					shadowOpacity: 0.35,
					shadowRadius: 4,
					elevation: 5,
				}}
			/>
		</View>
	);
}
