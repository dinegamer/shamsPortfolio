const storageKey = 'shamsi-lead-origin-v1';
const knownOrigins = [
  { source: 'google', medium: 'organic', campaign: 'gbp' },
  { source: 'linkedin', medium: 'organic_social', campaign: 'accueil_pilote' },
  { source: 'pinterest', medium: 'organic_social', campaign: 'accueil_pilote' }
] as const;
const unknownOrigin = { source: 'unknown', medium: '', campaign: '' } as const;

function findKnownOrigin(value: unknown) {
  if (!value || typeof value !== 'object') return undefined;
  const origin = value as Record<string, unknown>;
  return knownOrigins.find(candidate => candidate.source === origin.source &&
    candidate.medium === origin.medium && candidate.campaign === origin.campaign);
}

// Retain only an allowlisted campaign for this tab, never form data or arbitrary query strings.
export function getLeadAttribution() {
  if (typeof window === 'undefined') return unknownOrigin;
  const params = new URLSearchParams(window.location.search);
  const current = findKnownOrigin({
    source: params.get('utm_source'), medium: params.get('utm_medium'), campaign: params.get('utm_campaign')
  });
  if (current) {
    try { window.sessionStorage.setItem(storageKey, JSON.stringify(current)); } catch { /* Storage may be blocked. */ }
    return current;
  }
  try {
    const saved: unknown = JSON.parse(window.sessionStorage.getItem(storageKey) ?? 'null');
    return findKnownOrigin(saved) ?? unknownOrigin;
  } catch { /* Missing or unavailable storage must not block contact. */ }
  return unknownOrigin;
}
