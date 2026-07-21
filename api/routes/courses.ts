import apiClient from '../interceptor';

export const getCoursesRequest = async (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);

  try {
    const { data } = await apiClient.get(`/courses?${params.toString()}`);

    return data.data || data;
  } catch (error: any) {
   
    throw error;
  }
};

export const getCourseStatsRequest = async () => {
  const { data } = await apiClient.get('/courses/stats');
  return data.data || data;
};

export const getCourseByIdRequest = async (id: string) => {
  const { data } = await apiClient.get(`/courses/${id}`);
  return data.data || data;
};

export const createCourseRequest = async (payload: any) => {
  const { data } = await apiClient.post('/courses', payload);
  return data.data || data;
};

export const enrollInCourseRequest = async (id: string) => {
  const { data } = await apiClient.post(`/courses/${id}/enroll`);
  return data.data || data;
};

export const updateLessonProgressRequest = async (lessonId: string, payload: any) => {
  const { data } = await apiClient.post(`/courses/lessons/${lessonId}/progress`, payload);
  return data.data || data;
};

export const addCourseReviewRequest = async (courseId: string, payload: any) => {
  const { data } = await apiClient.post(`/courses/${courseId}/reviews`, payload);
  return data.data || data;
};
