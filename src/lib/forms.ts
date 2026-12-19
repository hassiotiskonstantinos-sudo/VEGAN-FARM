// Sends form submissions to FormSubmit.co, which forwards them to the NGO's inbox.
// The first submission triggers an activation email to this address; click the link once.
const ENDPOINT = "https://formsubmit.co/ajax/info.veganfarm@yahoo.com";

export async function submitForm(data: Record<string, string>): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _template: "table", _captcha: "false", ...data }),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.success === "false" || json?.success === false) throw new Error("failed");
}
