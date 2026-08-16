export const getDisplayName = (user: any): string => {
  if (!user) return 'Student';
  return user.username || (user.identifier ? user.identifier.split('@')[0] : 'Student');
};
