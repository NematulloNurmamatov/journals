import { Header, Footer } from '@/components/layouts/public';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className='bg-[#F4F4F4]'>
            <Header />
            <main className='min-h-screen'>
                {children}
            </main>
            <Footer />
        </div>
    );
}
