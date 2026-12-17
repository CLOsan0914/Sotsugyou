export function calculateMatchScore(
  userValues: string[],
  companyFeatures: string[]
) {
  const matched =
    userValues.filter(
      (value) =>
        companyFeatures.includes(value)
    );

  return {
    score: Math.round(
      (matched.length /
        userValues.length) *
        100
    ),
    matchedFeatures:
      matched,
  };
}

export function rankCompanies(
  companies: any[],
  userValues: string[]
) {
  return companies
    .map((company) => {
      const result =
        calculateMatchScore(
          userValues,
          company.features
        );

      return {
        ...company,
        score: result.score,
        matchedFeatures:
          result.matchedFeatures,
      };
    })
    .sort(
      (a, b) =>
        b.score - a.score
    );
}