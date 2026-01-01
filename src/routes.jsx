import App from "./App";
import Home from "./components/Home/Home";
import PostDetails from "./components/PostDetails/PostDetails";
import Login from "./components/Login/Login";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts/:id", element: <PostDetails /> },
      { path: "login", element: <Login /> },
    ],
  },
];

export default routes;
