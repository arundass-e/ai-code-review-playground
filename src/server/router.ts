import { router as createRouter } from './trpc';
import { reviewRouter } from './routers/review';

export const appRouter = createRouter({
  review: reviewRouter,
});

export type AppRouter = typeof appRouter;
