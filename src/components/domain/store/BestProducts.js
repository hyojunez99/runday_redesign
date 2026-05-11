import "./BestProducts.scss";

import Product1 from "../../../assets/images/best-1.png";
import Product2 from "../../../assets/images/best-2.png";
import Product3 from "../../../assets/images/best-3.png";

const bestProducts = [
  {
    id: 1,
    image: Product1,
    title: "플로우 러닝화",
    price: "133,000원",
    rating: "4.8 (512)",
  },

  {
    id: 2,
    image: Product2,
    title: "런핀 GPS 워치",
    price: "229,000원",
    rating: "4.8 (342)",
  },

  {
    id: 3,
    image: Product3,
    title: "퍼포먼스 러닝캡",
    price: "25,000원",
    rating: "4.8 (201)",
  },
];

const BestProducts = () => {
  return (
    <section className="best-products">
      <div className="section-header">
        <h3>베스트 상품</h3>

        <button>전체보기</button>
      </div>

      <div className="best-list">
        {bestProducts.map((item, index) => (
          <div className="best-card" key={item.id}>
            <div className="rank">{index + 1}</div>

            <img src={item.image} alt={item.title} />

            <div className="content">
              <h4>{item.title}</h4>

              <strong>{item.price}</strong>

              <span>⭐ {item.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestProducts;
