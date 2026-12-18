<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-30-60-90-manager-onboarding.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-30-60-90-manager-onboarding'
)

$ErrorActionPreference = 'Stop'
$SkillId = '434'
$SkillSlug = 'prj-30-60-90-manager-onboarding'
$RepoUrl = 'https://github.com/vbc-official/prj-30-60-90-manager-onboarding.git'

$RequiredInputs = @(
    @{ Field = 'Role Scorecard & Mandate'; Detail = 'Why the role was opened and the 6-12 month outcomes expected.' },
    @{ Field = 'Team & Stakeholder Map'; Detail = 'Direct reports, cross-functional partners, and key executive sponsors.' },
    @{ Field = 'Current Team Health'; Detail = 'Known bottlenecks, morale issues, technical debt, or urgent deadlines.' },
    @{ Field = 'Onboarding Buddy & Resources'; Detail = 'Assigned peer buddy, key docs, dashboards, and system access.' }
)
$Checklist = @(
    'Day 1 Pre-Boarding & Stakeholder Intro Schedule.',
    '30-60-90 Day Plan document with specific Learning, People, and Execution milestones.',
    'Day 30 Listening Tour question guide and Observation Memo template.',
    'Day 30 / 60 / 90 formal review calendar invites and evaluation criteria.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing 30-60-90 Day Plans for New Managers and Senior Hires'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
