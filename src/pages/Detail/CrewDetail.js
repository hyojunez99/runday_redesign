import "./CrewDetail.scss";

import { useState } from "react";

import CrewHero from "../../components/domain/crewDetail/CrewHero";
import CrewStats from "../../components/domain/crewDetail/CrewStats";
import CrewTabs from "../../components/domain/crewDetail/CrewTabs";
import CrewIntro from "../../components/domain/crewDetail/CrewIntro";
import CrewChallenge from "../../components/domain/crewDetail/CrewChallenge";
import CrewFeed from "../../components/domain/crewDetail/CrewFeed";

const CrewDetail = () => {
  const [activeTab, setActiveTab] = useState("소개");

  return (
    <div className="crew-detail-page">
      <CrewHero />

      <div className="crew-detail-content">
        <CrewStats />

        <CrewTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="tab-content">
          {activeTab === "소개" && (
            <>
              <CrewIntro />
              <CrewChallenge />
            </>
          )}

          {activeTab === "게시글" && <CrewFeed />}

          {activeTab === "기록" && <CrewStats />}

          {activeTab === "멤버" && (
            <div className="empty-section">
              <p>크루 멤버 기능 준비중입니다.</p>
            </div>
          )}

          {activeTab === "모임" && (
            <div className="empty-section">
              <p>크루 모임 기능 준비중입니다.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CrewDetail;
