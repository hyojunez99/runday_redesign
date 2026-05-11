import "./Chip.scss";

const Chip = ({ label, active = false, onClick }) => {
  return (
    <button
      className={`chip ${active ? "active" : ""}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Chip;