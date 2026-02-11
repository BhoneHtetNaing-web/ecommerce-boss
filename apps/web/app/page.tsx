import { prisma } from '@repo/db';

export default async function Home() {
  const users = await prisma.user.findMany();

  return (
    <main>
      <h2>Users</h2>
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </main>
  );
}