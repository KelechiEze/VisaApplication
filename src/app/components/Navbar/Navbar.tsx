'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, FileText, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 800);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = (dropdown: string) => {
    if (activeDropdown === dropdown) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(dropdown);
    }
  };

  const handleDropdownMouseEnter = (dropdown: string) => {
    if (!isMobile) {
      setActiveDropdown(dropdown);
    }
  };

  const handleDropdownMouseLeave = () => {
    if (!isMobile) {
      setActiveDropdown(null);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link href="/" className="navbar-logo" onClick={closeMobileMenu}>
          <Globe className="logo-icon" />
          <span>Global Visa Portal</span>
        </Link>

        {/* Mobile menu toggle */}
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navbar links */}
        <div className={`navbar-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {/* Visa Dropdown */}
          <div
            className="navbar-item"
            onMouseEnter={() => handleDropdownMouseEnter('visa')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button
              className="navbar-link"
              onClick={() => toggleDropdown('visa')}
            >
              <FileText size={18} />
              <span>Visa Types</span>
              <ChevronDown
                size={16}
                className={activeDropdown === 'visa' ? 'rotate' : ''}
              />
            </button>
            <div
              className={`dropdown-menu ${
                activeDropdown === 'visa' ? 'active' : ''
              }`}
            >
              <Link href="/visa/tourist" className="dropdown-item" onClick={closeMobileMenu}>
                Tourist Visa
              </Link>
              <Link href="/visa/student" className="dropdown-item" onClick={closeMobileMenu}>
                Student Visa
              </Link>
              <Link href="/visa/work" className="dropdown-item" onClick={closeMobileMenu}>
                Work Visa
              </Link>
              <Link href="/visa/transit" className="dropdown-item" onClick={closeMobileMenu}>
                Transit Visa
              </Link>
            </div>
          </div>

          {/* Guidelines Dropdown */}
          <div
            className="navbar-item"
            onMouseEnter={() => handleDropdownMouseEnter('guidelines')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button
              className="navbar-link"
              onClick={() => toggleDropdown('guidelines')}
            >
              <FileText size={18} />
              <span>Guidelines</span>
              <ChevronDown
                size={16}
                className={activeDropdown === 'guidelines' ? 'rotate' : ''}
              />
            </button>
            <div
              className={`dropdown-menu ${
                activeDropdown === 'guidelines' ? 'active' : ''
              }`}
            >
              <Link href="/guidelines/application" className="dropdown-item" onClick={closeMobileMenu}>
                Application Process
              </Link>
              <Link href="/guidelines/documents" className="dropdown-item" onClick={closeMobileMenu}>
                Required Documents
              </Link>
              <Link href="/guidelines/fees" className="dropdown-item" onClick={closeMobileMenu}>
                Fees & Payment
              </Link>
              <Link href="/guidelines/processing" className="dropdown-item" onClick={closeMobileMenu}>
                Processing Times
              </Link>
            </div>
          </div>

          {/* Support Dropdown */}
          <div
            className="navbar-item"
            onMouseEnter={() => handleDropdownMouseEnter('support')}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button
              className="navbar-link"
              onClick={() => toggleDropdown('support')}
            >
              <HelpCircle size={18} />
              <span>Support</span>
              <ChevronDown
                size={16}
                className={activeDropdown === 'support' ? 'rotate' : ''}
              />
            </button>
            <div
              className={`dropdown-menu ${
                activeDropdown === 'support' ? 'active' : ''
              }`}
            >
              <Link href="/support/faq" className="dropdown-item" onClick={closeMobileMenu}>
                FAQ
              </Link>
              <Link href="/support/contact" className="dropdown-item" onClick={closeMobileMenu}>
                Contact Us
              </Link>
              <Link href="/support/track" className="dropdown-item" onClick={closeMobileMenu}>
                Track Application
              </Link>
            </div>
          </div>

          {/* Apply Now CTA */}
          <Link href="/apply" className="navbar-cta" onClick={closeMobileMenu}>
            Apply Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;