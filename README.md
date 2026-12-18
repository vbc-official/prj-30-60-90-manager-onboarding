# Designing 30-60-90 Day Plans for New Managers and Senior Hires (Thiết kế kế hoạch 30-60-90 ngày cho quản lý và nhân sự cấp cao mới)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-30-60-90-manager-onboarding` | **License:** MIT

- **EN:** Builds structured 30-60-90 day onboarding plans that balance early listening, diagnostic synthesis, quick wins, and measurable 90-day ownership milestones for new leaders.
- **VI:** **Thiết kế kế hoạch 30-60-90 ngày cho quản lý và nhân sự cấp cao mới** - Xây dựng lộ trình hội nhập 30-60-90 ngày cân bằng giữa lắng nghe ban đầu, chẩn đoán vấn đề, tạo thắng lợi nhanh và chốt cột mốc sở hữu đo lường được ở ngày 90.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Designing 30-60-90 Day Plans for New Managers and Senior Hires** (**Thiết kế kế hoạch 30-60-90 ngày cho quản lý và nhân sự cấp cao mới**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Onboarding a newly hired manager, director, or senior individual contributor into an existing team.
- Transitioning an internal high-performer into their first people-management role.
- Resetting expectations when a new hire's first month feels unfocused or overly reactive.

**Sample Prompts (EN / VI):**
- *"Use `prj-30-60-90-manager-onboarding` to execute Designing 30-60-90 Day Plans for New Managers and Senior Hires for my current project."*
- *"Áp dụng skill `prj-30-60-90-manager-onboarding` (Thiết kế kế hoạch 30-60-90 ngày cho quản lý và nhân sự cấp cao mới) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Designing 30-60-90 Day Plans for New Managers and Senior Hires."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Diagnose before prescribing: the first 30 days prioritize listening, learning context, and building trust over sweeping changes.
- Pair learning goals with 1-2 low-risk quick wins in Days 31-60 to build credibility.
- Co-create the plan with the new hire during Week 1 so it becomes a shared operating contract.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Role Scorecard & Mandate** | Why the role was opened and the 6-12 month outcomes expected. |
| **Team & Stakeholder Map** | Direct reports, cross-functional partners, and key executive sponsors. |
| **Current Team Health** | Known bottlenecks, morale issues, technical debt, or urgent deadlines. |
| **Onboarding Buddy & Resources** | Assigned peer buddy, key docs, dashboards, and system access. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Role Scorecard & Mandate": "<Why the role was opened and the 6-12 month outco>",
  "Team & Stakeholder Map": "<Direct reports, cross-functional partners, and k>",
  "Current Team Health": "<Known bottlenecks, morale issues, technical debt>",
  "Onboarding Buddy & Resources": "<Assigned peer buddy, key docs, dashboards, and s>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Set Up Pre-Boarding and Week 1 Foundations
  - Prepare tool access, reading packet (strategy docs, OKRs, org chart), and a curated list of 1:1 introductions before Day 1.
  - Assign a peer onboarding buddy outside the direct reporting chain for candid cultural questions.

### Step 2: Design Days 1-30: Listen, Learn, and Map
  - Schedule structured listening 1:1s with all direct reports and key cross-functional peers using 3 standard diagnostic questions.
  - Shadow existing rituals (standups, customer calls, incident reviews) and deliver a Day 30 'State of the Union' observation memo.

### Step 3: Design Days 31-60: Quick Wins and Process Alignment
  - Select 1-2 high-visibility, low-regret quick wins (e.g., clearing a recurring blocker or clarifying a handoff).
  - Take over ownership of core team cadences (1:1s, sprint/project reviews) and validate team OKR alignment.

### Step 4: Design Days 61-90: Full Ownership and Strategic Execution
  - Deliver a 6-month roadmap or operating plan informed by Day 30-60 diagnostics.
  - Complete first formal feedback/coaching cycle with direct reports and hit measurable 90-day exit milestones.

### Step 5: Schedule Checkpoints at Days 30, 60, and 90
  - Hold a formal 45-minute alignment review at each 30-day gate between the new hire and their manager.
  - Adjust scope or support early if any 30-day milestone is missed.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- 30-60-90 Ratio: Days 1-30 = 80% Learn / 20% Execute; Days 31-60 = 40% Learn / 60% Execute; Days 61-90 = 15% Learn / 85% Execute.
- Day 30 Deliverable Rule: every senior hire must present a written 1-2 page Listening & Observations Memo at Day 30.
- Check-In Invariant: manager and new hire review the 30-60-90 doc biweekly during the first quarter.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Overloading Week 1 with immediate firefighting before the new hire understands team dynamics or history.
- [!] Leaving expectations unspoken, causing a new manager to guess whether they should ship fast or build consensus.
- [!] Failing to introduce key cross-functional stakeholders, forcing the new hire to cold-network.

### Verification Checklist
- [ ] Day 1 Pre-Boarding & Stakeholder Intro Schedule.
- [ ] 30-60-90 Day Plan document with specific Learning, People, and Execution milestones.
- [ ] Day 30 Listening Tour question guide and Observation Memo template.
- [ ] Day 30 / 60 / 90 formal review calendar invites and evaluation criteria.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-30-60-90-manager-onboarding.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-30-60-90-manager-onboarding` (Windows) or `~/.gemini/config/plugins/prj-30-60-90-manager-onboarding` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-30-60-90-manager-onboarding/` into `.agents/skills/prj-30-60-90-manager-onboarding` or `.claude/skills/prj-30-60-90-manager-onboarding`.

### Repository Layout / Cấu trúc tệp
```text
prj-30-60-90-manager-onboarding/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-30-60-90-manager-onboarding/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
