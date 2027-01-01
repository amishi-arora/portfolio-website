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
                    <i className="fa-solid fa-chevron-left"></i>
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
                    <i className="fa-solid fa-chevron-right"></i>
                </button>
            </div>
        </div>
    )
}