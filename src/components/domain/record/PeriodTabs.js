import "./PeriodTabs.scss";

const PeriodTabs = () => {
  return (
    <div className="period-tabs">
      <button className="active">월</button>
      <button>년</button>
      <button>전체</button>
    </div>
  );
};

export default PeriodTabs;