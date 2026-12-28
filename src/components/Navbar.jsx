export default function Navbar({ theme, setTheme }) {
    const themes = ['neon', 'light', 'dark']

    return (
        <header className="navbar">
            <div className="container inner-navbar">
                <a href="#home" className="brand">
                    Gihan Karunathilake.
                </a>
                <nav className="nav-links" aria-label="Main Navigation">
                    <a href="#about">About</a>
                    <a href="#graphic-projects">Graphic Designs</a>
                    {/* <a href="#web-projects">Web Projects</a> */}
                </nav>

                <div className="theme-switcher" role="group" aria-label="Theme switcher">
                    {themes.map((item) => (
                        <button key={item}
                            type="button"
                            className={`btn ${theme === item ? 'active' : ''}`}
                            aria-pressed={theme === item}
                            onClick={() => setTheme(item)}>
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                        </button>
                    ))}
                </div>
            </div>
        </header>
    )
}