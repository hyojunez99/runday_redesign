import "./CrewIntro.scss";

import Chip from "../../common/Chip/Chip";

import {
  FiUser,
  FiCalendar,
  FiAlertCircle,
  FiChevronRight,
} from "react-icons/fi";

const tags = ["#초보환영", "#함께성장", "#건강한습관", "#기록공유"];

const CrewIntro = () => {
  return (
    <section className="crew-intro">
      <h3>크루 소개</h3>

      <p className="desc">
        RunDay는 러너들이 함께 목표를 세우고
        <br />
        서로 응원하며 성장하는 공식 크루입니다.
        <br />
        초보자부터 숙련자까지 누구나 환영해요!
      </p>

      <div className="tag-list">
        {tags.map((tag) => (
          <Chip key={tag} label={tag} />
        ))}
      </div>

      <div className="info-list">
        <div className="info-item">
          <div className="left">
            <FiUser />
            <span>크루장</span>
          </div>

          <div className="right">
            <p>RunDay 팀</p>

            <FiChevronRight />
          </div>
        </div>

        <div className="info-item">
          <div className="left">
            <FiCalendar />
            <span>설립일</span>
          </div>

          <p>2019. 03. 01</p>
        </div>

        <div className="info-item">
          <div className="left">
            <FiAlertCircle />
            <span>크루 규칙</span>
          </div>

          <div className="right">
            <p>보기</p>

            <FiChevronRight />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrewIntro;
