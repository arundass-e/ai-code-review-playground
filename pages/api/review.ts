import type { NextApiRequest, NextApiResponse } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth/[...nextauth]';
import prisma from '../../src/lib/prisma';
import { generateReview } from '../../src/lib/openai';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();

  const session = await getServerSession(req, res, authOptions as any);
  if (!session || !session.user || !session.user.email) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const input = typeof req.body === 'string' ? req.body : req.body?.input;
  if (!input) return res.status(400).json({ error: 'Missing input' });

  try {
    const result = await generateReview(input);

    // Save review in DB (user must exist or be created by NextAuth adapter)
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (user) {
      await prisma.review.create({ data: { userId: user.id, input, result } });
    }

    return res.status(200).json({ result });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: err.message || String(err) });
  }
}
