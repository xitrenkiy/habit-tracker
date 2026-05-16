import { View, Text } from "react-native";

export default function Categories() {
	return (
		<View className="flex-1 items-center justify-center bg-slate-50">
			<Text style={{ fontFamily: "PoppinsBold" }} className="text-slate-800 text-xl">
				Categories
			</Text>
		</View>
	);
}