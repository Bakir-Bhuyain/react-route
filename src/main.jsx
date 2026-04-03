import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './component/Root/Root.jsx';
import Home from './component/Home/Home.jsx';
import Mobiles from './component/mobiles/Mobiles.jsx';
import Laptops from './component/laptops/Laptops.jsx';
import Header from './component/header/Header.jsx';
import About from './component/about/About.jsx';

const router = createBrowserRouter([

  {
    path: "/",
    Component: Root,
    children: [
      {index:true, Component:Home},
      {path:"header", Component:Header}, 
      {path:"mobiles", Component:Mobiles},
      {path:"laptops", Component:Laptops},
      {path:"about", Component:About},
    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
