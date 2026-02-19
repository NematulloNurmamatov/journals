import { useQuery } from '@tanstack/react-query';
import { languageService } from '../services';

export const languageKeys = {
    all: ['language'] as const,
    lists: () => [...languageKeys.all, 'list'] as const,
};

export function useLanguages() {
    return useQuery({
        queryKey: languageKeys.lists(),
        queryFn: () => languageService.getLanguages(),
    });
}
