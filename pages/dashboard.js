import { getSession } from 'next-auth/react';
import Link from 'next/link';

export default function Dashboard({ user }) {
  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">User Dashboard</h1>
      <p>Welcome back, {user.name || user.email}.</p>
      <p className="mt-4">Role: {user.role}</p>
      <div className="mt-6">
        <Link href="/"><a className="px-4 py-2 bg-gray-200 rounded">Home</a></Link>
      </div>
    </main>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (!session) {
    return { redirect: { destination: '/auth/signin', permanent: false } };
  }
  // session.user includes role via next-auth callback
  return {
    props: {
      user: session.user
    }
  };
}
