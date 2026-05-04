export interface ArticleStatisticByYearResponse {
  status: number;
  data: {
    total: {
      articles: number;
      applications: number;
    };
    months: {
      [key: string]: {
        articles: number;
        applications: number;
      };
    };
  };
}
