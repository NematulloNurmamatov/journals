'use client';

import { useAuth } from '@/contexts/AuthContext';
import { useTranslation } from '@/contexts/TranslationContext';
import { GradientButton } from '@/components/ui/GradientButton';

interface LoginButtonProps {
    className?: string;
    children?: React.ReactNode;
    showArrow?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export function LoginButton({
    className,
    children,
    showArrow = true,
    leftIcon,
    rightIcon,
}: LoginButtonProps) {
    const { login } = useAuth();
    const { t } = useTranslation();

    return (
        <GradientButton
            onClick={() => login()}
            className={className}
            showArrow={showArrow}
            leftIcon={leftIcon}
            rightIcon={rightIcon}
        >
            {children || t('common.login')}
        </GradientButton>
    );
}
