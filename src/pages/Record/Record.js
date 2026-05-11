import "./Record.scss";

import PeriodTabs from "../../components/domain/record/PeriodTabs";
import Achievements from "../../components/domain/record/Achievement";
import MonthlySummary from "../../components/domain/record/MonthlySummary";
import WeeklyChart from "../../components/domain/record/WeeklyChart";
import Calendar from "../../components/domain/record/Calendar";
import RecentRuns from "../../components/domain/record/RecentRuns";

const Record = () => {
  return (
    <div className="record">
      <PeriodTabs />
      <MonthlySummary />
      <WeeklyChart />
      <Calendar />
      <RecentRuns />
      <Achievements />
    </div>
  );
};

export default Record;
