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
    title: "HighKorean Homework",
    description:
        "Платформа для практики корейского языка для русскоязычных студентов",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900`}
            >
                <div className="min-h-screen flex flex-col">
                    <header className="border-b bg-white/80 backdrop-blur">
                        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
                            <div className="font-semibold tracking-tight">
                                HighKorean
                                <span className="ml-2 text-xs text-slate-500">
                                    платформа для домашних заданий по корейскому
                                </span>
                            </div>
                            <nav className="flex gap-3 text-sm">
                                <a
                                    href="/teacher/spaces"
                                    className="text-slate-700 hover:text-slate-900"
                                >
                                    Я учитель
                                </a>
                                <a
                                    href="/student/spaces"
                                    className="text-slate-700 hover:text-slate-900"
                                >
                                    Я студент
                                </a>
                            </nav>
                        </div>
                    </header>
                    <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-6">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
