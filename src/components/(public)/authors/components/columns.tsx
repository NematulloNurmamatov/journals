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
                width: 50,
                align: 'center',
                render: (_: any, __: any, index: number) => {
                    const pageIndex = (pagination.page - 1) * pagination.pageSize;
                    return (
                        <span className="text-zinc-500 font-ibm-mono text-xs">
                            {pageIndex + index + 1}
                        </span>
                    );
                },
            },
            {
                title: <TableHeaderText text="F.I.O" />,
                dataIndex: 'full_name',
                key: 'full_name',
                width: 250,
                render: (_: string, record: AuthorDetail) => (
                    <div className="flex items-center gap-2 sm:gap-3">
                        <div className="shrink-0 scale-90 sm:scale-100">
                            <TableImage image={record.photo || ''} alt={record.full_name} />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-[13px] sm:text-sm truncate">
                                {record.full_name}
                            </span>
                            <span className="md:hidden text-[11px] text-zinc-400 font-ibm-mono uppercase">
                                ID: {record.science_id || '-'}
                            </span>
                        </div>
                    </div>
                ),
            },
            {
                title: <TableHeaderText text="Science ID" />,
                dataIndex: 'science_id',
                key: 'science_id',
                width: 140,
                render: (science_id: string | null) => (
                    <TableText text={science_id || '-'} disabled className="font-ibm-mono text-[13px]" />
                ),
            },
            {
                title: <TableHeaderText text="Maqolalar" />,
                dataIndex: 'article_count',
                key: 'article_count',
                width: 100,
                align: 'center',
                render: (count: number) => (
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-[12px] font-medium text-brand dark:text-emerald-400 min-w-[32px]">
                        {count || 0}
                    </span>
                ),
            },
            {
                title: <TableHeaderText text="Reyting" />,
                dataIndex: 'research_metrics',
                key: 'rating',
                width: 100,
                align: 'center',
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
                width: 180,
                render: (title: string | null, record: AuthorDetail) => (
                    <TableText text={title || record.academic_degree || '-'} disabled className="text-[13px]" />
                ),
            },
        ],
        [pagination]
    );
};
