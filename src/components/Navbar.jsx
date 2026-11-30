import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar({ theme, toggleTheme }) {

    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Work", href: "#projects" },
        { name: "Experience", href: "#experience" },
        { name: "Contact", href: "#contact" }
    ];

    return (
        <header className="header">
            <nav className="navbar">

                <a
                    href="#home"
                    className="logo"
                    onClick={() => setMenuOpen(false)}
                >
                    ● Open to work
                </a>

                <ul
                    id="navigation"
                    className={`nav-links ${menuOpen ? "open" : ""}`}
                >
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="nav-actions">

                    <ThemeToggle
                        theme={theme}
                        toggleTheme={toggleTheme}
                    />

                    <a
                        className="nav-resume"
                        href={`${import.meta.env.BASE_URL}resume.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Resume <ArrowUpRight size={15} />
                    </a>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMenuOpen(prev => !prev)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="navigation"
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>

                </div>

            </nav>
        </header>
    );
}

export default Navbar;