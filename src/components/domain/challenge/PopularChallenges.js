import "./PopularChallenges.scss";

import ChallengeCard from "./ChallengeCard";

import data from "../../../assets/data/ChallengeData.json";

const PopularChallenges = () => {
  return (
    <section className="popular-section">
      <div className="section-header">
        <h3>인기 챌린지</h3>

        <button>전체보기</button>
      </div>

      <div className="challenge-list">
        {data.map((item) => (
          <ChallengeCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default PopularChallenges;
