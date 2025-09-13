'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Header';
import Footer from './Footer';

interface ConditionalLayoutProps {
  children: React.ReactNode;
}

const ConditionalLayout: React.FC<ConditionalLayoutProps> = ({ children }) => {
  const pathname = usePathname();

  // Hide navbar and footer for /find-clients path
  const shouldHideNavbarAndFooter = pathname === '/find-clients' || pathname === '/booking-cleaning';

  return (
    <>
      {!shouldHideNavbarAndFooter && <Navbar />}
      {children}
      {!shouldHideNavbarAndFooter && <Footer />}
    </>
  );
};

export default ConditionalLayout;
