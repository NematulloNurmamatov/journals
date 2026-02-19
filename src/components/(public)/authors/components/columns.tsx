import { useMemo } from 'react';
import type { ColumnsType } from 'antd/es/table';
import { AuthorDetail } from '@/types';
import { TableHeaderText, TableText, TableImage } from '@/components/table';

interface UseColumnsProps {
    pagination: {
        page: number;
        pageSize: number;
        total: number;
    };
}

export const useColumns = ({ pagination }: UseColumnsProps): ColumnsType<AuthorDetail> => {
    return useMemo(
        () => [
            {
                title: <TableHeaderText text="№" />,
                width: 30,
                align: 'center',
                render: (_: any, __: any, index: number) => {
                    const pageIndex = (pagination.page - 1) * pagination.pageSize;
                    return pageIndex + index + 1;
                },
            },
            {
                title: <TableHeaderText text="F.I.O" />,
                dataIndex: 'full_name',
                key: 'full_name',
                width: 300,
                render: (_: string, record: AuthorDetail) => (
                    <div className="flex items-center gap-3">
                        <TableImage image={record.photo || ''} alt={record.full_name} />
                        <div className="flex flex-col">
                            <span className="font-medium text-zinc-900 dark:text-zinc-100">
                                {record.full_name}
                            </span>
                        </div>
                    </div>
                ),
            },
            {
                title: <TableHeaderText text="Science ID" />,
                dataIndex: 'science_id',
                key: 'science_id',
                width: 150,
                render: (science_id: string | null) => (
                    <TableText text={science_id || '-'} disabled />
                ),
            },
            {
                title: <TableHeaderText text="Maqolalar" />,
                dataIndex: 'article_count',
                key: 'article_count',
                width: 120,
                align: 'center',
                render: (count: number) => (
                    <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        {count || 0}
                    </span>
                ),
            },
            {
                title: <TableHeaderText text="Reyting" />,
                dataIndex: 'research_metrics',
                key: 'rating',
                width: 100,
                render: () => {
                    return (
                        <div className="flex text-center justify-center">
                            <TableText text={'-'} disabled />
                        </div>
                    );
                },
            },
            {
                title: <TableHeaderText text="Unvoni" />,
                dataIndex: 'academic_title',
                key: 'academic_title',
                width: 200,
                render: (title: string | null, record: AuthorDetail) => (
                    <TableText text={title || record.academic_degree || '-'} disabled />
                ),
            },
        ],
        [pagination]
    );
};
