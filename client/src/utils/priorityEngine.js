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

/**
 * @returns {{ severity_weight: number, user_impact_weight: number, business_risk_weight: number, severity_contribution: number, impact_contribution: number, risk_contribution: number, total: number }}
 */
export function getPriorityBreakdown(issue) {
  const sw = SEVERITY_WEIGHT[issue.severity] ?? 1;
  const ui = USER_IMPACT_WEIGHT[issue.user_impact] ?? 1;
  const br = BUSINESS_RISK_WEIGHT[issue.business_risk] ?? 1;
  const severity_contribution = sw * 0.5;
  const impact_contribution = ui * 0.3;
  const risk_contribution = br * 0.2;
  const raw = severity_contribution + impact_contribution + risk_contribution;
  const total = Math.round(raw * 1000) / 1000;
  return {
    severity_weight: sw,
    user_impact_weight: ui,
    business_risk_weight: br,
    severity_contribution: Math.round(severity_contribution * 1000) / 1000,
    impact_contribution: Math.round(impact_contribution * 1000) / 1000,
    risk_contribution: Math.round(risk_contribution * 1000) / 1000,
    total,
  };
}

export function computePriorityScore(issue) {
  return getPriorityBreakdown(issue).total;
}

/**
 * @param {Array<object>} issues
 * @returns {Array<object>} issues with priority_score, priority_breakdown, sorted desc
 */
export function rankIssuesByPriority(issues) {
  const withScores = issues.map((issue) => {
    const priority_breakdown = getPriorityBreakdown(issue);
    return {
      ...issue,
      priority_score: priority_breakdown.total,
      priority_breakdown,
    };
  });
  return withScores.sort((a, b) => b.priority_score - a.priority_score);
}
