import React, { useEffect, useState } from "react";
import { Table, Button, Input, Modal, Form, message, Space } from "antd";
import { PlayCircleOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import axios from "axios";

interface TaskExecution {
  startTime: string;
  endTime: string;
  output: string;
}

interface Task {
  id: string;
  name: string;
  owner: string;
  command: string;
  taskExecutions: TaskExecution[];
}

const { Search } = Input;

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const backendUrl = "http://localhost:8080/tasks"; 

  
  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Task[]>(backendUrl);
      setTasks(res.data);
    } catch {
      message.error("Failed to load tasks");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  
  const handleAdd = async () => {
    try {
      const values = await form.validateFields();
      await axios.put(backendUrl, values);
      message.success("Task added!");
      setModalVisible(false);
      form.resetFields();
      fetchTasks();
    } catch {
      message.error("Failed to add task");
    }
  };

  
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${backendUrl}/${id}`);
      message.success("Task deleted!");
      fetchTasks();
    } catch {
      message.error("Failed to delete task");
    }
  };

  const handleRun = async (id: string) => {
    try {
      await axios.put(`${backendUrl}/${id}/execute`);
      message.success("Task executed!");
      fetchTasks();
    } catch {
      message.error("Failed to run task");
    }
  };

  const columns = [
    { title: "ID", dataIndex: "id" },
    { title: "Name", dataIndex: "name" },
    { title: "Owner", dataIndex: "owner" },
    { title: "Command", dataIndex: "command" },
    {
      title: "Actions",
      render: (_: any, record: Task) => (
        <Space>
          <Button
            type="primary"
            icon={<PlayCircleOutlined />}
            onClick={() => handleRun(record.id)}
          >
            Run
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h1>Task Manager</h1>
      <Space style={{ marginBottom: 16 }}>
        <Search
          placeholder="Search tasks by name"
          onSearch={async (value) => {
            if (!value) return fetchTasks();
            try {
              const res = await axios.get(`${backendUrl}/search?name=${value}`);
              setTasks(res.data);
            } catch {
              message.error("Task not found");
            }
          }}
          enterButton
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalVisible(true)}
        >
          Add Task
        </Button>
      </Space>
      <Table
        dataSource={tasks}
        columns={columns}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title="Add Task"
        visible={modalVisible}
        onOk={handleAdd}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="id" label="ID" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="owner" label="Owner" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="command" label="Command" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default App;
