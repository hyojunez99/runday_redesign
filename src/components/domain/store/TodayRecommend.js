import "./TodayRecommend.scss";

import { Link } from "react-router-dom";

import Card from "../../common/Card/Card";

import Product1 from "../../../assets/images/product-1.png";
import Product2 from "../../../assets/images/product-2.png";
import Product3 from "../../../assets/images/product-3.png";

import { FiHeart } from "react-icons/fi";

const products = [
  {
    id: 1,
    image: Product1,
    title: "에어 윈드 자켓",
    tag: "#가볍고 #통기성 #바람막이",
    price: "89,000원",
    rating: "4.8 (120)",
  },

  {
    id: 2,
    image: Product2,
    title: "러닝 벨트",
    tag: "#가볍고 #통기성 #바람막이",
    price: "39,000원",
    rating: "4.8 (96)",
  },

  {
    id: 3,
    image: Product3,
    title: "러닝 양말",
    tag: "#쿠션감 #흡습속건 #러닝전용",
    price: "12,000원",
    rating: "4.9 (240)",
  },
];

const TodayRecommend = () => {
  return (
    <section className="today-recommend">
      <div className="section-header">
        <h3>오늘의 추천</h3>

        <button>전체보기</button>
      </div>

      <div className="product-list">
        {products.map((item) => (
          <Link to={`/store/${item.id}`} key={item.id} className="product-link">
            <Card className="product-card">
              <button className="heart-btn" onClick={(e) => e.preventDefault()}>
                <FiHeart />
              </button>

              <img src={item.image} alt={item.title} />

              <div className="content">
                <h4>{item.title}</h4>

                <p>{item.tag}</p>

                <strong>{item.price}</strong>

                <span>⭐ {item.rating}</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TodayRecommend;
