'use client'
import Link from 'next/link';
import Image from 'next/image';

export function Navbar() {
  return (
    <header className="main-header">
      <div className="header-sticky">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <Link className="navbar-brand" href="/">
              <Image
                src="/assets/images/logo/logo.png"
                alt="Logo"
                width={120}
                height={40}
              />
            </Link>
            <div className="collapse navbar-collapse main-menu">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="/">Home</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/">Home - Main</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/">Home - Image</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/">Home - Video</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/about">About Us</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/services">Services</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/blog">Blog</Link>
                  </li>
                  <li className="nav-item submenu">
                    <Link className="nav-link" href="#">Pages</Link>
                    <ul>
                      <li className="nav-item">
                        <Link className="nav-link" href="/services/service-details">Service Details</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/blog/blog-details">Blog Details</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/projects">Projects</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/projects/project-details">Projects details</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/team">Our Team</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/team/team-details">Team Details</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/testimonials">Testimonials</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/gallery/image">Image Gallery</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/gallery/video">Video Gallery</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/faqs">FAQs</Link>
                      </li>
                      <li className="nav-item">
                        <Link className="nav-link" href="/404">404</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" href="/contact">Contact Us</Link>
                  </li>
                </ul>
              </div>
              <div className="header-btn">
                <Link href="/contact" className="btn-primary-grediant">Get Started</Link>
              </div>
            </div>
            <div className="navbar-toggle"></div>
          </div>
        </nav>
        <div className="responsive-menu"></div>
      </div>
    </header>
  );
}