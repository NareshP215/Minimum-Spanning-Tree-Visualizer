import "./Controls.css";

export default function Controls({ onPlay, onPause, onNext, onReset }) {
  return (
    <div className="controls-container">
      <button className="play-btn" onClick={onPlay}>
        Play
      </button>
      <button className="pause-btn" onClick={onPause}>
        Pause
      </button>
      <button className="next-btn" onClick={onNext}>
        Next
      </button>
      <button className="reset-btn" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
