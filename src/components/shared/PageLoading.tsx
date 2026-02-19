import React from 'react';

const PageLoading: React.FC = () => {
    return (
        <div className="flex items-center justify-center py-20">
            <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite] text-primary" />
                <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">Yuklanmoqda...</p>
            </div>
        </div>
    );
};

export default PageLoading;
