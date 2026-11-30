import { Mail, ArrowUpRight } from "lucide-react";

function Contact() {

    const links = [
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/mahadevan-m-b090b1218"
        },
        {
            name: "GitHub",
            url: "https://github.com/Mahadevan-M"
        },
        {
            name: "WhatsApp",
            url: "https://wa.me/919778035091"
        },
        {
            name: "Resume",
            url: `${import.meta.env.BASE_URL}resume.pdf`
        }
    ];

    return (
        <section className="section contact-section" id="contact">

            <div className="contact-intro">

                <p className="eyebrow">05 / GET IN TOUCH</p>

                <h2>Let's build something together.</h2>

                <p>
                    Have a project, an opportunity, or just want
                    to connect? I'd love to hear from you.
                </p>

            </div>

            <div className="contact-links">

                <a
                    className="contact-email"
                    href="mailto:mahadevanm407@gmail.com"
                >
                    <Mail size={24} />

                    <div>
                        <span>EMAIL</span>
                        <p>mahadevanm407@gmail.com</p>
                    </div>

                    <ArrowUpRight size={20} />
                </a>

                <div className="contact-socials">

                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {link.name}
                            <ArrowUpRight size={16} />
                        </a>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Contact;