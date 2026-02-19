"use client";

import { ProfilePageTitle } from "@/components/layouts/profile/profile-page-title";
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import TableComponent from "@/components/table/TableComponent";
import { useColumns, Application } from "./components";
import { useRouter } from "next/navigation";

// Mock Data
const applications: Application[] = [
    {
        id: 1,
        title: "O'zbekiston Yengil sanoatining tiklangan va rivojlangan ishlab chiqarish korxonalarining roli",
        date: "12.05.2025",
        status: {
            stage: "Texnik ekspertiza",
            detail: "Jarayonda",
            color: "text-orange-500"
        }
    },
    {
        id: 2,
        title: "O'zbek adabiyotida o'rin olgan qiziqarli hikoyalar",
        date: "21.04.2025",
        status: {
            stage: "Taqrizlash bosqichi",
            detail: "Rad etilgan",
            color: "text-red-500"
        }
    },
    {
        id: 3,
        title: "An'anaviy muzika asarlarining tushuntirishlari",
        date: "30.06.2025",
        status: {
            stage: "O'rganish jarayoni",
            detail: "Davom etmoqda",
            color: "text-orange-500"
        }
    },
    {
        id: 4,
        title: "Zamonaviy san'at va uning tarixi",
        date: "15.05.2025",
        status: {
            stage: "Tahlil qilingan",
            detail: "Tugallandi",
            color: "text-green-500"
        }
    },
    {
        id: 5,
        title: "O'zbekistonning tarixiy joylari",
        date: "10.07.2025",
        status: {
            stage: "Natijalar taqdimoti",
            detail: "Rejalashtirilmoqda",
            color: "text-orange-500"
        }
    },
    {
        id: 6,
        title: "Toshkentning arxitekturasi va madaniyati",
        date: "22.08.2025",
        status: {
            stage: "O'zgarishlar kiritish",
            detail: "Tugallandi",
            color: "text-green-500"
        }
    }
];

export function MyApplications() {
    const router = useRouter();

    const pagination = {
        page: 1,
        pageSize: 10,
        total: applications.length
    };

    const columns = useColumns({ pagination });

    return (
        <div className="space-y-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <ProfilePageTitle title="Mening arizalarim" />
                <div className="relative w-full md:w-80">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <Input
                        placeholder="Muallif nomini bilan izlash..."
                        className="pl-9 bg-white border-zinc-200"
                    />
                </div>
            </div>

            <div className="border overflow-hidden">
                <TableComponent
                    columns={columns}
                    data={applications}
                    isLoading={false}
                    pagination={pagination}
                    showPagination={false}
                    scroll={{ x: 960 }}
                    onRow={(record) => ({
                        className: 'cursor-pointer hover:bg-zinc-50',
                        onClick: () => router.push(`/my-applications/${record.id}`)
                    })}
                />
            </div>
        </div>
    );
}
