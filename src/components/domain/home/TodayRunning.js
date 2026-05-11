import "./TodayRunning.scss";
import MapImg from "../../../assets/images/map-sample.png";
import Button from "../../common/Button/Button";

const TodayRunning = () => {
  return (
    <div className="today-running">
      <div className="today-info">
        <div className="left">
          <p>오늘의 러닝</p>
          <h1>3km</h1>

          <div className="today-record">
            <div className="info">
              <span>17:51</span>
              <span className="type">시간</span>
            </div>

            <div className="info">
              <span>5’57”</span>
              <span className="type">평균 페이스</span>
            </div>
          </div>
        </div>

        <img src={MapImg} alt="map" />
      </div>

      <Button variant="secondary" size="sm">
        자세히 보기
      </Button>
    </div>
  );
};

export default TodayRunning;
