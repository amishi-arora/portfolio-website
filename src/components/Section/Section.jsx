import styles from "./Section.module.css"; 
export default function Section({children, id}) {
    return <section id = {id}>
        {children}
    </section>
}