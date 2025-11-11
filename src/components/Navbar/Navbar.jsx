import React from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
const Navbar = () => {
  return (
    <div className='navbar-wrapper'>
        <div className="navbar-left">
            <a href="/" className="logo-link active" aria-current="page">
            <img src={assets.logo_Wowup} alt="" className='logo_contract' />
            </a>
            <nav className="navbar-menu">
                <a href="#" className='menu-link active services'>dịch vụ</a>
                <a href="#" className='menu-link active projects'>dự án</a>
                <a href="#" className='menu-link active article'>bài viết</a>
            </nav>
        </div>

      <div className="navbar-right">
        <a href="#" className='language'>
            <span className="language-text">EN</span>
            <span className="language-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                  <path d="M4 6.5L8 10.5L12 6.5" stroke="#F2F2F2" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </span>
        </a>
        <a href="https://drive.google.com/file/d/1gFv8ygmd3Bqhaco5m72qQXDvPqIxapvJ/view" rel="noopener noreferrer" target="_blank" className="portfolio-button">
              <span>Hồ sơ công ty</span>
        </a>
        <a href="#let_talk" className="contact-button active" aria-current="page">Liên hệ</a>
      </div>
    </div>
  )
}

export default Navbar
