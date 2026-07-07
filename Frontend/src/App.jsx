import Header from "./components/Header";
import TaskCard from "./components/TaskCard";
import ProgressCard from "./components/ProgressCard";
import "./index.css";

function App() {
  return (
    <div>
      <Header />

      <h2>Welcome Bharathi 👋</h2>

      <div className="dashboard">
        <div className="card">
          <TaskCard />
        </div>

        <div className="card">
          <ProgressCard />
        </div>
      </div>
    </div>
  );
}

export default App;