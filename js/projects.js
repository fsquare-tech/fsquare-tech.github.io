/* F Square Tech: case studies
   Every entry is a workflow build (screenshots in assets/img/work).
   "impact" figures are ESTIMATES based on typical volumes: they are labelled
   as such on the site. Replace with real client numbers as soon as you have them. */
window.FSQ_PROJECTS = [
  {
    id: 'whatsapp-rag-agent',
    title: 'AI WhatsApp Support Agent with Knowledge Base & Human Handoff',
    cat: 'support', catLabel: 'AI Support Agent',
    platforms: ['n8n'], ai: true, featured: true,
    img: 'assets/img/work/n8n-whatsapp-rag.jpg',
    summary: 'A WhatsApp assistant that answers customers from your own documents, books appointments and hands over to a human the moment it should.',
    metric: { v: '24/7', l: 'instant replies on WhatsApp' },
    problem: 'Small teams get flooded with the same WhatsApp questions all day: prices, availability, opening hours, “is this in stock?”. Replies are slow after hours, and conversations live in someone’s phone with no record.',
    solution: 'An n8n AI agent connected to WhatsApp that reads incoming messages, looks up answers in a Pinecone knowledge base built from the business’s Google Drive files, checks calendar availability and creates bookings. Every customer and conversation is logged in Airtable. When a customer asks for a person, or the AI isn’t confident, the chat is flagged, the owner is alerted on WhatsApp, and the bot steps aside.',
    steps: [
      { t: 'WhatsApp trigger', d: 'Every incoming message starts the flow; text is extracted and non-text messages are routed separately.' },
      { t: 'Customer record', d: 'The customer is created or updated in Airtable so every chat has history.' },
      { t: 'Human-handling check', d: 'If a team member has taken over the chat, the AI stays quiet and forwards the message to the owner.' },
      { t: 'AI agent (OpenAI + memory)', d: 'Answers using the knowledge base (RAG), checks availability and creates calendar events as tools.' },
      { t: 'Reply + log', d: 'Sends the answer on WhatsApp and logs the conversation; a fallback message covers errors gracefully.' },
      { t: 'Escalation', d: 'If a human is needed, the customer is flagged, the escalation is logged and the owner is alerted instantly.' },
      { t: 'Knowledge sync', d: 'A second flow watches Google Drive; updated documents are re-embedded into Pinecone automatically.' }
    ],
    stack: ['n8n', 'WhatsApp Cloud API', 'OpenAI', 'Pinecone (RAG)', 'Airtable', 'Google Calendar', 'Google Drive'],
    impact: [
      { v: '< 10s', l: 'response time, day or night' },
      { v: '60–80%', l: 'of routine questions answered without staff (est.)' },
      { v: '100%', l: 'of conversations logged & searchable' }
    ],
    note: 'Estimates assume an FAQ-heavy inbox with an up-to-date knowledge base. Actual automation rate depends on how many questions are covered by your documents.'
  },
  {
    id: 'ai-ops-manager',
    title: 'AI Business Operations Manager: Daily KPI Briefing',
    cat: 'ops', catLabel: 'AI Agent · Reporting',
    platforms: ['n8n'], ai: true, featured: true,
    img: 'assets/img/work/n8n-ops-manager.jpg',
    summary: 'Every morning an AI agent pulls sales, support, invoices and tasks into one snapshot, flags what’s urgent and sends the brief to Slack and email.',
    metric: { v: '4→1', l: 'dashboards replaced by one brief' },
    problem: 'Owners and managers start the day jumping between the CRM, help desk, accounting and project tools just to answer “how are we doing and what’s on fire?”',
    solution: 'A scheduled n8n workflow fetches data from four business systems in parallel, merges it into a single KPI snapshot and hands it to an AI “operations manager” agent (Gemini). The agent writes a plain-English summary and decides if anything is urgent. Urgent issues trigger an immediate Slack alert and email; everything else arrives as a tidy daily report.',
    steps: [
      { t: 'Daily schedule trigger', d: 'Runs automatically every morning before the team logs on.' },
      { t: 'Parallel data pulls', d: 'CRM/sales data, support tickets, overdue invoices and employee tasks fetched via API at the same time.' },
      { t: 'Merge + KPI snapshot', d: 'Data is combined and key numbers are calculated in a code step.' },
      { t: 'AI Operations Manager', d: 'An LLM agent reviews the snapshot, writes the briefing and classifies urgency.' },
      { t: 'Smart routing', d: 'Urgent problems → instant Slack alert + email. Normal days → daily report to Slack and inbox.' }
    ],
    stack: ['n8n', 'Google Gemini', 'HTTP / REST APIs', 'Slack', 'Gmail', 'JavaScript'],
    impact: [
      { v: '30–45 min', l: 'saved per manager, per day (est.)' },
      { v: '4', l: 'systems summarised automatically' },
      { v: 'Same-day', l: 'visibility on urgent issues' }
    ],
    note: 'Time saved is estimated from manually checking four tools each morning. Data sources are swappable (HubSpot, Zendesk, QuickBooks, Asana, etc.).'
  },
  {
    id: 'lead-to-client',
    title: 'End-to-End Lead-to-Client Pipeline (12 stages)',
    cat: 'leads', catLabel: 'Sales & CRM System',
    platforms: ['n8n'], ai: true, featured: true,
    img: 'assets/img/work/n8n-lead-to-client.jpg',
    summary: 'From the first form fill to signed contract, invoice and onboarding: one connected system that captures, enriches, qualifies, follows up and reports.',
    metric: { v: '12', l: 'sales stages, fully connected' },
    problem: 'Leads come in from forms and ads, then get lost between spreadsheets, inboxes and the CRM. Follow-ups are forgotten, proposals take days, and onboarding is copy-paste.',
    solution: 'A large n8n system covering the full client journey. Leads from Typeform, webhooks and Facebook Lead Ads are merged, enriched through multiple data providers, scored by AI, and pushed to HubSpot/Airtable. AI writes personalised outreach, a timed follow-up sequence runs automatically, replies are read and classified, meetings are booked, proposals are generated as PDFs, contracts go out through DocuSign, invoices are created in QuickBooks, and onboarding (Notion, Drive, Slack, Trello) kicks off: with a reporting layer on top.',
    steps: [
      { t: 'Lead capture', d: 'Webhook, Typeform, Google Sheets and Facebook Lead Ads merged into one clean format.' },
      { t: 'Lead enrichment', d: 'Company and contact data added via enrichment APIs (e.g. Apollo, Clearbit, Hunter, Prospeo).' },
      { t: 'AI qualification', d: 'OpenAI scores each lead; disqualified leads are logged and the team notified in Slack.' },
      { t: 'CRM automation', d: 'Qualified leads created in HubSpot, Airtable and Google Sheets.' },
      { t: 'AI personalisation + follow-ups', d: 'Personal first email, then a 2/4/7-day follow-up sequence that stops when they reply.' },
      { t: 'Reply detection', d: 'AI reads replies and routes: interested, not interested, more info, or book a meeting.' },
      { t: 'Meetings → proposal → contract', d: 'Calendly + Google Calendar booking, AI-drafted PDF proposal, DocuSign contract.' },
      { t: 'Invoice, onboarding & reporting', d: 'QuickBooks invoice on signature, Notion/Drive/Slack/Trello onboarding, AI-summarised pipeline report.' }
    ],
    stack: ['n8n', 'OpenAI', 'HubSpot', 'Airtable', 'Typeform', 'Facebook Lead Ads', 'Gmail', 'Calendly', 'DocuSign', 'QuickBooks', 'Notion', 'Slack', 'Trello'],
    impact: [
      { v: '0', l: 'leads left without a follow-up' },
      { v: '10+ hrs', l: 'admin saved per week for a small sales team (est.)' },
      { v: 'Minutes', l: 'from “yes” to contract & invoice' }
    ],
    note: 'Estimate assumes ~50–100 new leads a month. Each stage can be delivered on its own: most clients start with capture → CRM → follow-up.'
  },
  {
    id: 'whatsapp-orders',
    title: 'WhatsApp AI Order & Inventory Assistant (Text + Voice Notes)',
    cat: 'support', catLabel: 'AI Sales Assistant',
    platforms: ['n8n'], ai: true, featured: true,
    img: 'assets/img/work/n8n-whatsapp-orders.jpg',
    summary: 'Customers can type or send a voice note on WhatsApp to ask questions, check stock and place or update orders: the AI handles it and updates your sheets.',
    metric: { v: 'Voice', l: 'notes understood & answered' },
    problem: 'Online sellers manage orders over WhatsApp by hand: checking stock, writing orders into a sheet, replying to voice notes. It doesn’t scale and mistakes creep in.',
    solution: 'An n8n AI agent that accepts text and voice messages. Voice notes are downloaded and transcribed (Gemini), then the agent, using Redis chat memory, answers FAQs, checks inventory, creates new orders and updates existing ones directly in Google Sheets, replying in a structured, friendly format.',
    steps: [
      { t: 'WhatsApp trigger + switch', d: 'Detects whether the message is text, audio or an image and routes it.' },
      { t: 'Voice-note transcription', d: 'Audio is downloaded and transcribed so voice and text are handled the same way.' },
      { t: 'AI agent with memory', d: 'OpenAI model + Redis memory keeps context across a whole conversation.' },
      { t: 'Sheet tools', d: 'FAQ, inventory lookup, create order, update order and order management: all live in Google Sheets.' },
      { t: 'Structured reply', d: 'Output parser guarantees clean, consistent replies sent back on WhatsApp.' }
    ],
    stack: ['n8n', 'WhatsApp Cloud API', 'OpenAI', 'Google Gemini (transcription)', 'Redis', 'Google Sheets'],
    impact: [
      { v: '24/7', l: 'order taking' },
      { v: 'Fewer', l: 'manual entry errors: orders written straight to the sheet' },
      { v: '2–3 hrs', l: 'saved daily for a busy seller (est.)' }
    ],
    note: 'Estimate based on ~40–60 WhatsApp order conversations per day.'
  },
  {
    id: 'invoice-guardrail',
    title: 'Invoice Guardrail: AI Invoice Verification Against Your Books',
    cat: 'finance', catLabel: 'Finance Automation',
    platforms: ['n8n'], ai: true, featured: true,
    img: 'assets/img/work/n8n-invoice-guardrail.webp',
    summary: 'Before an invoice goes out, this workflow extracts every field from the PDF and checks it against your accounting records: mismatches are blocked and flagged.',
    metric: { v: '0.01', l: 'currency tolerance on checks' },
    problem: 'Wrong VAT IDs, IBANs or totals on invoices cost money and trust. Manual checking is slow and the first thing to slip when the team is busy.',
    solution: 'A guardrail workflow that an upstream AI agent calls before sending any invoice. It downloads the PDF from Google Drive, extracts structured data (customer, VAT IDs, IBAN, totals), fetches the “ground truth” row from the books in Google Sheets, normalises formats and compares field by field. If everything matches, it approves; if not, it sends a detailed discrepancy alert email and tells the agent to stop.',
    steps: [
      { t: 'Guardrail trigger', d: 'Called by an AI agent with the invoice file URL and invoice number.' },
      { t: 'Download + extract', d: 'PDF is pulled from Drive; an extractor returns invoice details as clean JSON.' },
      { t: 'Fetch ground truth', d: 'The matching record is read from the accounting sheet.' },
      { t: 'Compare to books', d: 'Text, IBANs and currency are normalised, then every field is compared (0.01 tolerance).' },
      { t: 'Approve or reject', d: 'Approved → agent may send. Rejected → HTML alert listing each mismatch, and dispatch is halted.' }
    ],
    stack: ['n8n', 'AI agents', 'easybits Extractor', 'Google Drive', 'Google Sheets', 'Gmail', 'JavaScript'],
    impact: [
      { v: '100%', l: 'of invoices checked before sending' },
      { v: 'Field-level', l: 'error reports, not just “something’s wrong”' },
      { v: '~3 min', l: 'saved per invoice vs. manual check (est.)' }
    ],
    note: 'A great example of keeping AI agents safe: the agent can only send invoices the guardrail has approved.'
  },
  {
    id: 'invoice-delivery',
    title: 'Automated Invoice Generation & Delivery',
    cat: 'finance', catLabel: 'Finance Automation',
    platforms: ['n8n'], ai: false,
    img: 'assets/img/work/n8n-invoice-delivery.webp',
    summary: 'Send one request and get a branded PDF invoice generated, stored, emailed to the client and logged: in seconds.',
    metric: { v: '< 30s', l: 'from request to delivered invoice' },
    problem: 'Creating invoices in a template, exporting PDFs, emailing clients and updating a tracker is repetitive and easy to forget.',
    solution: 'An n8n webhook API receives invoice data, stores it in Google Sheets, generates a PDF, then in parallel uploads it to Google Drive and emails it to the client. Results are merged, the invoice status is updated in the sheet, and a confirmation response is returned to whatever app called it.',
    steps: [
      { t: 'Receive invoice request', d: 'A webhook (POST) accepts invoice data from a form, CRM or app.' },
      { t: 'Store invoice', d: 'Row appended in Google Sheets as the single source of truth.' },
      { t: 'Generate PDF', d: 'Branded invoice PDF created automatically.' },
      { t: 'Upload + email in parallel', d: 'Saved to Google Drive and emailed to the client at the same time.' },
      { t: 'Update status + respond', d: 'Sheet marked as sent; the calling app gets a success response.' }
    ],
    stack: ['n8n', 'Webhooks', 'Google Sheets', 'PDF generation', 'Google Drive', 'Email (SMTP/Gmail)'],
    impact: [
      { v: '5–10 min', l: 'saved per invoice (est.)' },
      { v: 'Always', l: 'filed in Drive and logged' },
      { v: 'API-ready', l: 'plugs into any form or CRM' }
    ],
    note: 'Pairs naturally with the Invoice Guardrail for a checked, fully automated billing flow.'
  },
  {
    id: 'receipt-scanner',
    title: 'AI Receipt Scanner via Telegram',
    cat: 'finance', catLabel: 'AI Data Extraction',
    platforms: ['n8n'], ai: true, featured: true,
    img: 'assets/img/work/n8n-receipt-scanner.webp',
    summary: 'Snap a receipt, send it to a Telegram bot, and the data lands in a spreadsheet with the image filed in Drive.',
    metric: { v: '1 photo', l: 'is all it takes to log an expense' },
    problem: 'Receipts pile up in wallets and camera rolls, and expense tracking happens (painfully) at month end.',
    solution: 'A Telegram bot built in n8n. The receipt image is downloaded, run through OCR, converted to markdown and passed to an OpenAI information extractor that pulls vendor, date, items and totals. The image is stored in Google Drive, the data is saved to Google Sheets, and the user gets a confirmation message.',
    steps: [
      { t: 'Receipt box (Telegram)', d: 'User sends a photo of the receipt to the bot.' },
      { t: 'OCR scan', d: 'The image is sent to an OCR API and converted to clean text/markdown.' },
      { t: 'AI information extractor', d: 'OpenAI extracts structured fields: vendor, date, line items, tax, total.' },
      { t: 'Store + save', d: 'Image uploaded to Drive; data appended or updated in Google Sheets.' },
      { t: 'Confirmation', d: 'Bot replies with a success message and the captured details.' }
    ],
    stack: ['n8n', 'Telegram Bot API', 'OCR API', 'OpenAI', 'Google Drive', 'Google Sheets'],
    impact: [
      { v: '~2 min', l: 'saved per receipt vs. manual entry (est.)' },
      { v: 'Real-time', l: 'expense tracking' },
      { v: '0', l: 'lost receipts' }
    ],
    note: 'Can be adapted for WhatsApp or email and synced to QuickBooks or Xero.'
  },
  {
    id: 'mail-multiagent',
    title: 'Multi-Agent Email & Records Assistant',
    cat: 'ops', catLabel: 'AI Multi-Agent',
    platforms: ['n8n'], ai: true,
    img: 'assets/img/work/n8n-mail-multiagent.jpg',
    summary: 'Chat with one assistant that delegates to specialist AI agents: one manages your Gmail, the other updates your database records.',
    metric: { v: '2', l: 'specialist agents behind one chat' },
    problem: 'Busy operators switch constantly between inbox and database: reading emails, replying, then updating records by hand.',
    solution: 'An orchestrator AI agent receives chat messages and delegates to two sub-agents: a Mail Manager (reads many messages and replies in Gmail) and an Update Manager (gets and updates rows in Baserow). Each agent has its own model and memory: OpenAI and Anthropic: so tasks stay focused and reliable.',
    steps: [
      { t: 'Chat trigger', d: 'User asks in plain language: “Reply to the supplier and mark order 1042 as shipped.”' },
      { t: 'Orchestrator agent', d: 'Understands the request and decides which specialist should handle each part.' },
      { t: 'Mail Manager agent', d: 'Searches Gmail and drafts/sends replies.' },
      { t: 'Update Manager agent', d: 'Finds and updates records in Baserow.' },
      { t: 'Unified answer', d: 'Results come back to one chat response.' }
    ],
    stack: ['n8n', 'OpenAI', 'Anthropic Claude', 'Gmail', 'Baserow', 'Agent memory'],
    impact: [
      { v: '1', l: 'chat instead of 2 apps' },
      { v: '1 hr+', l: 'saved daily on inbox + updates (est.)' },
      { v: 'Modular', l: 'add more specialist agents anytime' }
    ],
    note: 'The same pattern works with HubSpot, Airtable, Notion or any tool with an API.'
  },
  {
    id: 'lead-routing',
    title: 'Global Lead Routing by Region',
    cat: 'leads', catLabel: 'Lead Management',
    platforms: ['Zapier'], ai: false,
    img: 'assets/img/work/zap-lead-routing.jpg',
    summary: 'New registrations are logged and instantly routed by region, so leads from Europe, North America and Africa each get the right follow-up.',
    metric: { v: '3', l: 'regional paths, instant follow-up' },
    problem: 'International leads all landed in one inbox; regional teams responded late or sent the wrong message.',
    solution: 'A Zapier workflow triggered by Tally form submissions. Each lead is saved to Google Sheets, then Paths filter by country/region and send a tailored Gmail message for Europe, North America or Africa.',
    steps: [
      { t: 'Tally new submission', d: 'Registration form triggers the Zap.' },
      { t: 'Log to Google Sheets', d: 'Every lead is stored for reporting.' },
      { t: 'Split into paths', d: 'Filters check the lead’s country/region.' },
      { t: 'Regional email', d: 'Tailored message sent (or replied) from Gmail per region.' }
    ],
    stack: ['Zapier', 'Tally', 'Google Sheets', 'Gmail', 'Paths & Filters'],
    impact: [
      { v: 'Instant', l: 'first response' },
      { v: '100%', l: 'of leads logged' },
      { v: 'Right', l: 'message for the right market' }
    ],
    note: 'Easily extended with CRM creation (HubSpot/Pipedrive) and Slack alerts per region.'
  },
  {
    id: 'onboarding-tiers',
    title: 'Client Onboarding by Package Tier',
    cat: 'leads', catLabel: 'Client Onboarding',
    platforms: ['Zapier'], ai: false,
    img: 'assets/img/work/zap-onboarding-tiers.jpg',
    summary: 'When a client signs up, they’re matched to Premium, Standard or Basic onboarding: folders, records, emails and team alerts handled automatically.',
    metric: { v: '3', l: 'tiers, zero manual setup' },
    problem: 'Every new client needed a folder, a project record, a welcome email and a heads-up to the team: different for each package, done by hand.',
    solution: 'A Zapier workflow triggered by a Google Form. It looks up the client in Google Sheets, cleans the data with Formatter and JavaScript, and splits into Premium, Standard and Basic paths. Higher tiers get a Google Drive folder and Airtable record; every tier gets a welcome email and a Slack DM to the team.',
    steps: [
      { t: 'New form response', d: 'Client submits the onboarding form.' },
      { t: 'Lookup + clean data', d: 'Spreadsheet lookup, text formatting and JavaScript code steps.' },
      { t: 'Split by package', d: 'Paths for Premium, Standard and Basic.' },
      { t: 'Provision', d: 'Drive folders, Airtable records or Sheet rows created per tier.' },
      { t: 'Welcome + notify', d: 'Gmail welcome email and Slack direct message to the team.' }
    ],
    stack: ['Zapier', 'Google Forms', 'Google Sheets', 'Code by Zapier (JS)', 'Google Drive', 'Airtable', 'Gmail', 'Slack'],
    impact: [
      { v: '20–30 min', l: 'saved per new client (est.)' },
      { v: 'Consistent', l: 'first impression every time' },
      { v: 'Instant', l: 'team handoff' }
    ],
    note: ''
  },
  {
    id: 'deal-pipeline',
    title: 'Deal-Stage Automation: From Quote to Paid',
    cat: 'leads', catLabel: 'Sales Pipeline',
    platforms: ['Zapier'], ai: false,
    img: 'assets/img/work/zap-deal-pipeline.jpg',
    summary: 'Each time a deal changes status, the right thing happens: follow-ups for quiet leads, welcome packs for approved clients, recommendations after payment.',
    metric: { v: '5', l: 'deal stages automated' },
    problem: 'Follow-ups depended on memory. Quotes went cold, approved clients waited for welcome documents, and happy customers were never asked for referrals.',
    solution: 'A Zapier workflow with five paths, one per deal stage. “Ready to start” creates Google Drive and Asana folders; “No response” and “Quoted” send timed follow-ups, check for replies and stop if the client answered; “Approved” sends a welcome email with the PDF pack from Drive; “Paid & closed” sends a thank-you with a recommendation request.',
    steps: [
      { t: 'Status change trigger', d: 'Deal or project status is updated.' },
      { t: 'Ready to start', d: 'Drive folder + Asana “Social Media” project created.' },
      { t: 'No response / Quoted', d: 'Follow-up email → delay → check inbox for a reply → filter → send next email.' },
      { t: 'Approved', d: 'Welcome email with the onboarding PDF from Drive.' },
      { t: 'Paid & closed', d: 'Thank-you and recommendation request.' }
    ],
    stack: ['Zapier', 'Gmail', 'Google Drive', 'Asana', 'Delay & Filter by Zapier', 'Paths'],
    impact: [
      { v: '0', l: 'forgotten follow-ups' },
      { v: 'Higher', l: 'quote-to-close rate from timely nudges' },
      { v: 'Built-in', l: 'referral requests' }
    ],
    note: ''
  },
  {
    id: 'ai-form-reply',
    title: 'AI-Written Replies to Form Submissions',
    cat: 'leads', catLabel: 'AI Email Automation',
    platforms: ['Zapier'], ai: true,
    img: 'assets/img/work/zap-ai-form-reply.jpg',
    summary: 'New enquiries get a personal, AI-written email within a minute, and the team is notified in Slack.',
    metric: { v: '< 1 min', l: 'personal reply to every enquiry' },
    problem: 'Generic auto-replies feel robotic, but writing a personal reply to every enquiry takes time the team doesn’t have.',
    solution: 'A Zapier workflow triggered by Zapier Forms. The submission is logged in Google Sheets, then Paths decide: qualifying enquiries get a personalised email written by ChatGPT, sent via Gmail, plus a Slack message to the team; others are logged for later.',
    steps: [
      { t: 'Form submission', d: 'Zapier Forms captures the enquiry.' },
      { t: 'Log to Sheets', d: 'Every submission stored.' },
      { t: 'Path decision', d: 'Conditions decide who gets an instant AI reply.' },
      { t: 'ChatGPT writes the email', d: 'Personal reply based on what the person actually asked.' },
      { t: 'Send + notify', d: 'Gmail sends it; Slack alerts the team.' }
    ],
    stack: ['Zapier', 'Zapier Forms', 'OpenAI (ChatGPT)', 'Gmail', 'Google Sheets', 'Slack'],
    impact: [
      { v: '< 1 min', l: 'response time' },
      { v: 'Personal', l: 'not template-sounding' },
      { v: 'Team', l: 'alerted in real time' }
    ],
    note: ''
  },
  {
    id: 'priority-email',
    title: 'Priority-Based Email Outreach with Smart Batching',
    cat: 'ops', catLabel: 'Email Automation',
    platforms: ['n8n'], ai: false,
    img: 'assets/img/work/n8n-priority-email.jpg',
    summary: 'Reads contacts from a sheet, sends urgent messages immediately, batches the rest by priority with safe sending delays, then emails you a summary.',
    metric: { v: 'Safe', l: 'sending with built-in delays' },
    problem: 'Sending updates to a list by hand is slow; blasting everything at once risks spam filters and treats urgent contacts the same as everyone else.',
    solution: 'An n8n workflow that reads rows from Google Sheets, sends high-priority emails straight away, routes medium and low priority through a Switch, merges them, and loops through each with a Wait step between sends. When finished, it summarises the run and emails a report.',
    steps: [
      { t: 'Read contacts', d: 'Rows pulled from Google Sheets.' },
      { t: 'Priority check', d: 'If high priority → send immediately via Gmail.' },
      { t: 'Switch medium / low', d: 'Remaining contacts split by priority and merged into a queue.' },
      { t: 'Loop + wait', d: 'Emails sent one by one with delays to protect deliverability.' },
      { t: 'Summary report', d: 'Run summarised and emailed to the owner.' }
    ],
    stack: ['n8n', 'Google Sheets', 'Gmail', 'Switch / Merge / Loop'],
    impact: [
      { v: '1–2 hrs', l: 'saved per campaign (est.)' },
      { v: 'Urgent first', l: 'priority-aware sending' },
      { v: 'Report', l: 'after every run' }
    ],
    note: ''
  },
  {
    id: 'webhook-agent',
    title: 'AI Agent as an API (Webhook + Tools)',
    cat: 'ops', catLabel: 'AI Agent Development',
    platforms: ['n8n'], ai: true,
    img: 'assets/img/work/n8n-webhook-agent.jpg',
    summary: 'An AI agent exposed as a simple API, so any website, app or chatbot can talk to it: with memory and the ability to save files to Google Drive.',
    metric: { v: '1 URL', l: 'to add AI to any app' },
    problem: 'Teams want AI inside their existing website or app, but don’t want a heavy custom backend.',
    solution: 'An n8n webhook receives requests, an AI agent (Google Gemini) handles them with conversation memory and a Google Drive tool, and the answer is returned through “Respond to Webhook”. It’s the backbone for custom chat widgets and internal tools.',
    steps: [
      { t: 'Webhook (POST)', d: 'Your app sends the user’s message.' },
      { t: 'AI agent', d: 'Gemini model + memory + tools decides how to respond.' },
      { t: 'Tool use', d: 'Can upload/save files to Google Drive when asked.' },
      { t: 'Respond to webhook', d: 'Answer returned to your app in real time.' }
    ],
    stack: ['n8n', 'Webhooks', 'Google Gemini', 'Agent memory', 'Google Drive'],
    impact: [
      { v: 'Days', l: 'not weeks, to ship an AI feature' },
      { v: 'Any', l: 'front end: website, app, Slack, WhatsApp' },
      { v: 'Swappable', l: 'models (OpenAI, Claude, Gemini)' }
    ],
    note: ''
  }
];

window.FSQ_PROJECTS.push(
  {
    id: 'batch-mailer',
    title: 'Scheduled Batch Mailer with a Delivery Summary',
    cat: 'ops', catLabel: 'Email Automation',
    platforms: ['n8n'], ai: false,
    img: 'assets/img/work/n8n-batch-email.jpg',
    summary: 'Works through a contact sheet one row at a time, pauses between sends, then emails you a summary of the whole run.',
    metric: { v: '1 sheet', l: 'is all the setup a campaign needs' },
    problem: 'Sending personal updates to a list usually means an afternoon of copy and paste, or a mass send that lands in spam.',
    solution: 'An n8n workflow reads contacts from Google Sheets and loops through them with a wait between each send. When the loop finishes, the results are summarised and a single report lands in the owner\'s inbox.',
    steps: [
      { t: 'Read the sheet', d: 'Contacts and message details are pulled from Google Sheets.' },
      { t: 'Loop over each contact', d: 'Rows are processed one at a time.' },
      { t: 'Wait between sends', d: 'A pause protects your sender reputation.' },
      { t: 'Summarise the run', d: 'Totals are collected when the loop is done.' },
      { t: 'Send the report', d: 'One Gmail message confirms what went out.' }
    ],
    stack: ['n8n', 'Google Sheets', 'Gmail', 'Loop and Wait nodes'],
    impact: [
      { v: '1 to 2 hrs', l: 'saved per send (est.)' },
      { v: 'Paced', l: 'sending protects deliverability' },
      { v: '1 report', l: 'after every run' }
    ],
    note: ''
  },
  {
    id: 'form-intake',
    title: 'Form Intake with Instant Email and File Storage',
    cat: 'leads', catLabel: 'Client Intake',
    platforms: ['n8n'], ai: false,
    img: 'assets/img/work/n8n-form-intake.jpg',
    summary: 'One form submission sends the right email and files the attached document in Google Drive at the same moment.',
    metric: { v: '2 jobs', l: 'done from one form submission' },
    problem: 'Files sent through forms end up scattered across inboxes, and people wait for someone to confirm they arrived.',
    solution: 'An n8n form trigger splits each submission into two parallel paths. Gmail sends the message while the uploaded file goes straight into the correct Google Drive folder.',
    steps: [
      { t: 'Form submitted', d: 'The n8n form captures the details and the file.' },
      { t: 'Send the email', d: 'Gmail delivers the message immediately.' },
      { t: 'Store the file', d: 'The upload lands in the right Google Drive folder.' }
    ],
    stack: ['n8n', 'n8n Forms', 'Gmail', 'Google Drive'],
    impact: [
      { v: 'Instant', l: 'confirmation for the sender' },
      { v: 'Every', l: 'file stored in one place' },
      { v: 'A day', l: 'is usually enough to set it up (est.)' }
    ],
    note: ''
  }
);

/* Blueprints are patterns F Square Tech can build. They are not client case studies. */
window.FSQ_BLUEPRINTS = [
  { t: 'Missed-call text back', k: 'Sales', d: 'Every missed call gets a WhatsApp message within seconds, so the lead doesn\'t ring your competitor next.', n: [['Missed call', 'Twilio'], ['Find caller', 'CRM'], ['Send message', 'WhatsApp'], ['Qualify', 'AI agent'], ['Book slot', 'Calendar'], ['Alert owner', 'Slack']] },
  { t: 'Appointment reminders and no-show recovery', k: 'Bookings', d: 'Reminders go out before the visit, and anyone who misses it is offered a new time automatically.', n: [['New booking', 'Calendly'], ['24h reminder', 'WhatsApp'], ['1h reminder', 'SMS'], ['Attended?', 'Check'], ['Rebook offer', 'WhatsApp'], ['Update record', 'CRM']] },
  { t: 'Abandoned cart recovery', k: 'E-commerce', d: 'Shoppers who leave get a timely, personal nudge that stops the moment they buy.', n: [['Cart left', 'Shopify'], ['Wait 1 hour', 'Delay'], ['Bought yet?', 'Check'], ['Write message', 'AI'], ['Send nudge', 'WhatsApp'], ['Log result', 'Sheets']] },
  { t: 'Returns and refund triage', k: 'Support', d: 'Requests are checked against your policy. Simple ones move on and exceptions go to a person.', n: [['Request in', 'Form'], ['Find order', 'Shopify'], ['Check policy', 'AI + RAG'], ['Eligible?', 'Rule'], ['Approval', 'Slack'], ['Update customer', 'Email']] },
  { t: 'Review requests that protect your reputation', k: 'Marketing', d: 'Happy customers are pointed to your review page. Unhappy ones reach you first.', n: [['Job complete', 'CRM'], ['Wait 2 days', 'Delay'], ['Ask rating', 'WhatsApp'], ['Score?', 'Switch'], ['Review link', 'Google'], ['Alert owner', 'Slack']] },
  { t: 'CV screening and interview booking', k: 'HR', d: 'Applications are summarised against your criteria, and a person makes the final shortlist.', n: [['Application', 'Form'], ['Read CV', 'OCR'], ['Compare to role', 'AI'], ['Shortlist', 'Human review'], ['Invite', 'Calendly'], ['Update tracker', 'Airtable']] },
  { t: 'New employee onboarding', k: 'HR', d: 'Accounts, documents, introductions and first-week tasks are ready before day one.', n: [['New hire', 'HR form'], ['Create accounts', 'Google'], ['Send documents', 'DocuSign'], ['Add to channels', 'Slack'], ['Assign tasks', 'Asana'], ['Welcome note', 'Email']] },
  { t: 'Support ticket triage with AI drafts', k: 'Support', d: 'Tickets are sorted by urgency and arrive with a suggested reply for your team to approve.', n: [['New ticket', 'Help desk'], ['Classify', 'AI'], ['Find answer', 'RAG'], ['Draft reply', 'AI'], ['Agent approves', 'Human'], ['Send reply', 'Help desk']] },
  { t: 'One video into a week of content', k: 'Marketing', d: 'A recording becomes posts and a newsletter draft in your voice, waiting for your approval.', n: [['New video', 'YouTube'], ['Transcribe', 'Whisper'], ['Pull ideas', 'AI'], ['Write drafts', 'AI'], ['Approve', 'Notion'], ['Schedule', 'Buffer']] },
  { t: 'Overdue invoice chaser', k: 'Finance', d: 'Polite reminders get firmer over time and stop the moment payment lands.', n: [['Daily check', 'Schedule'], ['Find overdue', 'QuickBooks'], ['Paid yet?', 'Stripe'], ['Pick tone', 'Rule'], ['Send reminder', 'Email'], ['Flag to you', 'Slack']] },
  { t: 'Meeting notes into CRM and tasks', k: 'Sales', d: 'Each call produces a summary, CRM update and follow-up tasks without anyone taking notes.', n: [['Call ends', 'Zoom'], ['Transcribe', 'API'], ['Summarise', 'AI'], ['Update deal', 'HubSpot'], ['Create tasks', 'Asana'], ['Draft follow-up', 'Gmail']] },
  { t: 'Contract renewal reminders', k: 'Operations', d: 'Renewals are spotted months ahead, with the right person assigned and the paperwork ready.', n: [['Weekly scan', 'Schedule'], ['Read dates', 'Airtable'], ['Due soon?', 'Rule'], ['Assign owner', 'Slack'], ['Draft renewal', 'Docs'], ['Send to sign', 'DocuSign']] },
  { t: 'Property lead matching', k: 'Real estate', d: 'New enquiries are matched with suitable listings and answered straight away.', n: [['New enquiry', 'Portal'], ['Understand needs', 'AI'], ['Match listings', 'Database'], ['Send options', 'WhatsApp'], ['Book viewing', 'Calendar'], ['Assign agent', 'CRM']] },
  { t: 'Low-stock reorder alerts', k: 'E-commerce', d: 'Stock levels are watched daily, and draft purchase orders wait for your approval.', n: [['Daily check', 'Schedule'], ['Read stock', 'Shopify'], ['Below level?', 'Rule'], ['Draft order', 'Sheets'], ['Approve', 'Slack'], ['Email supplier', 'Gmail']] },
  { t: 'Competitor price watch', k: 'Operations', d: 'Competitor pages are checked on a schedule, and you only hear about meaningful changes.', n: [['Schedule', 'Daily'], ['Fetch pages', 'HTTP'], ['Extract prices', 'AI'], ['Compare', 'Database'], ['Changed?', 'Rule'], ['Send digest', 'Slack']] },
  { t: 'Weekly marketing report', k: 'Reporting', d: 'Ad, web and sales numbers arrive in one short report that explains what changed.', n: [['Monday 7am', 'Schedule'], ['Ads data', 'Meta + Google'], ['Web data', 'GA4'], ['Sales data', 'CRM'], ['Explain trends', 'AI'], ['Send report', 'Email']] }
];
window.FSQ_CATEGORIES = [
  { key: 'all', label: 'All work' },
  { key: 'support', label: 'AI Support & Chat' },
  { key: 'leads', label: 'Leads, Sales & CRM' },
  { key: 'finance', label: 'Finance & Invoicing' },
  { key: 'ops', label: 'Operations & AI Agents' }
];
