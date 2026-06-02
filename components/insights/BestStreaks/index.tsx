import React from "react";
import { View, Text } from "react-native";
import * as LucideIcons from "lucide-react-native";

interface HabitStreak {
  title: string;
  icon: string;
  streak: number;
}

interface BestStreaksProps {
  streaks: HabitStreak[];
}

function StreakIcon({ name, size = 22, color = "#1e293b" }: { name: string; size?: number; color?: string }) {
  const formattedName = name.charAt(0).toUpperCase() + name.slice(1);
  const IconComponent = (LucideIcons as any)[formattedName] || LucideIcons.Target;
  return <IconComponent size={size} color={color} strokeWidth={2.5} />;
}

export function BestStreaks({ streaks }: BestStreaksProps) {
  if (streaks.length === 0) return null;

  return (
    <View className="bg-white rounded-3xl p-5 mb-5 shadow-sm">
      <Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-800 text-base mb-3">
        Best Streaks
      </Text>
      {streaks.map((item, index) => (
        <View
          key={index}
          style={{
            borderBottomWidth: index < streaks.length - 1 ? 1 : 0,
            borderColor: "#f1f5f9",
          }}
          className="flex-row items-center justify-between py-3"
        >
          <View className="flex-row items-center gap-3">
            <View style={{ width: 28, alignItems: 'center', justifyContent: 'center' }}>
              <StreakIcon name={item.icon} size={20} color="#64748b" />
            </View>
            <Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-slate-700 text-sm">
              {item.title}
            </Text>
          </View>
          <Text style={{ fontFamily: "PoppinsBold" }} className="text-teal-600 text-sm">
            {item.streak} Days
          </Text>
        </View>
      ))}
    </View>
  );
}