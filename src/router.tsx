import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginViews from "./views/LoginView";
import RegisterViews from "./views/RegisterView";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";
import LinkTreeViews from "./views/LinkTreeView";
import ProfileView from "./views/ProfileView";
import HandleViews from "./views/HandleViews";
import NotFoundView from "./views/NotFoundView";
import HomeViews from "./views/HomeViews";

export default function Router() {



  return (
    <BrowserRouter>
      <Routes>

        <Route element={<AuthLayout />}>
          <Route path="/auth/login" element={<LoginViews />} />
          <Route path="/auth/register" element={<RegisterViews />} />
        </Route>

        <Route path="/admin" element={<AppLayout />}>
          <Route index={true} element={<LinkTreeViews />} />
          <Route path="profile" element={<ProfileView />} />
        </Route>

        <Route path='/:handle' element={<AuthLayout />}>
          <Route index={true} element={<HandleViews />} />
        </Route>
   
         <Route  path='/' element={<HomeViews />} index={true} />


        <Route path='/404' element={<AuthLayout />}>
          <Route element={<NotFoundView />} index={true} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

