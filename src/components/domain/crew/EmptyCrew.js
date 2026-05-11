import "./EmptyCrew.scss";

import Card from "../../common/Card/Card";

import { FiUsers } from "react-icons/fi";

const EmptyCrew = () => {
  return (
    <section className="empty-crew-section">
      <div className="section-header">
        <h3>내 크루</h3>

        <button>전체보기</button>
      </div>

      <Card className="empty-crew-card" shadow={false}>
        <div className="icon-wrap">
          <FiUsers />
        </div>

        <div className="content">
          <h4>아직 가입한 크루가 없어요.</h4>

          <p>
            친구들과 함께 크루를 만들거나
            <br />
            나에게 맞는 크루를 찾아 가입해 보세요.
          </p>
        </div>
      </Card>
    </section>
  );
};

export default EmptyCrew;