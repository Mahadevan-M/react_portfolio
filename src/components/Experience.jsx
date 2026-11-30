import { Briefcase, GraduationCap, Code } from "lucide-react";

function Experience() {

    const experiences = [
        {
            id: 1,
            title: "Python Developer Intern",
            organization: "HYZ ventures",
            period: "2026 - Present",
            description:
                "Developed multiple internal projects including an billing software, lms etc",
            icon: Code
        },
                {
            id: 2,
            title: "Python Full Stack Development",
            organization: "Edure",
            period: "2025 - 2026",
            description:
                "Practical training in Python, Django, REST APIs, database management and frontend integration.",
            icon: Code
        },
        {
            id: 3,
            title: "B.Tech Computer Science & Engineering",
            organization: "APJ Abdul Kalam Technological University",
            period: "2021 — 2025",
            description:
                "Computer Science graduate with a CGPA of 7.48/10. Studied data structures, databases, operating systems and web technologies.",
            icon: GraduationCap
        },
        {
            id: 4,
            title: "Python Django Full Stack Intern",
            organization: "Infocylanz",
            period: "May 2023",
            description:
                "Worked on backend development using Python and Django, along with frontend integration using HTML and CSS.",
            icon: Briefcase
        }
    ];

    return (
        <section className="section experience-section" id="experience">

            <div className="section-heading">
                <p className="eyebrow">04 / MY JOURNEY</p>
                <h2>Experience & education.</h2>
            </div>

            <div className="timeline">

                {experiences.map((item) => {

                    const Icon = item.icon;

                    return (
                        <article className="timeline-item" key={item.id}>

                            <div className="timeline-icon">
                                <Icon size={20} />
                            </div>

                            <div className="timeline-content">
                                <span className="timeline-period">
                                    {item.period}
                                </span>

                                <h3>{item.title}</h3>

                                <p className="timeline-organization">
                                    {item.organization}
                                </p>

                                <p className="timeline-description">
                                    {item.description}
                                </p>
                            </div>

                        </article>
                    );
                })}

            </div>

        </section>
    );
}

export default Experience;