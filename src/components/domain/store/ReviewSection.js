import "./ReviewSection.scss";

import Card from "../../common/Card/Card";

import User1 from "../../../assets/images/account-img.png";
import User2 from "../../../assets/images/account-img.png";

import Product1 from "../../../assets/images/product-1.png";
import Product2 from "../../../assets/images/product-2.png";

const reviews = [
  {
    id: 1,
    user: "하늘 러너",
    profile: User1,
    product: Product1,
    productName: "야간 러닝 조끼",
    price: "49,900원",
    rating: "4.8",
    review: "야간 러닝할 때 정말 밝고 가벼워서 좋아요!",
  },

  {
    id: 2,
    user: "송파 러너",
    profile: User2,
    product: Product2,
    productName: "에어 윈드 자켓",
    price: "89,900원",
    rating: "4.8",
    review: "러닝 벨트 수납력 최고! 장거리 러닝에 필수템이에요!",
  },
];

const ReviewSection = () => {
  return (
    <section className="review-section">
      <div className="section-header">
        <h3>러너들의 실제 후기</h3>

        <button>전체보기</button>
      </div>

      <div className="review-list">
        {reviews.map((item) => (
          <Card key={item.id} className="review-card">
            <div className="review-top">
              <div className="user">
                <img src={item.profile} alt={item.user} />

                <strong>{item.user}</strong>
              </div>
            </div>

            <div className="review-product">
              <img src={item.product} alt={item.productName} />

              <div className="info">
                <h4>{item.productName}</h4>

                <span>
                  {item.price} ⭐ {item.rating}
                </span>
              </div>
            </div>

            <p>{item.review}</p>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ReviewSection;
