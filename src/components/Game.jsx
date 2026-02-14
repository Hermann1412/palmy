import { useEffect, useState } from "react";

export default function Game() {
  const gameWidth = 350;

  const [basketPosition, setBasketPosition] = useState(150);
  const [stars, setStars] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [gameOver, setGameOver] = useState(false);

  // Move basket function
  const moveLeft = () => {
    setBasketPosition((prev) => Math.max(prev - 25, 0));
  };

  const moveRight = () => {
    setBasketPosition((prev) =>
      Math.min(prev + 25, gameWidth - 60)
    );
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") moveLeft();
      if (e.key === "ArrowRight") moveRight();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Drop stars
  useEffect(() => {
    if (gameOver) return;

    const starInterval = setInterval(() => {
      setStars((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * (gameWidth - 20),
          top: 0,
        },
      ]);
    }, 700);

    return () => clearInterval(starInterval);
  }, [gameOver]);

  // Move stars
  useEffect(() => {
    if (gameOver) return;

    const moveInterval = setInterval(() => {
      setStars((prev) =>
        prev
          .map((star) => ({ ...star, top: star.top + 8 }))
          .filter((star) => {
            if (
              star.top > 380 &&
              star.left > basketPosition &&
              star.left < basketPosition + 60
            ) {
              setScore((s) => s + 1);
              return false;
            }
            return star.top < 420;
          })
      );
    }, 100);

    return () => clearInterval(moveInterval);
  }, [basketPosition, gameOver]);

  // Timer
  useEffect(() => {
    if (gameOver) return;

    if (timeLeft === 0) {
      setGameOver(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, gameOver]);

  const restartGame = () => {
    setStars([]);
    setScore(0);
    setTimeLeft(20);
    setGameOver(false);
  };

  return (
    <div className="game">
      {!gameOver ? (
        <>
          <h1>⭐ Catch The Stars Palmy ⭐</h1>
          <p>Score: {score}</p>
          <p>Time Left: {timeLeft}s</p>

          <div className="game-area">
            {stars.map((star) => (
              <div
                key={star.id}
                className="star"
                style={{ top: star.top, left: star.left }}
              >
                ⭐
              </div>
            ))}
            <div
              className="basket"
              style={{ left: basketPosition }}
            >
              🧺
            </div>
          </div>

          {/* Mobile Buttons */}
          <div className="controls">
            <button onClick={moveLeft}>⬅️</button>
            <button onClick={moveRight}>➡️</button>
          </div>
        </>
      ) : (
        <div className="end-screen">
          <h1>💛 Happy Valentine Palmy!</h1>
          <p>Stop drinking too much beer : ) </p>
          <p>You caught {score} stars ⭐</p>
          <button onClick={restartGame}>Play Again 🎮</button>
        </div>
      )}
    </div>
  );
}
