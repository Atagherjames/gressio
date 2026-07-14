export const ROUTES = {
  onboarding: '/onboarding',
  login: '/login',
  signup: '/signup',
  forgotPassword: '/forgot-password',
} as const;

export type RouteName = keyof typeof ROUTES;
