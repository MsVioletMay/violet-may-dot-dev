import { BrowserRouter, Route, Routes, Link } from "react-router";

export function Projects({ message }: { message: string }) {
  return (
    <main className="">
      <div className="layout">

        <div className="topbar flex flex-col sm:flex-row lg:hidden fixed justify-around sm:justify-between inset-x-0 top-0 h-14 z-10 border-b-1">
          <div className="topbar-title-name flex">
            <Link to="/" className="flex">VioletMay.dev</Link>
          </div>
          <nav className="topbar-nav-list flex">
            <Link to="/" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link">Home</Link>
            <Link to="/projects" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link topbar-current-link">Projects</Link>
            <Link to="/about" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 font-light topbar-nav-link">About Me</Link>
          </nav>
        </div>

        <div className="sidebar hidden lg:block fixed inset-x-0 top-0 h-screen z-10">
          <section className="sidebar-section">
            <div className="sidebar-title-name flex">
              <Link to="/" className="flex">VioletMay.dev</Link>
            </div>
          </section>
          <section className="sidebar-section">
            <h2>About Me</h2>
            <p className="font-light text-sm">I'm <Link to="/" className="inline-link">Violet!</Link> Developer, designer, problem solver. Speaks English and French. Bienvenue!</p>
          </section>
          <section className="sidebar-section">
            <nav className="sidebar-nav-list">
              <Link to="/" className="flex pt-1 pb-1 pr-4 pl-4 mb-2 font-light sidebar-nav-link">Home</Link>
              <Link to="/projects" className="flex pt-1 pb-1 pr-4 pl-4 mb-2 font-light sidebar-nav-link sidebar-current-link">Projects</Link>
              <Link to="/about" className="flex pt-1 pb-1 pr-4 pl-4 font-light sidebar-nav-link">About Me</Link>
            </nav>
          </section>
        </div>

        <div className="wrapper">
          <div className="sub-wrapper flex">
            <div className="wrapper-content">

              <header className="">
                <h1 className="page-title">Projects</h1>
                <p className="page-description">Development projects I've made, along with their source code!</p>
              </header>

              <div className="cards grid">

                <div className="project-card">
                  <a href="https://github.com/MsVioletMay/violet-may-dot-dev" className="project-title" target="blank">violetmay.dev</a>
                  <p className="text-sm project-description">The website you're visiting right now!</p>
                  <div className="card-links items-center flex mt-4 space-x-4">
                    <a href="https://github.com/MsVioletMay/violet-may-dot-dev" className="project-button flex text-base" target="blank">Source</a>
                  </div>
                </div>

                <div className="project-card">
                  <a href="https://github.com/MsVioletMay/keyboard-chords-online" className="project-title" target="blank">Keyboard Chords</a>
                  <p className="text-sm project-description">Browser-based piano chord visualizer</p>
                  <div className="card-links items-center flex mt-4 space-x-4">
                    <a href="https://github.com/MsVioletMay/keyboard-chords-online" className="project-button flex text-base" target="blank">Source</a>
                    <a href="https://keyboardchords.online" className="project-button flex text-base" target="blank">Demo</a>
                  </div>
                </div>
                
              
              </div>
            </div>
          </div>

        </div> 

      </div>
      
    </main>
  );
}