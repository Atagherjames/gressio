import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as spaceApi from '../api/routes/space';
import * as Burnt from 'burnt';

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
    onSuccess: (_, variables) => {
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
