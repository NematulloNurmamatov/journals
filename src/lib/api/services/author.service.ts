import { AxiosResponse } from "axios";
import { apiClient } from "../client";
import { AuthorListParams, AuthorListResponse, CreateAuthorAffiliationResponseType, SearchAuthorResponseType } from "@/types";

const url = {
    list: "/author/list",
    createAffiliation: "/article-author-affiliation/create",
    searchAuthor: (science_id: string) => `/author/find-by-id/${science_id}`,
};

export const authorService = {
    getAuthors: async (params?: AuthorListParams): Promise<AuthorListResponse> => {
        const response = await apiClient.get<AuthorListResponse>(url.list, {
            params,
        });
        return response.data;
    },

    createAuthorAffiliation: async (body: {
        author_id: number;
        organization_id: number;
        position_name: string;
    }) => {
        const result: AxiosResponse<CreateAuthorAffiliationResponseType> =
            await apiClient.post(url.createAffiliation, body);
        return result.data;
    },

    searchAuthor: async (scienceId: string) => {
        const result: AxiosResponse<SearchAuthorResponseType> =
            await apiClient.get(url.searchAuthor(scienceId));
        return result.data;
    },
};
