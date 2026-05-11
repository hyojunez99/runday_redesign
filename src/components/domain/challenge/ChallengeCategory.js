import "./ChallengeCategory.scss";

import { useState } from "react";

import Card from "../../common/Card/Card";
import Chip from "../../common/Chip/Chip";

import { FiUsers, FiChevronRight } from "react-icons/fi";

import data from "../../../assets/data/ChallengeData.json";

import Challenge1 from "../../../assets/images/challenge-1.png";
import Challenge2 from "../../../assets/images/challenge-2.png";
import Challenge3 from "../../../assets/images/challenge-3.png";

const categories = ["전체", "거리", "시간", "걷기"];

const imageMap = {
  "challenge-1.png": Challenge1,
  "challenge-2.png": Challenge2,
  "challenge-3.png": Challenge3,
};

const ChallengeCategory = () => {
  const [category, setCategory] = useState("전체");

  const filteredData =
    category === "전체"
      ? data
      : data.filter((item) => item.category === category);

  return (
    <section className="challenge-category">
      <div className="section-header">
        <h3>챌린지 유형</h3>

        <button>
          전체보기
          <FiChevronRight />
        </button>
      </div>

      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="challenge-list">
        {filteredData.map((item) => (
          <Card key={item.id} className="challenge-card" padding="sm">
            <div className="image-wrap">
              <img src={imageMap[item.image]} alt={item.title} />

              {item.type && (
                <span className={`badge ${item.type.toLowerCase()}`}>
                  {item.type}
                </span>
              )}
            </div>

            <div className="card-content">
              <div className="top">
                <Chip label={item.level} />

                <span className="people">
                  <FiUsers />
                  {item.people}
                </span>
              </div>

              <h4>{item.title}</h4>

              <p>{item.date}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ChallengeCategory;
