import './App.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import MainLayout from './layout/mainLayout';
import Overview from './pages/dashboard/overview';
import { ROUTES } from './routes/routes';
import { Routes, Route } from 'react-router-dom';
// import SalesAnalytics from './pages/dashboard/sales-analytics';
// import SalesReport from './pages/dashboard/sales-report';
// import ProductReport from './pages/dashboard/product-report';
import Login from './pages/login';
// import AddCategory from './pages/category/AddCategory';
// import Products from './pages/product/Products';
// import AddProduct from './pages/product/AddProduct';

// import Customers from './pages/customers/Customers';
// import Feedbacks from './pages/customers/Feedbacks';
import { ToastContainer } from 'react-toastify';

import NotFound from './pages/notFound';
// import Categories from './pages/category/Categories';
// import CustomerDetails from './pages/customers/CustomerDetail';
import ProtectedRoute, { PublicRoute } from './routes/RouteGuard';

function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path={ROUTES.LOGIN} element={<PublicRoute><Login /></PublicRoute>} />
        <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path={ROUTES.DASHBOARD} element={<ProtectedRoute><Overview /></ProtectedRoute>} />
          {/* <Route path={ROUTES.SALESANALYTICS} element={<ProtectedRoute><SalesAnalytics /></ProtectedRoute>} />
          <Route path={ROUTES.SALESREPORT} element={<ProtectedRoute><SalesReport /></ProtectedRoute>} />
          <Route path={ROUTES.PRODUCTREPORT} element={<ProtectedRoute><ProductReport /></ProtectedRoute>} />

          <Route path={ROUTES.CUSTOMERS} element={<ProtectedRoute><Customers /></ProtectedRoute>} />
          <Route path={`${ROUTES.CUSTOMERDETAIL}:customer_id?`} element={<ProtectedRoute><CustomerDetails /></ProtectedRoute>} />

          <Route path={ROUTES.FEEDBACKS} element={<ProtectedRoute><Feedbacks /></ProtectedRoute>} />

          <Route path={ROUTES.ALLCATEGORY} element={<ProtectedRoute><Categories /></ProtectedRoute>} />
          <Route path={ROUTES.ADDCATEGORY} element={<ProtectedRoute><AddCategory /></ProtectedRoute>} />                  

          <Route path={ROUTES.PRODUCTS} element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path={`${ROUTES.ADDPRODUCT}:product_id?`} element={<ProtectedRoute><AddProduct /></ProtectedRoute>} /> */}
          
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
