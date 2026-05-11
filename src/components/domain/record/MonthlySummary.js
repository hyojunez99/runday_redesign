import "./MonthlySummary.scss";

import { FiActivity, FiClock, FiTrendingUp } from "react-icons/fi";

const MonthlySummary = () => {
  return (
    <section className="monthly-summary">
      <div className="summary-top">
        <div className="month-info">
          <span className="label">2026년 4월</span>

          <h1>33.0 km</h1>

          <p>이번 달 총 러닝 거리</p>
        </div>

        <div className="goal-badge">
          <span>목표 달성률</span>

          <strong>82%</strong>
        </div>
      </div>

      <div className="summary-stats">
        <div className="stat-item">
          <div className="icon">
            <FiActivity />
          </div>

          <div className="content">
            <span>러닝 횟수</span>
            <strong>9회</strong>
          </div>
        </div>

        <div className="stat-item">
          <div className="icon">
            <FiClock />
          </div>

          <div className="content">
            <span>총 시간</span>
            <strong>3:04:15</strong>
          </div>
        </div>

        <div className="stat-item">
          <div className="icon">
            <FiTrendingUp />
          </div>

          <div className="content">
            <span>평균 페이스</span>
            <strong>5’34”</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MonthlySummary;
