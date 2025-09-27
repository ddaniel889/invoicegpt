import styles from "./Button.module.css";

const combineClasses = (...args) => {
    return args
        .filter(Boolean)
        .map(arg => {
            if (typeof arg === 'string') return arg;
            if (typeof arg === 'object' && arg !== null) {
                return Object.keys(arg)
                    .filter(key => arg[key])
                    .join(' ');
            }
            return '';
        })
        .join(' ')
        .trim();
};

const Button = ({
    children,
    variation = "primary",
    size = "md", 
    isIcon = false,
    className,
    ...props
}) => {
    const buttonClasses = combineClasses(
        styles.button,
        styles[variation],
        styles[size],
        isIcon ? styles.icon : '',
        className
    );

    return (
        <button type="button" className={buttonClasses} {...props}>
            {children}
        </button>
    );
};

export default Button;