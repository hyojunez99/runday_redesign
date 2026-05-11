import "./CrewHero.scss";

import { useNavigate } from "react-router-dom";

import Button from "../../common/Button/Button";

import HeroImg from "../../../assets/images/crew-detail-bg.png";
import LogoImg from "../../../assets/images/crew-1.png";

import {
  FiChevronLeft,
  FiShare2,
  FiMoreHorizontal,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";

const CrewHero = () => {
  const navigate = useNavigate();

  return (
    <section className="crew-hero">
      <img className="hero-bg" src={HeroImg} alt="crew-bg" />

      <div className="hero-overlay" />

      <div className="hero-top">
        <button onClick={() => navigate(-1)}>
          <FiChevronLeft />
        </button>

        <div className="right">
          <button>
            <FiShare2 />
          </button>

          <button>
            <FiMoreHorizontal />
          </button>
        </div>
      </div>

      <div className="crew-profile">
        <img className="crew-logo" src={LogoImg} alt="crew-logo" />

        <div className="crew-info">
          <div className="title-row">
            <h2>RunDay</h2>

            <span>공식</span>
          </div>

          <p>모두가 함께 성장하는 러닝 크루</p>

          <div className="meta">
            <span>
              <FiMapPin />
              모든지역
            </span>

            <span>
              <FiUsers />
              11,793명
            </span>
          </div>
        </div>

        <Button size="sm">크루 가입</Button>
      </div>
    </section>
  );
};

export default CrewHero;
