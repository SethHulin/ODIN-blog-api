import App from "./App";
import Home from "./components/Home/Home";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts/:id", element: <div>Post Detail Placeholder</div> },
    ],
  },
];

export default routes;
