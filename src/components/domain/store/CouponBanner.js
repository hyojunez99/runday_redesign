import "./CouponBanner.scss";

import { FiAward } from "react-icons/fi";

const CouponBanner = () => {
  return (
    <section className="coupon-banner">
      <div className="left">
        <FiAward />

        <div>
          <h4>10km 챌린지 완주를 축하해요 🎉</h4>
          <p>완주 기념 특별 할인 쿠폰을 받아보세요</p>
        </div>
      </div>

      <button>받기</button>
    </section>
  );
};

export default CouponBanner;
