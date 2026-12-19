// Sends form submissions to Formspree, which forwards them to the NGO's inbox.
// Set NEXT_PUBLIC_FORMSPREE_ID (the id after /f/ in your Formspree form URL).
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export async function submitForm(data: Record<string, string>): Promise<void> {
  if (!FORMSPREE_ID) throw new Error("not-configured");
  const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("failed");
}
