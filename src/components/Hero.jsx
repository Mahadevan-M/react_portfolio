function Hero() {
    return (
        <section className="bento-grid" id="home">

            <div className="bento-card intro-card">
                <p className="card-label">HELLO, I'M</p>

                <h1>Mahadevan M.</h1>

                <h2>Python & Django Developer</h2>

                <p className="intro-description">
                    Computer Science graduate building backend
                    systems, REST APIs and full-stack web
                    applications.
                </p>

                <div className="hero-actions">
                    <a href="#projects" className="btn-primary">
                        View work ↗
                    </a>

                    <a href="#contact" className="btn-secondary">
                        Contact
                    </a>
                </div>
            </div>

            <div className="bento-card photo-card">
                <img
                    src={`${import.meta.env.BASE_URL}profile.png`}
                    alt="Mahadevan M"
                />
            </div>
            <div className="bento-card education-card">
                <p className="card-label">EDUCATION</p>

                <h2>B.Tech CSE</h2>

                <p>KTU · 2025</p>
                <p>CGPA: 7.48</p>
            </div>

            <div className="bento-card technology-card">
                <p className="card-label">TECH STACK</p>

                <div className="tech-tags">
                    {["Python", "Django", "DRF", "JavaScript",
                        "MySQL", "REST APIs", "Git"].map((tech) => (
                            <span key={tech}>{tech}</span>
                        ))}
                </div>
            </div>

            <div className="bento-card social-card">
                <p className="card-label">FIND ME</p>

                <a href="https://github.com/Mahadevan-M"
                    target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                </a>

                <a href="https://www.linkedin.com/in/mahadevan-m-b090b1218"
                    target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                </a>

                <a href="mailto:mahadevanm407@gmail.com">
                    Email ↗
                </a>
            </div>

        </section>
    );
}

export default Hero;