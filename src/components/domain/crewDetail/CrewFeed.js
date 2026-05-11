import "./CrewFeed.scss";

import Card from "../../common/Card/Card";

import FeedImg from "../../../assets/images/feed-1.png";
import ProfileImg from "../../../assets/images/account-img.png";

const CrewFeed = () => {
  return (
    <section className="crew-feed">
      <div className="section-header">
        <h3>진행 중인 챌린지</h3>

        <button>전체보기</button>
      </div>

      <div className="feed-list">
        <Card className="feed-card">
          <div className="top">
            <div className="profile">
              <img src={ProfileImg} alt="profile" />

              <div>
                <h4>민지 러너</h4>
                <p>2시간 전</p>
              </div>
            </div>

            <img className="feed-image" src={FeedImg} alt="feed" />
          </div>

          <p className="feed-text">
            오늘도 5km 완주!
            <br />
            다음 목표는 10km예요 🔥
          </p>
        </Card>
      </div>
    </section>
  );
};

export default CrewFeed;
