import { BrowserRouter, Route, Routes, Link } from "react-router";

export function Blog({ message }: { message: string }) {
  return (
    <main className="">
      <div className="layout">

        <div className="topbar flex flex-col sm:flex-row lg:hidden fixed justify-around sm:justify-between inset-x-0 top-0 h-14 z-10 border-b-1">
          <div className="topbar-title-name flex">
            <Link to="/" className="flex">VioletMay.dev</Link>
          </div>
          <nav className="topbar-nav-list flex">
            <Link to="/" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link">Home</Link>
            <Link to="/projects" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link ">Projects</Link>
            <Link to="/blog" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 mr-2 font-light topbar-nav-link topbar-current-link">Blog</Link>
            <Link to="/about" className="flex lg:hidden pt-1 pb-1 pr-4 pl-4 font-light topbar-nav-link ">About</Link>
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
            <p className="font-light text-sm">I'm Violet! Developer, designer, problem solver. Speaks English and French. Bienvenue!</p>
          </section>
          <section className="sidebar-section">
            <nav className="sidebar-nav-list">
              <Link to="/" className="flex pt-1 pb-1 pr-4 pl-4 mb-2 font-light sidebar-nav-link">Home</Link>
              <Link to="/projects" className="flex pt-1 pb-1 pr-4 pl-4 mb-2 font-light sidebar-nav-link ">Projects</Link>
              <Link to="/blog" className="flex pt-1 pb-1 pr-4 pl-4 mb-2 font-light sidebar-nav-link sidebar-current-link">Blog</Link>
              <Link to="/about" className="flex pt-1 pb-1 pr-4 pl-4 font-light sidebar-nav-link">About</Link>
            </nav>
          </section>
        </div>

        <div className="wrapper">
          <div className="sub-wrapper flex">
            <div className="wrapper-content">

              <header className="">
                <h1 className="page-title">Blog</h1>
                <p className="page-description">Behind the scenes musings on my past projects!</p>
              </header>

              <div className="blog-posts grid">

                <div className="post-card">
                  <div className="post-text">
                    <p className="post-title">Placeholder Text 1</p>
                    <p className="text-sm post-description">Well, here is the body text! I'll write something clever or witty for each post here, and then...</p>
                  </div>
                </div>
                

                <div className="post-card">
                  <div className="post-text">
                    <p className="post-title">Placeholder Text 1</p>
                    <p className="text-sm post-description">Well, here is the body text! I'll write something clever or witty for each post here, and then...</p>
                  </div>
                </div>

                <div className="post-card">
                  <div className="post-text">
                    <p className="post-title">Placeholder Text 1</p>
                    <p className="text-sm post-description">Well, here is the body text! I'll write something clever or witty for each post here, and then...</p>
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