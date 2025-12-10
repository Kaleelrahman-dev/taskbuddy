import type { Metadata } from "next";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./globals.css";

export const metadata: Metadata = {
	title: "TaskBuddy – Task Management App",
	icons: {
		icon: "/img/favicon.ico",
	},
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
		<html lang="en" suppressHydrationWarning>
			<body>
				<InitColorSchemeScript attribute="data" />
				<AppRouterCacheProvider>{children}</AppRouterCacheProvider>
			</body>
		</html>
	);
}
