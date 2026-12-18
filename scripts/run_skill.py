#!/usr/bin/env python3
"""Python runner and input validator for prj-30-60-90-manager-onboarding."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
