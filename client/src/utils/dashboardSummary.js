const SEVERITY_ORDER = { critical: 4, high: 3, medium: 2, low: 1 };

function scoreBand(score) {
  if (score >= 85) return { label: 'strong', phrase: 'reflects a strong baseline' };
  if (score >= 70) return { label: 'solid', phrase: 'shows a solid baseline with room to tighten gaps' };
  if (score >= 55) return { label: 'mixed', phrase: 'sits in a mixed range—prioritized fixes will move the needle fastest' };
  return { label: 'at risk', phrase: 'signals elevated risk until critical and high-severity items are addressed' };
}

function wcagWeakestLevel(breakdown) {
  const levels = [
    { key: 'A', pct: breakdown?.A ?? 0 },
    { key: 'AA', pct: breakdown?.AA ?? 0 },
    { key: 'AAA', pct: breakdown?.AAA ?? 0 },
  ];
  const weakest = levels.reduce((a, b) => (a.pct <= b.pct ? a : b));
  const strongest = levels.reduce((a, b) => (a.pct >= b.pct ? a : b));
  return { weakest, strongest };
}

function countBySeverity(issues) {
  const counts = { critical: 0, high: 0, medium: 0, low: 0 };
  for (const i of issues || []) {
    const s = i.severity;
    if (counts[s] !== undefined) counts[s] += 1;
  }
  return counts;
}

function worstHeatmapZone(zones) {
  const list = zones?.length ? zones : [];
  if (!list.length) return null;
  return list.reduce((a, b) =>
    (SEVERITY_ORDER[b.severity] ?? 0) > (SEVERITY_ORDER[a.severity] ?? 0) ? b : a
  );
}

/**
 * @param {object} params
 * @param {number} params.score
 * @param {{ A: number, AA: number, AAA: number }} params.wcagBreakdown
 * @param {object[]} params.rankedIssues
 * @param {{ date: string, issues: number, weighted_score?: number }[]} params.history
 * @param {object[]} params.heatmapZones
 */
export function buildDashboardSummary({ score, wcagBreakdown, rankedIssues, history, heatmapZones }) {
  const band = scoreBand(Number(score) || 0);
  const { weakest, strongest } = wcagWeakestLevel(wcagBreakdown);
  const sev = countBySeverity(rankedIssues);
  const top = rankedIssues?.[0];
  const worstZone = worstHeatmapZone(heatmapZones);

  const lines = [];

  lines.push(
    `Your overall score of **${score}**/100 ${band.phrase}. Across WCAG levels, **${weakest.key}** is the tightest constraint at **${weakest.pct}%**, while **${strongest.key}** is comparatively stronger at **${strongest.pct}%**.`
  );

  const sevParts = [];
  if (sev.critical) sevParts.push(`${sev.critical} critical`);
  if (sev.high) sevParts.push(`${sev.high} high`);
  if (sev.medium) sevParts.push(`${sev.medium} medium`);
  if (sev.low) sevParts.push(`${sev.low} low`);
  const totalIssues = rankedIssues?.length ?? 0;
  if (totalIssues === 0) {
    lines.push('No open issues are listed in this report.');
  } else {
    lines.push(
      `The backlog has **${totalIssues}** open issue${totalIssues === 1 ? '' : 's'} (${sevParts.join(', ')}).` +
        (top
          ? ` The top priority theme is **${top.type}** (${top.severity}).`
          : '')
    );
  }

  if (worstZone) {
    lines.push(
      `On the page heatmap, **${worstZone.label}** stands out with **${worstZone.severity}** severity (${worstZone.issue_type}).`
    );
  }

  const hist = [...(history || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));
  if (hist.length === 0) {
    lines.push('The **accessibility debt tracker** has no history yet—add snapshots over time to see issue count and weighted score trends.');
  } else if (hist.length === 1) {
    const h = hist[0];
    lines.push(
      `The **debt chart** shows a single snapshot: **${h.issues}** open issues and a severity-weighted score of **${Math.round(h.weighted_score ?? 0)}**. More data points will reveal whether debt is rising or falling.`
    );
  } else {
    const first = hist[0];
    const last = hist[hist.length - 1];
    const prev = hist[hist.length - 2];
    const issueDelta = last.issues - first.issues;
    const scoreDelta = (last.weighted_score ?? 0) - (first.weighted_score ?? 0);
    const recentIssueDelta = last.issues - prev.issues;
    const recentScoreDelta = (last.weighted_score ?? 0) - (prev.weighted_score ?? 0);

    let trendPhrase = '';
    if (issueDelta < 0 && scoreDelta >= 0) {
      trendPhrase = 'Open issues are **down** over the full period while the weighted score **improved**—a healthy pattern.';
    } else if (issueDelta > 0 && scoreDelta <= 0) {
      trendPhrase = 'Open issues **grew** and the weighted score **did not improve**—worth reviewing what is landing in the backlog.';
    } else if (issueDelta < 0) {
      trendPhrase = 'Issue count **trended down** across the series.';
    } else if (issueDelta > 0) {
      trendPhrase = 'Issue count **rose** across the series—check whether new coverage or stricter checks explain the change.';
    } else {
      trendPhrase = 'Issue count is **flat** across the series; focus on severity mix and top priorities.';
    }

    const recentPhrase =
      recentIssueDelta === 0 && recentScoreDelta === 0
        ? 'The latest interval is flat compared to the prior point.'
        : `Most recently, issues moved by **${recentIssueDelta > 0 ? '+' : ''}${recentIssueDelta}** and the weighted score shifted by **${recentScoreDelta > 0 ? '+' : ''}${Math.round(recentScoreDelta * 10) / 10}**.`;

    lines.push(
      `The **debt chart** spans **${hist.length}** snapshots from **${first.date}** to **${last.date}**. ` +
        `Issues went from **${first.issues}** to **${last.issues}** (${issueDelta > 0 ? '+' : ''}${issueDelta}); ` +
        `the severity-weighted score moved from **${Math.round(first.weighted_score ?? 0)}** to **${Math.round(last.weighted_score ?? 0)}** (${scoreDelta > 0 ? '+' : ''}${Math.round(scoreDelta * 10) / 10}). ` +
        `${trendPhrase} ${recentPhrase}`
    );
  }

  return {
    bandLabel: band.label,
    paragraphs: lines,
  };
}
