import { z } from 'zod';
import { router, publicProcedure } from '../trpc';
import { generateReview } from '../../lib/openai';

export const reviewRouter = router({
  create: publicProcedure
    .input(z.object({ input: z.string() }))
    .mutation(async ({ input, ctx }) => {
      // ctx is any because trpc.ts doesn't provide typed context here; reference prisma directly
      const { input: text } = input;
      const result = await generateReview(text);

      try {
        const email = (ctx as any).session?.user?.email;
        if (email) {
          const user = await (ctx as any).prisma.user.findUnique({ where: { email } });
          if (user) {
            await (ctx as any).prisma.review.create({ data: { userId: user.id, input: text, result } });
          }
        }
      } catch (e) {
        console.error('Failed to save review:', e);
      }

      return { result };
    }),
});
