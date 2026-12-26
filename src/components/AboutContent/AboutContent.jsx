import styles from "./AboutContent.module.css";
import headshot from "../../assets/headshot.png";
import { interests } from "../../descriptions";

export default function AboutContent({ content }) {
    return (
        <div data-aos="fade-up" data-aos-delay="200" className={styles.about}>
            <div className={styles.photo}>
                <img src={headshot} alt="Amishi headshot image" />
            </div>

            <div className={styles.text}>
                <h2 className={styles.title}>
                    About Me
                    <span className={styles.sparkleTop} aria-hidden="true">✦</span>
                    <span className={styles.sparkleBottom} aria-hidden="true">✦</span>
                </h2>

                {content.map((p, i) => <p key={i}>{p}</p>)}

                <h3 className={styles.label}>Outside of tech</h3>
                <ul className={styles.notes}>
                    {interests.map(({ name, desc, icon }) => (
                        <li key={name}>
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
                            {name} <br />
                            <small>{desc}</small>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}