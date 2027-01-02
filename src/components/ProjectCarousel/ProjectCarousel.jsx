import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react'
import styles from "./ProjectCarousel.module.css"
import ProjectSlide from '../ProjectSlide/ProjectSlide'
import { projectDescriptions } from "../../descriptions.js";

export default function ProjectCarousel() {
    const [carouselRef, carouselApi] = useEmblaCarousel({ loop: true, duration: 30 })
    const [scrollSnaps, setScrollSnaps] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const goToPrev = () => carouselApi?.scrollPrev()
    const goToNext = () => carouselApi?.scrollNext()
    const goTo = (index) => carouselApi?.scrollTo(index)

    const setupSnaps = useCallback((api) => {
        setScrollSnaps(api.scrollSnapList());
    }, []);

    const onSelect = useCallback((api) => {
        setSelectedIndex(api.selectedScrollSnap());
    }, []);

    useEffect(() => {
        if (!carouselApi) return;
        setupSnaps(carouselApi)
        onSelect(carouselApi);
        carouselApi.on('select', onSelect);
        carouselApi.on('reInit', setupSnaps);
    }, [carouselApi, setupSnaps, onSelect])


    return (
        <div data-aos="fade-up" data-aos-delay="200" className={styles.wrapper}>
            <h2>Projects</h2>
            <div className={styles.viewport} ref={carouselRef}>
                <div className={styles.container}>
                    {projectDescriptions.map((p, index) => <ProjectSlide key={p.title} title={p.title} description={p.description} image={p.image} tags={p.tags} gitHubLink={p.gitHubLink} demoLink={p.demoLink} isSelected={index === selectedIndex} onPick={() => goTo(index)} />)}
                </div>
            </div>

            <div className={styles.controls}>
                <button type="button" aria-label="Previous project" className={styles.arrow} onClick={goToPrev}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 7Q9 11 9 12Q9 13 14 17" /></svg>
                </button>

                <div className={styles.dotsContainer}>
                    {scrollSnaps.map((_, index) => {
                        const isActive = index === selectedIndex;
                        return <button
                            type="button"
                            aria-label={`Go to project ${index + 1}`}
                            aria-current={isActive}
                            className={`${styles.slideDots} ${isActive ? styles.highlightedDot : ""}`}
                            key={index}
                            onClick={() => goTo(index)}
                        ></button>
                    })}
                </div>

                <button type="button" aria-label="Next project" className={styles.arrow} onClick={goToNext}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7Q15 11 15 12Q15 13 10 17" /></svg>
                </button>
            </div>
        </div>
    )
}