import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "TaskBuddy – Task Management App",
	description:
		"Organize, track, and manage your tasks with TaskBuddy. Features include drag-and-drop, task history, filters, board & list views, and Firebase authentication.",
	keywords: [
		"Task Management",
		"Next.js",
		"Firebase",
		"Kanban",
		"dnd-kit",
		"Task App",
		"Productivity",
		"React",
	],
	authors: [{ name: "Kaleel Rahman" }],
	openGraph: {
		title: "TaskBuddy – Task Management App",
		description:
			"A responsive task management tool with drag-and-drop, task history, and customizable views.",
		// url: "https://your-vercel-app-url.vercel.app",
		siteName: "TaskBuddy",
		type: "website",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${geistSans.variable} ${geistMono.variable}`}>
				{children}
			</body>
		</html>
	);
}
