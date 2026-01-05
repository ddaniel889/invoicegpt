import styles from "./SelectModel.module.css";

const SelectModel = ({ onChange, value, options, isDark }) => {


    return (
        <select className={isDark ? styles.selectDark : styles.select} onChange={onChange} value={value}>
            {options.map((option) => (
                <option key={option.id} value={option.id}>
                    {option.name} (${option.cost})
                </option>
            ))}
        </select>
    );
};


export default SelectModel
        