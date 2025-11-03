import { useQuestions } from "../contexts/QuestionsProvider";
function NextButton() {
  const { index, questions, answer, dispatch } = useQuestions();
  return (
    <>
      {index === questions.length - 1 ? (
        <button
          className="btn btn-ui"
          onClick={() => dispatch({ type: "finished" })}
        >
          Finished
        </button>
      ) : (
        answer !== null && (
          <button
            className="btn btn-ui"
            onClick={() => dispatch({ type: "nextQuestion" })}
          >
            Next
          </button>
        )
      )}
    </>
  );
}

export default NextButton;
