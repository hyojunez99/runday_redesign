import "./QuickStart.scss";
import Button from "../../common/Button/Button";
import { FiActivity, FiMap, FiCalendar } from "react-icons/fi";

const QuickStart = () => {
  return (
    <div className="quick-start">
      <Button variant="secondary" full className="run">
        <FiActivity />
        자유 러닝
      </Button>

      <Button variant="secondary" full className="walk">
        <FiMap />
        걷기
      </Button>

      <Button variant="secondary" full className="program">
        <FiCalendar />
        프로그램 보기
      </Button>
    </div>
  );
};

export default QuickStart;
