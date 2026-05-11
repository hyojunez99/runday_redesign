import "./WeeklySummary.scss";
import Card from "../../common/Card/Card";

const WeeklySummary = () => {
  return (
    <div className="weekly">
      <Card className="item">
        <h3>3</h3>
        <p>운동 횟수</p>
      </Card>

      <Card className="item">
        <h3>3:04:15</h3>
        <p>시간</p>
      </Card>

      <Card className="item">
        <h3>540</h3>
        <p>kcal</p>
      </Card>
    </div>
  );
};

export default WeeklySummary;
