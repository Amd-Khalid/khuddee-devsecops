// pages/_app.js
import type { AppProps } from 'next/app';
import '../styles/globals.css';
import Layout from '../components/Layout';
import { CartProvider } from '../context/CartContext';
import { AuthProvider } from '../context/AuthContext';
import { ModalProvider } from '../context/ModalContext';
import Toast from '../components/Toast';
import { useCart } from '../context/CartContext';

function CustomerApp({ Component, pageProps }: Pick<AppProps, 'Component' | 'pageProps'>) {
  const { showToast, toastMessage, setShowToast } = useCart();
  
  return (
    <Layout>
      <Component {...pageProps} />
      <Toast 
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </Layout>
  );
}

function MyApp({ Component, pageProps, router }: AppProps) {
  const isAdmin = router.pathname.startsWith('/admin');
  if (isAdmin) {
    // Admin pages: no customer layout, no CartProvider
    return (
      <AuthProvider>
        <Component {...pageProps} />
      </AuthProvider>
    );
  }
  // Customer pages: wrap in CartProvider, ModalProvider and Layout
  return (
    <AuthProvider>
      <CartProvider>
        <ModalProvider>
          <CustomerApp Component={Component} pageProps={pageProps} />
        </ModalProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default MyApp;
