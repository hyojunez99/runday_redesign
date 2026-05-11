import "./RecentRuns.scss";
import Card from "../../common/Card/Card";

import { FiActivity, FiClock } from "react-icons/fi";

import MapImg from "../../../assets/images/map-sample.png";

const runData = [
  {
    id: 1,
    date: "04.20 (오늘)",
    distance: "5.23 km",
    time: "32:15",
    pace: "6'09''",
  },

  {
    id: 2,
    date: "04.18 (금)",
    distance: "8.01 km",
    time: "49:35",
    pace: "6'11''",
  },

  {
    id: 3,
    date: "04.16 (수)",
    distance: "3.21 km",
    time: "32:16",
    pace: "6'18''",
  },
];

const RecentRuns = () => {
  return (
    <section className="recent-runs">
      <div className="section-header">
        <h3>최근 러닝 기록</h3>
        <button>전체보기</button>
      </div>

      <div className="run-list">
        {runData.map((item) => (
          <Card key={item.id} className="run-card">
            <div className="run-left">
              <div className="run-icon">
                <FiActivity />
              </div>

              <div className="run-content">
                <span className="date">{item.date}</span>

                <h4>{item.distance}</h4>

                <div className="run-meta">
                  <div className="meta-item">
                    <FiActivity />
                    <span>{item.time}</span>
                  </div>

                  <div className="meta-item">
                    <FiClock />
                    <span>{item.pace}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="map-thumbnail">
              <img src={MapImg} alt="map" />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default RecentRuns;
