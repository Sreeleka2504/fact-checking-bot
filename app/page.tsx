"use client";

import { useState, useEffect } from 'react';

interface Post {
  id: string;
  text: string;
  response?: string;
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputText, setInputText] = useState('');
  const [factCheckResult, setFactCheckResult] = useState<any>(null);
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const startMonitoring = async () => {
    setLoading(true);
    try {
      await fetch('/api/monitor', { method: 'POST' });
      await fetchPosts();
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const handleFactCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/factcheck', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText }),
      });
      const data = await res.json();
      setFactCheckResult(data.response);
    } catch (error) {
      setFactCheckResult('Error: Unable to fact-check.');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6">
        <header className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-sm font-medium text-cyan-300">
                Trusted source: Wikipedia
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Social Media Fact-Check Bot
              </h1>
              <p className="max-w-2xl text-slate-300 sm:text-lg">
                Enter a claim or question below to receive a concise, source-backed response. The system uses free Wikipedia lookups to provide transparent citations.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/80 p-5 shadow-xl ring-1 ring-white/5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Mode</p>
                <p className="mt-3 text-xl font-semibold text-white">Manual Fact-Check</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5 shadow-xl ring-1 ring-white/5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Cost</p>
                <p className="mt-3 text-xl font-semibold text-green-400">Free</p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-white">Ask a question</h2>
                <p className="text-sm text-slate-400">Type any claim or question to verify its accuracy with a Wikipedia summary.</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-200">
                Live lookup
              </span>
            </div>

            <form onSubmit={handleFactCheck} className="space-y-5">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="e.g. COVID vaccine causes infertility"
                className="min-h-[160px] w-full rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-100 outline-none transition ring-1 ring-transparent focus:border-cyan-400 focus:ring-cyan-400/30"
              />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Checking...' : 'Fact-Check'}
                </button>
                <p className="text-sm text-slate-500">Results include article titles and a link to the source when available.</p>
              </div>
            </form>

            {factCheckResult && (
              <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-100 shadow-xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">Fact-Check Response</p>
                {factCheckResult && (
  <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/80 p-5 text-slate-100 shadow-xl">
    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
      Fact-Check Result
    </p>

    {/* ✅ Verdict */}
    <h3
      className={`mt-3 text-lg font-bold ${
        factCheckResult.verdict.includes("True")
          ? "text-green-400"
          : factCheckResult.verdict.includes("False")
          ? "text-red-400"
          : "text-yellow-400"
      }`}
    >
      {factCheckResult.verdict}
    </h3>

    {/* ✅ Explanation */}
    <p className="mt-3 text-sm leading-7 text-slate-200">
      {factCheckResult.explanation}
    </p>

    {/* ✅ Source */}
    <a
      href={factCheckResult.source}
      target="_blank"
      className="mt-3 inline-block text-cyan-400 underline"
    >
      View Source
    </a>
  </div>
)}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">Quick Monitor</h3>
                  <p className="text-sm text-slate-400">Review recent sample posts and their latest fact-check responses.</p>
                </div>
                <button
                  onClick={startMonitoring}
                  disabled={loading}
                  className="rounded-3xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? 'Processing…' : 'Start Monitoring'}
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {posts.map((post) => (
                  <div key={post.id} className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
                    <p className="font-medium text-white">{post.text}</p>
                    <p className="mt-3 text-sm text-slate-400">{post.response ? 'Verified response available' : 'Pending review'}</p>
                    {post.response && (
                      <div className="mt-3 rounded-2xl bg-slate-800 p-4 text-slate-200">
                        <p className="text-sm">{post.response}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl backdrop-blur-xl">
              <h3 className="text-xl font-semibold text-white">Why it feels better</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-400">
                <li>• Clean dark UI with modern cards and gradients.</li>
                <li>• Responsive layout for both desktop and mobile.</li>
                <li>• Source transparency through Wikipedia article lookups.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
