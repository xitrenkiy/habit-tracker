import { useState } from "react";

export function useMotivationQuote() {
	const [quote, setQuote] = useState<string>("");
	const [loading, setLoading] = useState(false);

	async function fetchQuote() {
		try {
			setLoading(true);
			const response = await fetch("https://zenquotes.io/api/random");
			const data = await response.json();
			if (data?.[0]?.q) {
				setQuote(`"${data[0].q}" — ${data[0].a}`);
			}
		} catch {
			setQuote("Small steps every day lead to big changes.");
		} finally {
			setLoading(false);
		}
	}

	return { quote, loading, fetchQuote };
}
