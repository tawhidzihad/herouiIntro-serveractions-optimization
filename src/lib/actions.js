"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { postTask } from "./tasks";

export const createATask = async (formData) => {
	"use server";

	// const title = formData.get("title");
	// const description = formData.get("description");
	// const priority = formData.get("priority");
	// const status = formData.get("status");
	// const dueDate = formData.get("dueDate");

	// const newTask = {
	// 	title,
	// 	description,
	// 	priority,
	// 	status,
	// 	dueDate
	// }

	const newTask = Object.fromEntries(formData.entries());

	console.log("New task name", newTask);

	const res = await postTask(newTask);

	if (res.ok) {
		revalidatePath("/tasks");
	}

	return res;
};

export const addNewTaskAction = async (formData) => {
	const newTask = Object.fromEntries(formData.entries());

	console.log("addNewTaskAction", newTask);

	const res = await postTask(newTask);

	if (res.ok) {
		revalidatePath("/tasks");
		redirect("/tasks");
	}

	return res;
};
