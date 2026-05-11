import "./Card.scss";

const Card = ({
  children,
  padding = "md",
  shadow = true,
  clickable = false,
  className = "",
}) => {
  return (
    <div
      className={`card card-${padding} 
      ${shadow ? "shadow" : ""} 
      ${clickable ? "clickable" : ""} 
      ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
