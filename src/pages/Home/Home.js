import "./Home.scss";

import EventCarousel from "../../components/domain/home/EventCarousel";
import ProgramProgress from "../../components/domain/home/ProgramProgress";
import QuickStart from "../../components/domain/home/QuickStart";
import TodayRunning from "../../components/domain/home/TodayRunning";
import TodayStatus from "../../components/domain/home/TodayStatus";
import WeeklySummary from "../../components/domain/home/WeeklySummary";

const Home = () => {
  return (
    <div className="home">
      <TodayStatus />
      <TodayRunning />

      <section className="section">
        <h3 className="section-title">빠른 시작</h3>
        <QuickStart />
      </section>

      <ProgramProgress />

      <section className="section">
        <h3 className="section-title">이번 주 기록</h3>
        <WeeklySummary />
      </section>

      <section className="section">
        <h3 className="section-title">이벤트 & 챌린지</h3>
        <EventCarousel />
      </section>
    </div>
  );
};

export default Home;
