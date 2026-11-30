import { GitBranch, ArrowUpRight, Code } from "lucide-react";
function ProjectCard({ project }) {

    return (
        <article
            className={`bento-card project-card ${
                project.featured ? "featured-project" : ""
            }`}
        >

            <div className="project-image">

                <div className="project-placeholder">
                    <Code size={40} strokeWidth={1} />
                </div>

                <img
                    src={`${import.meta.env.BASE_URL}projects/${project.image}`}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.hidden = true;
                    }}
                />

            </div>

            <div className="project-content">

                <p className="card-label">
                    {project.featured
                        ? "FEATURED PROJECT"
                        : project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                    {project.description}
                </p>

                <div className="tech-tags">
                    {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>

                <div className="project-actions">

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <GitBranch size={16} />
                            Source code
                            <ArrowUpRight size={14} />
                        </a>
                    )}

                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Live demo
                            <ArrowUpRight size={14} />
                        </a>
                    )}

                </div>

            </div>

        </article>
    );
}

export default ProjectCard;