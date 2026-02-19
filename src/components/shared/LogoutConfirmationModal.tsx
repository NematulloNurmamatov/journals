import { LogOut } from 'lucide-react';
import { useTranslation } from '@/contexts/TranslationContext';
import { useAuth } from '@/contexts/AuthContext';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface LogoutConfirmationModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function LogoutConfirmationModal({ open, onOpenChange }: LogoutConfirmationModalProps) {
    const { t } = useTranslation();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader className="flex flex-col items-center gap-2">
                    <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/20">
                        <LogOut className="w-6 h-6 text-red-600 dark:text-red-400" />
                    </div>
                    <DialogTitle className="text-xl font-semibold text-center">
                        {t('auth.logoutConfirmationTitle')}
                    </DialogTitle>
                    <DialogDescription className="text-center">
                        {t('auth.logoutConfirmationDescription')}
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="grid grid-cols-2 gap-4 mt-4 w-full">
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        className="w-full"
                    >
                        {t('common.cancel')}
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={handleLogout}
                        className="w-full bg-red-600 hover:bg-red-700 text-white"
                    >
                        {t('auth.logout')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
