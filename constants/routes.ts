export const ROUTES = {
  onboarding: '/onboarding',
  login: '/login',
  signup: '/signup',
} as const;

export type RouteName = keyof typeof ROUTES;
