import "./RecommendCrew.scss";

import { Link } from "react-router-dom";

import Card from "../../common/Card/Card";

import { FiMapPin, FiUsers } from "react-icons/fi";

import data from "../../../assets/data/CrewData.json";

import Logo1 from "../../../assets/images/crew-1.png";
import Logo2 from "../../../assets/images/crew-2.png";

const logoMap = {
  "crew-logo-1.png": Logo1,
  "crew-logo-2.png": Logo2,
};

const RecommendCrew = () => {
  return (
    <section className="recommend-crew">
      <div className="section-header">
        <h3>런데이 크루 추천</h3>

        <button>더보기</button>
      </div>

      <div className="crew-scroll">
        {data.map((item) => (
          <Link to={`/crew/${item.id}`} key={item.id}>
            <Card className="crew-card">
              <img
                src={logoMap[item.logo]}
                alt={item.name}
                className="crew-logo"
              />

              <div className="content">
                <div className="top">
                  <h4>{item.name}</h4>

                  <span className="badge">{item.type}</span>
                </div>

                <p>{item.desc}</p>

                <div className="meta">
                  <span>
                    <FiMapPin />
                    {item.location}
                  </span>

                  <span>
                    <FiUsers />
                    {item.members}
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default RecommendCrew;
