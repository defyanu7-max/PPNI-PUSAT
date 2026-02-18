import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ className = "" }) {
    const [theme, setTheme] = useState(() => {
        try {
            return localStorage.getItem("theme") || "light";
        } catch (e) {
            return "light";
        }
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
            try {
                localStorage.setItem("theme", "dark");
            } catch (e) {}
        } else {
            root.classList.remove("dark");
            try {
                localStorage.setItem("theme", "light");
            } catch (e) {}
        }
    }, [theme]);

    return (
        <button
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            className={`inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400 ${className}`}
            aria-label="Toggle theme"
        >
            {theme === "dark" ? (
                <Sun className="h-5 w-5 text-amber-400" />
            ) : (
                <Moon className="h-5 w-5 text-zinc-600" />
            )}
            <span className="hidden sm:inline">
                {theme === "dark" ? "Light" : "Dark"}
            </span>
        </button>
    );
}
