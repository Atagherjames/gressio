import * as Burnt from '@/utils/toast';
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addPostCommentRequest,
  createPostRequest,
  deletePostCommentRequest,
  deletePostRequest,
  getClipsFeedRequest,
  getCommunityPostsRequest,
  getPostCommentsRequest,
  getPostRequest,
  getTrendsFeedRequest,
  getUserFeedRequest,
  likePostRequest,
  markPostAsSeenRequest,
  reportPostRequest,
  savePostRequest,
  updatePostRequest,
} from '../api/routes/posts';

const PAGE_SIZE = 10;

// ─── Community posts (infinite) ───────────────────────────────────────────────

export const useCommunityPosts = (communityId: string) => {
  return useInfiniteQuery({
    queryKey: ['communityPosts', communityId],
    queryFn: ({ pageParam = 1 }) => getCommunityPostsRequest(communityId, pageParam as number),
    getNextPageParam: (lastPage: any) =>
      lastPage?.meta?.hasNextPage ? lastPage.meta.page + 1 : undefined,
    initialPageParam: 1,
    enabled: !!communityId,
  });
};

// ─── Trends feed (infinite) ───────────────────────────────────────────────────

export const useTrendsFeed = () => {
  return useInfiniteQuery({
    queryKey: ['trendsFeed'],
    queryFn: ({ pageParam = 1 }) => getTrendsFeedRequest(pageParam as number),
    getNextPageParam: (lastPage: any, allPages) =>
      lastPage?.length === PAGE_SIZE ? allPages.length + 1 : undefined,
    initialPageParam: 1,
  });
};

// ─── Clips feed (infinite) ────────────────────────────────────────────────────

export const useClipsFeed = (feedType: 'for_you' | 'friend' = 'for_you', sessionStartedAt?: string) => {
  return useInfiniteQuery({
    queryKey: ['clipsFeed', feedType, sessionStartedAt],
    queryFn: ({ pageParam = 1 }) => getClipsFeedRequest(pageParam as number, feedType, sessionStartedAt),
    getNextPageParam: (lastPage: any, allPages) => {
      const items = Array.isArray(lastPage) ? lastPage : (lastPage?.data || []);
      return items.length === PAGE_SIZE ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
    retry: (failureCount, error: any) => {
      if (failureCount >= 3) {
        Burnt.toast({ title: 'Network Error', message: error?.message || 'Failed to fetch clips', preset: 'error', duration: 3 });
        return false;
      }
      return true;
    },
  });
};

// ─── User profile feed (infinite, tab-aware) ──────────────────────────────────

export const useUserFeed = (username: string, tab: string = 'ALL') => {
  return useInfiniteQuery({
    queryKey: ['userFeed', username, tab],
    queryFn: ({ pageParam = 1 }) =>
      getUserFeedRequest(username, tab, pageParam as number),
    getNextPageParam: (lastPage: any, allPages) => {
      const items = Array.isArray(lastPage) ? lastPage : (lastPage?.data || []);
      return items.length === PAGE_SIZE ? allPages.length + 1 : undefined;
    },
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
      lastPage?.length === PAGE_SIZE ? allPages.length + 1 : undefined,
    initialPageParam: 1,
    enabled: !!postId,
  });
};

// ─── Add comment ──────────────────────────────────────────────────────────────

// ─── Cache update helper (in-place across all feeds without refetching) ───────
const updatePostAcrossCaches = (
  queryClient: any,
  postId: string,
  updater: (post: any) => any,
) => {
  const updateInfinitePages = (oldData: any) => {
    if (!oldData || !Array.isArray(oldData.pages)) return oldData;
    return {
      ...oldData,
      pages: oldData.pages.map((page: any) => {
        if (Array.isArray(page)) {
          return page.map((item: any) => (item?.id === postId ? updater(item) : item));
        }
        if (page && Array.isArray(page.data)) {
          return {
            ...page,
            data: page.data.map((item: any) => (item?.id === postId ? updater(item) : item)),
          };
        }
        return page;
      }),
    };
  };

  queryClient.setQueriesData({ queryKey: ['clipsFeed'] }, updateInfinitePages);
  queryClient.setQueriesData({ queryKey: ['trendsFeed'] }, updateInfinitePages);
  queryClient.setQueriesData({ queryKey: ['communityPosts'] }, updateInfinitePages);
  queryClient.setQueriesData({ queryKey: ['userFeed'] }, updateInfinitePages);
  queryClient.setQueriesData({ queryKey: ['post', postId] }, (oldPost: any) => {
    if (!oldPost || oldPost.id !== postId) return oldPost;
    return updater(oldPost);
  });
};

// ─── Add comment ──────────────────────────────────────────────────────────────

export const useAddComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, content, mediaUrl }: { postId: string; content: string; mediaUrl?: string }) =>
      addPostCommentRequest(postId, content, mediaUrl),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId, 'comments'] });
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId] });

      // Optimistically increment commentCount in place across all feeds
      updatePostAcrossCaches(queryClient, variables.postId, (item) => ({
        ...item,
        commentCount: (item.commentCount || 0) + 1,
      }));
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to add comment', preset: 'error', duration: 3 });
    },
  });
};

// ─── Delete comment ───────────────────────────────────────────────────────────

export const useDeleteComment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, commentId }: { postId: string; commentId: string }) =>
      deletePostCommentRequest(postId, commentId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId, 'comments'] });
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId] });

      // Optimistically decrement commentCount in place across all feeds
      updatePostAcrossCaches(queryClient, variables.postId, (item) => ({
        ...item,
        commentCount: Math.max(0, (item.commentCount || 1) - 1),
      }));
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to delete comment', preset: 'error', duration: 3 });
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
      communityId?: string;
    }) => createPostRequest(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
      queryClient.invalidateQueries({ queryKey: ['communityPosts'] });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to create post', preset: 'error', duration: 3 });
    },
  });
};

// ─── Delete post ──────────────────────────────────────────────────────────────

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => deletePostRequest(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
      queryClient.invalidateQueries({ queryKey: ['communityPosts'] });
      Burnt.toast({ title: 'Success', message: 'Post deleted successfully', preset: 'done', duration: 2 });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to delete post', preset: 'error', duration: 3 });
    },
  });
};

// ─── Update post ──────────────────────────────────────────────────────────────

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ postId, payload }: { postId: string; payload: { title?: string; description?: string } }) =>
      updatePostRequest(postId, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['trendsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['clipsFeed'] });
      queryClient.invalidateQueries({ queryKey: ['userFeed'] });
      queryClient.invalidateQueries({ queryKey: ['post', variables.postId] });
      queryClient.invalidateQueries({ queryKey: ['communityPosts'] });
      Burnt.toast({ title: 'Success', message: 'Post updated successfully', preset: 'done', duration: 2 });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to update post', preset: 'error', duration: 3 });
    },
  });
};

// ─── Report post ──────────────────────────────────────────────────────────────

export const useReportPost = () => {
  return useMutation({
    mutationFn: ({ postId, payload }: { postId: string; payload: { reason: string; details?: string } }) =>
      reportPostRequest(postId, payload),
    onSuccess: () => {
      Burnt.toast({
        title: 'Report Submitted',
        message: 'Thank you. Our moderation team will review this post.',
        preset: 'done',
        duration: 3,
      });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed to submit report', preset: 'error', duration: 3 });
    },
  });
};

// ─── Like post ────────────────────────────────────────────────────────────────

export const useLikePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => likePostRequest(postId),
    onMutate: async (postId: string) => {
      // Optimistically update like count and liked state across all feeds
      updatePostAcrossCaches(queryClient, postId, (item) => {
        const wasLiked = !!item.isLiked;
        const currentCount = item.likeCount ?? 0;
        return {
          ...item,
          isLiked: !wasLiked,
          likeCount: wasLiked ? Math.max(0, currentCount - 1) : currentCount + 1,
        };
      });
    },
    onSuccess: (data: any, postId: string) => {
      // If server returned the updated likeCount, sync it into the cache
      if (data && typeof data.likeCount === 'number') {
        updatePostAcrossCaches(queryClient, postId, (item) => ({
          ...item,
          isLiked: typeof data.liked === 'boolean' ? data.liked : item.isLiked,
          likeCount: data.likeCount,
        }));
      }
    },
    onError: (error: any, postId: string) => {
      // Revert on error
      updatePostAcrossCaches(queryClient, postId, (item) => {
        const wasLiked = !!item.isLiked;
        const currentCount = item.likeCount ?? 0;
        return {
          ...item,
          isLiked: !wasLiked,
          likeCount: wasLiked ? Math.max(0, currentCount - 1) : currentCount + 1,
        };
      });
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
      queryClient.invalidateQueries({ queryKey: ['communityPosts'] });
    },
    onError: (error: any) => {
      Burnt.toast({ title: 'Error', message: error?.message || 'Failed', preset: 'error', duration: 3 });
    },
  });
};

export const useMarkPostAsSeen = () => {
  return useMutation({
    mutationFn: (postId: string) => markPostAsSeenRequest(postId),
  });
};
