import { useState } from 'react';
import Router from 'next/router';

export default function SignUp() {
  const [form, setForm] = useState({ email: '', name: '', password: '' });
  const [error, setError] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      Router.push('/auth/signin');
    } else {
      const data = await res.json();
      setError(data.message || 'Failed');
    }
  }

  return (
    <main className="container">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block">Name</label>
          <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="mt-1 p-2 border rounded w-full" />
        </div>
        <div>
          <label className="block">Email</label>
          <input required value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="mt-1 p-2 border rounded w-full" />
        </div>
        <div>
          <label className="block">Password</label>
          <input required type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="mt-1 p-2 border rounded w-full" />
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Create account</button>
      </form>
      {error && <p className="mt-4 text-red-600">{error}</p>}
    </main>
  );
}
