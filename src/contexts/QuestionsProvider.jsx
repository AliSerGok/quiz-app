import { createContext, useContext, useEffect, useReducer } from "react";

const questionContext = createContext();

const SECS_PER_QUESTION = 30;

const initialState = {
  questions: [],
  status: "loading",
  index: 0,
  answer: null,
  point: 0,
  highScore: 0,
  remainingTime: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, status: "Error" };
    case "start":
      return {
        ...state,
        status: "active",
        remainingTime: state.questions.length * SECS_PER_QUESTION,
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "decreaseTime":
      return { ...state, remainingTime: state.remainingTime - 1 };
    case "newAnswer":
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        point:
          question.correctOption === action.payload
            ? state.point + question.points
            : state.point,
      };
    case "finished":
      return {
        ...state,
        highScore:
          state.highScore > state.point ? state.point : state.highScore,
        answer: null,
        status: "finished",
        index: state.index + 1,
      };
    case "restart":
      return {
        ...initialState,
        status: "ready",
        questions: state.questions,
        highScore: state.highScore,
      };
    default:
      throw new Error("Unknown Action");
  }
}

function QuestionsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const { questions, status, index, answer, point, highScore, remainingTime } =
    state;
  const maxPossiblePoints = questions.reduce(
    (prev, cur) => prev + cur.points,
    0
  );

  useEffect(function () {
    fetch(`http://localhost:8000/questions`)
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);
  return (
    <questionContext.Provider
      value={{
        questions,
        status,
        index,
        answer,
        point,
        highScore,
        remainingTime,
        maxPossiblePoints,
        dispatch,
      }}
    >
      {children}
    </questionContext.Provider>
  );
}

function useQuestions() {
  const context = useContext(questionContext);
  if (context === undefined)
    throw new Error("QuestionContext was used outside of QuestionProvider");
  return context;
}

export { QuestionsProvider, useQuestions };
