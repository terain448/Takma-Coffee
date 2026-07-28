import styles from "./Button.module.css";

function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  onClick,
  ...props
}) {
  const buttonClassName = [
    styles.button,
    styles[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={buttonClassName}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;