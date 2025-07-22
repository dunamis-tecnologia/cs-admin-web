import React from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import OptionMenu from '@/components/ui/OptionMenu';
import SidebarItem, { SidebarSubmenuItemProps } from './SidebarItem';

export interface SidebarLinkProps {
  icon: React.ElementType;
  label: string;
  startsWith: string;
  roles: string[];
  to: string;
  submenu?: SidebarSubmenuItemProps[];
}

interface FullSidebarProps {
  links: SidebarLinkProps[];
  userRoles: string[];
  isSubmenuOpen: { [key: string]: boolean };
  toggleSubmenu: (menu: string) => void;
  logo: string;
  version?: string;
  developer?: string;
  userName?: string;
  tenantOptions?: { value: string; label: string; }[];
  tenantValue?: string;
  onTenantChange?: (value: string) => void;
  onSignOut?: () => void;
}

const FullSidebar = ({
  links,
  userRoles,
  isSubmenuOpen,
  toggleSubmenu,
  logo,
  version,
  developer,
  userName,
  tenantOptions,
  tenantValue,
  onTenantChange,
  onSignOut,
}: FullSidebarProps) => {
  const location = useLocation();

  const hasPermission = (userRoles: string[], requiredRoles: string[]): boolean => {
    return requiredRoles.some((role) => userRoles.includes(role));
  };

  const filteredLinks = links.filter((link) => hasPermission(userRoles, link.roles));

  return (
    <aside
      className={cn(
        'hidden md:flex flex-col h-screen w-64 bg-gradient-to-b from-[#1a1c2e] to-[#16162a] text-white z-[95] border-r border-white/10',
        'fixed md:static left-0 top-0'
      )}
    >
      {/* Header */}
      <div className='flex items-center justify-between p-4 border-b border-white/10'>
        <div className='flex items-center gap-3'>
          <img src={logo} alt='Logo' className='h-8' />
          <div className='flex flex-col'>
            <span className='text-sm font-medium'>{userName}</span>
            <span className='text-xs text-white/70'>Selecione a empresa</span>
          </div>
        </div>
      </div>
      {/* Tenant Selector */}
      <div className='p-4 border-b border-white/10'>
        <OptionMenu
          options={tenantOptions || []}
          value={tenantValue}
          onChange={onTenantChange}
        />
      </div>
      {/* Navigation */}
      <ScrollArea className='flex-1'>
        <nav className='p-4 space-y-1'>
          {filteredLinks.map((link) => (
            <SidebarItem
              key={link.label}
              icon={link.icon}
              label={link.label}
              to={link.to}
              isActive={location.pathname.startsWith(link.startsWith)}
              isSidebarOpen={true}
              submenu={link.submenu}
              isSubmenuOpen={isSubmenuOpen[link.label] || false}
              toggleSubmenu={() => toggleSubmenu(link.label)}
              onClick={() => {}}
            />
          ))}
        </nav>
      </ScrollArea>
      {/* Footer */}
      <div className='p-4 border-t border-white/10 space-y-4'>
        <Button
          variant="ghost"
          className="w-full justify-start text-white hover:text-white hover:bg-white/10"
          onClick={onSignOut}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sair
        </Button>
        <div className='text-center space-y-1'>
          <div className='text-xs font-medium text-white/70'>{version}</div>
          <div className='text-xs text-white/50'>{developer}</div>
        </div>
      </div>
    </aside>
  );
};

export default FullSidebar;
