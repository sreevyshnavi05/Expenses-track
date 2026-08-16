import axios from "axios";

const API_URL = "https://expenses-track01.onrender.com/api/expenses";

export const getExpenses = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getExpense = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const addExpense = async (expense) => {
  const response = await axios.post(API_URL, expense);
  return response.data;
};

export const deleteExpense = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};