import React, { useState } from "react";

const Home = () => {

	const [task, setTask] = useState("");
	const [tasks, setTasks] = useState([]);

	return (
		<div className="container">
	<h1 className="title">To do list</h1>

	<div className="todo-container">
		<input
			type="text"
			placeholder="What needs to be done?"
			value={task}
			onChange={(e) => setTask(e.target.value)}
			onKeyDown={(e) => {
				if (e.key === "Enter" && task.trim() !== "") {
					setTasks([...tasks, task]);
					setTask("");
				}
			}}
		/>

		<ul>
			{tasks.length === 0 ? (
				<li className="empty">No hay tareas, añadir tareas</li>
			) : (
				tasks.map((item, index) => (
					<li key={index} className="task">
						{item}
						<span
							className="delete"
							onClick={() => {
								setTasks(tasks.filter((_, i) => i !== index));
							}}
						>
							×
						</span>
					</li>
				))
			)}
		</ul>

		<div className="footer">
			{tasks.length} item{tasks.length !== 1 && "s"} left
		</div>
	</div>
</div>
	);
};

export default Home;