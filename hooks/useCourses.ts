import { getCourseByIdRequest, getCoursesRequest } from '@/api/routes/courses';
import { useQuery } from '@tanstack/react-query';

export const useGetCourses = (category?: string, search?: string) => {
  return useQuery({
    queryKey: ['courses', category, search],
    queryFn: async () => {
      const res = await getCoursesRequest(category, search);
      console.log('GET COURSES RESPONSE:', JSON.stringify(res, null, 2));
      return res;
    },
  });
};

export const useGetCourseById = (id?: string) => {
  return useQuery({
    queryKey: ['course', id],
    queryFn: () => getCourseByIdRequest(id as string),
    enabled: !!id,
  });
};
