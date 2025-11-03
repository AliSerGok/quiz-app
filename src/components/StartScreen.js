import { useQuestions } from "../contexts/QuestionsProvider";

function StartScreen() {
  const { dispatch, questions } = useQuestions();
  return (
    <div className="start">
      <h2>Welcome to React Quiz</h2>

      <h3>{questions.length} questions to test your React memory</h3>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        Let's Start
      </button>
    </div>
  );
}

export default StartScreen;
