import students from "../data/students.json";

import {
	Table,
	Tag,
	Space,
	Button,
	Input,
	Modal,
	Form,
	Popconfirm,
} from "antd";
import {
	SearchOutlined,
	EditOutlined,
	DeleteOutlined,
	DeleteFilled,
} from "@ant-design/icons";

import { useRef, useState } from "react";

export default function StudentTable() {
	const [ModalOpen, setModalOpen] = useState(false);
	const [selectedStudent, setSelected] = useState(null);
	const [studentData, setStudentData] = useState(students);
	const [form] = Form.useForm();
	const [search, setSearch] = useState("");
	const handleSearch = (selectedKeys, confirm) => {
		confirm();
		setSearch(selectedKeys[0]);
	};
	const handleReset = (clearFilters) => {
		clearFilters();
		setSearch("");
	};

	const handleEdit = (student) => {
		setSelected(student);

		form.setFieldsValue({
			Name: student.Name,
			age: student.age,
			gender: student.gender,
			department: student.department,
		});

		setModalOpen(true);
	};

	const handlecancel = () => {
		setModalOpen(false);
		setSelected(null);
		form.resetFields();
	};

	const handleSave = async () => {
		try {
			const values = await form.validateFields();

			setStudentData((prevStudents) =>
				prevStudents.map((student) =>
					student.ID === selectedStudent.ID
						? {
								...student,
								Name: values.Name,
								age: Number(values.age),
								gender: values.gender,
								department: values.department,
							}
						: student,
				),
			);

			setModalOpen(false);
			setSelected(null);
			form.resetFields();
		} catch (error) {
			console.log("validation failed: ", error);
		}
	};

	const columns = [
		{ title: "ID", dataIndex: "ID", key: "ID" },
		{
			title: "nname",
			dataIndex: "Name",
			key: "Name",
			filterDropdown: ({
				setSelectedKeys,
				selectedKeys,
				confirm,
				clearFilters,
				close,
			}) => (
				<div className='p-2'>
					<Input
						placeholder='Search name'
						value={selectedKeys[0]}
						onChange={(e) => {
							setSelectedKeys(e.target.value ? [e.target.value] : []);
						}}
						onPressEnter={() => handleSearch(selectedKeys, confirm)}
					/>

					<Space>
						<Button
							type='primary'
							icon={<SearchOutlined />}
							onClick={() => handleSearch(selectedKeys, confirm)}
							size='small'
						>
							Search
						</Button>

						<Button
							onClick={() => {
								handleReset(clearFilters);
								confirm();
							}}
							size='small'
						>
							Reset
						</Button>

						<Button
							type='link'
							size='small'
							onClick={() => {
								close();
							}}
						>
							Close
						</Button>
					</Space>
				</div>
			),

			filterIcon: (filtered) => (
				<SearchOutlined style={{ color: filtered ? "#1677ff" : undefined }} />
			),
			onFilter: (value, record) =>
				record.Name.toString().toLowerCase().includes(value.toLowerCase()),
			render: (text) => text,
		},
		{
			title: "Age",
			dataIndex: "age",
			key: "age",
			sorter: (a, b) => a.age - b.age,
		},
		{
			title: "Sex",
			dataIndex: "gender",
			key: "gender",
			render: (gender) => (
				<Tag color={gender === "male" ? "blue" : "pink"}>{gender}</Tag>
			),
			filters: [
				{
					text: "Female",
					value: "female",
				},
				{ text: "Male", value: "male" },
			],
			onFilter: (value, record) => record.gender === value,
		},
		{ title: "Department", dataIndex: "department", key: "department" },
		{
			title: "Actions",
			key: "actions",

			render: (_, record) => (
				<Space>
					<Button
						onClick={() => handleEdit(record)}
						className='!bg-white !border !border-white'
					>
						<EditOutlined />
					</Button>

					<Button danger>
						<DeleteFilled />
					</Button>
				</Space>
			),
		},
	];

	return (
		<div className='overflow-x-auto'>
			<Table
				columns={columns}
				dataSource={studentData}
				rowKey='ID'
				bordered
				pagination={{ pageSize: 10 }}
			/>

			<Modal
				title='Edit Student'
				open={ModalOpen}
				onCancel={handlecancel}
				footer={null}
			>
				<Form form={form} layout='vertical'>
					<Form.Item
						label='Name'
						name='Name'
						rules={[
							{
								required: true,
								message: "Please enter student's name",
							},
						]}
					>
						<Input />
					</Form.Item>

					<Form.Item
						label='Age'
						name='age'
						rules={[
							{
								required: true,
								message: "Please enter student's age",
							},
						]}
					>
						<Input type='number' />
					</Form.Item>

					<Form.Item
						label='Sex'
						name='gender'
						rules={[
							{
								required: true,
								message: "Please enter student's gender",
							},
						]}
					>
						<Input />
					</Form.Item>

					<Form.Item
						label='Department'
						name='department'
						rules={[
							{
								required: true,
								message: "Please enter student's department",
							},
						]}
					>
						<Input />
					</Form.Item>

					<Space>
						<Button type='primary' onClick={handleSave}>
							Save
						</Button>

						<Button onClick={handlecancel}>Cancel</Button>
					</Space>
				</Form>
			</Modal>
		</div>
	);
}
