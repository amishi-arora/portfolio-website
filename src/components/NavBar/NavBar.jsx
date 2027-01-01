import styles from "./NavBar.module.css"
import { useState, useEffect, useCallback, useRef } from "react";
import { sections } from "../../descriptions";

export default function NavBar() {
    const [highlightedSection, setHighlightedSection] = useState("Home");
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const lastY = useRef(0);
    const clickScroll = useRef(null);

    function scrollToSection(id) {
        const el = document.getElementById(id);
        if (!el) return;

        setHighlightedSection(sections.find((s) => s.id === id).label);
        clearTimeout(clickScroll.current);
        clickScroll.current = setTimeout(() => (clickScroll.current = null), 150);
        el.scrollIntoView({ behavior: "smooth" });
    }

    const handleScroll = useCallback(() => {
        const marker = window.innerHeight / 2;
        let current = sections[0].label;

        for (const s of sections) {
            const el = document.getElementById(s.id);
            if (el && el.getBoundingClientRect().top <= marker) {
                current = s.label;
            }
        }
        if (clickScroll.current) {
            // still scrolling from a click, so wait until it stops
            clearTimeout(clickScroll.current);
            clickScroll.current = setTimeout(() => (clickScroll.current = null), 150);
        } else {
            setHighlightedSection(current);
        }
        const y = window.scrollY;
        setScrolled(y > 20);
        if (Math.abs(y - lastY.current) > 5) {
            setHidden(y > lastY.current && y > 80);
            lastY.current = y;
        }
    }, []);

    useEffect(() => {
        handleScroll(); // correct state if the page loads mid-scroll
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [handleScroll])

    return (
        <nav className={`${styles.navBar} ${hidden ? styles.hidden : ""} ${scrolled ? styles.scrolled : ""}`}>
            <div className={styles.linksGroup}>
                <button className={`${styles.link} ${highlightedSection === 'Home' ? styles.active : ''}`} onClick={() => scrollToSection("homeSection")}>Home</button>
                <button className={`${styles.link} ${highlightedSection === 'About' ? styles.active : ''}`} onClick={() => scrollToSection("aboutSection")}>About</button>
                <button className={`${styles.link} ${highlightedSection === 'Experience' ? styles.active : ''}`} onClick={() => scrollToSection("experienceSection")}>Experience</button>
                <button className={`${styles.link} ${highlightedSection === 'Projects' ? styles.active : ''}`} onClick={() => scrollToSection("projectSection")}>Projects</button>
            </div>
            <div className={styles.contact}>
                <a href="https://github.com/amishi-arora" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                <a href="https://www.linkedin.com/in/amishi-arora/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin"></i></a>
                <a href="mailto:amishia859@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email"><i className="fa-regular fa-envelope"></i></a>
            </div>
        </nav>
    )
}