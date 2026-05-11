import "./HotCrew.scss";

import Card from "../../common/Card/Card";

import { FiTrendingUp } from "react-icons/fi";

const HotCrew = () => {
  return (
    <section className="hot-crew-section">
      <div className="section-header">
        <h3>내 크루</h3>
        <button>더보기</button>
      </div>

      <Card className="hot-crew-card" shadow={false}>
        <div className="icon-wrap">
          <FiTrendingUp />
        </div>

        <div className="content">
          <h4>지금 가장 핫한 크루</h4>

          <p>
            많은 러너들이 활동 중이에요!
          </p>
        </div>
      </Card>
    </section>
  );
};

export default HotCrew;