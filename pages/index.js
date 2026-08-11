import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

export default function Home() {
  const { data: session } = useSession();

  return (
    <main className="container">
      <h1 className="text-3xl font-bold mb-4">Rose Cafe</h1>
      <p className="mb-6">Welcome to the Rose Cafe demo site — admin and user portals included.</p>

      {!session ? (
        <div className="space-x-4">
          <Link href="/auth/signin">
            <a className="px-4 py-2 bg-indigo-600 text-white rounded">Sign in</a>
          </Link>
          <Link href="/auth/signup">
            <a className="px-4 py-2 bg-gray-200 rounded">Sign up</a>
          </Link>
        </div>
      ) : (
        <>
          <p className="mb-4">Signed in as {session.user.email} — role: {session.user.role}</p>
          <div className="space-x-4">
            <Link href="/dashboard"><a className="px-4 py-2 bg-green-600 text-white rounded">Dashboard</a></Link>
            {session.user.role === 'ADMIN' && (
              <Link href="/admin"><a className="px-4 py-2 bg-red-600 text-white rounded">Admin Portal</a></Link>
            )}
            <button className="px-4 py-2 bg-gray-200 rounded" onClick={() => signOut()}>Sign out</button>
          </div>
        </>
      )}
    </main>
  );
}
