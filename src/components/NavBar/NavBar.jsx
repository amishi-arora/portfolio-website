import styles from "./NavBar.module.css"
import { useState, useEffect, useCallback } from "react";
import { sections } from "../../descriptions";

export default function NavBar() {
    const [highlightedSection, setHighlightedSection] = useState("Home");

    function scrollToSection(id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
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
        setHighlightedSection(current);
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [handleScroll])

    return (
        <nav className={styles.navBar}>
            <div className={styles.linksGroup}>
                <button className={`${styles.link} ${highlightedSection === 'Home' ? styles.active : ''}`} onClick={() => scrollToSection("homeSection")}>Home</button>
                <button className={`${styles.link} ${highlightedSection === 'About' ? styles.active : ''}`} onClick={() => scrollToSection("aboutSection")}>About</button>
                <button className={`${styles.link} ${highlightedSection === 'Experience' ? styles.active : ''}`} onClick={() => scrollToSection("experienceSection")}>Experience</button>
                <button className={`${styles.link} ${highlightedSection === 'Projects' ? styles.active : ''}`} onClick={() => scrollToSection("projectSection")}>Projects</button>
            </div>
            <div className={styles.contact}>
                <a href="https://github.com/amishi-arora" target="_blank"><i className="fa-brands fa-github"></i></a>
                <a href="https://www.linkedin.com/in/amishi-arora/" target="_blank"><i className="fa-brands fa-linkedin"></i></a>
                <a href="mailto:amishia859@gmail.com" target="_blank"><i className="fa-regular fa-envelope"></i></a>
            </div>
        </nav>
    )
}
