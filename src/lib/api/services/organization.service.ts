import apiClient from '@/lib/api/client';
import { AxiosResponse } from 'axios';
import { GetOrganizationResponse } from '@/types';

const urls = {
    list: '/organization/list',
    create: '/user/job',
    delete: '/user/job',
};

export const organizationService = {
    getOrganizationList: async (params: {
        page: number;
        page_size: number;
        name?: string | undefined;
    }): Promise<GetOrganizationResponse> => {
        const result: AxiosResponse<GetOrganizationResponse> =
            await apiClient.get(urls.list, { params });
        return result.data;
    },

    createOrganization: async (body: {
        organization_id: number;
        position_name: string;
    }): Promise<any> => {
        const result: AxiosResponse<any> = await apiClient.post(
            urls.create,
            body
        );
        return result.data;
    },

    deleteOrganization: async (): Promise<any> => {
        const result: AxiosResponse<any> = await apiClient.delete(
            urls.delete
        );
        return result.data;
    },
}

