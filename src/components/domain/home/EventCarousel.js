import "./EventCarousel.scss";
import Chip from "../../common/Chip/Chip";
import data from "../../../assets/data/EventData.json";

import Event1 from "../../../assets/images/event-1-img.png";
import Event2 from "../../../assets/images/event-2-img.png";
import Event3 from "../../../assets/images/event-3-img.png";

const imageMap = {
  "event-1-img.png": Event1,
  "event-2-img.png": Event2,
  "event-3-img.png": Event3,
};

const EventCarousel = () => {
  return (
    <div className="events">
      {data.map((item) => (
        <div key={item.id} className="event-card">
          <img src={imageMap[item.img]} alt={item.title} />

          <div className="event-content">
            <Chip label={item.type} />
            <h4>{item.title}</h4>
            <p>{item["sub-title"]}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventCarousel;
