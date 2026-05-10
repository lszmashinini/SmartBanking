export interface ScoreResult {
  healthScore: number;
  category: string;
}

export const scoreFinancialHealth = (): ScoreResult => {
  return {
    healthScore: 68,
    category: "Fair"
  };
};
