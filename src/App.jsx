import React, { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function getWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });

  const result = getWinner(board);
  const isDraw = !result && board.every(Boolean);
  const gameOver = Boolean(result) || isDraw;

  function play(index) {
    if (board[index] || gameOver) return;

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    setBoard(nextBoard);

    const nextWinner = getWinner(nextBoard);
    const nextIsDraw = !nextWinner && nextBoard.every(Boolean);

    if (nextWinner) {
      setScores((previous) => ({
        ...previous,
        [nextWinner.player]: previous[nextWinner.player] + 1,
      }));
    } else if (nextIsDraw) {
      setScores((previous) => ({ ...previous, draws: previous.draws + 1 }));
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  }

  function resetRound() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
  }

  function resetAll() {
    resetRound();
    setScores({ X: 0, O: 0, draws: 0 });
  }

  const status = result
    ? `${result.player} wins this round!`
    : isDraw
      ? "It's a draw!"
      : `${currentPlayer}'s turn`;

  return (
    <main className="page-shell">
      <section className="game-card" aria-labelledby="game-title">
        <div className="eyebrow">THE CLASSIC GAME</div>
        <h1 id="game-title">Tic Tac Toe</h1>
        <p className="subtitle">A little friendly competition.</p>

        <div className="scoreboard" aria-label="Scoreboard">
          <div className={`score-item ${!gameOver && currentPlayer === "X" ? "active" : ""}`}>
            <span className="player-label">PLAYER X</span>
            <strong>{scores.X}</strong>
          </div>
          <div className="score-item">
            <span className="player-label">DRAWS</span>
            <strong>{scores.draws}</strong>
          </div>
          <div className={`score-item ${!gameOver && currentPlayer === "O" ? "active" : ""}`}>
            <span className="player-label">PLAYER O</span>
            <strong>{scores.O}</strong>
          </div>
        </div>

        <div className={`status ${gameOver ? "finished" : ""}`} role="status" aria-live="polite">
          <span className="status-dot" />
          {status}
        </div>

        <div className="board" role="group" aria-label="Tic Tac Toe board">
          {board.map((value, index) => {
            const isWinningCell = result?.line.includes(index);
            return (
              <button
                key={index}
                className={`cell ${value ? `cell-${value.toLowerCase()}` : ""} ${isWinningCell ? "winning-cell" : ""}`}
                onClick={() => play(index)}
                disabled={Boolean(value) || gameOver}
                aria-label={`Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}${value ? `, ${value}` : ", empty"}`}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="actions">
          <button className="primary-button" onClick={resetRound}>
            {gameOver ? "Play again" : "Reset round"}
          </button>
          <button className="secondary-button" onClick={resetAll}>
            Reset scores
          </button>
        </div>

        <p className="helper-text">Take turns placing X and O. Get three in a row to win.</p>
      </section>
      <footer>Built with React · Have fun!</footer>
    </main>
  );
}
