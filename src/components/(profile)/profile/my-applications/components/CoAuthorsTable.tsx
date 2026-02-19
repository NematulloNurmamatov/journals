"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import TableComponent from "@/components/table/TableComponent";
import { ColumnsType } from "antd/es/table";

interface CoAuthor {
    id: number;
    fullName: string;
    scienceId: string;
    organization: string;
    position: string;
    degree: string;
}

const coAuthors: CoAuthor[] = [
    {
        id: 1,
        fullName: "ISMOILOV DUSTMUROD G'AYBULLA O'G'LI",
        scienceId: "BNV-0125-0002",
        organization: "DIGITAL BUSINESS TECHNOLOGIES MAS'ULIYATI CHEKLANGAN JAMIYAT",
        position: "Loyiha menejeri",
        degree: "PhD"
    },
    {
        id: 2,
        fullName: "ISMOILOV DUSTMUROD G'AYBULLA O'G'LI",
        scienceId: "BNV-0125-0002",
        organization: "DIGITAL BUSINESS TECHNOLOGIES MAS'ULIYATI CHEKLANGAN JAMIYAT",
        position: "Loyiha menejeri",
        degree: "PhD"
    },
    {
        id: 3,
        fullName: "ISMOILOV DUSTMUROD G'AYBULLA O'G'LI",
        scienceId: "BNV-0125-0002",
        organization: "DIGITAL BUSINESS TECHNOLOGIES MAS'ULIYATI CHEKLANGAN JAMIYAT",
        position: "Loyiha menejeri",
        degree: "PhD"
    },
    {
        id: 4,
        fullName: "ISMOILOV DUSTMUROD G'AYBULLA O'G'LI",
        scienceId: "BNV-0125-0002",
        organization: "DIGITAL BUSINESS TECHNOLOGIES MAS'ULIYATI CHEKLANGAN JAMIYAT",
        position: "Loyiha menejeri",
        degree: "PhD"
    }
];

export function CoAuthorsTable() {
    const columns: ColumnsType<CoAuthor> = [
        {
            title: '№',
            dataIndex: 'id',
            key: 'id',
            width: 50,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: 'F.I.O',
            dataIndex: 'fullName',
            key: 'fullName',
            width: 350,
            render: (text) => <span className="uppercase font-medium text-zinc-700">{text}</span>
        },
        {
            title: 'Science ID',
            dataIndex: 'scienceId',
            key: 'scienceId',
            width: 150,
        },
        {
            title: 'Tashkilot',
            dataIndex: 'organization',
            key: 'organization',
            render: (text) => <span className="uppercase">{text}</span>
        },
        {
            title: 'Lavozim',
            dataIndex: 'position',
            key: 'position',
            width: 150,
        },
        {
            title: "Ta'lim darajasi",
            dataIndex: 'degree',
            key: 'degree',
            width: 150,
        },
    ];

    return (
        <div className="space-y-2 md:space-y-4">
            <ProfilePageTitle title="Hammualiflar" />

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-hidden border">
                <TableComponent
                    columns={columns}
                    data={coAuthors}
                    isLoading={false}
                    showPagination={false}
                    scroll={{ x: 800 }}
                />
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {coAuthors.map((author) => (
                    <div key={author.id} className="bg-white p-4 border border-zinc-200 space-y-3">
                        <div className="flex justify-between items-start">
                            <span className="bg-zinc-100 text-zinc-500 text-xs px-2 py-1 rounded">
                                #{author.id}
                            </span>
                            <span className="font-semibold text-brand text-sm">{author.degree}</span>
                        </div>

                        <div>
                            <h4 className="font-medium text-brand uppercase text-sm mb-1">{author.fullName}</h4>
                            <p className="text-xs text-zinc-500">Science ID: <span className="text-primary font-medium">{author.scienceId}</span></p>
                        </div>

                        <div className="pt-3 border-t border-zinc-100 space-y-2">
                            <div>
                                <p className="text-xs text-zinc-400">Tashkilot</p>
                                <p className="text-sm text-zinc-700 uppercase">{author.organization}</p>
                            </div>
                            <div>
                                <p className="text-xs text-zinc-400">Lavozim</p>
                                <p className="text-sm text-zinc-700">{author.position}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
