import styles from './NameText.module.css';

export default function NameText() {
    return (
        <div>
            <h1 className={styles.nameText}>
                <svg className={styles.spark} viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M6 24l16 11M29 5l7 16M5 42h13" />
                </svg>
                Hi, I'm Amishi.
            </h1>
            <p className={styles.subHeading}>Computer Science Student and Software Developer</p>
        </div>
    );
}