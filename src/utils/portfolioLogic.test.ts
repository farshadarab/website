import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  buildTopicMailtoUrl,
  generateResumeText,
  getAdditionalProjects,
  getFeaturedProjects,
} from './portfolioLogic';

test('splits featured and additional projects cleanly with explicit provenance', () => {
  const featured = getFeaturedProjects(PROJECTS);
  const additional = getAdditionalProjects(PROJECTS);

  assert.equal(featured.length, 2);
  assert.equal(additional.length, 6);
  assert.equal(featured[0].id, 'crm-enrichment-lead-intel');
  assert.equal(featured[1].id, 'voc-content-intelligence');

  for (const project of PROJECTS) {
    assert.ok(project.provenance.length > 0);
    assert.ok(project.technology.length > 0);
  }
});

test('featured project 01 strictly reflects verified Google Sheets & Gemini stack', () => {
  const featured = getFeaturedProjects(PROJECTS);
  const crmWorkflow = featured[0];
  assert.deepEqual(crmWorkflow.technology, ['Google Sheets', 'Gemini', 'Google AI Studio']);
});

test('buildTopicMailtoUrl builds properly encoded email links with optional project context', () => {
  const general = buildTopicMailtoUrl('Full-time opportunity');
  assert.ok(general.startsWith('mailto:arab.m.farshad@gmail.com?subject='));
  assert.ok(general.includes('Full-time%20opportunity'));

  const withProject = buildTopicMailtoUrl(
    'Fractional / Contract Project',
    'CRM Enrichment & Lead Intelligence Workflow',
  );
  assert.ok(withProject.includes('CRM%20Enrichment'));
  assert.ok(withProject.includes('Fractional'));
});

test('generateResumeText includes verified credentials and honest tooling tiers', () => {
  const text = generateResumeText();
  assert.ok(text.includes('FARSHAD ARAB'));
  assert.ok(text.includes('arab.m.farshad@gmail.com'));
  assert.ok(text.includes('Shahid Beheshti University'));
  assert.ok(text.includes('Hands-on implementation'));
  assert.ok(text.includes('Working & prototyping familiarity'));
});
