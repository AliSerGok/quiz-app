import Restart from "./Restart";
import { useQuestions } from "../contexts/QuestionsProvider";
function FinishedBar() {
  const { point, maxPossiblePoints, dispatch, highScore } = useQuestions();
  const percentage = (point / maxPossiblePoints) * 100;
  return (
    <>
      <p className="result">
        {" "}
        You scored <strong>{point}</strong> out of {maxPossiblePoints} (
        {Math.ceil(percentage)}%)
      </p>
      <p className="highscore">Highest Score is: {highScore}</p>
      <Restart dispatch={dispatch} />
    </>
  );
}

export default FinishedBar;
