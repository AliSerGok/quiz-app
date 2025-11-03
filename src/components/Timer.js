import { useEffect } from "react";
import { useQuestions } from "../contexts/QuestionsProvider";

function Timer() {
  const { dispatch, remaningTime } = useQuestions();
  const min = Math.floor(remaningTime / 60);
  const seconds = remaningTime % 60;

  if (remaningTime <= 0) {
    dispatch({ type: "finished" });
  }
  useEffect(
    function () {
      const id = setInterval(function () {
        dispatch({ type: "decreaseTime" });
      }, 1000);
      return () => clearInterval(id);
    },
    [dispatch]
  );

  return (
    <div className="timer">
      {min < 10 && "0"}
      {min}:{seconds < 10 && "0"}
      {seconds}
    </div>
  );
}

export default Timer;
