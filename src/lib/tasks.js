import TasksJson from "../data/tasks.json";

export const getTasks = async () => {
	return TasksJson;
};

export const postTask = async (newTask) => {
	newTask.id = TasksJson.length + 1;
	TasksJson.push(newTask);
	return { ok: true, message: "Task added successfull" };
};
