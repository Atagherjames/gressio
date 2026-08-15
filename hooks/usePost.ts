import * as Burnt from '@/utils/toast';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addPostCommentRequest,
  createPostRequest,
  getClipsFeedRequest,
  getPostCommentsRequest,
  getPostRequest,
  getTrendsFeedRequest,
  getUserFeedRequest,
  likePostRequest,
  savePostRequest,
} from '../api/routes/posts';

const PAGE_SIZE = 10;

// ─── Trends feed (infinite) ───────────────────────────────────────────────────

export const useTrendsFeed = () => {
  return useInfiniteQuery({
    queryKey: ['trendsFeed'],
    queryFn: ({ pageParam = 1 }) => getTrendsFeedRequest(pageParam as number),
    getNextPageParam: (lastPage: any, allPages) =>
      lastPage?.data?.length === PAGE_SIZE ? allPages.length + 1 : undefined,
    initialPageParam: 1,
  });
};

// ─── Clips feed (infinite) ────────────────────────────────────────────────────

export const useClipsFeed = () => {
  return useInfiniteQuery({
    queryKey: ['clipsFeed'],
    queryFn: ({ pageParam = 1 }) => getClipsFeedRequest(pageParam as number),
    getNextPageParam: (lastPage: any, allPages) =>
      lastPage?.data?.length === PAGE_SIZE ? allPages.length + 1 : undefined,
    initialPageParam: 1,
  });
};

// ─── User profile feed (infinite, tab-aware) ──────────────────────────────────

export const useUserFeed = (username: string, tab: string = 'ALL') => {
  return useInfiniteQuery({
    queryKey: ['userFeed', username, tab],
    queryFn: ({ pageParam = 1 }) =>
      getUserFeedRequest(username, tab, pageParam as number),
    getNextPageParam: (lastPage: any, allPages) =>
      lastPage?.data?.length === PAGE_SIZE ? allPages.length + 1 : undefined,
    initialPageParam: 1,
    enabled: !!username,
  });
};

// ─── Single post ──────────────────────────────────────────────────────────────

export const usePost = (postId: string) => {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: () => getPostRequest(postId),
    enabled: !!postId,
  });
};

// ─── Comments (infinite) ──────────────────────────────────────────────────────

export const usePostComments = (postId: string) => {
  return useInfiniteQuery({
    queryKey: ['post', postId, 'comments'],
    queryFn: ({ pageParam = 1 }) =>
      getPostCommentsRequest(postId, pageParam as number),
    getNextPageParam: (lastPage: any, allPages) =>
      lastPage?.data?.length === PAGE_SIZE ? allPages.length + 1 : undefined,
    initialPageParam: 1,
    enabled: !!postId,
  });
};

// ─── Add comment ──────────────────────────────────────────────────────────────

export const useAddComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, content }: { postId: string; content: string }) =>
      addPostCommentRequest(postId, content),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId, 'comments'] });
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId] });
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to add comment', preset: 'error', duration: 3 });
    },
  });
};

// ─── Create post ──────────────────────────────────────────────────────────────

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      type?: 'POST' | 'CLIP';
      title?: string;
      description?: string;
      mediaUrl?: string;
      thumbnailUrl?: string;
      mediaUrls?: string[];
    }) => createPostRequest(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to create post', preset: 'error', duration: 3 });
    },
  });
};

// ─── Like post ────────────────────────────────────────────────────────────────

export const useLikePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => likePostRequest(postId),
    onSuccess: (data, postId) => {
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed', preset: 'error', duration: 3 });
    },
  });
};

// ─── Save post ────────────────────────────────────────────────────────────────

export const useSavePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => savePostRequest(postId),
    onSuccess: (_, postId) => {
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
      queryClient.invalidateQueries({ queryKey: ['post', postId] });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed', preset: 'error', duration: 3 });
    },
  });
};
