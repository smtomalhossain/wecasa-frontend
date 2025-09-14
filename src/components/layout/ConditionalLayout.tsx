'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Header';
import Footer from './Footer';

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

const ConditionalLayout: React.FC<ConditionalLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  // Hide navbar and footer for specific paths
  const shouldHideNavbarAndFooter = 
    pathname === '/pro/inscription-aide-menagere' || 
    pathname.startsWith('/domestic-cleaning');

  return (
    <>
      {!shouldHideNavbarAndFooter && <Navbar />}
      {children}
      {!shouldHideNavbarAndFooter && <Footer />}
    </>
  );
};

export default ConditionalLayout;
