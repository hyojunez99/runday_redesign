import "./CrewStats.scss";

import Card from "../../common/Card/Card";

import { FiEdit3, FiActivity, FiClock, FiAward } from "react-icons/fi";

const stats = [
  {
    icon: <FiEdit3 />,
    title: "활동적인 크루",
    value: "주 3회 이상",
  },
  {
    icon: <FiActivity />,
    title: "누적 거리",
    value: "1,285,430km",
  },
  {
    icon: <FiClock />,
    title: "평균 페이스",
    value: "6'15”",
  },
  {
    icon: <FiAward />,
    title: "챌린지",
    value: "2개 진행중",
  },
];

const CrewStats = () => {
  return (
    <Card className="crew-stats">
      {stats.map((item, index) => (
        <div className="stat-item" key={index}>
          <div className="icon">{item.icon}</div>

          <h4>{item.title}</h4>

          <p>{item.value}</p>
        </div>
      ))}
    </Card>
  );
};

export default CrewStats;
