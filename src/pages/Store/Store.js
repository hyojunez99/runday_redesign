import "./Store.scss";

import StoreBanner from "../../components/domain/store/StoreBanner";
import RunningCategory from "../../components/domain/store/RunningCategory";
import TodayRecommend from "../../components/domain/store/TodayRecommend";
import CouponBanner from "../../components/domain/store/CouponBanner";
import BestProducts from "../../components/domain/store/BestProducts";
import ReviewSection from "../../components/domain/store/ReviewSection";
import MembershipBanner from "../../components/domain/store/MembershipBanner";

const Store = () => {
  return (
    <div className="store-page">
      <StoreBanner />

      <RunningCategory />

      <TodayRecommend />

      <CouponBanner />

      <BestProducts />

      <ReviewSection />

      <MembershipBanner />
    </div>
  );
};

export default Store;
