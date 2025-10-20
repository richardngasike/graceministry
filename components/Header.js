'use client';
     import { useState } from 'react';
     import Link from 'next/link';
     import './header.css';

     export default function Header() {
       const [isOpen, setIsOpen] = useState(false);
       const [dropdownOpen, setDropdownOpen] = useState(null);

       const toggleMenu = () => setIsOpen(!isOpen);
       const closeMenu = () => {
         setIsOpen(false);
         setDropdownOpen(null);
       };
       const toggleDropdown = (menu) => {
         setDropdownOpen(dropdownOpen === menu ? null : menu);
       };

       return (
         <header className="header">
           <div className="logo">
             <img src="/gmlogo.enc" alt="Grace Ministry Logo" />
             <span className="logo-title">Grace Ministry</span>
           </div>
           <nav className={`nav ${isOpen ? 'open' : ''}`}>
             <ul>
               <li>
                 <Link href="/" onClick={closeMenu}>Home</Link>
               </li>
               <li className="dropdown">
                 <div className="dropdown-header">
                   <Link href="/about" onClick={closeMenu}>About</Link>
                   <span
                     className="dropdown-icon"
                     onClick={() => toggleDropdown('about')}
                   >
                     <i className={`fas fa-chevron-${dropdownOpen === 'about' ? 'up' : 'down'}`}></i>
                   </span>
                 </div>
                 
               </li>
               <li>
                 <Link href="/contact" onClick={closeMenu}>Contact</Link>
               </li>
               <li className="dropdown">
                 <div className="dropdown-header">
                   <Link href="/downloads" onClick={closeMenu}>Downloads</Link>
                   <span
                     className="dropdown-icon"
                     onClick={() => toggleDropdown('downloads')}
                   >
                     <i className={`fas fa-chevron-${dropdownOpen === 'downloads' ? 'up' : 'down'}`}></i>
                   </span>
                 </div>
                 
               </li>
               <li className="dropdown">
                 <div className="dropdown-header">
                   <Link href="/news" onClick={closeMenu}>News</Link>
                   <span
                     className="dropdown-icon"
                     onClick={() => toggleDropdown('news')}
                   >
                     <i className={`fas fa-chevron-${dropdownOpen === 'news' ? 'up' : 'down'}`}></i>
                   </span>
                 </div>
                
               </li>
               <li>
                 <Link href="/donate" onClick={closeMenu}>Donate</Link>
               </li>
               <li>
                 <Link href="/leadership" onClick={closeMenu}>Leadership</Link>
               </li>
               <li>
                 <Link href="/testimonials" onClick={closeMenu}>Testimonials</Link>
               </li>
             </ul>
           </nav>
           <button className="menu-toggle" onClick={toggleMenu}>
             {isOpen ? '✕' : '☰'}
           </button>
         </header>
       );
     }