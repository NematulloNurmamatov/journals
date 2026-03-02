import { LogOut } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import { useAuth } from "@/contexts/AuthContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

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
          <div className="rounded-full bg-red-100 p-3 dark:bg-red-900/20">
            <LogOut className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <DialogTitle className="text-center text-xl font-semibold">
            {t("auth.logoutConfirmationTitle")}
          </DialogTitle>
          <DialogDescription className="text-center">
            {t("auth.logoutConfirmationDescription")}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 grid w-full grid-cols-2 gap-4">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="w-full">
            {t("common.cancel")}
          </Button>
          <Button
            variant="destructive"
            onClick={handleLogout}
            className="w-full bg-red-600 text-white hover:bg-red-700"
          >
            {t("auth.logout")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
