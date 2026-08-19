import { getServerSession } from 'next-auth/next';
import { authOptions } from '../../pages/api/auth/[...nextauth]';
import prisma from '../lib/prisma';
import type { NextApiRequest, NextApiResponse } from 'next';

export async function createContext({ req, res }: { req: NextApiRequest; res: NextApiResponse }) {
  const session = await getServerSession(req, res, authOptions as any);
  return { prisma, session };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
