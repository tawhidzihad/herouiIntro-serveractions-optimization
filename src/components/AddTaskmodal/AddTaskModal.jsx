"use client";

import { SquarePlus } from "@gravity-ui/icons";
import {
	Button,
	Input,
	Label,
	ListBox,
	Modal,
	Select,
	Surface,
	TextField,
} from "@heroui/react";

export function AddTask({ createATask }) {
	return (
		<Modal>
			<Button variant="secondary">Add a Task</Button>

			<Modal.Backdrop>
				<Modal.Container placement="auto">
					<Modal.Dialog className="sm:max-w-md">
						<Modal.CloseTrigger />

						<Modal.Header>
							<Modal.Icon className="bg-accent-soft text-accent-soft-foreground">
								<SquarePlus className="size-5" />
							</Modal.Icon>
							<Modal.Heading>Contact Us</Modal.Heading>
						</Modal.Header>

						<Modal.Body className="p-6">
							<Surface variant="default">
								<form
									action={createATask}
									className="flex flex-col gap-4"
								>
									<TextField
										className="w-full"
										name="title"
										type="text"
									>
										<Label>Title</Label>
										<Input placeholder="Enter task title" />
									</TextField>

									<TextField
										className="w-full"
										name="description"
										type="text"
									>
										<Label>Description</Label>
										<Input placeholder="Enter task description" />
									</TextField>

									<Select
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

												<ListBox.Item
													id="medium"
													textValue="Medium"
												>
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
												<ListBox.Item
													id="in-progress"
													textValue="In Progress"
												>
													In Progress
													<ListBox.ItemIndicator />
												</ListBox.Item>

												<ListBox.Item
													id="pending"
													textValue="Pending"
												>
													Pending
													<ListBox.ItemIndicator />
												</ListBox.Item>

												<ListBox.Item
													id="completed"
													textValue="Completed"
												>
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

									<Modal.Footer>
										<Button slot="close" variant="secondary">
											Cancel
										</Button>
										<Button type="submit" slot="close">Submit Task</Button>
									</Modal.Footer>
								</form>
							</Surface>
						</Modal.Body>
					</Modal.Dialog>
				</Modal.Container>
			</Modal.Backdrop>
		</Modal>
	);
}
