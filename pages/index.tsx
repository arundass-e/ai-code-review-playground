import { useState } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';
import { trpc } from '../src/utils/trpc';

export default function Home() {
  const { data: session } = useSession();
  const [input, setInput] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const createReview = trpc.review.create.useMutation();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await createReview.mutateAsync({ input });
      setResult(res.result);
    } catch (err: any) {
      setResult(err?.message || 'Error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '2rem auto', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>AI Code Review Playground</h1>
        <div>
          {session ? (
            <>
              <span style={{ marginRight: 8 }}>{session.user?.name || session.user?.email}</span>
              <button onClick={() => signOut()}>Sign out</button>
            </>
          ) : (
            <button onClick={() => signIn('github')}>Sign in with GitHub</button>
          )}
        </div>
      </header>

      <main>
        <form onSubmit={submit}>
          <label htmlFor="input">Paste a diff or PR URL</label>
          <br />
          <textarea id="input" rows={18} style={{ width: '100%', fontFamily: 'monospace' }} value={input} onChange={(e) => setInput(e.target.value)} />
          <div style={{ marginTop: 8 }}>
            <button type="submit" disabled={loading || !session}>
              {loading ? 'Reviewing…' : 'Run Review'}
            </button>
            {!session && <span style={{ marginLeft: 12 }}>Sign in to save reviews</span>}
          </div>
        </form>

        {result && (
          <section style={{ marginTop: 20 }}>
            <h2>AI Review</h2>
            <pre style={{ background: '#f6f8fa', padding: 12 }}>{result}</pre>
          </section>
        )}
      </main>
    </div>
  );
}
