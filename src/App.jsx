import { useEffect, useMemo, useState } from "react"
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ProjectCard from "./components/ProjectCard";
import { graphicCategories, webCategories, projects } from "./data/projects";

const currentYear = new Date().getFullYear()

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('portfolio-theme') || 'neon'
  )
  const [graphicFilter, setGraphicFilter] = useState('All')
  const [webFilter, setWebFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const graphicProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.group === 'graphic' &&
          (graphicFilter === 'All' || p.category === graphicFilter)
      ),
    [graphicFilter]
  )

  const webProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.group === 'web' &&
          (webFilter === 'All' || p.category === webFilter)
      ),
    [webFilter]
  )

  const activeModalList = useMemo(() => {
    if (!selectedProject) return []
    return selectedProject.group === 'graphic' ? graphicProjects : webProjects
  }, [selectedProject, graphicProjects, webProjects])

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return -1
    return activeModalList.findIndex((p) => p.id === selectedProject.id)
  }, [selectedProject, activeModalList])

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setSelectedProject(null)
      } else if (e.key === 'ArrowRight' && activeModalList.length > 1 && selectedIndex !== -1) {
        const nextIndex = (selectedIndex + 1) % activeModalList.length
        setSelectedProject(activeModalList[nextIndex])
      } else if (e.key === 'ArrowLeft' && activeModalList.length > 1 && selectedIndex !== -1) {
        const prevIndex = (selectedIndex - 1 + activeModalList.length) % activeModalList.length
        setSelectedProject(activeModalList[prevIndex])
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeModalList, selectedIndex])

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />

      <main>
        <Hero />
        <About />

        {/* Graphic Design Section */}
        <section id="graphic-projects">
          <div className="container">
            <h2>Graphic Design</h2>
            <div className="filter-bar">
              {graphicCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn ${graphicFilter === cat ? 'active' : ''}`}
                  aria-pressed={graphicFilter === cat}
                  onClick={() => setGraphicFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {graphicProjects.length > 0 ? (
              <div className="projects-grid">
                {graphicProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <p className="empty-state">No projects in this category yet.</p>
            )}
          </div>
        </section>

        {/* Web Development Section */}
        {/* <section id="web-projects">
          <div className="container">
            <h2>Web Development</h2>
            <div className="filter-bar">
              {webCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn ${webFilter === cat ? 'active' : ''}`}
                  aria-pressed={webFilter === cat}
                  onClick={() => setWebFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {webProjects.length > 0 ? (
              <div className="projects-grid">
                {webProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={setSelectedProject}
                  />
                ))}
              </div>
            ) : (
              <p className="empty-state">No projects in this category yet.</p>
            )}
          </div>
        </section> */}
      </main>

      <footer>
        <div className="container">
          <p>© {currentYear} Dhanajaya — Built with React</p>
        </div>
      </footer>

      {/* Clickable Card Preview Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h3 id="modal-title">{selectedProject.title}</h3>
              <div className="modal-actions">
                {activeModalList.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="btn"
                      aria-label="Previous project"
                      onClick={() => {
                        const prevIndex = (selectedIndex - 1 + activeModalList.length) % activeModalList.length
                        setSelectedProject(activeModalList[prevIndex])
                      }}
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      className="btn"
                      aria-label="Next project"
                      onClick={() => {
                        const nextIndex = (selectedIndex + 1) % activeModalList.length
                        setSelectedProject(activeModalList[nextIndex])
                      }}
                    >
                      Next
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="btn"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
              </div>
            </div>

            {selectedProject.thumbnail ? (
              <img
                src={selectedProject.thumbnail}
                alt={selectedProject.title}
                className="modal-image"
              />
            ) : (
              <div className="project-thumb" style={{ marginBottom: '1rem' }}>
                Add an image to src/assets/ to preview it here
              </div>
            )}

            <p>{selectedProject.summary}</p>

            <div className="modal-links">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn active"
                >
                  Live Demo
                </a>
              )}
              {selectedProject.repoUrl && (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}