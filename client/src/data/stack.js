// The stack as a request moves through it. Every "used" line is something
// that is described elsewhere on the page or in the project repos.
export const LAYERS = [
  {
    id: 'interface',
    name: 'Interface',
    does: 'What people click',
    tools: [
      { name: 'React', used: [['QuicMed', 'Patient app and staff panel, with live slot updates', '#project-doctor'], ['BhoomiAI', 'Review screen for extracted land records', '#project-bhoomi'], ['This site', 'Every demo on this page runs in React', '#hero']] },
      { name: 'JavaScript', used: [['Polluxa', 'Chrome extension that sends a LinkedIn profile to the CRM in one click', '#experience']] },
      { name: 'Tailwind', used: [['QuicMed', 'Shared design system for the patient app and staff panel', '#project-doctor'], ['This site', 'All of the styling you see here', '#hero']] },
      { name: 'Leaflet', used: [['QuicMed', 'Doctors-near-you map with a radius search', '#project-doctor']] },
    ],
  },
  {
    id: 'services',
    name: 'Services',
    does: 'Where requests are handled',
    tools: [
      { name: 'Go', used: [['Recura', 'OpenAI-compatible gateway: semantic cache, request coalescing, circuit breakers', '#project-recura']] },
      { name: 'Node.js', used: [['QuicMed', 'Express API with JWT roles and Server-Sent Events for live slots', '#project-doctor'], ['Polluxa', 'Automation around lead capture', '#experience']] },
      { name: 'FastAPI', used: [['Rahat', 'Ward warning API for all 290 Delhi wards', '#project-rahat'], ['BhoomiAI', 'Extraction and verification pipeline', '#project-bhoomi']] },
      { name: 'Python', used: [['Polluxa', 'Playwright scripts that fetch verified emails and check releases', '#experience'], ['ESP-Website', 'Merged fixes to an open-source Django app', '#open-source']] },
    ],
  },
  {
    id: 'data',
    name: 'Data',
    does: 'What gets remembered',
    tools: [
      { name: 'PostgreSQL', used: [['Rahat', 'Ward, weather and report data on Amazon RDS', '#project-rahat'], ['ESP-Website', 'Lock timeouts that stopped form saves hanging forever', '#open-source']] },
      { name: 'Redis', used: [['Recura', 'Token-bucket rate limits, tested against a real Redis', '#project-recura']] },
      { name: 'MongoDB', used: [['QuicMed', 'Atomic update plus unique index: two patients can never get one slot', '#project-doctor'], ['QuicMed', '$geoNear search for the doctors map', '#project-doctor']] },
    ],
  },
  {
    id: 'ai',
    name: 'AI',
    does: 'Where models come in',
    tools: [
      { name: 'Embeddings', icon: 'Hugging Face', used: [['Recura', 'Semantic cache: 70.5% of 2,000 requests answered from cache, 0 wrong', '#project-recura']] },
      { name: 'LLM APIs', icon: 'Anthropic', used: [['Recura', 'Fallback across OpenAI, Claude and Gemini', '#project-recura'], ['Rahat', 'Amazon Bedrock drafts alerts in English and Hindi', '#project-rahat'], ['QuicMed', 'Gemini symptom checker with a rule-based fallback', '#project-doctor']] },
      { name: 'LangChain', used: [['BhoomiAI', 'Verifier agent cross-checks every extracted field', '#project-bhoomi']] },
      { name: 'TrOCR', icon: 'Hugging Face', used: [['BhoomiAI', 'Reads handwritten records: 92% field accuracy', '#project-bhoomi']] },
      { name: 'scikit-learn', used: [['AIR_Q', '7-day AQI forecasts with XGBoost and SHAP', '#projects'], ['Support Intelligence', 'Intent classifier for support tickets', '#projects']] },
    ],
  },
  {
    id: 'ops',
    name: 'Ops',
    does: 'How it ships and stays up',
    tools: [
      { name: 'Docker', used: [['Recura', 'Published Docker images', '#project-recura'], ['QuicMed', 'Docker Compose for the API and MongoDB', '#project-doctor']] },
      { name: 'GitHub Actions', used: [['Recura', 'CI with the race detector on every push', '#project-recura'], ['QuicMed', 'CI with a real MongoDB service', '#project-doctor']] },
      { name: 'AWS', used: [['Rahat', 'Elastic Beanstalk, RDS, S3 and CloudFront', '#project-rahat']] },
      { name: 'Prometheus', used: [['Recura', 'Metrics with Grafana dashboards', '#project-recura']] },
      { name: 'Playwright', used: [['Polluxa', 'Regression suite that replaced manual pre-release checks', '#experience']] },
    ],
  },
];
