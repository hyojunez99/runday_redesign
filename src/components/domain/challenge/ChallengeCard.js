import "./ChallengeCard.scss";

import Card from "../../common/Card/Card";
import Chip from "../../common/Chip/Chip";

import { FiUsers } from "react-icons/fi";

import Challenge1 from "../../../assets/images/challenge-1.png";
import Challenge2 from "../../../assets/images/challenge-2.png";
import Challenge3 from "../../../assets/images/challenge-3.png";

const imageMap = {
  "challenge-1.png": Challenge1,
  "challenge-2.png": Challenge2,
  "challenge-3.png": Challenge3,
};

const ChallengeCard = ({ item }) => {
  return (
    <Card className="challenge-card" padding="none">
      <div className="image-wrap">
        <img src={imageMap[item.image]} alt={item.title} />

        {item.type && (
          <div className={`badge ${item.type.toLowerCase()}`}>{item.type}</div>
        )}
      </div>

      <div className="card-content">
        <h4>{item.title}</h4>
        <p>{item.date}</p>

        <div className="people">
          <FiUsers />
          <span>{item.people}</span>
        </div>

        <Chip label={item.level} />
      </div>
    </Card>
  );
};

export default ChallengeCard;
