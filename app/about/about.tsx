import { BrowserRouter, Route, Routes, Link } from "react-router";

export function About({ message }: { message: string }) {
  return (
    <main className="">
      <div className="layout">

        <div className="topbar flex flex-col sm:flex-row lg:hidden fixed justify-around sm:justify-between inset-x-0 top-0 h-14 z-10 border-b-1">
          <div className="topbar-title-name flex">
            <Link to="/" className="flex">VioletMay.dev</Link>
          </div>
          <nav className="topbar-nav-list flex">
            <Link to="/" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link">Home</Link>
            <Link to="/projects" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link">Projects</Link>
            <Link to="/about" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 font-light topbar-nav-link topbar-current-link">About Me</Link>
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
              <Link to="/projects" className="flex pt-1 pb-1 pr-4 pl-4 mb-2 font-light sidebar-nav-link ">Projects</Link>
              <Link to="/about" className="flex pt-1 pb-1 pr-4 pl-4 font-light sidebar-nav-link sidebar-current-link">About Me</Link>
            </nav>
          </section>
        </div>

        <div className="wrapper">
          <div className="sub-wrapper flex">
            <div className="wrapper-content">

              <header className="">
                <h1 className="page-title">About Me</h1>
                <p className="page-description"></p>
              </header>

              <div className="about-text-container lg:max-w-4/5">
                <p className="">Hi, I'm Violet! Welcome to the online home for my projects, writings, and portfolio. I'm a multidisciplined developer with a passion for writing practical, human-readable code. So, it only made sense to build this site to organize these projects and share them with the world! And since I've been programming websites and software for over 12 years now, there's plenty to show!</p>
              </div>

              <div className="about-text-container lg:max-w-4/5">
                <p>When I'm not at my computer, I love taking nature photography, practicing yoga, and baking bread from scratch!</p>
              </div>

              <div className="about-text-container lg:max-w-4/5">
                <p>Currently, I'm searching for work in the Greater Toronto Area! If you're looking for a new developer to join your team, <a href="mailto:violetmaydev@gmail.com" className="inline-link">send me an email</a> at violetmaydev@gmail.com!</p>
              </div>

              
              
            </div>
          </div>

        </div> 

      </div>
      
    </main>
  );
}