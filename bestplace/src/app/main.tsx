import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { store } from './store';
import '../index.css';

const CatalogPage = lazy(() => import('../features/products/CatalogPage'));
const CartPage = lazy(() => import('../features/cart/CartPage'));

const router = createBrowserRouter([
  { element: <Layout />, children: [
    { path: '/', element: <CatalogPage /> },
    { path: '/panier', element: <CartPage /> },
    { path: '*', element: <p>Page introuvable.</p> },
  ] },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode><Provider store={store}><RouterProvider router={router} /></Provider></StrictMode>,
);
