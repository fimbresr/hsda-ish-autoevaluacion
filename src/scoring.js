const VALUES = Object.freeze({ low: 0, medium: 0.5, high: 1 });
const WEIGHTS = Object.freeze({ structural: 0.5, nonStructural: 0.3, functional: 0.2 });

export function categoryFor(index) {
  if (index <= 0.35) return 'C';
  if (index <= 0.65) return 'B';
  return 'A';
}

export function scoreAssessment(responses, reactives) {
  const isValidResponse = (item) => Object.hasOwn(VALUES, responses[item.id]) || (item.notApplicableAllowed && responses[item.id] === 'na');
  const missing = reactives.filter((item) => !isValidResponse(item)).length;
  const scores = Object.fromEntries(Object.keys(WEIGHTS).map((component) => {
    const applicable = reactives.filter((item) => item.component === component && isValidResponse(item) && responses[item.id] !== 'na');
    const value = applicable.length === 0 ? null : applicable.reduce((sum, item) => sum + VALUES[responses[item.id]], 0) / applicable.length;
    return [component, value];
  }));
  const complete = missing === 0 && Object.values(scores).every((value) => value !== null);
  const index = complete
    ? Object.entries(WEIGHTS).reduce((sum, [component, weight]) => sum + scores[component] * weight, 0)
    : null;
  const lowItems = reactives.filter((item) => responses[item.id] === 'low');
  return { complete, missing, structural: scores.structural, nonStructural: scores.nonStructural, functional: scores.functional, index, category: index === null ? null : categoryFor(index), lowItems };
}
