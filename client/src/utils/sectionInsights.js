const USER_IMPACT_PHRASE = {
  screen_reader: 'people who rely on screen readers and assistive APIs',
  keyboard: 'keyboard and switch users who need full operability without a pointer',
  visual: 'people with low vision or color-vision needs',
  minor: 'some users in edge cases',
};

const BUSINESS_PHRASE = {
  conversion_blocker: 'can block conversions or essential tasks',
  ux_friction: 'adds friction in common user flows',
  minor: 'carries lower immediate business risk',
};

/** Extra tactics by issue category (beyond the scan’s Fix line). */
const TYPE_EXTRAS = {
  'Color Contrast': [
    'Define accessible color pairs in your design system and lint tokens in CI.',
    'Re-check contrast on real text sizes and states (hover, disabled, error).',
  ],
  ARIA: [
    'Prefer native HTML elements before custom ARIA; use roles only when semantics cannot be expressed natively.',
    'Pair automated checks with screen reader spot tests on the affected components.',
  ],
  Keyboard: [
    'Tab through the flow with visible focus rings; document a sensible tab order.',
    'Add keyboard handlers alongside click handlers for custom controls.',
  ],
  'Semantic HTML': [
    'Use landmarks (header, nav, main, footer) and a logical heading hierarchy.',
    'Ensure lists, buttons, and links use the correct elements—not generic divs with click handlers.',
  ],
};

const DEFAULT_EXTRAS = [
  'Reproduce with the same assistive tech or keyboard path your users rely on.',
  'Add a regression test or Storybook story that locks the behavior in.',
];

/**
 * Narrative for a single top-priority issue card.
 * @returns {{ why: string, approaches: string[] }}
 */
export function explainTopPriorityFix(issue) {
  const impact = USER_IMPACT_PHRASE[issue.user_impact] || 'affected users';
  const biz = BUSINESS_PHRASE[issue.business_risk] || 'risk varies by context';
  const why = `This work ranks near the top because it is **${issue.severity}** severity, primarily impacts ${impact}, and **${biz}**. Estimated reach: **${issue.affected_elements}** element(s).`;

  const approaches = [...(TYPE_EXTRAS[issue.type] || DEFAULT_EXTRAS)];

  return { why, approaches };
}

/**
 * @returns {{ why: string[], reading: string[], improve: string[], snapshotNote: string }}
 */
export function getDebtTrackerInsights(history) {
  const sorted = [...(history || [])].sort((a, b) => String(a.date).localeCompare(String(b.date)));

  const why = [
    'Raw issue counts alone can mislead: new scanning rules or pages may increase findings even while quality improves. Plotting **open issues** next to a **severity-weighted score** gives a clearer picture of whether risk is actually going down.',
  ];

  const reading = [
    '**Orange (left axis):** total open issues at each snapshot—fewer is generally better, if scope is stable.',
    '**Blue (right axis):** weighted health score (0–100, higher is better). Rising score with falling issues usually means fixes are landing.',
    'Read both lines together: if issues drop but score stalls, check whether remaining items are heavier severity.',
  ];

  const improve = [
    'Publish snapshots on a **fixed cadence** (each sprint or release) so slopes are comparable.',
    '**Annotate** jumps—new templates, third-party embeds, or rule pack updates.',
    'Split series by **severity**, **team**, or **surface** when the backlog is large.',
    'Add **median age of open issues** or **time-to-close** to complement volume trends.',
  ];

  let snapshotNote = '';
  if (sorted.length === 0) {
    snapshotNote =
      'No history yet. When your pipeline appends dated rows to this report, the chart will show how debt moves over time.';
  } else if (sorted.length === 1) {
    snapshotNote = `One snapshot (${sorted[0].date}). Add more dated points to see whether the trend is improving.`;
  } else {
    snapshotNote = `${sorted.length} snapshots from ${sorted[0].date} to ${sorted[sorted.length - 1].date}. Steeper intervals usually mean faster feedback loops.`;
  }

  return { why, reading, improve, snapshotNote };
}

export const SCORE_SECTION_INSIGHT = {
  title: 'What you are looking at',
  body: [
    'The headline score summarizes overall accessibility health. The WCAG bars show **coverage-style** progress at levels A, AA, and AAA—the donut mirrors the same split for a quick visual check.',
    'A gap between levels is normal: AAA is stricter. Use the lowest level as your first remediation target for broad impact.',
  ],
};

export const FILTER_BAR_INSIGHT =
  'Filters apply to the **critical issues** list (and how you read the heatmap alongside it). Top priority cards and the debt chart still reflect the **full** report so leadership views stay stable.';

export const ISSUES_PANEL_INSIGHT = {
  title: 'How to use this list',
  body: [
    'Issues are **sorted by priority score** (severity, user impact, business risk). Start from the top when capacity is limited.',
    'Each row ties a finding to a WCAG reference and suggested fix. Use filters above to focus on a severity band or conformance level.',
  ],
};

export const HEATMAP_INSIGHT = {
  title: 'How to read the heatmap',
  body: [
    'This is a **simulated page layout**: color intensity shows where risk clusters (for example navigation vs main content). Hover or focus a region to see the dominant issue type.',
    'Use it to plan **scoped audits** or pair fixes with page owners—combine with the prioritized list so you address severity, not just geography.',
  ],
};
