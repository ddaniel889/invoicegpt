import styles from "./index.module.css";

const Title = ({
    value
}) => {
    return (
        <h3 className={styles.title}>{value}</h3>
    )
}

export default Title;