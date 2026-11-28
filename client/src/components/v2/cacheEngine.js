// A tiny, honest stand-in for Recura's semantic cache that runs in the browser.
// Recura uses real embedding models; this demo uses word vectors built from
// normalised tokens (with a small synonym table) plus character trigrams.

const SYNONYMS = {
  forgot: 'reset', forget: 'reset', forgotten: 'reset', recover: 'reset', change: 'reset', lost: 'reset',
  pwd: 'password', pass: 'password', passcode: 'password', pin: 'password',
  login: 'signin', log: 'signin', signin: 'signin', sign: 'signin',
  money: 'refund', refunds: 'refund', return: 'refund', returns: 'refund', back: 'refund',
  cancel: 'cancel', cancellation: 'cancel', stop: 'cancel', unsubscribe: 'cancel', end: 'cancel',
  subscription: 'plan', membership: 'plan', plans: 'plan', pricing: 'price', cost: 'price', costs: 'price', fee: 'price', fees: 'price', charge: 'price', pay: 'price',
  ship: 'delivery', shipping: 'delivery', deliver: 'delivery', arrive: 'delivery', arrives: 'delivery', order: 'delivery', parcel: 'delivery', package: 'delivery',
  contact: 'support', person: 'support', speak: 'support', help: 'support', human: 'support', agent: 'support', talk: 'support', call: 'support',
  hours: 'open', timing: 'open', timings: 'open', open: 'open', opening: 'open',
  delete: 'remove', deleting: 'remove', close: 'remove', remove: 'remove',
  account: 'account', profile: 'account', email: 'email', mail: 'email', address: 'email',
  invoice: 'bill', receipt: 'bill', bill: 'bill', billing: 'bill',
  long: 'time', days: 'time', when: 'time', time: 'time', fast: 'time', soon: 'time',
};

const STOP = new Set('a an the i my me to do does how can what is are of for in on it at be will you your we our please with from this that there get got have has want need could would should any again real someone'.split(' '));

export function tokens(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => SYNONYMS[w] || w.replace(/(ing|ed|s)$/, '') || w);
}

function vec(items) {
  const m = new Map();
  for (const t of items) m.set(t, (m.get(t) || 0) + 1);
  return m;
}

function cosine(a, b) {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (const [k, v] of a) {
    na += v * v;
    if (b.has(k)) dot += v * b.get(k);
  }
  for (const v of b.values()) nb += v * v;
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

function trigrams(text) {
  const s = ` ${tokens(text).join(' ')} `;
  const out = [];
  for (let i = 0; i < s.length - 2; i += 1) out.push(s.slice(i, i + 3));
  return out;
}

export function similarity(a, b) {
  const word = cosine(vec(tokens(a)), vec(tokens(b)));
  const tri = cosine(vec(trigrams(a)), vec(trigrams(b)));
  return Math.min(1, 0.7 * word + 0.3 * tri);
}

export const THRESHOLD = 0.6;

export const SEED_CACHE = [
  { q: 'How do I reset my password?', a: 'Go to Settings → Security → Reset password. A link arrives by email within a minute.' },
  { q: 'What is your refund policy?', a: 'Full refund within 30 days of purchase, no questions asked.' },
  { q: 'How can I cancel my subscription?', a: 'Settings → Plan → Cancel. You keep access until the end of the billing period.' },
  { q: 'How long does delivery take?', a: 'Standard delivery takes 3–5 working days; express takes 1–2.' },
  { q: 'How do I talk to a human agent?', a: 'Type "agent" in chat or call support between 9 am and 6 pm IST.' },
];

export function lookup(query, cache) {
  let best = null;
  for (const entry of cache) {
    const score = similarity(query, entry.q);
    if (!best || score > best.score) best = { ...entry, score };
  }
  return best;
}
