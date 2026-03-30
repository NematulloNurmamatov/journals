import { useMutation, useQueryClient } from "@tanstack/react-query";
import { researchMetricService } from "../services";
import { userKeys } from "./useUser";

export function useUpdateResearchMetric() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: { h_index: number; profile_url: string; source: string }) =>
      researchMetricService.createOrUpdate(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.profile() });
    },
  });
}
