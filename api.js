import { config } from './config.js';

export async function callAppsScript(action, data) {
  const response = await fetch(config.appsScriptUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token: config.botApiToken,
      action,
      data,
    }),
  });

  const text = await response.text();

  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(`Apps Script response is not JSON: ${text}`);
  }

  if (!payload.ok) {
    throw new Error(payload.error || 'Unknown Apps Script error');
  }

  return payload;
}
