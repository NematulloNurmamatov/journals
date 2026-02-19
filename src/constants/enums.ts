export enum ArticleAccess {
    OPEN = 10,
    CLOSED = -10
}

export enum ArticleAccessType {
    OPEN = 'Ochiq',
    CLOSED = 'Yopiq',
}

export const getArticleAccessLabel = (type: number | string): string => {
    const typeMap: Record<string, string> = {
        '10': ArticleAccessType.OPEN,
        '-10': ArticleAccessType.CLOSED,
    };
    return typeMap[type?.toString()] || '-';
};

export enum Language {
    ALL = '',
    UZ = 1,
    RU = 2,
    EN = 3,
}

export enum LanguageType {
    ALL = 'Barcha tillar',
    UZ = "O'zbek",
    RU = 'Rus',
    EN = 'Ingliz',
}

export const getLanguageLabel = (lang: number | string): string => {
    const langMap: Record<string, string> = {
        '': LanguageType.ALL,
        '1': LanguageType.UZ,
        '2': LanguageType.RU,
        '3': LanguageType.EN,
        'all': LanguageType.ALL,
    };
    return langMap[lang?.toString().toLowerCase()] || '-';
};

export enum Role {
    USER = 'USER',
    ADMIN = 'ADMIN',
}

export enum PopularTag {
    TEXNIKA = 'texnika',
    MATEMATIKA = 'matematika',
    KIMYO = 'kimyo',
    AI_TECHNOLOGY = 'ai-technology',
    FIZIKA = 'fizika',
    BIOLOGIYA = 'biologiya',
    INFORMATIKA = 'informatika',
    IQTISOD = 'iqtisod',
    SPORT = 'sport',
    ASTRONOMIYA = 'astronomiya',
    SCIENCE = 'science',
    INNOVATION = 'innovation',
    STARTUP = 'startup',
}
