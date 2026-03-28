// import React from 'react'
//  import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router-dom'
// import './index.css'
// import App from './App.jsx'
// import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from "react-router-dom";
// import Inbox from './Inbox';
// import DesktopHamburger from './HamburgerMenu.jsx';
// import udoku6 from './6X6.jsx';
// import sudoku12 from './12X12.jsx';
// import sudoku16 from './16X16.jsx';
// import sudoku18 from './18X18.jsx';
 
// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//     children: [
//       { index: true, element: <sudoku6 /> },
//       { path: "Inbox", element: <Inbox /> },
//       { path: "12x12", element: <sudoku12 /> },
//       { path: "16x16", element: <sudoku16 /> },
//       { path: "18x18", element: <sudoku18 /> },
//     ],
//   },
// ])

// createRoot(document.getElementById('root')).render(
  
//     <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>
  
// );

import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Inbox from './Inbox';
import DesktopHamburger from './HamburgerMenu.jsx';
import Sudoku6 from './6X6.jsx';   //  Capitalized
import Sudoku12 from './12X12.jsx'; //  Capitalized
import Sudoku16 from './16X16.jsx'; //  Capitalized
import Sudoku18 from './18X18.jsx'; //  Capitalized

const router = createBrowserRouter([// when some thinh routing first word write in Capital Letter 
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Sudoku6 /> },  // Capitalized
      { path: "Inbox", element: <Inbox /> },
      { path: "12x12", element: <Sudoku12 /> },
      { path: "16x16", element: <Sudoku16 /> },
      { path: "18x18", element: <Sudoku18 /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

