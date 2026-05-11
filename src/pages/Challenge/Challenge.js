import "./Challenge.scss";

import ChallengeBanner from "../../components/domain/challenge/ChallengeBanner";
import MyChallenge from "../../components/domain/challenge/MyChallenge";
import PopularChallenges from "../../components/domain/challenge/PopularChallenges";
import ChallengeCategory from "../../components/domain/challenge/ChallengeCategory";

const Challenge = () => {
  return (
    <div className="challenge-page">
      <ChallengeBanner />

      <MyChallenge />

      <PopularChallenges />

      <ChallengeCategory />
    </div>
  );
};

export default Challenge;
