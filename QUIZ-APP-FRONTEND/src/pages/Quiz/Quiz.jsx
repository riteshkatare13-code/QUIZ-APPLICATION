import { Fragment, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Navbar, QuestionAndOptions } from "../../component";
import { useQuiz } from "../../context";

export const Quiz = () => {
    const { quizCategory, quiz, quizDispatch } = useQuiz();
    const navigate = useNavigate();
    const [error, setError] = useState("");

    // Context restores the category from localStorage a moment AFTER first render,
    // so also look at localStorage directly.
    const category = quizCategory || localStorage.getItem("category");

    // block the browser back button (unchanged)
    useEffect(() => {
        window.history.pushState(null, "", window.location.href);
        const handlePopState = () => window.history.pushState(null, "", window.location.href);
        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, []);

    useEffect(() => {
        // no category chosen -> go back and pick one
        if (!category) {
            navigate("/", { replace: true });
            return;
        }

        (async () => {
            try {
                const { data } = await axios.get("http://localhost:3000/categories", {
                    headers: { authorization: localStorage.getItem("token") },
                });

                const matchedQuiz = data.find((item) => item.category === category);

                if (!matchedQuiz) {
                    setError(`No quiz found for "${category}"`);
                    return;
                }

                // stale index from a previous run would point past the last question
                if (Number(localStorage.getItem("index")) >= matchedQuiz.quiz.length) {
                    localStorage.setItem("index", 0);
                    localStorage.setItem("score", 0);
                    quizDispatch({ type: "QUIT" });
                }

                quizDispatch({ type: "SET_QUIZ", payload: matchedQuiz });
                localStorage.setItem("quiz", JSON.stringify(matchedQuiz));
            } catch (err) {
                console.log(err);
                setError("Could not reach the server. Is the backend running on port 3000?");
            }
        })();
    }, [category]);

    return (
        <Fragment>
            <Navbar route="quiz" />
            {error ? (
                <main className="d-flex justify-center qna-main"><p>{error}</p></main>
            ) : quiz?.quiz?.length > 0 ? (
                <QuestionAndOptions quizData={quiz} />
            ) : (
                <main className="d-flex justify-center qna-main"><p>Loading Quiz Data...</p></main>
            )}
        </Fragment>
    );
};