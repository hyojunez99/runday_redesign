import "./StoreBanner.scss";

import Button from "../../common/Button/Button";

import BannerImg from "../../../assets/images/store-banner.png";

const StoreBanner = () => {
  return (
    <section className="store-banner">
      <div className="banner-content">
        <span>야간 러닝 추천</span>

        <h2>
          야간 러닝, 안전하고
          <br />
          스타일리시하게
        </h2>

        <p>야간 러너를 위한 필수 아이템 모음</p>

        <Button variant="secondary" size="sm">
          자세히 보기
        </Button>
      </div>

      <img src={BannerImg} alt="banner" />
    </section>
  );
};

export default StoreBanner;
