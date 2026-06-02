import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";

interface WeeklySummary {
  perfectDays: number;
  totalCompletions: number;
  completionRate: number;
}

interface WeeklySummaryCardsProps {
  summary: WeeklySummary;
}

export function WeeklySummaryCards({ summary }: WeeklySummaryCardsProps) {
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference * (1 - summary.completionRate / 100);

  return (
    <View>
      <Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-800 text-base mb-3">
        Weekly Summary
      </Text>

      <View className="flex-row gap-3 mb-4">
        <View className="flex-1 bg-white rounded-3xl p-5 shadow-sm items-center">
          <Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-xs mb-1">
            Perfect Days
          </Text>
          <Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800">
            {summary.perfectDays}
          </Text>
        </View>
        <View className="flex-1 bg-white rounded-3xl p-5 shadow-sm items-center">
          <Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-xs mb-1">
            Total Completions
          </Text>
          <Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800">
            {summary.totalCompletions}
          </Text>
        </View>
      </View>

      <View className="bg-white rounded-3xl p-5 shadow-sm flex-row items-center" style={{ gap: 20 }}>
        <View style={{ width: 80, height: 80, alignItems: "center", justifyContent: "center" }}>
          <Svg
            width={80}
            height={80}
            style={{ position: "absolute", transform: [{ rotate: "-90deg" }] }}
          >
            <Circle cx={40} cy={40} r={36} stroke="#f1f5f9" strokeWidth={8} fill="none" />
            <Circle
              cx={40}
              cy={40}
              r={36}
              stroke="#0d9488"
              strokeWidth={8}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </Svg>
          <Text style={{ fontFamily: "PoppinsBold", fontSize: 14, color: "#0d9488" }}>
            {summary.completionRate}%
          </Text>
        </View>
        <View>
          <Text style={{ fontFamily: "PoppinsRegular" }} className="text-slate-400 text-xs">
            Overall Completion
          </Text>
          <Text style={{ fontFamily: "PoppinsBold" }} className="text-slate-800 text-lg">
            Rate
          </Text>
        </View>
      </View>
    </View>
  );
}