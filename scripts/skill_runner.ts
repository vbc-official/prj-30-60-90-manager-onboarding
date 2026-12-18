import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "434",
  "slug": "prj-30-60-90-manager-onboarding",
  "title": "Designing 30-60-90 Day Plans for New Managers and Senior Hires",
  "description": "Builds structured 30-60-90 day onboarding plans that balance early listening, diagnostic synthesis, quick wins, and measurable 90-day ownership milestones for new leaders.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Role Scorecard & Mandate",
      "detail": "Why the role was opened and the 6-12 month outcomes expected."
    },
    {
      "field": "Team & Stakeholder Map",
      "detail": "Direct reports, cross-functional partners, and key executive sponsors."
    },
    {
      "field": "Current Team Health",
      "detail": "Known bottlenecks, morale issues, technical debt, or urgent deadlines."
    },
    {
      "field": "Onboarding Buddy & Resources",
      "detail": "Assigned peer buddy, key docs, dashboards, and system access."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Set Up Pre-Boarding and Week 1 Foundations",
      "actions": [
        "Prepare tool access, reading packet (strategy docs, OKRs, org chart), and a curated list of 1:1 introductions before Day 1.",
        "Assign a peer onboarding buddy outside the direct reporting chain for candid cultural questions."
      ]
    },
    {
      "stepTitle": "Design Days 1-30: Listen, Learn, and Map",
      "actions": [
        "Schedule structured listening 1:1s with all direct reports and key cross-functional peers using 3 standard diagnostic questions.",
        "Shadow existing rituals (standups, customer calls, incident reviews) and deliver a Day 30 'State of the Union' observation memo."
      ]
    },
    {
      "stepTitle": "Design Days 31-60: Quick Wins and Process Alignment",
      "actions": [
        "Select 1-2 high-visibility, low-regret quick wins (e.g., clearing a recurring blocker or clarifying a handoff).",
        "Take over ownership of core team cadences (1:1s, sprint/project reviews) and validate team OKR alignment."
      ]
    },
    {
      "stepTitle": "Design Days 61-90: Full Ownership and Strategic Execution",
      "actions": [
        "Deliver a 6-month roadmap or operating plan informed by Day 30-60 diagnostics.",
        "Complete first formal feedback/coaching cycle with direct reports and hit measurable 90-day exit milestones."
      ]
    },
    {
      "stepTitle": "Schedule Checkpoints at Days 30, 60, and 90",
      "actions": [
        "Hold a formal 45-minute alignment review at each 30-day gate between the new hire and their manager.",
        "Adjust scope or support early if any 30-day milestone is missed."
      ]
    }
  ],
  "rules": [
    "30-60-90 Ratio: Days 1-30 = 80% Learn / 20% Execute; Days 31-60 = 40% Learn / 60% Execute; Days 61-90 = 15% Learn / 85% Execute.",
    "Day 30 Deliverable Rule: every senior hire must present a written 1-2 page Listening & Observations Memo at Day 30.",
    "Check-In Invariant: manager and new hire review the 30-60-90 doc biweekly during the first quarter."
  ],
  "pitfalls": [
    "Overloading Week 1 with immediate firefighting before the new hire understands team dynamics or history.",
    "Leaving expectations unspoken, causing a new manager to guess whether they should ship fast or build consensus.",
    "Failing to introduce key cross-functional stakeholders, forcing the new hire to cold-network."
  ],
  "checklist": [
    "Day 1 Pre-Boarding & Stakeholder Intro Schedule.",
    "30-60-90 Day Plan document with specific Learning, People, and Execution milestones.",
    "Day 30 Listening Tour question guide and Observation Memo template.",
    "Day 30 / 60 / 90 formal review calendar invites and evaluation criteria."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
