import "./StoreDetail.scss";

import { useParams, useNavigate } from "react-router-dom";

import { FiHeart, FiShoppingBag, FiStar, FiChevronLeft } from "react-icons/fi";

import Button from "../../components/common/Button/Button";

import Product1 from "../../assets/images/product-1.png";
import Product2 from "../../assets/images/product-2.png";
import Product3 from "../../assets/images/product-3.png";

const imageMap = {
  1: Product1,
  2: Product2,
  3: Product3,
};

const products = [
  {
    id: 1,
    title: "에어 윈드 자켓",
    price: "89,000원",
    rating: "4.8",
    review: "120",
    desc: "가볍고 통기성이 좋은 러닝 자켓",
  },

  {
    id: 2,
    title: "러닝 벨트",
    price: "39,000원",
    rating: "4.7",
    review: "96",
    desc: "러닝 중 흔들림 없는 벨트",
  },

  {
    id: 3,
    title: "러닝 양말",
    price: "12,000원",
    rating: "4.9",
    review: "240",
    desc: "장거리 러닝용 쿠션 양말",
  },
];

const StoreDetail = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  return (
    <main className="store-detail-page">
      <div className="detail-image">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FiChevronLeft />
        </button>

        <img src={imageMap[product.id]} alt={product.title} />
      </div>

      <div className="detail-content">
        <div className="top">
          <h1>{product.title}</h1>

          <button className="like-btn">
            <FiHeart />
          </button>
        </div>

        <div className="rating">
          <FiStar />

          <span>
            {product.rating}({product.review})
          </span>
        </div>

        <strong className="price">{product.price}</strong>

        <p className="desc">{product.desc}</p>

        <div className="bottom-btns">
          <button className="cart-btn">
            <FiShoppingBag />
          </button>

          <Button full>구매하기</Button>
        </div>
      </div>
    </main>
  );
};

export default StoreDetail;
