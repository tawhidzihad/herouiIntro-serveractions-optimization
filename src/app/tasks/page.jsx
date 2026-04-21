import { AddTask } from "@/components/AddTaskmodal/AddTaskModal";
import TaskCard from "@/components/TaskCard/TaskCard";
import { createATask } from "@/lib/actions";
import { getTasks } from "@/lib/tasks";
import { Button } from "@heroui/react";
import Link from "next/link";

const TaskPage = async () => {
	const tasks = await getTasks();

	return (
		<div>
			<h2>Task: {tasks.length}</h2>
			<AddTask createATask={createATask}></AddTask>
			<Link href="/tasks/new">
				<Button variant="secondary">Add Task</Button>
			</Link>
			<div className="grid grid-cols-3 pt-8 gap-4">
				{tasks.map((task, ind) => (
					<TaskCard key={ind} task={task}></TaskCard>
				))}
			</div>
		</div>
	);
};

export default TaskPage;
