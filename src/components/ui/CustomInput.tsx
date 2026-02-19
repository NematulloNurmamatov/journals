import * as React from 'react';
import { Input as ShadcnInput } from './input';
import { cn } from '@/utils';
import { Eye, EyeOff } from 'lucide-react';

export interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

const CustomInput = React.forwardRef<HTMLInputElement, CustomInputProps>(
    ({ className, label, error, icon, type, ...props }, ref) => {
        const [showPassword, setShowPassword] = React.useState(false);
        const isPassword = type === 'password';
        const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

        return (
            <div className="space-y-2 w-full">
                {label && (
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-zinc-700 dark:text-zinc-300">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none">
                            {icon}
                        </div>
                    )}
                    <ShadcnInput
                        ref={ref}
                        type={inputType}
                        className={cn(
                            icon && 'pl-10',
                            isPassword && 'pr-10',
                            error && 'border-red-500 focus-visible:ring-red-500',
                            'h-12 bg-white dark:bg-zinc-950/50',
                            className
                        )}
                        aria-invalid={error ? 'true' : 'false'}
                        {...props}
                    />
                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    )}
                </div>
                {error && (
                    <p className="text-sm text-red-500 font-medium animate-in slide-in-from-top-1 fade-in-0 mt-1">{error}</p>
                )}
            </div>
        );
    }
);

CustomInput.displayName = 'CustomInput';

export { CustomInput };
