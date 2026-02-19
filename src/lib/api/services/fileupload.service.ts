import axios from 'axios';
import apiClient from '@/lib/api/client';
import { UploadRequest, UploadResponse } from '@/types';

const urls = {
    uploadFile: '/upload/presigned/put-url',
};


export const fileUploadService = {
    uploadFile: async (body: UploadRequest): Promise<UploadResponse> => {
        const response = await apiClient.post<UploadResponse>(urls.uploadFile, body);
        return response.data;
    },

    uploadFileSubmit: async (uploadUrl: string, body: File) => {
        await axios.put(uploadUrl, body, {
            headers: {
                "Content-Type": body.type || "application/octet-stream",
            },
        });
    }
};
