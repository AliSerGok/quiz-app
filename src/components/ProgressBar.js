import { useQuestions } from "../contexts/QuestionsProvider";
function ProgressBar() {
  const { point, index, questions, maxPossiblePoints, answer } = useQuestions();
  return (
    <header className="progress">
      <progress
        max={questions.length}
        value={index + Number(answer !== null)}
      />
      <p>
        <strong> {index + 1}</strong> / {questions.length}
      </p>
      <p>
        <strong>{point}</strong> / {maxPossiblePoints}
      </p>
    </header>
  );
}

export default ProgressBar;
