import styles from "./Button.module.css";

const Button = ({
    children,
    variation = "primary",
    size = "md", 
    isIcon = false,
    className,
    ...props
}) => {
    const buttonClasses = classNames(
        styles.button,
        styles[variation],
        styles[size],
        {
            [styles.icon]: isIcon,
        },
        className
    );

    return (
        <button type="button" className={buttonClasses} {...props}>
            {children}
        </button>
    );
};

export default Button;