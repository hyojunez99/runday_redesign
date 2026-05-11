import "./CrewChallenge.scss";

import Card from "../../common/Card/Card";
import ProgressBar from "../../common/ProgressBar/ProgressBar";
import Chip from "../../common/Chip/Chip";

const challenges = [
  {
    title: "4주 5km 완주 챌린지",
    date: "04.01 ~ 04.28",
    progress: 60,
    people: "1,245명 참여중",
  },
  {
    title: "30일 러닝 습관 챌린지",
    date: "04.01 ~ 04.30",
    progress: 60,
    people: "1,245명 참여중",
  },
];

const CrewChallenge = () => {
  return (
    <section className="crew-challenge">
      <div className="section-header">
        <h3>진행 중인 챌린지</h3>

        <button>전체보기</button>
      </div>

      <div className="challenge-list">
        {challenges.map((item, index) => (
          <Card
            key={index}
            className={`challenge-card ${index === 1 ? "blue" : ""}`}
          >
            <Chip label="진행중" />

            <h4>{item.title}</h4>

            <p>{item.date}</p>

            <div className="progress-wrap">
              <div className="progress-text">
                <span>진행률</span>
                <strong>{item.progress}%</strong>
              </div>

              <ProgressBar value={item.progress} />
            </div>

            <span className="people">{item.people}</span>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default CrewChallenge;
