import { useMemo, useState, useCallback } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { authorService } from "../services/author.service";
import { AuthorListParams } from "@/types";

export const authorKeys = {
    all: ["authors"] as const,
    lists: () => [...authorKeys.all, "list"] as const,
    list: (params?: AuthorListParams) => [...authorKeys.lists(), params] as const,
    searchAuthor: (scienceId: string) => [...authorKeys.all, "searchAuthor", scienceId] as const,
};

export const useAuthorListQuery = (initialParams?: Partial<AuthorListParams>) => {
    const [params, setParams] = useState<AuthorListParams>({
        page: 1,
        page_size: 10,
        name: undefined,
        ...initialParams
    });

    const query = useQuery({
        queryKey: authorKeys.list(params),
        queryFn: () => authorService.getAuthors(params),
    });

    const resData = useMemo(() => query.data?.data?.items || [], [query.data]);

    const pagination = useMemo(
        () => ({
            page: query.data?.data.page || params.page || 1,
            pageSize: query.data?.data.size || params.page_size || 10,
            total: query.data?.data.total || 0,
            totalPages: Math.ceil((query.data?.data.total || 0) / (query.data?.data.size || params.page_size || 10)),
        }),
        [params.page, params.page_size, query.data]
    );

    const setPage = useCallback((page: number) => {
        setParams((prev) => ({ ...prev, page }));
    }, []);

    const setPageSize = useCallback((page_size: number) => {
        setParams((prev) => ({ ...prev, page_size }));
    }, []);

    const setName = useCallback((name: string | undefined) => {
        setParams((prev) => ({ ...prev, name: name, page: 1 }));
    }, []);

    return {
        ...query,
        resData,
        pagination,
        setPage,
        setPageSize,
        setName,
    };
};

export const useAuthorAffiliationMutate = () => {
    const mutate = useMutation({
        mutationFn: async (body: {
            author_id: number;
            organization_id: number;
            position_name: string;
        }) => {
            return await authorService.createAuthorAffiliation(body);
        },
    });
    return mutate;
};

export const useSearchAuthor = () => {
    const mutate = useMutation({
        mutationFn: async (scienceId: string) => {
            return await authorService.searchAuthor(scienceId);
        },
    });

    return mutate;
};

export const useMainAuthor = (scienceId: string) => {
    return useQuery({
        queryKey: authorKeys.searchAuthor(scienceId),
        queryFn: async () => {
            return await authorService.searchAuthor(scienceId);
        },
        enabled: !!scienceId && scienceId !== '',
    });
};
