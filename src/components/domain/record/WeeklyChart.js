
import "./WeeklyChart.scss";
import Card from "../../common/Card/Card";

const weeklyData = [
  { day: "월", value: 3.2 },
  { day: "화", value: 3.2 },
  { day: "수", value: 0.8 },
  { day: "목", value: 4.8 },
  { day: "금", value: 1.5 },
  { day: "토", value: 5.0 },
  { day: "일", value: 2.2 },
];

const WeeklyChart = () => {
  const maxValue = Math.max(...weeklyData.map((item) => item.value));

  return (
    <section className="weekly-section">
      <div className="section-header">
        <h3>주간 활동</h3>

        <button>전체보기</button>
      </div>

      <Card className="weekly-chart" padding="lg">
        <div className="chart-header">
          <div className="left">
            <h4>4월 3주차</h4>
            <p>4.13 - 4.19</p>
          </div>

          <div className="right">
            <span>총 거리</span>
            <strong>18.6km</strong>
          </div>
        </div>

        <div className="chart-area">
          {weeklyData.map((item, index) => (
            <div className="bar-item" key={index}>
              <span className="value">{item.value}</span>

              <div className="bar-wrap">
                <div
                  className={`bar ${item.value >= 4 ? "active" : ""}`}
                  style={{
                    height: `${(item.value / maxValue) * 120}px`,
                  }}
                />
              </div>

              <span className="day">{item.day}</span>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
};

export default WeeklyChart;
