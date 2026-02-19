export interface GetOrganizationResponse {
    status: number;
    code: string;
    _code: string;
    message: string;
    data: OrganizationData;
}

export interface OrganizationData {
    page: number;
    size: number;
    total: number;
    items: Organization[];
}

export interface Organization {
    id: number;
    tin: string;
    name: string;
    address: string;
}
