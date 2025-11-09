import About_Page from "@/app/about/page";
import AuthLayout from "@/app/auth/layout";
import LoginPage from "@/app/auth/login/page";
import SignUpPage from "@/app/auth/sign-up/page";
import CartPage from "@/app/cart/page";
import CheckoutPage from "@/app/checkout/page";
import Contact_Page from "@/app/contact/page";
import Root_Layout from "@/app/layout";
import Home from "@/app/page";
import ProductDetailsPage from "@/app/product-details/page";
import { PAGE_ROUTES } from "@/constants/routes";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Root_Layout />}>
          <Route path={PAGE_ROUTES.HOME} element={<Home />} />
          <Route path={PAGE_ROUTES.ABOUT} element={<About_Page />} />
          <Route path={PAGE_ROUTES.CONTACT} element={<Contact_Page />} />
          <Route path={PAGE_ROUTES.CART} element={<CartPage />} />
          <Route path={PAGE_ROUTES.CHECKOUT} element={<CheckoutPage />} />
          <Route
            path={`${PAGE_ROUTES.PRODUCT_DETAILS({})}/:id`}
            element={<ProductDetailsPage />}
          />
          <Route element={<AuthLayout />}>
            <Route path={PAGE_ROUTES.AUTH.SIGN_UP} element={<SignUpPage />} />
            <Route path={PAGE_ROUTES.AUTH.LOGIN} element={<LoginPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
