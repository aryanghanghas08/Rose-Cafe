import { getSession } from 'next-auth/react';
import Link from 'next/link';

export default function AdminPage({ user }) {
  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Admin Portal</h1>
      <p>Admin: {user.email}</p>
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
  if (session.user.role !== 'ADMIN') {
    return {
      redirect: { destination: '/', permanent: false }
    };
  }

  return { props: { user: session.user } };
}
