import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as spaceApi from '../api/routes/space';
import * as Burnt from '@/utils/toast';

export const useNotes = () => {
  return useQuery({
    queryKey: ['notes'],
    queryFn: spaceApi.getNotes,
  });
};

export const useNote = (id: string) => {
  return useQuery({
    queryKey: ['note', id],
    queryFn: () => spaceApi.getNote(id),
    enabled: !!id,
  });
};

export const useCreateNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: spaceApi.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: (error: any) => {
      console.log('--- CREATE NOTE ERROR ---');
      console.log(JSON.stringify(error?.response?.data || error?.message, null, 2));
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to create note',
        preset: 'error',
      });
    },
  });
};

export const useUpdateNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => spaceApi.updateNote(id, payload),
    onSuccess: (updatedNote, variables) => {
      queryClient.setQueryData(['notes'], (old: any) => {
        if (!old) return old;
        return old.map((n: any) => n.id === variables.id ? updatedNote : n);
      });
      queryClient.setQueryData(['note', variables.id], updatedNote);
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['note', variables.id] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to update note',
        preset: 'error',
      });
    },
  });
};

export const useDeleteNote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: spaceApi.deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to delete note',
        preset: 'error',
      });
    },
  });
};

// ================= TIMETABLE =================

export const useTimetableEvents = (date?: string) => {
  return useQuery({
    queryKey: ['timetableEvents', date],
    queryFn: () => spaceApi.getTimetableEvents(date),
  });
};

export const useCreateTimetableEvent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: spaceApi.createTimetableEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timetableEvents'] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to create event',
        preset: 'error',
      });
    },
  });
};

export const useUpdateTimetableEvent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => spaceApi.updateTimetableEvent(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timetableEvents'] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to update event',
        preset: 'error',
      });
    },
  });
};

export const useDeleteTimetableEvent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: spaceApi.deleteTimetableEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['timetableEvents'] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to delete event',
        preset: 'error',
      });
    },
  });
};

// ================= DAILY TASKS =================

export const useDailyTasks = (date?: string) => {
  return useQuery({
    queryKey: ['dailyTasks', date],
    queryFn: () => spaceApi.getDailyTasks(date),
  });
};

export const useCreateDailyTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: spaceApi.createDailyTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyTasks'] });
    },
    onError: (error: any) => {
      console.log('--- CREATE DAILY TASK ERROR ---');
      console.log(JSON.stringify(error?.response?.data || error?.message, null, 2));
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to create task',
        preset: 'error',
      });
    },
  });
};

export const useUpdateDailyTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: any }) => spaceApi.updateDailyTask(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyTasks'] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to update task',
        preset: 'error',
      });
    },
  });
};

export const useDeleteDailyTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: spaceApi.deleteDailyTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dailyTasks'] });
    },
    onError: (error: any) => {
      Burnt.toast({
        title: 'Error',
        message: error?.response?.data?.message || 'Failed to delete task',
        preset: 'error',
      });
    },
  });
};
