/**
 * Automated eval: all scenarios in server/data/priority-engine-eval.json
 * Run: npm run test:priority (from server/)
 */
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import {
  rankIssuesByPriority,
  computePriorityScore,
  getPriorityBreakdown,
} from '../../client/src/utils/priorityEngine.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, '..', 'data', 'priority-engine-eval.json');
const raw = JSON.parse(readFileSync(dataPath, 'utf8'));

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERT: ${msg}`);
}

function assertBreakdownMatchesTotal(issue) {
  const b = getPriorityBreakdown(issue);
  const sum = Math.round((b.severity_contribution + b.impact_contribution + b.risk_contribution) * 1000) / 1000;
  assert(sum === b.total, `Breakdown sum ${sum} !== total ${b.total} for id ${issue.id}`);
}

/** @param {typeof raw.scenarios[0]} scenario */
function runScenario(scenario) {
  const { id, description, expected_order_ids: expectedIds, expected_scores: expectedScores, cases } = scenario;

  console.log(`\n── Scenario: ${id}`);
  console.log(`   ${description}`);

  const rankedOnce = rankIssuesByPriority(cases);
  const rankedTwice = rankIssuesByPriority(cases);
  const idsOnce = rankedOnce.map((i) => i.id);
  const idsTwice = rankedTwice.map((i) => i.id);

  assert(
    JSON.stringify(idsOnce) === JSON.stringify(expectedIds),
    `[${id}] Ranking mismatch. Expected ${expectedIds.join(',')}, got ${idsOnce.join(',')}`
  );

  assert(
    JSON.stringify(idsOnce) === JSON.stringify(idsTwice),
    `[${id}] Determinism: two runs should match`
  );

  for (const issue of cases) {
    assertBreakdownMatchesTotal(issue);
    const rounded = computePriorityScore(issue);
    const exp = expectedScores[issue.id];
    if (exp !== undefined) {
      assert(rounded === exp, `[${id}] id ${issue.id}: expected score ${exp}, got ${rounded}`);
    }
  }

  for (const issue of rankedOnce) {
    const exp = expectedScores[issue.id];
    if (exp !== undefined) {
      assert(
        issue.priority_score === exp,
        `[${id}] ranked id ${issue.id}: expected ${exp}, got ${issue.priority_score}`
      );
    }
    assert(issue.priority_breakdown, `[${id}] missing priority_breakdown on ${issue.id}`);
    const pb = issue.priority_breakdown;
    assert(pb.total === issue.priority_score, `[${id}] breakdown.total mismatch on ${issue.id}`);
  }

  console.log(`   ✓ Order: ${idsOnce.join(' → ')}`);
  console.log(`   ✓ Determinism OK · breakdown sums OK`);
}

console.log('Priority engine eval — multi-scenario');
console.log(`Formula: ${raw.formula}`);
console.log(`Scenarios: ${raw.scenarios.length}`);

let failed = false;
for (const scenario of raw.scenarios) {
  try {
    runScenario(scenario);
  } catch (e) {
    failed = true;
    console.error(e.message || e);
  }
}

if (failed) {
  console.error('\nSome scenarios failed.');
  process.exit(1);
}

console.log('\n✅ All scenarios passed.');
