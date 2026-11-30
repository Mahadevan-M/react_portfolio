function Skills() {

    const skills = [
        {
            category: "Frontend",
            technologies: [
                "HTML",
                "CSS",
                "JavaScript",
                "Bootstrap",
                "React"
            ]
        },
        {
            category: "Backend",
            technologies: [
                "Python",
                "Django",
                "Django REST Framework",
                "REST APIs"
            ]
        },
        {
            category: "Database",
            technologies: [
                "MySQL / MariaDB",
                "SQLite"
            ]
        },
        {
            category: "Tools",
            technologies: [
                "Git",
                "GitHub",
                "VS Code",
                "Postman"
            ]
        }
    ];

    return (
        <section className="section" id="skills">

            <div className="section-heading">
                <p className="eyebrow">02 / SKILLS</p>
                <h2>Technical toolkit.</h2>
            </div>

            <div className="skills-grid">

                {skills.map((skill) => (
                    <div className="skill-category"
                         key={skill.category}>

                        <h3>{skill.category}</h3>

                        <ul>
                            {skill.technologies.map((tech) => (
                                <li key={tech}>{tech}</li>
                            ))}
                        </ul>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Skills;