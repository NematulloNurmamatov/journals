import { useMemo, useState } from 'react';
import { useMutation, useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { organizationService } from '@/lib/api/services/organization.service';

export const useOrganizationQuery = () => {
    const [name, setName] = useState<string>('');

    const query = useInfiniteQuery({
        queryKey: ['organizationList', name],
        queryFn: async ({ pageParam = 1 }) => {
            return await organizationService.getOrganizationList({
                page: pageParam,
                page_size: 20,
                name: name || undefined,
            });
        },
        getNextPageParam: (lastPage) => {
            const currentPage = lastPage?.data?.page || 1;
            const totalPages = Math.ceil((lastPage?.data?.total || 0) / 20);
            return currentPage < totalPages ? currentPage + 1 : undefined;
        },
        initialPageParam: 1,
        refetchOnWindowFocus: false,
        refetchOnReconnect: true,
        staleTime: 5 * 60 * 1000,
    });

    const resData = useMemo(() => {
        if (!query.data?.pages) return [];
        return query.data.pages.flatMap((page) => page?.data?.items || []);
    }, [query.data]);

    const pagination = useMemo(() => {
        const lastPage = query.data?.pages?.[query.data.pages.length - 1];
        return {
            page: lastPage?.data?.page || 1,
            pageSize: 20,
            total: lastPage?.data?.total || 0,
            totalPages: Math.ceil((lastPage?.data?.total || 0) / 20),
        };
    }, [query.data]);

    return {
        ...query,
        resData,
        pagination,
        setName,
    };
};

export const useCreateOrganizationQuery = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: async (body: {
            organization_id: number;
            position_name: string;
        }) => {
            return await organizationService.createOrganization(body);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['organizationList'] });
        },
    });

    return mutation;
};

export const useDeleteOrganizationQuery = () => {
    const mutate = useMutation({
        mutationFn: async () => {
            return await organizationService.deleteOrganization();
        },
    });
    return mutate;
};
