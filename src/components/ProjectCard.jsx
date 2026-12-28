export default function ProjectCard({ project, onSelect }) {
    return (
        <button
            type="button"
            className="project-card"
            onClick={() => onSelect(project)}>
            {project.thumbnail ? (
                <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="project-thumb"
                    loading="lazy"
                    decoding="async" />
            ) : (
                <div className="project-thumb">Preview Image({project.category})</div>
            )}
            <div className="project-card-body">
                <span className="project-badge">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
            </div>
        </button>
    )
}