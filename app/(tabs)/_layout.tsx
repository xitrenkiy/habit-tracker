import { Tabs } from "expo-router";
import { Calendar, BarChart2, Settings, Tag, Plus } from "lucide-react-native";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function CustomTabBar({ state, descriptors, navigation }: any) {
	const insets = useSafeAreaInsets();

	return (
		<View
			style={{ paddingBottom: insets.bottom || 8 }}
			className="flex-row bg-white border-t border-slate-100 h-[84px] items-stretch overflow-visible"
		>
			{state.routes.map((route: any, index: number) => {
				const { options } = descriptors[route.key];
				const isFocused = state.index === index;
				const isCenter = index === 2;

				const onPress = () => {
					const event = navigation.emit({
						type: "tabPress",
						target: route.key,
						canPreventDefault: true,
					});
					if (!isFocused && !event.defaultPrevented) {
						navigation.navigate(route.name);
					}
				};

				if (isCenter) {
					return (
						<View key={route.key} className="w-16 items-center justify-center overflow-visible">
							<TouchableOpacity
								onPress={onPress}
								activeOpacity={0.8}
								style={{ position: "absolute", top: -20 }}
								className="items-center justify-center"
							>
								<View
									className="w-14 h-14 rounded-full bg-teal-600 items-center justify-center shadow-lg shadow-teal-600/40"
									style={{
										shadowColor: "#0d9488",
										shadowOffset: { width: 0, height: 4 },
										shadowOpacity: 0.4,
										shadowRadius: 8,
										elevation: 8,
									}}
								>
									<Plus size={28} color="#ffffff" />
								</View>
							</TouchableOpacity>
						</View>
					);
				}

				return (
					<TouchableOpacity
						key={route.key}
						onPress={onPress}
						activeOpacity={0.7}
						className="flex-1 items-center justify-center gap-1"
					>
						{options.tabBarIcon?.({ color: isFocused ? "#0d9488" : "#94a3b8", size: 24 })}
						<Text
							style={{ fontFamily: "PoppinsSemiBold" }}
							className={`text-[11px] ${isFocused ? "text-teal-600" : "text-slate-400"}`}
						>
							{options.title}
						</Text>
					</TouchableOpacity>
				);
			})}
		</View>
	);
}

export default function TabLayout() {
	return (
		<Tabs tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
			<Tabs.Screen
				name="index"
				options={{
					title: "Today",
					tabBarIcon: ({ color }) => <Calendar size={24} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="insights"
				options={{
					title: "Insights",
					tabBarIcon: ({ color }) => <BarChart2 size={24} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="add"
				options={{
					title: "Add",
				}}
			/>
			<Tabs.Screen
				name="categories"
				options={{
					title: "Categories",
					tabBarIcon: ({ color }) => <Tag size={24} color={color} />,
				}}
			/>
			<Tabs.Screen
				name="settings"
				options={{
					title: "Settings",
					tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
				}}
			/>
		</Tabs>
	);
}
