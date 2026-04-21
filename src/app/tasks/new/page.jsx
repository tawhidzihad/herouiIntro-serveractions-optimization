"use client"

import { addNewTaskAction } from "@/lib/actions";
import {
	Button,
	FieldError,
	Form,
	Input,
	Label,
	ListBox,
	Select,
	TextField,
} from "@heroui/react";

const NewTask = () => {
	return (
		<div className="max-w-7xl mx-auto py-10">
			<h2 className="text-3xl text-center">Add A New Task</h2>
			<Form
				action={addNewTaskAction}
				className="flex flex-col gap-4 w-1/2 mx-auto"
			>
				<TextField
					isRequired
					minLength={8}
               validate={(value)=> {
                  if(value.length < 5){
                     return "Title must be 5 charecter"
                  }
               }}
					className="w-full"
					name="title"
					type="text"
				>
					<Label>Title</Label>
					<Input placeholder="Enter task title" />
               <FieldError></FieldError>
				</TextField>

				<TextField
					isRequired
					className="w-full"
					name="description"
					type="text"
				>
					<Label>Description</Label>
					<Input placeholder="Enter task description" />
				</TextField>

				<Select
					isRequired
					name="priority"
					className="w-full"
					placeholder="Select priority"
				>
					<Label>Priority</Label>

					<Select.Trigger>
						<Select.Value />
						<Select.Indicator />
					</Select.Trigger>

					<Select.Popover>
						<ListBox>
							<ListBox.Item id="low" textValue="Low">
								Low
								<ListBox.ItemIndicator />
							</ListBox.Item>

							<ListBox.Item id="medium" textValue="Medium">
								Medium
								<ListBox.ItemIndicator />
							</ListBox.Item>

							<ListBox.Item id="high" textValue="High">
								High
								<ListBox.ItemIndicator />
							</ListBox.Item>
						</ListBox>
					</Select.Popover>
				</Select>

				<Select
					name="status"
					className="w-full"
					placeholder="Select status"
				>
					<Label>Status</Label>

					<Select.Trigger>
						<Select.Value />
						<Select.Indicator />
					</Select.Trigger>

					<Select.Popover>
						<ListBox>
							<ListBox.Item id="in-progress" textValue="In Progress">
								In Progress
								<ListBox.ItemIndicator />
							</ListBox.Item>

							<ListBox.Item id="pending" textValue="Pending">
								Pending
								<ListBox.ItemIndicator />
							</ListBox.Item>

							<ListBox.Item id="completed" textValue="Completed">
								Completed
								<ListBox.ItemIndicator />
							</ListBox.Item>
						</ListBox>
					</Select.Popover>
				</Select>

				<TextField className="w-full" name="dueDate">
					<Label>Due Date</Label>
					<Input placeholder="Enter due date" />
				</TextField>

				<div className="flex justify-center items-center gap-5">
					<Button slot="close" variant="secondary">
						Cancel
					</Button>
					<Button type="submit" slot="close">
						Submit Task
					</Button>
				</div>
			</Form>
		</div>
	);
};

export default NewTask;
