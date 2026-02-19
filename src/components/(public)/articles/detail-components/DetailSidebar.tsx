import React from 'react';
import { Article } from '@/types';
import { ConnectedSystems } from '@/components/shared';
import { DetailSidebarIssn } from './DetailSidebarIssn';

interface DetailSidebarProps {
    article: Article;
}

export const DetailSidebar: React.FC<DetailSidebarProps> = ({ article }) => {
    return (
        <aside className="w-full lg:w-80 shrink-0 space-y-6">
            <DetailSidebarIssn article={article} />
            <ConnectedSystems />
        </aside>
    );
};
