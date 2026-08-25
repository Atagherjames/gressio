import { useQuery } from '@tanstack/react-query';
import { getCampusNewsRequest, getNewsByIdRequest } from '@/api/routes/news';

export const useCampusNews = (category?: string) => {
  return useQuery({
    queryKey: ['campusNews', category],
    queryFn: () => getCampusNewsRequest(category),
  });
};

export const useCampusNewsById = (id: string) => {
  return useQuery({
    queryKey: ['campusNews', id],
    queryFn: () => getNewsByIdRequest(id),
    enabled: !!id,
  });
};
