import "./Button.scss";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  full = false,
  className = "",
  onClick,
}) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size} ${full ? "full" : ""} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
