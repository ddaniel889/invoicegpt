import styles from "./index.module.css";

const Title = ({
    value,id
}) => {
    return (
        <h3 className={styles.title} id={id}>{value}</h3>
    )
}

export default Title;