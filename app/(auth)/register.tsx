import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "../../lib/supabase";

export default function Register() {
	const router = useRouter();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [name, setName] = useState("");
	const [loading, setLoading] = useState(false);

	const handleRegister = async () => {
		if (!email || !password || !name) {
			Alert.alert("Error", "All fields are required");
			return;
		}

		if (password.length < 8) {
			Alert.alert("Error", "Password must be at least 8 characters");
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			Alert.alert("Error", "Invalid email format");
			return;
		}

		setLoading(true);

		const { error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: {
					full_name: name,
				},
			},
		});

		setLoading(false);

		if (error) {
			Alert.alert("Registration Error", error.message);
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
				Welcome!
			</Text>
			<Text
				style={{ fontFamily: "PoppinsRegular" }}
				className="text-base mb-10 text-center text-slate-500"
			>
				Create your habit tracker
			</Text>

			<View>
				<TextInput
					style={{ fontFamily: "PoppinsRegular" }}
					className="border border-slate-200 p-4 rounded-2xl text-base bg-white text-slate-800 shadow-sm"
					placeholder="Full Name"
					placeholderTextColor="#94a3b8"
					value={name}
					onChangeText={setName}
					editable={!loading}
				/>

				<TextInput
					style={{ fontFamily: "PoppinsRegular" }}
					className="border border-slate-200 p-4 rounded-2xl text-base bg-white text-slate-800 shadow-sm mt-4"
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
					autoComplete="new-password"
					value={password}
					onChangeText={setPassword}
					editable={!loading}
				/>
			</View>

			<TouchableOpacity
				className={`p-4 rounded-2xl items-center mt-8 shadow-md ${loading ? "bg-teal-300" : "bg-teal-600"}`}
				onPress={handleRegister}
				disabled={loading}
			>
				{loading ? (
					<ActivityIndicator color="#fff" />
				) : (
					<Text style={{ fontFamily: "PoppinsSemiBold" }} className="text-white text-lg">
						Get Started
					</Text>
				)}
			</TouchableOpacity>

			<TouchableOpacity onPress={() => router.push("/login")} disabled={loading} className="mt-6">
				<Text
					style={{ fontFamily: "PoppinsSemiBold" }}
					className="text-teal-700 text-center text-base"
				>
					Already have an account? Log in
				</Text>
			</TouchableOpacity>
		</View>
	);
}
