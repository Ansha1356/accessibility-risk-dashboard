/**
 * priority_score =
 *   (severity_weight * 0.5) +
 *   (user_impact * 0.3) +
 *   (business_risk * 0.2)
 */

const SEVERITY_WEIGHT = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

const USER_IMPACT_WEIGHT = {
  screen_reader: 4,
  keyboard: 3,
  visual: 2,
  minor: 1,
};

const BUSINESS_RISK_WEIGHT = {
  conversion_blocker: 4,
  ux_friction: 3,
  minor: 1,
};

export function computePriorityScore(issue) {
  const sw = SEVERITY_WEIGHT[issue.severity] ?? 1;
  const ui = USER_IMPACT_WEIGHT[issue.user_impact] ?? 1;
  const br = BUSINESS_RISK_WEIGHT[issue.business_risk] ?? 1;
  return sw * 0.5 + ui * 0.3 + br * 0.2;
}

/**
 * @param {Array<object>} issues
 * @returns {Array<object>} issues with priority_score, sorted desc
 */
export function rankIssuesByPriority(issues) {
  const withScores = issues.map((issue) => ({
    ...issue,
    priority_score: Math.round(computePriorityScore(issue) * 1000) / 1000,
  }));
  return withScores.sort((a, b) => b.priority_score - a.priority_score);
}
