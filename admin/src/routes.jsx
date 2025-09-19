import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import App from "./App";
import Home from "./pages/home/Home";
import Users from "./pages/Users/Users";
import Orders from "./pages/Orders/Orders";
import OrderPage from "./pages/Orders/OrderPage";
import Login from "./pages/login/Login";
import NotFoundPage from "./pages/NotFoundPage/NotFoundPage";
import UpdateUser from "./pages/Users/UpdateUser";
import User from "./pages/Users/User";

const routes = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
      <Route path="*" element={<NotFoundPage />} />
      <Route path="/users" element={<Users />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/order/:orderId" element={<OrderPage />} />
      <Route path="/users/user/:id" element={<User />} />
      <Route path="/users/edit/:userId" element={<UpdateUser />} />
      <Route path="/login" element={<Login />} />
    </Route>
  )
);

export default routes;
