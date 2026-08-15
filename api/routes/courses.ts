import apiClient from '../interceptor';

export const getCoursesRequest = async (category?: string, search?: string, page: number = 1, limit: number = 5, mine?: boolean) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);
  if (mine) params.append('mine', 'true');
  params.append('page', page.toString());
  params.append('limit', limit.toString());

  try {
    const { data } = await apiClient.get(`/courses?${params.toString()}`);
    
    // Return the full object if it has meta, otherwise return data for backward compatibility
    if (data.data && data.meta) {
      return data;
    }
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

export const addLessonRequest = async (courseId: string, payload: any) => {
  const { data } = await apiClient.post(`/courses/${courseId}/lessons`, payload);
  return data.data || data;
};
