import "./MyChallenge.scss";

import Card from "../../common/Card/Card";
import ProgressBar from "../../common/ProgressBar/ProgressBar";
import Chip from "../../common/Chip/Chip";

const MyChallenge = () => {
  return (
    <section className="my-challenge-section">
      <div className="section-header">
        <h3>내 챌린지</h3>

        <button>전체보기</button>
      </div>

      <Card className="my-challenge-card" padding="lg">
        <div className="challenge-top">
          <div className="badge">5K</div>

          <div className="content">
            <div className="title-wrap">
              <h4>5km 완주 챌린지</h4>

              <Chip label="진행중" />
            </div>

            <p>2026.04.01 ~ 2026.04.30</p>
          </div>
        </div>

        <div className="progress-wrap">
          <ProgressBar value={72} />

          <span>72%</span>
        </div>

        <div className="challenge-stats">
          <div>
            <strong>3 / 10</strong>
            <span>운동 횟수</span>
          </div>

          <div>
            <strong>3.7 / 5km</strong>
            <span>누적 거리</span>
          </div>

          <div>
            <strong>8일 남음</strong>
            <span>남은기간</span>
          </div>
        </div>
      </Card>
    </section>
  );
};

export default MyChallenge;
