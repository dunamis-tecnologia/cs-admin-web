import React from "react";
import { Button } from "@/components/ui/Button";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onOpenMenu: () => void;
  greeting: string;
  userName: string;
  children?: React.ReactNode;
}

const Header = ({ greeting, userName, children, onOpenMenu }: HeaderProps) => {
  return (
    <div className="h-16"> {/* Espaçador para o header fixo */}
      <header className="bg-white border-b w-full h-16 flex items-center fixed top-0 left-0 right-0 z-[100]">
        <div className="flex-1 flex items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={onOpenMenu}
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <span className={cn(
              "text-sm text-muted-foreground",
              "hidden md:block"
            )}>
              {greeting}, {userName}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {children}
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;

