import axios from "axios";
import { Task } from "./types";

const API_URL = "http://localhost:8080/tasks"; // backend API from Task 1

export const getTasks = () => axios.get<Task[]>(API_URL);
export const getTask = (id: string) => axios.get<Task>(`${API_URL}/${id}`);
export const createTask = (task: Task) => axios.put(API_URL, task);
export const deleteTask = (id: string) => axios.delete(`${API_URL}/${id}`);
export const searchTasks = (name: string) => axios.get<Task[]>(`${API_URL}/search?name=${name}`);
export const runTask = (id: string) => axios.put(`${API_URL}/${id}/execute`);
