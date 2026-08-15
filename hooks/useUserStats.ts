import { useQuery } from '@tanstack/react-query';
import { getCourseStatsRequest } from '@/api/routes/courses';

export const useGetStudentStats = () => {
  return useQuery({
    queryKey: ['studentStats'],
    queryFn: async () => {
      const res = await getCourseStatsRequest();
      return res;
    },
  });
};
