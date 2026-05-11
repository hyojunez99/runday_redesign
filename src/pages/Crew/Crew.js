import "./Crew.scss";

import CrewBanner from "../../components/domain/crew/CrewBanner";
import EmptyCrew from "../../components/domain/crew/EmptyCrew";
import RecommendCrew from "../../components/domain/crew/RecommendCrew";
import HotCrew from "../../components/domain/crew/HotCrew";

const Crew = () => {
  return (
    <div className="crew-page">
      <CrewBanner />

      <EmptyCrew />

      <RecommendCrew />

      <HotCrew />
    </div>
  );
};

export default Crew;
