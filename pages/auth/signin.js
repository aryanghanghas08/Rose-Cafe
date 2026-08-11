import { getCsrfToken } from 'next-auth/react';
import { useState } from 'react';
import Link from 'next/link';

export default function SignIn({ csrfToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Sign In</h1>
      <form method="post" action="/api/auth/callback/credentials" className="space-y-4">
        <input name="csrfToken" type="hidden" defaultValue={csrfToken} />
        <div>
          <label className="block">Email</label>
          <input name="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 p-2 border rounded w-full" />
        </div>
        <div>
          <label className="block">Password</label>
          <input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 p-2 border rounded w-full" />
        </div>
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Sign in</button>
      </form>

      <p className="mt-4">No account? <Link href="/auth/signup"><a className="text-indigo-600">Sign up</a></Link></p>
    </main>
  );
}

export async function getServerSideProps(context) {
  return {
    props: {
      csrfToken: await getCsrfToken(context)
    }
  };
}
