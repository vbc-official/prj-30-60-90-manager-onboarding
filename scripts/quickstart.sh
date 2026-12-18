#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="434"
SKILL_SLUG="prj-30-60-90-manager-onboarding"
REPO_URL="https://github.com/vbc-official/prj-30-60-90-manager-onboarding.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Role Scorecard & Mandate" "Why the role was opened and the 6-12 month outcomes expected."
  printf '  - %s: %s\n' "Team & Stakeholder Map" "Direct reports, cross-functional partners, and key executive sponsors."
  printf '  - %s: %s\n' "Current Team Health" "Known bottlenecks, morale issues, technical debt, or urgent deadlines."
  printf '  - %s: %s\n' "Onboarding Buddy & Resources" "Assigned peer buddy, key docs, dashboards, and system access."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Day 1 Pre-Boarding & Stakeholder Intro Schedule."
  printf '%s\n' "2. [ ] 30-60-90 Day Plan document with specific Learning, People, and Execution milestones."
  printf '%s\n' "3. [ ] Day 30 Listening Tour question guide and Observation Memo template."
  printf '%s\n' "4. [ ] Day 30 / 60 / 90 formal review calendar invites and evaluation criteria."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --playbook)
    printf 'Workflow Playbook for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. Set Up Pre-Boarding and Week 1 Foundations"
  printf '   - %s\n' "Prepare tool access, reading packet (strategy docs, OKRs, org chart), and a curated list of 1:1 introductions before Day 1."
  printf '   - %s\n' "Assign a peer onboarding buddy outside the direct reporting chain for candid cultural questions."
  printf '%s\n' "2. Design Days 1-30: Listen, Learn, and Map"
  printf '   - %s\n' "Schedule structured listening 1:1s with all direct reports and key cross-functional peers using 3 standard diagnostic questions."
  printf '   - %s\n' "Shadow existing rituals (standups, customer calls, incident reviews) and deliver a Day 30 'State of the Union' observation memo."
  printf '%s\n' "3. Design Days 31-60: Quick Wins and Process Alignment"
  printf '   - %s\n' "Select 1-2 high-visibility, low-regret quick wins (e.g., clearing a recurring blocker or clarifying a handoff)."
  printf '   - %s\n' "Take over ownership of core team cadences (1:1s, sprint/project reviews) and validate team OKR alignment."
  printf '%s\n' "4. Design Days 61-90: Full Ownership and Strategic Execution"
  printf '   - %s\n' "Deliver a 6-month roadmap or operating plan informed by Day 30-60 diagnostics."
  printf '   - %s\n' "Complete first formal feedback/coaching cycle with direct reports and hit measurable 90-day exit milestones."
  printf '%s\n' "5. Schedule Checkpoints at Days 30, 60, and 90"
  printf '   - %s\n' "Hold a formal 45-minute alignment review at each 30-day gate between the new hire and their manager."
  printf '   - %s\n' "Adjust scope or support early if any 30-day milestone is missed."
    printf '\nRules & Guardrails:\n'
  printf '  * %s\n' "30-60-90 Ratio: Days 1-30 = 80% Learn / 20% Execute; Days 31-60 = 40% Learn / 60% Execute; Days 61-90 = 15% Learn / 85% Execute."
  printf '  * %s\n' "Day 30 Deliverable Rule: every senior hire must present a written 1-2 page Listening & Observations Memo at Day 30."
  printf '  * %s\n' "Check-In Invariant: manager and new hire review the 30-60-90 doc biweekly during the first quarter."
    ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
