
import ReactDOM from "react-dom/client"
import { App } from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Contact from "./componets/Contact";
import Home from "./componets/Home";
import CountryDetail from "./componets/CountryDetail";
import Error from "./componets/Error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    errorElement:<Error/>,
    children:
    [
      {
      path:'/',
      element:<Home/>
    },
    {
      path:'contact',
      element:<Contact/>
    },
    {
      path:'/:country',
      element:<CountryDetail/>
    }
  ]
  },
]);


const root=ReactDOM.createRoot(document.querySelector("#root"));

root.render(<RouterProvider router={router}/>)