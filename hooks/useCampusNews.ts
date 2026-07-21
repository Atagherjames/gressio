import { useQuery } from '@tanstack/react-query';
import { getCampusNewsRequest } from '@/api/routes/news';

export const useCampusNews = (category?: string) => {
  return useQuery({
    queryKey: ['campusNews', category],
    queryFn: () => getCampusNewsRequest(category),
  });
};
