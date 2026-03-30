import apiClient from "@/lib/api/client";

const urls = {
  researchMetric: "/research-metric/create-or-update",
};

export const researchMetricService = {
  createOrUpdate: async (body: {
    h_index: number;
    profile_url: string;
    source: string;
  }): Promise<any> => {
    const response = await apiClient.post<any>(urls.researchMetric, body);
    return response.data;
  },
};
