import App from "./App";
import Home from "./components/Home/Home";
import PostDetails from "./components/PostDetails/PostDetails";

const routes = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts/:id", element: <PostDetails /> },
    ],
  },
];

export default routes;
