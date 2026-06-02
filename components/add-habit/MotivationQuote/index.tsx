import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Switch } from "react-native";
import { RefreshCw } from "lucide-react-native";

interface MotivationQuoteProps {
	enabled: boolean;
	quote: string;
	loading: boolean;
	onToggle: (val: boolean) => void;
	onRefresh: () => void;
	disabled?: boolean;
}

export default function MotivationQuote({
	enabled,
	quote,
	loading,
	onToggle,
	onRefresh,
	disabled,
}: MotivationQuoteProps) {
	return (
		<View className="mb-8">
			<View className="flex-row justify-between items-center mb-3">
				<Text
					style={{ fontFamily: "PoppinsSemiBold" }}
					className="text-slate-600 text-sm uppercase tracking-wider"
				>
					Motivation Quote
				</Text>
				<Switch
					value={enabled}
					onValueChange={onToggle}
					trackColor={{ false: "#e2e8f0", true: "#0d9488" }}
					thumbColor="#ffffff"
					disabled={disabled}
				/>
			</View>

			{enabled && (
				<View className="bg-teal-50 border border-teal-100 rounded-2xl p-4">
					{loading ? (
						<ActivityIndicator color="#0d9488" />
					) : (
						<>
							<Text
								style={{ fontFamily: "PoppinsRegular" }}
								className="text-teal-800 text-sm leading-5 mb-3"
							>
								{quote || "Tap refresh to get your motivation quote!"}
							</Text>
							<TouchableOpacity
								onPress={onRefresh}
								disabled={disabled}
								className="flex-row items-center gap-1 self-end"
							>
								<RefreshCw size={14} color="#0d9488" />
								<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-teal-600 text-xs">
									Refresh
								</Text>
							</TouchableOpacity>
						</>
					)}
				</View>
			)}
		</View>
	);
}
