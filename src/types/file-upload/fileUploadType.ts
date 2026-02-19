export interface UploadRequest {
    bucket: string
    filename: string
}

export interface UploadResponse {
    url: string
    filename: string
    bucket: string
}