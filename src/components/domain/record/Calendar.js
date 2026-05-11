import "./Calendar.scss";
import Card from "../../common/Card/Card";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const weekDays = ["월", "화", "수", "목", "금", "토", "일"];

const calendarData = [
  { day: 29, disabled: true },
  { day: 30, disabled: true },
  { day: 31, disabled: true },
  { day: 1, dot: true },
  { day: 2, dot: true },
  { day: 3, dot: true },
  { day: 4, dot: true },

  { day: 5, dot: true },
  { day: 6, dot: true },
  { day: 7 },
  { day: 8, dot: true },
  { day: 9, dot: true },
  { day: 10, dot: true },
  { day: 11, dot: true },

  { day: 12, dot: true },
  { day: 13, dot: true },
  { day: 14 },
  { day: 15, dot: true },
  { day: 16, dot: true },
  { day: 17, dot: true },
  { day: 18, dot: true },

  { day: 19, dot: true },
  { day: 20, active: true, dot: true },
  { day: 21 },
  { day: 22 },
  { day: 23 },
  { day: 24 },
  { day: 25 },

  { day: 26 },
  { day: 27 },
  { day: 28 },
  { day: 29 },
  { day: 30 },
  { day: 1, disabled: true },
  { day: 2, disabled: true },
];

const Calendar = () => {
  return (
    <section className="calendar-section">
      <div className="section-header">
        <h3>기록 캘린더</h3>

        <div className="month-control">
          <button>
            <FiChevronLeft />
          </button>

          <span>2026.04</span>

          <button>
            <FiChevronRight />
          </button>
        </div>
      </div>

      <Card className="calendar-card" padding="lg">
        <div className="calendar-grid">
          {weekDays.map((day) => (
            <div key={day} className="week">
              {day}
            </div>
          ))}

          {calendarData.map((item, index) => (
            <div
              key={index}
              className={`
                date
                ${item.active ? "active" : ""}
                ${item.disabled ? "disabled" : ""}
                ${item.dot ? "dot" : ""}
              `}
            >
              {item.day}
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
};

export default Calendar;
