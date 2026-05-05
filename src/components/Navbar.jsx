import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

// Images
import logo from '../assets/tah-favicon.svg'

function Navbar() {
    const location = useLocation()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isDestinationsOpen, setIsDestinationsOpen] = useState(false)
    const [isDomesticOpen, setIsDomesticOpen] = useState(true)
    const [isInternationalOpen, setIsInternationalOpen] = useState(false)
    const [isThemePackagesOpen, setIsThemePackagesOpen] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768)
        }

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        checkMobile()
        handleScroll()

        window.addEventListener('resize', checkMobile)
        window.addEventListener('scroll', handleScroll, { passive: true })

        return () => {
            window.removeEventListener('resize', checkMobile)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    const toggleMenu = () => {
        setIsMenuOpen((prev) => !prev);
        setIsDestinationsOpen(false);
        setIsDomesticOpen(false);
        setIsInternationalOpen(false);
        setIsThemePackagesOpen(false);
    }

    const closeMenu = () => {
        setIsMenuOpen(false);
        setIsDestinationsOpen(false);
        setIsDomesticOpen(false);
        setIsInternationalOpen(false);
        setIsThemePackagesOpen(false);
    }

    const handleDestinationsClick = () => {
        if (isMobile) {
            setIsDestinationsOpen((prev) => !prev)
        }
    }

    const handleDestinationsHover = (enter) => {
        if (!isMobile) {
            setIsDestinationsOpen(enter)
        }
    }

    const handleThemePackagesClick = () => {
        if (isMobile) {
            setIsThemePackagesOpen((prev) => !prev)
        }
    }

    const handleThemePackagesHover = (enter) => {
        if (!isMobile) {
            setIsThemePackagesOpen(enter)
        }
    }

    const destinations = {
        domestic: ['Andaman', 'Goa', 'Kerala', 'Ladakh', 'Kashmir'],
        international: ['Dubai', 'Thailand', 'Singapore', 'Malaysia', 'Bali', 'Hong Kong', 'Europe', 'Vietnam', 'Maldives', 'Australia', 'Mauritius', 'Japan', 'Georgia', 'Almaty']
    }

    const themePackages = ['Family', 'Honeymoon']

    const links = [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about' },
        { label: 'Destinations', href: '#destinations', hasDropdown: true },
        { label: 'Theme Packages', href: '#theme-packages', hasDropdown: true },
        // { label: 'Hotels', href: '#hotels' },
        { label: 'Contact', href: '/contact' }
    ]

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-brand">
                <div className="logo-container">
                 
                    <Link to="/" className="logo-link">
                        <img src={logo} alt="TAH Holidays" className="logo" />
                
                    </Link>
                     
                </div>
            </div>

            <div
                className="nav-toggle"
                aria-label="Toggle navigation menu"
                aria-expanded={isMenuOpen}
                onClick={toggleMenu}
            >
                <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>

            <div className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
                <ul className="nav-links">
                    {links.map((link) => (
                        <li
                            key={link.label}
                            className={link.hasDropdown ? 'dropdown-item' : ''}
                        >
                            {link.label === 'Destinations' ? (
                                <div
                                    onMouseEnter={() => handleDestinationsHover(true)}
                                    onMouseLeave={() => handleDestinationsHover(false)}
                                >
                                    <button
                                        className="dropdown-toggle"
                                        onClick={handleDestinationsClick}
                                    >
                                        {link.label}
                                        <i className={`fa-solid fa-chevron-${isDestinationsOpen ? 'up' : 'down'}`}></i>
                                    </button>
                                    <div className={`dropdown-menu ${isDestinationsOpen ? 'open' : ''}`}>
                                        <div className="dropdown-content">
                                            <div className="dropdown-column"
                                                onMouseEnter={() => !isMobile && setIsDomesticOpen(true)}
                                                onMouseLeave={() => !isMobile && setIsDomesticOpen(false)}
                                            >
                                                <button
                                                    className="dropdown-toggle sub-dropdown-toggle"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        setIsDomesticOpen(!isDomesticOpen)
                                                    }}
                                                >
                                                    Domestic
                                                    <i className={`fa-solid fa-chevron-${isDomesticOpen ? 'up' : 'down'}`}></i>
                                                </button>
                                                <div className={`sub-dropdown ${isDomesticOpen ? 'open' : ''}`}>
                                                    <ul>
                                                        {destinations.domestic.map((dest) => (
                                                            <li key={dest}>
                                                                <Link to={`/${dest.toLowerCase()}`} onClick={closeMenu}>
                                                                    {dest}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="dropdown-column"
                                                onMouseEnter={() => !isMobile && setIsInternationalOpen(true)}
                                                onMouseLeave={() => !isMobile && setIsInternationalOpen(false)}
                                            >
                                                <button
                                                    className="dropdown-toggle sub-dropdown-toggle"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        setIsInternationalOpen(!isInternationalOpen)
                                                    }}
                                                >
                                                    International
                                                    <i className={`fa-solid fa-chevron-${isInternationalOpen ? 'up' : 'down'}`}></i>
                                                </button>
                                                <div className={`sub-dropdown ${isInternationalOpen ? 'open' : ''}`}>
                                                    <ul>
                                                        {destinations.international.map((dest) => (
                                                            <li key={dest}>
                                                                <Link to={dest === 'Hong Kong' ? '/hong-kong' : `/${dest.toLowerCase()}`} onClick={closeMenu}>
                                                                    {dest}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : link.label === 'Theme Packages' ? (
                                <div
                                    onMouseEnter={() => handleThemePackagesHover(true)}
                                    onMouseLeave={() => handleThemePackagesHover(false)}
                                >
                                    <button
                                        className="dropdown-toggle"
                                        onClick={handleThemePackagesClick}
                                    >
                                        {link.label}
                                        <i className={`fa-solid fa-chevron-${isThemePackagesOpen ? 'up' : 'down'}`}></i>
                                    </button>
                                    <div className={`dropdown-menu ${isThemePackagesOpen ? 'open' : ''}`}>
                                        <div className="dropdown-content">
                                            <div className="dropdown-column">
                                                <ul>
                                                    {themePackages.map((theme) => (
                                                        <li key={theme}>
                                                            <Link to={`/theme-packages/${theme.toLowerCase()}`} onClick={closeMenu}>
                                                                {theme}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : link.href.startsWith('/') ? (
                                <Link
                                    to={link.href}
                                    onClick={closeMenu}
                                    className={`nav-link ${location.pathname === link.href ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ) : (
                                <a href={link.href} onClick={closeMenu}>
                                    {link.label}
                                </a>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

export default Navbar
