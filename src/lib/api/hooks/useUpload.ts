import { useMutation } from "@tanstack/react-query";
import { fileUploadService } from "../services";
import { UploadResponse } from "@/types";

interface UploadMutationParams {
    file: File;
    filename: string;
    bucket: string;
}

export const useUploadFile = () => {
    const mutate = useMutation<UploadResponse, Error, UploadMutationParams>({
        mutationFn: async ({ file, filename, bucket }: UploadMutationParams) => {
            const response = await fileUploadService.uploadFile({ bucket, filename });
            await fileUploadService.uploadFileSubmit(response.url, file);
            return response;
        },
    });
    return mutate;
}