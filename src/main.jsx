import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './component/Root/Root.jsx';
import Home from './component/Home/Home.jsx';
import Mobiles from './component/mobiles/Mobiles.jsx';
import Laptops from './component/laptops/Laptops.jsx';
import Header from './component/header/Header.jsx';
import About from './component/about/About.jsx';
import Users from './component/Users/Users.jsx';
import Users2 from './users2/Users2.jsx';
import UsersDetails from './component/usersDetails/UsersDetails.jsx';
import Posts from './component/Posts/Posts.jsx';
import PostDetails from './component/PostDetails/PostDetails.jsx';


const users2Promise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());


const router = createBrowserRouter([

  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "header", Component: Header },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: Laptops },
      { path: "about", Component: About },
      {
        path: "users",
        loader: () =>
          fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users,
      },
      {
        path: "users2",
        element: <Suspense fallback={<span>Loading...</span>}>
          <Users2 users2Promise={users2Promise}></Users2>
        </Suspense>
      },
      {
        path: 'user/:usersDetails',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.usersDetails}`),
        Component: UsersDetails,
      },
      {
        path: 'posts',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts,
      },
      {
        path: 'postDetails/:postId',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDetails,
      }
    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
