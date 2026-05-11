import "./TodayStatus.scss";

const TodayStatus = () => {
  return (
    <div className="today-status">
      <div className="text">
        <p>오늘의 상태</p>
        <h2>오늘 아직 운동 안 했어요</h2>
        <span>3일 연속 도전 중 🔥</span>
      </div>
    </div>
  );
};

export default TodayStatus;