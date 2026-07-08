import { useState } from "react";

function Task(props) {

  const [completed, setCompleted] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={() => setCompleted(!completed)}
        />
        {props.name}
      </label>
    </div>
  );
}

export default Task;