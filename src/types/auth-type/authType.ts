export interface AuthorizeUrlBody {
    redirect_url: string;
}

export interface AuthorizeUrlResponse {
    status: number;
    code: string | null;
    message: string | null;
    data: {
        login_url: string;
        redirect_url: string;
    };
}

export interface AuthLoginBody {
    code: string;
}

export interface AuthLoginResponse {
    access: string;
    refresh: string;
}

export interface UserData {
    id: number;
    science_id: string;
    pin: string;
    first_name: string;
    last_name: string;
    middle_name: string;
    full_name: string;
    phone_number: string;
    email: string;
    gender: number;
    birth_date: string;
    birth_place: string;
    passport_number: string;
    personal_address: string;
    photo: string;
    role: string;
}

