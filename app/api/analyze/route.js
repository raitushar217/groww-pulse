import { REVIEWS } from "../../../lib/reviews";

export async function POST() {
  const totalReviews = REVIEWS.length;
  const avgRating = (REVIEWS.reduce((s, r) => s + r.rating, 0) / totalReviews).toFixed(1);

  const reviewsText = REVIEWS.map(
    (r, i) => `[${i + 1}] Rating: ${r.rating}/5 | Date: ${r.date} | Review: ${r.review}`
  ).join("\n");

  const prompt = `You are a product analyst. Analyze these ${totalReviews} Groww app reviews from the last 8 weeks and generate a weekly pulse report.

REVIEWS:
${reviewsText}

You MUST respond with ONLY a valid raw JSON object. No markdown. No backticks. No explanation. Just the JSON.

The JSON must match this exact structure:
{
  "weekOf": "Apr 14-20, 2026",
  "totalReviews": ${totalReviews},
  "avgRating": "${avgRating}",
  "themes": [
    {
      "name": "App Stability & Performance",
      "reviewCount": 20,
      "sentiment": "negative",
      "summary": "Frequent crashes and OTP failures locking users out daily."
    },
    {
      "name": "Withdrawals & Payments",
      "reviewCount": 16,
      "sentiment": "negative",
      "summary": "Withdrawals stuck for up to 10 days with no support response."
    },
    {
      "name": "KYC & Onboarding",
      "reviewCount": 12,
      "sentiment": "mixed",
      "summary": "Easy onboarding but KYC delays of 5-8 days frustrate new users."
    },
    {
      "name": "Statements & Reports",
      "reviewCount": 9,
      "sentiment": "negative",
      "summary": "Statement and P&L downloads broken, blocking users from filing taxes."
    },
    {
      "name": "Overall Satisfaction",
      "reviewCount": 14,
      "sentiment": "positive",
      "summary": "Happy long-term users praise SIP simplicity and zero commission model."
    }
  ],
  "topThemes": ["App Stability & Performance", "Withdrawals & Payments", "KYC & Onboarding"],
  "quotes": [
    {
      "text": "App crashes every time I try to place an order. Very frustrating during market hours.",
      "rating": 1,
      "theme": "App Stability & Performance"
    },
    {
      "text": "Withdrawal pending for 7 days. Raised 3 tickets. No callback, no email.",
      "rating": 1,
      "theme": "Withdrawals & Payments"
    },
    {
      "text": "Invested my first ever SIP through Groww. The guided setup made it super simple.",
      "rating": 5,
      "theme": "Overall Satisfaction"
    }
  ],
  "actions": [
    {
      "id": 1,
      "title": "Fix crash and OTP pipeline",
      "detail": "Hotfix login OTP failures and order placement crashes affecting active traders daily.",
      "theme": "App Stability & Performance",
      "priority": "high"
    },
    {
      "id": 2,
      "title": "Add withdrawal status tracker",
      "detail": "Show users real-time withdrawal status with expected resolution date to cut support tickets.",
      "theme": "Withdrawals & Payments",
      "priority": "high"
    },
    {
      "id": 3,
      "title": "Improve KYC rejection messages",
      "detail": "Replace vague KYC errors with specific instructions on what to resubmit and expected timeline.",
      "theme": "KYC & Onboarding",
      "priority": "medium"
    }
  ]
}

Rules you must follow:
- Use ONLY these theme names: App Stability & Performance, KYC & Onboarding, Withdrawals & Payments, Statements & Reports, Overall Satisfaction
- Max 5 themes total
- topThemes must be the 3 themes with the highest reviewCount
- quotes must have NO usernames, emails, phone numbers, amounts, or any personal info
- Return ONLY the JSON object, nothing else`;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are a JSON-only API. You respond with raw valid JSON only. No markdown, no backticks, no explanation text whatsoever.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      max_tokens: 1500,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    return Response.json({ error: "Groq API error: " + err }, { status: 500 });
  }

  const groqData = await response.json();
  const raw = groqData.choices?.[0]?.message?.content || "";

  // Strip any accidental markdown fences
  const clean = raw.replace(/```json|```/g, "").trim();

  try {
    const parsed = JSON.parse(clean);
    return Response.json(parsed);
  } catch {
    return Response.json({ error: "Failed to parse AI response", raw }, { status: 500 });
  }
}
