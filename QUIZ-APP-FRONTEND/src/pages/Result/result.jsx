import { useQuiz } from "../../context";
import { Navbar } from "../../component";
import { Fragment } from "react";

export const Result = () => {
  const { score, quizDispatch } = useQuiz();


  const styles = {
    page: {
      minHeight: "calc(100vh - 70px)",
      width: "100%",
      background: "linear-gradient(135deg, #f3e8ff 0%, #fce7f3 50%, #e0e7ff 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      boxSizing: "border-box",
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    },
    card: {
      backgroundColor: "#ffffff",
      borderRadius: "24px",
      padding: "44px 36px",
      maxWidth: "420px",
      width: "100%",
      textAlign: "center",
      boxShadow: "0 20px 40px rgba(126, 34, 206, 0.15)",
      border: "1px solid rgba(168, 85, 247, 0.2)",
      boxSizing: "border-box",
    },
    trophyCircle: {
      width: "84px",
      height: "84px",
      margin: "0 auto 20px auto",
      borderRadius: "50%",
      background: "linear-gradient(135deg, #fde047 0%, #f97316 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "42px",
      boxShadow: "0 10px 24px rgba(249, 115, 22, 0.35)",
    },
    heading: {
      fontSize: "2.1rem",
      fontWeight: "800",
      margin: "0 0 8px 0",
      color: "#7e22ce",
    },
    subtext: {
      color: "#64748b",
      fontSize: "1rem",
      margin: "0 0 28px 0",
      lineHeight: "1.5",
    },
    scoreBox: {
      background: "linear-gradient(135deg, #faf5ff 0%, #fff1f2 100%)",
      border: "2px solid #e9d5ff",
      borderRadius: "18px",
      padding: "22px",
      marginBottom: "28px",
    },
    scoreLabel: {
      display: "block",
      fontSize: "0.75rem",
      fontWeight: "700",
      letterSpacing: "1.5px",
      color: "#9333ea",
      marginBottom: "6px",
    },
    scoreValue: {
      fontSize: "3.2rem",
      fontWeight: "900",
      color: "#be123c",
      margin: "0",
      lineHeight: "1",
    },
    button: {
      width: "100%",
      padding: "14px 24px",
      border: "none",
      borderRadius: "12px",
      fontSize: "1rem",
      fontWeight: "700",
      color: "#ffffff",
      background: "linear-gradient(90deg, #9333ea 0%, #be123c 100%)",
      cursor: "pointer",
      boxShadow: "0 8px 20px rgba(190, 18, 60, 0.25)",
    },
  };

  return (
    <Fragment>
      <Navbar route="result"/>
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.trophyCircle}>
            <span role="img" aria-label="trophy">
              🏆
            </span>
          </div>

          <h1 style={styles.heading}>Congratulations!</h1>
          <p style={styles.subtext}>
            You've completed the quiz. Here is how you did:
          </p>

          <div style={styles.scoreBox}>
            <span style={styles.scoreLabel}>FINAL SCORE</span>
            <h2 style={styles.scoreValue}>{score}</h2>
          </div>

        </div>
      </div>
    </Fragment>
  );
};
