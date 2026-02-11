import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import AuthLayout from "../Components/AuthLayout/AuthLayout";
import Login from "../Pages/Authentication/Login/Login";
import Signup from "../Pages/Authentication/Signup/Signup";
import BeARider from "../Pages/BeARider/BeARider";
import PrivateRoute from "./PrivateRoute/PrivateRoute";
import SendParcel from "../Pages/SendParcel/SendParcel";
import DashboardLayout from "../Layouts/Dashboard/DashboardLayout";
import MyParcel from "../Pages/Dashboards/MyParcels/MyParcel";
import Payment from "../Layouts/Dashboard/Payment/Payment";
import PaymentSuccess from "../Layouts/Dashboard/Payment/PaymentSuccess";
import PaymentCancel from "../Layouts/Dashboard/Payment/PaymentCancel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    children:[
        {
            index:true,
            Component:Home
        },{
          path:'/coverage',
          element:<Coverage></Coverage>,
          loader:()=>fetch('/warehouses.json').then(res=>res.json())
       
        },{
          path:'/beARider',
          element:<PrivateRoute>
            <BeARider></BeARider>
          </PrivateRoute>
        },{
          path:'/sendParcel',
          element:<PrivateRoute>
            <SendParcel></SendParcel>
          </PrivateRoute>,
          loader:()=>fetch('/warehouses.json').then(res=>res.json())

        }
    ]
  },{
    path:'/auth',
    Component:AuthLayout,
    children:[
      {
        path:'/auth/login',
        element:<Login></Login>

      },{
        path:'/auth/registration',
        element:<Signup></Signup>
      }
    ]
  },{
    path:'/dashboard',
    element:<PrivateRoute>
      <DashboardLayout></DashboardLayout>
    </PrivateRoute>,
    children:[
      {
        path:'my-parcels',
        element:<MyParcel></MyParcel>
      },{
        path:'payment/:parcelId',
        element:<Payment></Payment>
      },{
        path:'payment-success',
        element:<PaymentSuccess></PaymentSuccess>
      },{
        path:'payment-canceled',
        element:<PaymentCancel></PaymentCancel>
      }
    ]
  }
]);