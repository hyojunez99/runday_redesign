import "./CrewBanner.scss";

import Button from "../../common/Button/Button";

import BannerImg from "../../../assets/images/crew-banner.png";

const CrewBanner = () => {
  return (
    <section className="crew-banner">
      <div className="banner-content">
        <span>혼자는 이제 그만!</span>

        <h2>
          같이 뛰면 더 즐거워요
        </h2>

        <p>
          크루와 함께 목표를 달성해 보세요
        </p>

        <Button variant="secondary" size="sm">
          크루 만들기
        </Button>
      </div>

      <img src={BannerImg} alt="crew-banner" />
    </section>
  );
};

export default CrewBanner;