import "./MembershipBanner.scss";

import Button from "../../common/Button/Button";

import BannerImg from "../../../assets/images/membership-banner.png";

const MembershipBanner = () => {
  return (
    <section className="membership-banner">
      <div className="banner-content">
        <span>RunDay 멤버 특별 혜택</span>

        <h3>회원 전용 최대 20% 할인</h3>

        <Button variant="secondary" size="sm">
          혜택 보기
        </Button>
      </div>

      <img src={BannerImg} alt="membership" />
    </section>
  );
};

export default MembershipBanner;
