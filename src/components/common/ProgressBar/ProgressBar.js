import "./ProgressBar.scss";

const ProgressBar = ({ value = 0 }) => {
  return (
    <div className="progress">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
};

export default ProgressBar;
