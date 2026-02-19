import { Job, ResearchMetric } from '../common-type';

export interface UserProfileResponse {
    status: number;
    code: string | null;
    _code: string | null;
    message: string | null;
    data: UserProfileData;
}

export interface UserProfileData {
    id: number;
    user_id: number;
    full_name: string;
    science_id: string;
    email: string;
    bio: string;
    photo: string;
    phone: string;
    socials: Social[];
    job: Job;
    research_metrics: ResearchMetric[];
    city: string;
    academic_degree: string;
    academic_title: string;
    orcid_id: string;
    published_artilcles_count: number;
    proccesing_articles_count: number;
}

export interface Social {
    id: number;
    name: string;
    link: string;
    icon: string;
}
