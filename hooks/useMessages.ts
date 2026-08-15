import { useQuery } from '@tanstack/react-query';
import { getUnreadMessagesCountRequest } from '../api/routes/messages';

export const useUnreadMessagesCount = () => {
  return useQuery({
    queryKey: ['messages', 'unread-count'],
    queryFn: async () => {
      const data = await getUnreadMessagesCountRequest();
      return data?.count || 0;
    },
  });
};
