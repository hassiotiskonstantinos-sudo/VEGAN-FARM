// Sends form submissions to Web3Forms, which forwards them to the NGO's inbox.
// Set NEXT_PUBLIC_WEB3FORMS_KEY (the access key emailed to you by web3forms.com).
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export async function submitForm(data: Record<string, string>): Promise<void> {
  if (!ACCESS_KEY) throw new Error("not-configured");
  const { _subject, ...rest } = data;
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: ACCESS_KEY, subject: _subject, from_name: "Αδεσποτάκια Ζωγράφου – Website", ...rest }),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) throw new Error("failed");
}
