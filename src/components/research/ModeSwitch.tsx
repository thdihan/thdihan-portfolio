"use client";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** Switches the research profile between light and dark. */
const ModeSwitch = () => {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        setDark(document.documentElement.dataset.mode === "dark");
    }, []);

    const change = () => {
        const mode = dark ? "light" : "dark";
        document.documentElement.dataset.mode = mode;
        setDark(!dark);
        try {
            localStorage.setItem("research-mode", mode);
        } catch {
            /* Storage can be blocked. The switch still works for this visit. */
        }
    };

    const Icon = dark ? Sun : Moon;
    const label = dark ? "Use light mode" : "Use dark mode";
    return (
        <button
            type="button"
            onClick={change}
            aria-label={label}
            title={label}
            className="grid size-11 place-items-center rounded-sm border border-paper-line text-paper-ink transition-colors duration-150 hover:border-paper-accent hover:text-paper-accent"
        >
            <Icon aria-hidden="true" className="size-5" />
        </button>
    );
};

export default ModeSwitch;
