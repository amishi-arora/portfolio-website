import styles from "./Experience.module.css";
import { jobs } from "../../descriptions";

export default function Experience() {
    return (
        <div className={styles.wrap}>
            <h2 className={styles.title}>Experience</h2>

            <ol className={styles.list}>
                {jobs.map((job, i) => (
                    <li key={job.company + job.role} className={styles.entry}>
                        <span className={styles.dot} aria-hidden="true" />
                        <p className={styles.date}>{job.date}</p>
                        <article
                            className={styles.card}
                            data-aos="fade-right"
                        >
                            {job.logo && (
                                <img className={styles.logo} src={job.logo} alt={`${job.company} logo`} />
                            )}
                            <h3>{job.role}</h3>
                            <div className={styles.company}>{job.company}</div>
                            <p className={styles.text}>{job.text}</p>

                            {job.tags.length > 0 && (
                                <div className={styles.tags}>
                                    {job.tags.map((t) => <span key={t}>{t}</span>)}
                                </div>
                            )}
                        </article>
                    </li>
                ))}
            </ol>
        </div>
    );
}