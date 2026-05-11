import "./CrewTabs.scss";

const tabs = ["소개", "게시글", "모임", "멤버", "기록"];

const CrewTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="crew-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "active" : ""}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default CrewTabs;
