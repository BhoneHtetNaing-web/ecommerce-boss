import { prisma } from '@repo/db'

export async function load() {
    const users = await prisma.user.findMany();
    return { users };
}