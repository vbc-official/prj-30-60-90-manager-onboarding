#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
