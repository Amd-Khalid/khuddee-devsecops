// components/Layout.js
import { ReactNode } from 'react';
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import FloatingCartButton from "./FloatingCartButton";
import Cart from "./Cart";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen font-body">
      <Navbar />
      <Cart showInlineButton={false} />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingCartButton />
    </div>
  );
}
