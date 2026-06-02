import React, { useRef } from "react";
import { View, PanResponder, LayoutChangeEvent, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

interface Props {
	hue: number;
	sat: number;
	val: number;
	onChange: (s: number, v: number) => void;
}

export default function SaturationValueBox({ hue, sat, val, onChange }: Props) {
	const width = useRef(0);
	const height = useRef(0);
	const offsetX = useRef(0);
	const offsetY = useRef(0);
	const viewRef = useRef<View>(null);

	const hsvToHex = (h: number, s: number, v: number) => {
		const f = (n: number) => {
			const k = (n + h / 60) % 6;
			return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
		};
		const toHex = (x: number) =>
			Math.round(x * 255)
				.toString(16)
				.padStart(2, "0");
		return `#${toHex(f(5))}${toHex(f(3))}${toHex(f(1))}`;
	};

	const hueColor = hsvToHex(hue, 1, 1);
	const currentHex = hsvToHex(hue, sat, val);

	const handle = (pageX: number, pageY: number) => {
		const x = pageX - offsetX.current;
		const y = pageY - offsetY.current;
		const newS = Math.max(0, Math.min(1, x / width.current));
		const newV = Math.max(0, Math.min(1, 1 - y / height.current));
		onChange(newS, newV);
	};

	const pan = useRef(
		PanResponder.create({
			onStartShouldSetPanResponder: () => true,
			onMoveShouldSetPanResponder: () => true,
			onPanResponderGrant: (e) => handle(e.nativeEvent.pageX, e.nativeEvent.pageY),
			onPanResponderMove: (e) => handle(e.nativeEvent.pageX, e.nativeEvent.pageY),
		}),
	).current;

	return (
		<View
			ref={viewRef}
			{...pan.panHandlers}
			onLayout={(e: LayoutChangeEvent) => {
				width.current = e.nativeEvent.layout.width;
				height.current = e.nativeEvent.layout.height;
				viewRef.current?.measure((_x, _y, _w, _h, px, py) => {
					offsetX.current = px;
					offsetY.current = py;
				});
			}}
			style={{ height: 200, borderRadius: 14, overflow: "hidden" }}
		>
			<LinearGradient colors={[hueColor, hueColor]} style={StyleSheet.absoluteFillObject} />
			<LinearGradient
				colors={["#fff", "transparent"]}
				start={{ x: 0, y: 0 }}
				end={{ x: 1, y: 0 }}
				style={StyleSheet.absoluteFillObject}
			/>
			<LinearGradient
				colors={["transparent", "#000"]}
				start={{ x: 0, y: 0 }}
				end={{ x: 0, y: 1 }}
				style={StyleSheet.absoluteFillObject}
			/>
			<View
				style={{
					position: "absolute",
					left: `${sat * 100}%` as any,
					top: `${(1 - val) * 100}%` as any,
					width: 22,
					height: 22,
					borderRadius: 11,
					backgroundColor: currentHex,
					borderWidth: 3,
					borderColor: "#fff",
					marginLeft: -11,
					marginTop: -11,
					shadowColor: "#000",
					shadowOpacity: 0.35,
					shadowRadius: 4,
					elevation: 5,
				}}
			/>
		</View>
	);
}
