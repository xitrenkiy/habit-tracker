import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "@/lib/supabase";
import { loginSchema } from "@/lib/schemas/AuthSchema";

interface FieldErrors {
	email?: string;
	password?: string;
}

export default function Login() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState<FieldErrors>({});

	const handleLogin = async () => {
		setErrors({});
		const result = loginSchema.safeParse({ email, password });

		if (!result.success) {
			const fieldErrors: FieldErrors = {};
			result.error.issues.forEach((e) => {
				const field = e.path[0] as keyof FieldErrors;
				if (!fieldErrors[field]) fieldErrors[field] = e.message;
			});
			setErrors(fieldErrors);
			return;
		}

		setLoading(true);
		const { error } = await supabase.auth.signInWithPassword({ email, password });
		setLoading(false);

		if (error) {
			setErrors({ email: error.message });
			return;
		}

		router.replace("/(tabs)");
	};

	return (
		<View className="flex-1 justify-center p-6 bg-slate-50">
			<Text
				style={{ fontFamily: "PoppinsBold" }}
				className="text-4xl mb-2 text-center text-slate-800"
			>
				Welcome Back
			</Text>
			<Text
				style={{ fontFamily: "PoppinsRegular" }}
				className="text-base mb-10 text-center text-slate-500"
			>
				Log in to continue your journey
			</Text>

			<View>
				<TextInput
					style={{ fontFamily: "PoppinsRegular" }}
					className={`border p-4 rounded-2xl text-base bg-white text-slate-800 ${
						errors.email ? "border-red-400" : "border-slate-200"
					}`}
					placeholder="Email Address"
					placeholderTextColor="#94a3b8"
					keyboardType="email-address"
					autoCapitalize="none"
					autoComplete="email"
					value={email}
					onChangeText={(t) => {
						setEmail(t);
						setErrors((p) => ({ ...p, email: undefined }));
					}}
					editable={!loading}
				/>
				{errors.email && (
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-red-500 text-xs mt-1 ml-1">
						{errors.email}
					</Text>
				)}

				<TextInput
					style={{ fontFamily: "PoppinsRegular" }}
					className={`border p-4 rounded-2xl text-base bg-white text-slate-800 mt-4 ${
						errors.password ? "border-red-400" : "border-slate-200"
					}`}
					placeholder="Password"
					placeholderTextColor="#94a3b8"
					secureTextEntry
					autoComplete="password"
					value={password}
					onChangeText={(t) => {
						setPassword(t);
						setErrors((p) => ({ ...p, password: undefined }));
					}}
					editable={!loading}
				/>
				{errors.password && (
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-red-500 text-xs mt-1 ml-1">
						{errors.password}
					</Text>
				)}
			</View>

			<TouchableOpacity
				className={`p-4 rounded-2xl items-center mt-8 shadow-md ${loading ? "bg-teal-300" : "border-teal-600 bg-teal-600"}`}
				onPress={handleLogin}
				disabled={loading}
			>
				{loading ? (
					<ActivityIndicator color="#fff" />
				) : (
					<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-white text-lg">
						Log In
					</Text>
				)}
			</TouchableOpacity>

			<TouchableOpacity
				onPress={() => router.push("/register")}
				disabled={loading}
				className="mt-6"
			>
				<Text
					style={{ fontFamily: "PoppinsSemiBold" }}
					className="text-teal-700 text-center text-base"
				>
					Don't have an account? <Text className="underline">Sign up</Text>
				</Text>
			</TouchableOpacity>
		</View>
	);
}
