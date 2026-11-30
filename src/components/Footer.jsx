import { ArrowUp } from "lucide-react";

function Footer() {

    const year = new Date().getFullYear();

    return (
        <footer className="footer">

            <div>
                <p>© {year} Mahadevan M.</p>
                <span>Designed & built with React.</span>
            </div>

            <a href="#home" className="back-to-top">
                Back to top
                <ArrowUp size={16} />
            </a>

        </footer>
    );
}

export default Footer;