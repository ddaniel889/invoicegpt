import styles from "./Button.module.css";
// import classNames from "classnames"; // You'll need to install this package

const Button = ({
    children,
    variation = "primary", // primary, secondary, danger, ghost, ai
    size = "md", // xxxs, xxs, xs, sm, md, lg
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