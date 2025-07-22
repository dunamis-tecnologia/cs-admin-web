// @ts-nocheck
import React, { useState } from 'react';
import { useOidc } from '@/oidc';
import FullSidebar from './FullSidebar';
import SignOutDialog from './SignOutDialog';
import { menuItems } from './menuItems';
import { useTenant } from '@/hooks/useTenant';
import Drawer from '@/components/ui/Drawer';

import logo from '@/assets/macros-logo.png';

const SidebarLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSignOutModal, setOpenSignOutModal] = useState(false);
  const [isSubmenuOpen, setIsSubmenuOpen] = useState<{ [key: string]: boolean }>({});

  const { decodedIdToken, logout } = useOidc();
  const userRoles = decodedIdToken?.groups || [];
  const { tenantOptions, setTenantId, tenantId } = useTenant();

  const links = React.useMemo(() => menuItems, []);

  // Toggle submenu open/close
  const toggleSubmenu = (menu: string) => {
    setIsSubmenuOpen((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  // Handle sign out
  const handleSignOut = () => {
    setOpenSignOutModal(true);
  };

  const handleSignOutConfirm = () => {
    setOpenSignOutModal(false);
    logout && logout({ redirectTo: 'specific url', url: '/' });
  };

  return (
    <div className="relative min-h-screen bg-background">
      <div className="flex h-screen">
        {/* Sidebar para desktop */}
        <FullSidebar
          links={links}
          userRoles={userRoles}
          isSubmenuOpen={isSubmenuOpen}
          toggleSubmenu={toggleSubmenu}
          logo={logo}
          userName={decodedIdToken?.name || 'Usuário'}
          tenantOptions={tenantOptions}
          tenantValue={tenantId}
          onTenantChange={setTenantId}
          onSignOut={handleSignOut}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      {/* Drawer para mobile */}
      <div className="md:hidden">
        <Drawer open={isMenuOpen} onClose={() => setIsMenuOpen(false)}>
          <FullSidebar
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            links={links}
            userRoles={userRoles}
            isSubmenuOpen={isSubmenuOpen}
            toggleSubmenu={toggleSubmenu}
            logo={logo}
            userName={decodedIdToken?.name || 'Usuário'}
            tenantOptions={tenantOptions}
            tenantValue={tenantId}
            onTenantChange={setTenantId}
            onSignOut={handleSignOut}
          />
        </Drawer>
      </div>
      <SignOutDialog
        open={openSignOutModal}
        onOpenChange={setOpenSignOutModal}
        onConfirm={handleSignOutConfirm}
      />
    </div>
  );
};

export default SidebarLayout;

