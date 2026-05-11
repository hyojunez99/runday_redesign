import "./ChallengeBanner.scss";

import Button from "../../common/Button/Button";

import BannerImg from "../../../assets/images/challenge-banner.png";

const ChallengeBanner = () => {
  return (
    <section className="challenge-banner">
      <div className="banner-content">
        <span>4월 스프링 러닝 챌린지 🌸</span>
        <h2>이번 달 50km 도전!</h2>
        <p>현재 12,482명이 함께 도전 중</p>

        <Button variant="secondary" size="sm">
          지금 참여하기
        </Button>

        <div className="banner-pagination">
          <div className="current">1 / 4</div>

          <div className="dots">
            <span className="active" />
            <span />
            <span />
          </div>
        </div>
      </div>

      <img src={BannerImg} alt="challenge-banner" />
    </section>
  );
};

export default ChallengeBanner;
