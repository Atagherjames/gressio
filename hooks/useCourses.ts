import { getCourseByIdRequest, getCoursesRequest, updateLessonProgressRequest, getCourseStatsRequest } from '@/api/routes/courses';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export const useGetCourses = (category?: string, search?: string, page: number = 1, limit: number = 5) => {
  return useQuery({
    queryKey: ['courses', category, search, page, limit],
    queryFn: async () => {
      const res = await getCoursesRequest(category, search, page, limit);
      return res.data ? res.data : res;
    },
  });
};

export const useGetCoursesInfinite = (category?: string, search?: string, limit: number = 5) => {
  return useInfiniteQuery({
    queryKey: ['courses-infinite', category, search, limit],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await getCoursesRequest(category, search, pageParam, limit);
      return res;
    },
    getNextPageParam: (lastPage: any, allPages: any[]) => {
      if (lastPage?.meta && lastPage.meta.page < lastPage.meta.totalPages) {
        return lastPage.meta.page + 1;
      }
    },
    initialPageParam: 1,
  });
};

export const useGetCourseById = (id?: string) => {
  return useQuery({
    queryKey: ['course', id],
    queryFn: () => getCourseByIdRequest(id as string),
    enabled: !!id,
  });
};

export const useGetCourseStats = () => {
  return useQuery({
    queryKey: ['course-stats'],
    queryFn: getCourseStatsRequest,
  });
};

export const useUpdateLessonProgress = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ lessonId, payload }: { lessonId: string; payload: any }) => updateLessonProgressRequest(lessonId, payload),
    onSuccess: (data, variables) => {
      // Invalidate both courses list and the specific course to instantly refresh dashboards
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['courses-infinite'] });
      queryClient.invalidateQueries({ queryKey: ['course'] });
      queryClient.invalidateQueries({ queryKey: ['course-stats'] });
    },
  });
};
