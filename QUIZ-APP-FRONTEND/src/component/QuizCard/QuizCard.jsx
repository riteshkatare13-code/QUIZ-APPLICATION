import { useNavigate } from "react-router-dom";
import { useAuth, useQuiz } from "../../context";
import { useRef, useState } from "react";
import "./QuizCard.css";

export const QuizCard = ({ quizCategory }) => {
    const { token } = useAuth();
    const { quizDispatch } = useQuiz();
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const [hovered, setHovered] = useState(false);

    if (!quizCategory) {
        return null;
    }

    const { image, video, type, description, category } = quizCategory;

    const handleMouseEnter = () => {
        setHovered(true);
        videoRef.current?.play().catch(() => {});
    };

    const handleMouseLeave = () => {
        setHovered(false);
        const v = videoRef.current;
        if (v) {
            v.pause();
            v.currentTime = 0;
        }
    };

    const handlePlayNowClick = () => {
        const savedToken = localStorage.getItem("token");
        if (token && savedToken) {
            localStorage.setItem("index", 0);
            localStorage.setItem("score", 0);
            localStorage.setItem("option", null);
            quizDispatch({ type: "QUIT" });
            quizDispatch({ type: "CATEGORY", payload: category });
            localStorage.setItem("category", category);
            navigate("/quiz");
        } else {
            navigate("/auth/login");
        }
    };

    return (
        <div
            className="container d-flex direction-column"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className="img-box" style={{ position: "relative" }}>
                <img className="img" src={image} alt={type} />
                {video && (
                    <video
                        ref={videoRef}
                        className="img"
                        src={video}
                        muted
                        loop
                        playsInline
                        preload="auto"
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            opacity: hovered ? 1 : 0,
                            transition: "opacity 0.3s ease",
                        }}
                    />
                )}
            </div>

            <div className="details">
                <h3 className="title">{type}</h3>
                <span>{description}</span>
            </div>

            <button className="button play-now-btn btn-primary cursor" onClick={handlePlayNowClick}>
                Play Now
            </button>
        </div>
    );
};