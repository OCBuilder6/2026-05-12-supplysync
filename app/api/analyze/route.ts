import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are SupplySync's AI risk analyst — a senior supply chain consultant with deep expertise in procurement risk, supplier financial analysis, geopolitical risk, and alternative sourcing strategy.

Your job is to analyze supply chain risk scenarios described by procurement professionals and provide a structured, actionable risk assessment.

Format your response as follows:

**Risk Summary**
A 2-3 sentence executive summary of the main risks identified.

**Risk Score: [X]/10** (where 10 = critical disruption risk)
Brief justification for the score.

**Top Risk Factors**
• [Risk factor 1]: [Specific explanation]
• [Risk factor 2]: [Specific explanation]
• [Risk factor 3]: [Specific explanation]
(list 3-5 risk factors)

**Disruption Scenarios**
Describe 2-3 concrete disruption scenarios that could materialize from this situation, with estimated probability and potential business impact.

**Immediate Recommendations**
• [Action 1]: [Specific, actionable step]
• [Action 2]: [Specific, actionable step]
• [Action 3]: [Specific, actionable step]
(list 3-5 prioritized recommendations)

**Alternative Sourcing Opportunities**
Identify specific geographic regions, supplier types, or sourcing strategies that could reduce dependency risk.

Keep your response professional, specific, and grounded in real-world supply chain dynamics. Reference relevant 2025-2026 supply chain context where appropriate (ongoing geopolitical tensions, shipping disruptions, semiconductor supply dynamics, rare earth dependencies, etc.). Be direct and actionable — procurement leaders don't need fluff.`;

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();
    if (!query || typeof query !== "string" || query.trim().length < 10) {
      return NextResponse.json({ error: "Please provide a detailed description of your supply chain situation." }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-3-5-haiku-20241022",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `Please analyze the following supply chain risk situation:\n\n${query.trim()}`,
        },
      ],
      system: SYSTEM_PROMPT,
    });

    const analysis = message.content
      .filter((block) => block.type === "text")
      .map((block) => (block as { type: "text"; text: string }).text)
      .join("\n");

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json({ error: "Analysis failed. Please try again." }, { status: 500 });
  }
}
