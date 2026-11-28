import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TOOLING_TIERS,
  type ConversationTopic,
  type ProjectItem,
} from '../data/portfolioData';

export function getFeaturedProjects(projects: ProjectItem[]): ProjectItem[] {
  return projects.filter((project) => project.featured);
}

export function getAdditionalProjects(projects: ProjectItem[]): ProjectItem[] {
  return projects.filter((project) => !project.featured);
}

export function buildTopicMailtoUrl(topic: ConversationTopic, projectTitle?: string): string {
  const subjectText = projectTitle
    ? `${topic} — ${projectTitle}`
    : `${topic} — Inquiry for Farshad Arab`;

  const bodyText = projectTitle
    ? `Hi Farshad,\n\nI was looking at "${projectTitle}" on your website and wanted to connect regarding a ${topic.toLowerCase()}.\n\n`
    : `Hi Farshad,\n\nI'd like to connect regarding a ${topic.toLowerCase()}.\n\n`;

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
}

export function generateResumeText(): string {
  const lines: string[] = [
    PROFILE.name.toUpperCase(),
    PROFILE.role,
    PROFILE.backgroundLine,
    PROFILE.locationLine,
    '',
    `Email: ${PROFILE.email}`,
    `LinkedIn: ${PROFILE.linkedin}`,
    `X: ${PROFILE.xUrl}`,
    '',
    'SUMMARY',
    PROFILE.intro,
    '',
    'SELECTED IMPACT',
    '- 20+ product launches across 5+ markets (iThemelandCo)',
    '- 8,500+ professional accounts enabled (GoalEarn International)',
    '- +57% quarterly revenue conversion improvement (GoalEarn International)',
    '- 500+ mentorship sessions (Top 1% ADPList Mentor)',
    '',
    'EXPERIENCE',
  ];

  for (const item of EXPERIENCE) {
    lines.push(`${item.role} — ${item.organization} (${item.period})`);
    for (const highlight of item.highlights) {
      lines.push(`  - ${highlight}`);
    }
    lines.push('');
  }

  lines.push('FEATURED PROJECTS');
  for (const project of getFeaturedProjects(PROJECTS)) {
    lines.push(`- ${project.title} (${project.provenance})`);
    lines.push(`  ${project.shortDescription}`);
    lines.push(`  Technology: ${project.technology.join(', ')}`);
  }

  lines.push('', 'CAPABILITIES');
  for (const group of CAPABILITY_GROUPS) {
    lines.push(`- ${group.title}: ${group.items.join(', ')}`);
  }

  lines.push(
    '',
    `TOOLS (${TOOLING_TIERS.handsOn.label}): ${TOOLING_TIERS.handsOn.tools.join(', ')}`,
    `TOOLS (${TOOLING_TIERS.workingFamiliarity.label}): ${TOOLING_TIERS.workingFamiliarity.tools.join(', ')}`,
    '',
    'EDUCATION',
  );

  for (const edu of PROFILE.education) {
    lines.push(`- ${edu.degree} — ${edu.institution}`);
  }

  return lines.join('\n');
}
