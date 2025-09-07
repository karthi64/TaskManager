import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

const persistTasks = async (tasks) => {
  await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    loadTasks(state, action) {
      state.tasks = action.payload;
    },
    addTask(state, action) {
      state.tasks.push(action.payload);
      persistTasks(state.tasks);
    },
    updateTask(state, action) {
      const idx = state.tasks.findIndex(t => t.id === action.payload.id);
      if (idx !== -1) {
        state.tasks[idx] = action.payload;
        persistTasks(state.tasks);
      }
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      persistTasks(state.tasks);
    },
    toggleComplete(state, action) {
      const idx = state.tasks.findIndex(t => t.id === action.payload);
      if (idx !== -1) {
        state.tasks[idx].completed = !state.tasks[idx].completed;
        persistTasks(state.tasks);
      }
    },
  },
});

export const { loadTasks, addTask, updateTask, deleteTask, toggleComplete } = taskSlice.actions;
export default taskSlice.reducer;
