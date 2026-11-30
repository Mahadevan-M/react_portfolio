import { useState } from "react";
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {

    const [activeFilter, setActiveFilter] = useState("All");

    const categories = [
        "All",
        "Full Stack",
        "Frontend",
        "WordPress"
    ];

    const filteredProjects =
        activeFilter === "All"
            ? projects
            : projects.filter(
                (project) => project.category === activeFilter
            );

    return (
        <section className="projects-section" id="projects">

            <div className="section-heading">
                <p className="eyebrow">03 / SELECTED WORK</p>
                <h2>Projects.</h2>
                <p className="section-description">
                    A selection of applications and websites I've built.
                </p>
            </div>

            <div className="project-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={`filter-btn ${
                            activeFilter === category ? "active" : ""
                        }`}
                        onClick={() => setActiveFilter(category)}
                        aria-pressed={activeFilter === category}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="projects-grid">
                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}
            </div>

        </section>
    );
}

export default Projects;