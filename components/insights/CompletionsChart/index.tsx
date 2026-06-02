import React from "react";
import { View, Text } from "react-native";
import { LineChart } from "react-native-gifted-charts";

interface DayData {
  value: number;
  label: string;
}

interface CompletionsChartProps {
  chartData: DayData[];
}

export function CompletionsChart({ chartData }: CompletionsChartProps) {
  const maxVal = Math.max(...chartData.map((d) => d.value), 4);

  return (
    <View className="bg-white rounded-3xl p-5 mb-5 shadow-sm">
      <Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-800 text-base mb-4">
        Total Habits Completed
      </Text>
      <LineChart
        data={chartData}
        width={280}
        height={160}
        color="#0d9488"
        thickness={2.5}
        startFillColor="#0d9488"
        endFillColor="#f0fdfa"
        startOpacity={0.3}
        endOpacity={0.05}
        areaChart
        curved
        dataPointsColor="#0d9488"
        dataPointsRadius={4}
        maxValue={maxVal + 2}
        noOfSections={4}
        yAxisTextStyle={{ fontFamily: "PoppinsRegular", fontSize: 10, color: "#94a3b8" }}
        xAxisLabelTextStyle={{ fontFamily: "PoppinsRegular", fontSize: 10, color: "#94a3b8" }}
        rulesColor="#f1f5f9"
        yAxisColor="transparent"
        xAxisColor="#f1f5f9"
        hideDataPoints={false}
        showValuesAsDataPointsText
        textShiftY={-10}
        textShiftX={-4}
        textFontSize={11}
        textColor="#0d9488"
        overflowTop={40}
      />
    </View>
  );
}