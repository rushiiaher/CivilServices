"use client";
import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

export default function PageLayout({ children }) {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const isAdminPage = pathname.startsWith('/admin');

  // Admin pages get NO public Navbar/Footer — their own layout handles it
  if (isAdminPage) {
    return <body>{children}</body>;
  }

  return (
    <body className={isHomePage ? 'home-page' : ''}>
      <Navbar isHomePage={isHomePage} />
      {children}
      <Footer />
      {isHomePage && <a href="#coaching-form" className="floating-apply-tab">Apply Now</a>}
    </body>
  );
}
