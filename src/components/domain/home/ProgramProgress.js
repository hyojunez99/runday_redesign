import "./ProgramProgress.scss";
import Card from "../../common/Card/Card";
import ProgressBar from "../../common/ProgressBar/ProgressBar";

const ProgramProgress = () => {
  return (
    <Card className="program">
      
      <div className="program-txt">
        <p>진행 중 프로그램</p>
        <h3>5주차 / 8주 프로그램</h3>
        <span>진행률 60%</span>
      </div>

      <ProgressBar value={60} />
    </Card>
  );
};

export default ProgramProgress;
