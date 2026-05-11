import "./Achievements.scss";
import Card from "../../common/Card/Card";

import Badge1 from "../../../assets/images/badge-1-img.png";
import Badge2 from "../../../assets/images/badge-2-img.png";
import Badge3 from "../../../assets/images/badge-3-img.png";
import Badge4 from "../../../assets/images/badge-4-img.png";
import Badge5 from "../../../assets/images/badge-5-img.png";

const achievementData = [
  {
    id: 1,
    image: Badge1,
    title: "5일 연속",
    sub: "러닝",
  },
  {
    id: 2,
    image: Badge2,
    title: "1시간 달성",
    sub: "26.01.12",
  },
  {
    id: 3,
    image: Badge3,
    title: "첫 10km",
    sub: "26.04.12",
  },
  {
    id: 4,
    image: Badge4,
    title: "50km 달성",
    sub: "26.04.15",
  },
  {
    id: 5,
    image: Badge5,
    title: "100km 달성",
    sub: "미달성",
    locked: true,
  },
];

const Achievements = () => {
  return (
    <section className="achievements-section">
      <div className="section-header">
        <h3>달성 기록</h3>

        <button>전체보기</button>
      </div>

      <Card className="badges" padding="lg">
        {achievementData.map((item) => (
          <div
            key={item.id}
            className={`achievement-item ${item.locked ? "locked" : ""}`}
          >
            <img src={item.image} alt={item.title} />

            <h4>{item.title}</h4>

            <p>{item.sub}</p>
          </div>
        ))}
      </Card>
    </section>
  );
};

export default Achievements;
