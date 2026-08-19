import { z } from 'zod';
import { router, protectedProcedure } from '../trpc';
import { generateReview } from '../../lib/openai';

export const reviewRouter = router({
  create: protectedProcedure
    .input(z.object({ input: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const text = input.input;
      const result = await generateReview(text);

      try {
        const email = ctx.session?.user?.email;
        if (email) {
          const user = await ctx.prisma.user.findUnique({ where: { email } });
          if (user) {
            await ctx.prisma.review.create({ data: { userId: user.id, input: text, result } });
          }
        }
      } catch (e) {
        console.error('Failed to save review:', e);
      }

      return { result };
    }),
});
