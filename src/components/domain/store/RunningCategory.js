import "./RunningCategory.scss";

import { FiMoon, FiSun, FiCloudRain } from "react-icons/fi";

import { GiRunningShoe } from "react-icons/gi";

const categories = [
  {
    title: "초보 러너",
    icon: <GiRunningShoe />,
  },
  {
    title: "야간 러닝",
    icon: <FiMoon />,
  },
  {
    title: "장거리 러닝",
    icon: <GiRunningShoe />,
  },
  {
    title: "우중 러닝",
    icon: <FiCloudRain />,
  },
  {
    title: "여름 러닝",
    icon: <FiSun />,
  },
];

const RunningCategory = () => {
  return (
    <section className="running-category">
      <div className="section-header">
        <h3>러닝 상황별 추천</h3>
      </div>

      <div className="category-list">
        {categories.map((item) => (
          <button key={item.title} className="category-item">
            {item.icon}
            <span>{item.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default RunningCategory;
