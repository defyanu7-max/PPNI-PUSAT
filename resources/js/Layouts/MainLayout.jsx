import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    Home,
    UserPlus,
    Clock,
    Settings,
    LogOut,
    Users,
} from "lucide-react";
import ThemeToggle from "@/Components/ThemeToggle";

export default function MainLayout({ title, children }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const user = usePage().props.auth?.user;

    const nav = [
        { name: "Dashboard", href: route("dashboard"), icon: Home },
        { name: "Teachers", href: route("teachers.index"), icon: Users },
        { name: "Students", href: route("students.index"), icon: UserPlus },
        { name: "Attendance", href: route("attendance.index"), icon: Clock },
        { name: "Reports", href: route("reports.index"), icon: Menu },
        { name: "Settings", href: route("settings.index"), icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100">
            <div className="flex">
                {/* Sidebar */}
                <aside className="hidden w-72 flex-col border-r border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800 p-6 md:flex">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-300 font-bold">
                            AMS
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold">
                                Attendance
                            </h1>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                Management System
                            </p>
                        </div>
                    </div>

                    <nav className="mt-8 flex-1">
                        <ul className="space-y-1">
                            {nav.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className={`group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${route().current(item.href ? item.href.name : "") ? "bg-zinc-100 dark:bg-zinc-800" : ""}`}
                                    >
                                        <item.icon className="h-4 w-4 text-zinc-500 group-hover:text-zinc-700 dark:text-zinc-400" />
                                        <span>{item.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="mt-auto pt-6">
                        <div className="flex items-center gap-3">
                            <div className="h-9 w-9 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800" />
                            <div>
                                <div className="text-sm font-medium">
                                    {user?.name}
                                </div>
                                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                                    {user?.email}
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                            <ThemeToggle />
                            <form method="post" action={route("logout")}>
                                <button
                                    type="submit"
                                    className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400"
                                >
                                    Sign Out
                                </button>
                            </form>
                        </div>
                    </div>
                </aside>

                {/* Mobile sidebar & content */}
                <div className="flex flex-1 flex-col">
                    <header className="border-b border-zinc-200 bg-white dark:bg-zinc-950 dark:border-zinc-800 p-4 md:hidden">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setMobileOpen(true)}
                                    className="inline-flex items-center rounded-md p-2 text-zinc-600 dark:text-zinc-300"
                                    aria-label="Open menu"
                                >
                                    <Menu className="h-5 w-5" />
                                </button>
                                <div className="text-lg font-semibold">
                                    Attendance
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <ThemeToggle />
                                <div className="h-8 w-8 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800" />
                            </div>
                        </div>
                    </header>

                    <AnimatePresence>
                        {mobileOpen && (
                            <motion.aside
                                initial={{ x: -320 }}
                                animate={{ x: 0 }}
                                exit={{ x: -320 }}
                                transition={{ type: "spring", bounce: 0.12 }}
                                className="fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 p-6 md:hidden"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-300 font-bold">
                                            AMS
                                        </div>
                                        <div>
                                            <h1 className="text-lg font-semibold">
                                                Attendance
                                            </h1>
                                            <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                                Management
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => setMobileOpen(false)}
                                        aria-label="Close"
                                        className="p-2"
                                    >
                                        ✕
                                    </button>
                                </div>

                                <nav className="mt-6">
                                    <ul className="space-y-2">
                                        {nav.map((item) => (
                                            <li key={item.name}>
                                                <Link
                                                    href={item.href}
                                                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                                >
                                                    <item.icon className="h-4 w-4 text-zinc-500" />
                                                    <span>{item.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>

                                <div className="mt-auto pt-6">
                                    <ThemeToggle />
                                </div>
                            </motion.aside>
                        )}
                    </AnimatePresence>

                    <main className="flex-1 p-6 md:p-8">
                        <div className="mx-auto max-w-7xl">
                            <div className="mb-6 flex items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {title || "Dashboard"}
                                    </h2>
                                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                        Elegant attendance overview
                                    </p>
                                </div>
                            </div>

                            <motion.div
                                key={title}
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.25 }}
                            >
                                {children}
                            </motion.div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
