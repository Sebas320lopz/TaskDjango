import axios from 'axios';

const taskApi = axios.create({
    baseURL: 'http://127.0.0.1:8000/task/api/v1/task/',
});
export const getAllTasks = async () => taskApi.get('/');
export const createTask = async (task) => taskApi.post('/', task);
export const deleteTask = async (id) => taskApi.delete(`/${id}/`);
export const getTask = async (id) => taskApi.get(`/${id}/`);
export const updateTask = async (id, task) => taskApi.put(`/${id}/`, task);