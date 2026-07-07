function Task(props) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>
        <input type="checkbox" />
        {" "}
        {props.name}
      </label>
    </div>
  );
}

export default Task;