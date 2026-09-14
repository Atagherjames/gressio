import { followUserRequest, getProfileRequest, updateStudyProfileRequest } from '@/api/routes/user';
import { useAuthStore } from '@/store/auth';
import * as Burnt from '@/utils/toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

export const useUserProfile = (identifier?: string) => {
  return useQuery({
    queryKey: ['userProfile', identifier],
    queryFn: () => getProfileRequest(identifier!),
    enabled: Boolean(identifier),
  });
};

export const useUpdateStudyProfile = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: any) => {
      return updateStudyProfileRequest(payload);
    },
    onSuccess: (data, variables) => {
      const user = useAuthStore.getState().user;
      
      // Update local auth state with new study profile data
      useAuthStore.getState().setUser({
        ...user,
        studyCategory: data?.studyCategory || variables?.studyCategory,
        ...variables,
      });

      // Route user smartly
      if (variables.studyCategory === 'STUDENT') {
        router.navigate('/(tabs)/material/student');
      } else if (variables.studyCategory === 'OTHERS') {
        router.navigate('/(tabs)/material/others');
      } else {
        router.navigate('/(tabs)/material/aspirant');
      }
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? error?.message ?? 'Failed to save study profile.';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
      console.error('Failed to save study profile:', error);
    },
  });
};

export const useFollowUser = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (identifier: string) => followUserRequest(identifier),
    onSuccess: (_data, identifier) => {
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userProfile', identifier] });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? error?.message ?? 'Failed to follow user.';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
      console.error('Failed to follow user:', error);
    },
  });
};
