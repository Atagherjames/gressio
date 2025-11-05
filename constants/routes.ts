export const ROUTES = {
  splash: '/splash',
  onboarding: '/onboarding',
  login: '/login',
  signup: '/signup',
  home:"/home"
} as const;

export type RouteName = keyof typeof ROUTES;
