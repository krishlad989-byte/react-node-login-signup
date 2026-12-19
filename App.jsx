import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Login/Login";
import Signup from "./Login/Signup";
import Dashboard from "./Login/Dashboard";

const router = createBrowserRouter([
  { path: "/", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/dashboard",element: <Dashboard/>},
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;