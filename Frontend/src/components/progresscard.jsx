import "./ProgressCard.css";

function ProgressCard() {
  return (
    <div className="progress-card">
      <h2>Today's Progress</h2>

      <div className="progress-item">
        <div className="progress-info">
          <span>📚 Certification</span>
          <span>5%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "5%" }}
          ></div>
        </div>
      </div>

      <div className="progress-item">
        <div className="progress-info">
          <span>💼 Jobs Applied</span>
          <span>0%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "0%" }}
          ></div>
        </div>
      </div>

      <div className="progress-item">
        <div className="progress-info">
          <span>🚀 Projects</span>
          <span>100%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "100%" }}
          ></div>
        </div>
      </div>

      <div className="progress-item">
        <div className="progress-info">
          <span>📝 Blogs</span>
          <span>0%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "0%" }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default ProgressCard;