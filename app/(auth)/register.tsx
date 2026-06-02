import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "@/lib/supabase";
import { registerSchema } from "@/lib/schemas/AuthSchema";

interface FieldErrors {
	name?: string;
	email?: string;
	password?: string;
}

export default function Register() {
	const router = useRouter();
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState<FieldErrors>({});

	const handleRegister = async () => {
		setErrors({});
		const result = registerSchema.safeParse({ name, email, password });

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
		const { error } = await supabase.auth.signUp({
			email,
			password,
			options: { data: { full_name: name } },
		});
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
					className={`border p-4 rounded-2xl text-base bg-white text-slate-800 ${
						errors.name ? "border-red-400" : "border-slate-200"
					}`}
					placeholder="Full Name"
					placeholderTextColor="#94a3b8"
					value={name}
					onChangeText={(t) => {
						setName(t);
						setErrors((p) => ({ ...p, name: undefined }));
					}}
					editable={!loading}
				/>
				{errors.name && (
					<Text style={{ fontFamily: "PoppinsRegular" }} className="text-red-500 text-xs mt-1 ml-1">
						{errors.name}
					</Text>
				)}

				<TextInput
					style={{ fontFamily: "PoppinsRegular" }}
					className={`border p-4 rounded-2xl text-base bg-white text-slate-800 mt-4 ${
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
					autoComplete="new-password"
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
					Already have an account? <Text className="underline">Log in</Text>
				</Text>
			</TouchableOpacity>
		</View>
	);
}
