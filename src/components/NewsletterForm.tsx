"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { submitForm } from "@/lib/forms";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSending(true);
    setError(false);
    try {
      await submitForm({ form_type: "newsletter", _subject: "Νέα εγγραφή στο newsletter", email });
      setSubmitted(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center gap-2 text-green-700 font-medium">
        <CheckCircle className="h-5 w-5" />
        Εγγραφήκατε με επιτυχία!
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="email"
        required
        placeholder="Εισήγαγε το email σου"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-400 text-sm"
      />
      <button
        type="submit"
        disabled={sending}
        className="bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors whitespace-nowrap"
      >
        Εγγραφή
      </button>
    </form>
    {error && <p className="text-sm text-red-600 text-center mt-2">Η εγγραφή απέτυχε. Δοκίμασε ξανά αργότερα.</p>}
    </div>
  );
}
