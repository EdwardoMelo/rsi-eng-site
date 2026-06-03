const API_URL = import.meta.env.VITE_API_EMAIL_URL as string;
const API_KEY = import.meta.env.VITE_API_EMAIL_KEY as string;

export const CONTACT_RECIPIENTS = [
  "comercial@rsi-eng.com.br",
  "eduardo017melo@gmail.com",
] as const;

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildContactEmailHtml(data: ContactFormData): string {
  const phone = data.phone.trim() || "Não informado";

  return `
    <div style="font-family: Arial, sans-serif; color: #1a1a1a; line-height: 1.6;">
      <h2 style="color: #00bbf0; margin-bottom: 16px;">Novo contato — Site RSI Engenharia</h2>
      <p><strong>Nome:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>E-mail:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Telefone:</strong> ${escapeHtml(phone)}</p>
      <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 20px 0;" />
      <p><strong>Mensagem:</strong></p>
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `.trim();
}

export async function sendContactEmail(data: ContactFormData): Promise<void> {
  if (!API_URL || !API_KEY) {
    throw new Error("Configuração da API de e-mail ausente.");
  }

  const subject = `Contato site RSI — ${data.name.trim()}`;
  const body = buildContactEmailHtml(data);

  const response = await fetch(`${API_URL.replace(/\/$/, "")}/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      to: [...CONTACT_RECIPIENTS],
      subject,
      fromName: "RSI Engenharia — Site",
      body,
      isHtml: true,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    error?: string;
    success?: boolean;
  };

  if (!response.ok || payload.success === false) {
    throw new Error(payload.error || "Não foi possível enviar a mensagem.");
  }
}
