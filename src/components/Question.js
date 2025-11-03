import Option from "./Option";
import { useQuestions } from "../contexts/QuestionsProvider";

function Question() {
  const { index, questions, answer, dispatch } = useQuestions();
  return (
    <div>
      <h4>{questions[index].question}</h4>
      <Option question={questions[index]} answer={answer} dispatch={dispatch} />
    </div>
  );
}

export default Question;
