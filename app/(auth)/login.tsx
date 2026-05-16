import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../../lib/supabase";

export default function Login() {
	const router = useRouter();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);

	const handleLogin = async () => {
		if (!email || !password) {
			Alert.alert("Error", "Please fill in all fields");
			return;
		}

		setLoading(true);

		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		setLoading(false);

		if (error) {
			Alert.alert("Login Error", error.message);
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
					className="border border-slate-200 p-4 rounded-2xl text-base bg-white text-slate-800 shadow-sm"
					placeholder="Email Address"
					placeholderTextColor="#94a3b8"
					keyboardType="email-address"
					autoCapitalize="none"
					autoComplete="email"
					value={email}
					onChangeText={setEmail}
					editable={!loading}
				/>

				<TextInput
					style={{ fontFamily: "PoppinsRegular" }}
					className="border border-slate-200 p-4 rounded-2xl text-base bg-white text-slate-800 shadow-sm mt-4"
					placeholder="Password"
					placeholderTextColor="#94a3b8"
					secureTextEntry
					autoComplete="password"
					value={password}
					onChangeText={setPassword}
					editable={!loading}
				/>
			</View>

			<TouchableOpacity
				className={`p-4 rounded-2xl items-center mt-8 shadow-md ${loading ? "bg-teal-300" : "bg-teal-600"}`}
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
					Don't have an account? Sign up
				</Text>
			</TouchableOpacity>
		</View>
	);
}
