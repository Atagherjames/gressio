import apiClient from '../interceptor';

// Notes

export const getNotes = async () => {
  const { data } = await apiClient.get('/space/notes');
  return data;
};

export const getNote = async (id: string) => {
  const { data } = await apiClient.get(`/space/notes/${id}`);
  return data;
};

export const createNote = async (payload: any) => {
  const { data } = await apiClient.post('/space/notes', payload);
  return data;
};

export const updateNote = async (id: string, payload: any) => {
  const { data } = await apiClient.patch(`/space/notes/${id}`, payload);
  return data;
};

export const deleteNote = async (id: string) => {
  const { data } = await apiClient.delete(`/space/notes/${id}`);
  return data;
};

// Timetable

export const getTimetableEvents = async (date?: string) => {
  const params = date ? { date } : {};
  const { data } = await apiClient.get('/space/timetable', { params });
  return data;
};

export const createTimetableEvent = async (payload: any) => {
  const { data } = await apiClient.post('/space/timetable', payload);
  return data;
};

export const updateTimetableEvent = async (id: string, payload: any) => {
  const { data } = await apiClient.patch(`/space/timetable/${id}`, payload);
  return data;
};

export const deleteTimetableEvent = async (id: string) => {
  const { data } = await apiClient.delete(`/space/timetable/${id}`);
  return data;
};

// Daily Tasks

export const getDailyTasks = async (date?: string) => {
  const params = date ? { date } : {};
  const { data } = await apiClient.get('/space/daily-tasks', { params });
  return data;
};

export const createDailyTask = async (payload: any) => {
  const { data } = await apiClient.post('/space/daily-tasks', payload);
  return data;
};

export const updateDailyTask = async (id: string, payload: any) => {
  const { data } = await apiClient.patch(`/space/daily-tasks/${id}`, payload);
  return data;
};

export const deleteDailyTask = async (id: string) => {
  const { data } = await apiClient.delete(`/space/daily-tasks/${id}`);
  return data;
};
