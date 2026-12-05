import { createBrowserRouter } from "react-router";
import Register from "./features/auth/pages/register.jsx";
import Login from "./features/auth/pages/login.jsx";
import Protected from './features/auth/components/protected.jsx'
import Home from './features/interview/pages/Home.jsx'
import Interview from './features/interview/pages/Interview.jsx'



export const router = createBrowserRouter([

  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <Protected> <Home/> </Protected>,
  },
  {
    path: "/interview/:interviewId",
    element: <Protected> <Interview/> </Protected>,
  }

]);