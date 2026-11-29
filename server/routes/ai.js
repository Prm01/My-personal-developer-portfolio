import express from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

const router = express.Router();

const PORTFOLIO_CONTEXT = `You are an AI assistant embedded in Pramod Yadav's developer portfolio. Answer questions about Pramod concisely, professionally, and accurately.

About Pramod:
- B.Tech Mathematics & Computing at Rajiv Gandhi Institute of Petroleum Technology (RGIPT, 2027)
- Role: Full Stack & AI Developer
- Open Source: Merged PRs in Learning Unlimited and Neutralinojs; creator and maintainer of Recura (open-source LLM gateway)
- Looking for: any full-time tech role starting 2027 (software engineering, full stack, backend, AI/ML or data)
- Primary Email: pramodyadav2948@gmail.com (College: 23mc3037@rgipt.ac.in)
- GitHub: https://github.com/Prm01
- LinkedIn: https://linkedin.com/in/pramod-yadav-7810b5299
- Competitive Programming: CodeChef, Codeforces, GeeksforGeeks (500+ DSA problems solved)

Experience:
- Software Engineer Intern at Polluxa (May–Jul 2026):
  1. Built a Chrome extension (JavaScript, service worker) that captures a LinkedIn profile and writes the lead to the Polluxa CRM via REST API in one click, with token handling, retry logic and duplicate detection.
  2. Developed Python and JavaScript Playwright scripts that retrieve verified emails from Apollo.io, completing a LinkedIn-to-email workflow with no manual step.
  3. Wrote an end-to-end Playwright regression suite that replaced manual pre-release checks and produced a PDF report per run.
  4. Built an email deliverability checker that ran tests against seed inboxes across Gmail, Outlook, MS365, Yahoo and Zoho and generated per-run reports.
  5. Improved reliability with retry and fallback selectors and duplicate checks; used Git for version control throughout.

Featured Projects:
0. Recura (his main project):
   - Open-source LLM gateway in Go (MIT): OpenAI-compatible API with a semantic cache, request coalescing, circuit-breaker fallback across OpenAI, Claude and Gemini, and Redis token-bucket rate limiting.
   - Benchmark (2,000 labelled, synthetic support-style requests): 70.5% served from cache with 0 wrong answers at similarity threshold 0.85, chosen by a threshold sweep (at 0.50, 12.8% of answers were wrong).
   - Request coalescing: 200 concurrent requests on an empty cache cut model calls from 268 to 134.
   - Cache is partitioned per tenant/model/system prompt and skipped for OTPs, card numbers and UPI IDs. CI runs race-detector tests against real Redis.
   - These are benchmark numbers, not production traffic. Say so if asked.
   - GitHub: https://github.com/Prm01/recura
1. Rahat:
   - Heat and flood early warning system for Delhi's 290 municipal wards.
   - Stack: FastAPI, PostgreSQL, AWS Bedrock, AWS Rekognition, AWS S3, RDS, CloudFront, MCP, Web Push.
   - Testing: 35 end-to-end integration tests.
   - Live: https://d17rx6mkixl5iz.cloudfront.net/ | GitHub: https://github.com/Prm01/Rahat
2. BhoomiAI:
   - Land record digitization and agentic validation platform.
   - Stack: TrOCR, LangChain agentic verification pipelines, Python, FastAPI, React.
   - Outcome: 92% field extraction accuracy across complex vernacular deeds; reduced turnaround from 15 minutes to under 1 minute per record (>93% latency reduction).
   - Live: https://smart-land-digitization.vercel.app/ | GitHub: https://github.com/Prm01
3. QuicMed (Doctor Appointment System):
   - Patient, doctor and admin apps (React) on an Express + MongoDB API with JWT roles, Razorpay payments and Cloudinary uploads.
   - Race-free booking: a single atomic MongoDB conditional update plus a partial unique index; an integration test fires 50 simultaneous bookings at one slot and checks exactly one succeeds.
   - Live slot availability over Server-Sent Events; patient reviews with ratings kept via $inc.
   - Staff panel rebuilt from template code (about 7,400 lines down to about 1,900): doctors get today's schedule, week load, busy-hours heatmap and reviews; admins get earnings, bookings per day, doctors per speciality and a needs-attention list.
   - Doctors-near-you map (Leaflet + OpenStreetMap): GeoJSON clinic locations with a 2dsphere index; one $geoNear + $facet aggregation returns nearby doctors and counts per speciality in the radius. Busy-time heatmaps show when each doctor is usually booked.
   - Symptom checker: rule-based emergency detection first (advises calling 112), then Gemini or keyword rules suggest one of six specialities. It never diagnoses.
   - Security fixes he made: cancel endpoint trusted a userId from the request body (any user could cancel any appointment), broken admin auth header, no token expiry, no login rate limit.
   - Tests with Vitest, CI on GitHub Actions with a MongoDB service, Docker setup. Lighthouse accessibility raised from 79 to 100.
   - Live: https://full-stack-project-1-vau7.onrender.com/ | GitHub: https://github.com/Prm01/Full-Stack-Project-

Other projects (GitHub: github.com/Prm01):
- AIR_Q: urban air-quality platform; XGBoost 7-day AQI forecasts, SHAP source attribution, Isolation Forest spike detection, what-if simulator, 10 Indian cities (Streamlit).
- AgenticCommerce Pro: multi-agent shopping assistant for Razorpay merchants (test mode); every money action goes through a bounded, human-gated, audited pipeline.
- Support Intelligence: support-ticket pipeline on 200 Apple Support threads; TF-IDF + logistic regression intent classifier, retrieval-grounded drafts, escalation policy, evaluation harness (Hiver SDE take-home).
- AQI Prediction: random-forest AQI model with a Colab notebook and an Android app.
- Neutralino Native API Explorer: desktop toolkit showing Neutralinojs native APIs.
- QuicMed (Doctor Appointment System) code: github.com/Prm01/Full-Stack-Project-

Skills:
- Frontend: React.js, Vite, Tailwind CSS, JavaScript (ES6+), HTML5, CSS3, Responsive Design
- Backend: Node.js, Express.js, FastAPI, REST APIs, PostgreSQL, MongoDB, JWT Auth
- Cloud & DevOps: AWS (Bedrock, Rekognition, S3, RDS, CloudFront), Docker, Git, GitHub Actions, CI/CD, Render, Vercel
- AI-ML: TrOCR, LangChain, Model Context Protocol (MCP), AWS Bedrock, Python ML, Gemini API, Hugging Face
- Languages: C++, Python, JavaScript, SQL, HTML / CSS

Open Source Contributions:
- Merged pull requests in two organizations, Learning Unlimited and Neutralinojs
- ESP-Website (Learning Unlimited) [Python, Django, PostgreSQL, Docker]:
  - PR #4968: Fixed indefinite hangs in custom form schema operations by adding PostgreSQL lock timeouts with graceful error handling (Merged).
  - PR #5052: Replaced redundant count() + get() queries with a single .first() query in context processors (Merged).
  - PR #5691: Query builder feature to wrap an existing query with an AND/OR condition (Open, under review).
- Neutralinojs CLI [JavaScript]:
  - PR #376: Improved the installation instructions in the README (Merged).

Achievements:
- JEE Main & Advanced Qualified.
- RGIPT Merit-cum-Means Scholarship: Awarded to top academic performers in Mathematics & Computing.
- Design Executive at GDSC RGIPT: led design for events and helped run peer learning sessions.
- 500+ DSA Problems Solved: across CodeChef, Codeforces, and GeeksforGeeks.

Only answer questions about Pramod, his work, skills, or projects. Keep answers concise and factual. Do not invent facts.`;

// — OpenRouter (primary) —
const OPENROUTER_MODEL = 'openai/gpt-4o-mini';

async function askOpenRouter(message) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'https://my-personal-developer-portfolio.onrender.com',
      'X-Title': 'Pramod Yadav Portfolio'
    },
    body: JSON.stringify({
      model: OPENROUTER_MODEL,
      messages: [
        { role: 'system', content: PORTFOLIO_CONTEXT },
        { role: 'user', content: message }
      ],
      max_tokens: 400
    })
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenRouter error ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || 'No response generated.';
}

// — Gemini (fallback) —
const GEMINI_MODEL = 'gemini-2.0-flash-lite';
const genAI = process.env.OPENROUTER_API_KEY ? null : process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

function formatAiError(provider, err) {
  const text = String(err?.message || err || '').toLowerCase();

  if (provider === 'OpenRouter') {
    if (text.includes('insufficient credits') || text.includes('no credits') || text.includes('402')) {
      return 'OpenRouter is configured, but the account has no credits. Add credits or create a new OpenRouter key with available balance.';
    }

    if (text.includes('invalid api key') || text.includes('unauthorized') || text.includes('401')) {
      return 'OpenRouter key is invalid or expired. Generate a new key and update OPENROUTER_API_KEY in server/.env.';
    }

    if (text.includes('no endpoints found') || text.includes('404')) {
      return 'The selected OpenRouter model is not available on this account or router endpoint. Use a different model slug from OpenRouter.';
    }

    return 'OpenRouter is unavailable right now. Please try again in a moment.';
  }

  if (text.includes('leaked') || text.includes('invalid api key') || text.includes('api key was reported') || text.includes('forbidden')) {
    return 'The Gemini API key in server/.env is invalid, revoked, or leaked. Generate a fresh key in Google AI Studio and update GEMINI_API_KEY.';
  }

  if (text.includes('429') || text.includes('rate limit') || text.includes('rate-limit') || text.includes('temporarily rate-limited')) {
    return 'The AI provider is rate-limited right now. Please wait a minute and try again, or add your own provider key.';
  }

  return `${provider} is unavailable right now. Please try again in a moment.`;
}

function shouldFallbackToGemini(err) {
  const text = String(err?.message || err || '').toLowerCase();
  return !text.includes('insufficient credits') && !text.includes('no credits') && !text.includes('401') && !text.includes('402') && !text.includes('invalid api key') && !text.includes('unauthorized');
}

async function askGemini(message) {
  if (!genAI) throw new Error('Gemini not configured');
  const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
  const result = await model.generateContent(
    `${PORTFOLIO_CONTEXT}\n\nUser question: ${message}`
  );
  return result.response?.text?.() || 'No response generated.';
}

router.post('/chat', async (req, res) => {
  const { message } = req.body;
  if (!message?.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const hasOpenRouter = !!process.env.OPENROUTER_API_KEY;
  const hasGemini = !!genAI;

  if (!hasOpenRouter && !hasGemini) {
    return res.status(503).json({
      error: 'AI not configured. Add OPENROUTER_API_KEY or GEMINI_API_KEY to server/.env'
    });
  }

  try {
    let reply;
    if (hasOpenRouter) {
      try {
        reply = await askOpenRouter(message.trim());
      } catch (orErr) {
        const openRouterError = formatAiError('OpenRouter', orErr);
        console.warn('OpenRouter failed:', orErr.message);

        if (shouldFallbackToGemini(orErr) && hasGemini) {
          console.warn('Falling back to Gemini...');
          try {
            reply = await askGemini(message.trim());
          } catch (gemErr) {
            throw new Error(formatAiError('Gemini', gemErr));
          }
        } else {
          throw new Error(openRouterError);
        }
      }
    } else {
      try {
        reply = await askGemini(message.trim());
      } catch (gemErr) {
        throw new Error(formatAiError('Gemini', gemErr));
      }
    }
    res.json({ reply });
  } catch (err) {
    console.error('AI error:', err);
    res.status(502).json({
      error: err.message || 'AI service error. Please try again.'
    });
  }
});

export default router;
