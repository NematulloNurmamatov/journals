export interface ArticleStatisticByYearRangeResponse {
  status: number;
  data: {
    total: {
      articles: number;
      applications: number;
    };
    years: Array<{
      year: string;
      articles: number;
      applications: number;
    }>;
  };
}
