import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCommunities, getCommunityTrends, joinCommunity, createCommunityRequest, getCommunityRequest } from '../api/routes/community';

export const useCommunityDetails = (id: string) => {
  return useQuery({
    queryKey: ['community', id],
    queryFn: () => getCommunityRequest(id),
    enabled: !!id,
  });
};

export interface CommunityData {
  id: string;
  name: string;
  description?: string;
  avatarUrl?: string;
  coverImage?: string;
  isChannel: boolean;
  memberCount: number;
}

export const useCommunities = (isChannel: boolean = false, q?: string) => {
  return useQuery({
    queryKey: ['communities', isChannel, q],
    queryFn: async () => {
      const data = await getCommunities(isChannel, q);
      return data as CommunityData[];
    },
  });
};

export const useCommunityTrends = () => {
  return useQuery({
    queryKey: ['community', 'trends'],
    queryFn: async () => {
      return await getCommunityTrends();
    },
  });
};

export const useJoinCommunity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (communityId: string) => {
      return await joinCommunity(communityId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
      queryClient.invalidateQueries({ queryKey: ['community', variables] });
    },
  });
};

export const useCreateCommunity = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { name: string; description?: string; avatarUrl?: string; coverImage?: string; isChannel?: boolean }) => {
      return await createCommunityRequest(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
    },
  });
};
