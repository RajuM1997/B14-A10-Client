'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success('Message received! Our support team will reply shortly.');
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-bold text-white">Contact Support</h1>
      <p className="mt-2 text-sm text-zinc-400">Have a question about an order, license, or seller account?</p>

      {sent ? (
        <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-sm text-emerald-300">
          Thank you for reaching out. We will respond to your email within 24 hours.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
          <input required placeholder="Your Name" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white" />
          <input required type="email" placeholder="Your Email" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white" />
          <textarea required rows={4} placeholder="How can we help?" className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 text-sm text-white" />
          <button type="submit" className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
