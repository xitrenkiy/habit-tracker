import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "expo-router";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(utc);
dayjs.extend(isoWeek);

import { supabase } from "@/lib/supabase";
import { useHabits } from "@/hooks/useHabits";
import { getDayKey } from "@/utils/date";

import { CompletionsChart, BestStreaks, WeeklySummaryCards } from "@/components/insights";

interface DayData {
  value: number;
  label: string;
}

interface HabitStreak {
  title: string;
  icon: string;
  streak: number;
}

interface WeeklySummary {
  perfectDays: number;
  totalCompletions: number;
  completionRate: number;
}

export default function Insights() {
  const { habits } = useHabits();
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState<DayData[]>([]);
  const [bestStreaks, setBestStreaks] = useState<HabitStreak[]>([]);
  const [summary, setSummary] = useState<WeeklySummary>({
    perfectDays: 0,
    totalCompletions: 0,
    completionRate: 0,
  });

  const loadInsights = useCallback(async () => {
    if (habits.length === 0) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const startOfWeek = dayjs.utc().startOf("isoWeek");
    const dates = Array.from({ length: 7 }, (_, i) =>
      startOfWeek.add(i, "day").format("YYYY-MM-DD"),
    );

    const { data: logs } = await supabase
      .from("habit_logs")
      .select("habit_id, completed_at, status, count")
      .gte("completed_at", dates[0])
      .lte("completed_at", dates[6]);

    const allLogs = logs || [];

    const chart: DayData[] = dates.map((date) => {
      const dayLogs = allLogs.filter((l) => l.completed_at === date && l.status);
      return {
        value: dayLogs.length,
        label: dayjs.utc(date).format("ddd"),
      };
    });
    setChartData(chart);

    let perfectDays = 0;
    let totalCompletions = 0;
    let totalPossible = 0;

    for (const date of dates) {
      if (dayjs.utc(date).isAfter(dayjs.utc())) continue;
      const dayKey = getDayKey(date);
      const habitsForDay = habits.filter((h) => {
        const created = dayjs.utc(h.created_at).format("YYYY-MM-DD");
        if (created > date) return false;
        if (h.frequency === "daily") return true;
        if (h.frequency === "custom") return h.custom_days?.includes(dayKey);
        return false;
      });

      if (habitsForDay.length === 0) continue;

      const completedIds = allLogs
        .filter((l) => l.completed_at === date && l.status)
        .map((l) => l.habit_id);
      const completedCount = habitsForDay.filter((h) => completedIds.includes(h.id)).length;

      totalCompletions += completedCount;
      totalPossible += habitsForDay.length;
      if (completedCount === habitsForDay.length) perfectDays++;
    }

    const completionRate =
      totalPossible > 0 ? Math.round((totalCompletions / totalPossible) * 100) : 0;
    setSummary({ perfectDays, totalCompletions, completionRate });

    const { data: allLogsForStreaks } = await supabase
      .from("habit_logs")
      .select("habit_id, completed_at, status")
      .eq("status", true);

    const streaks: HabitStreak[] = habits.map((habit) => {
      const habitLogs = (allLogsForStreaks || []).filter((l) => l.habit_id === habit.id);
      const completedDates = new Set(habitLogs.map((l) => l.completed_at));

      let streak = 0;
      let cursor = dayjs.utc();

      for (let i = 0; i < 365; i++) {
        const dateStr = cursor.format("YYYY-MM-DD");
        if (completedDates.has(dateStr)) {
          streak++;
          cursor = cursor.subtract(1, "day");
        } else {
          break;
        }
      }

      return { title: habit.title, icon: habit.icon ?? "🎯", streak };
    });

    const top = streaks
      .filter((s) => s.streak > 0)
      .sort((a, b) => b.streak - a.streak)
      .slice(0, 3);
    setBestStreaks(top);
    setLoading(false);
  }, [habits]);

  useFocusEffect(
    useCallback(() => {
      loadInsights();
    }, [loadInsights]),
  );

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#0d9488" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
      >
        <Text style={{ fontFamily: "PoppinsBold" }} className="text-3xl text-slate-800 mb-8">
          Insights
        </Text>

        <CompletionsChart chartData={chartData} />

        <BestStreaks streaks={bestStreaks} />

        <WeeklySummaryCards summary={summary} />
      </ScrollView>
    </SafeAreaView>
  );
}