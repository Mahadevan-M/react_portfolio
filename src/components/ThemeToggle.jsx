import { Sun, Moon } from "lucide-react";

function ThemeToggle({ theme, toggleTheme }) {

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            aria-pressed={theme === "dark"}
        >
            <span className="toggle-thumb"></span>

            <Sun
                size={16}
                className="sun-icon"
                aria-hidden="true"
            />

            <Moon
                size={16}
                className="moon-icon"
                aria-hidden="true"
            />
        </button>
    );
}

export default ThemeToggle;