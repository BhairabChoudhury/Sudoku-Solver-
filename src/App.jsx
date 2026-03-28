// it for outlet 
import { useState } from 'react';
import './App.css';
import Inbox from './Inbox';
import DesktopHamburger from './HamburgerMenu.jsx';
import sudoku6 from './6X6.jsx';
import sudoku12 from './12X12.jsx';
import sudoku16 from './16X16.jsx';
import sudoku18 from './18X18.jsx';
import { Outlet } from 'react-router-dom';
function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-white h-screen w-screen">
      <h1 className="text-3xl rounded-lg bg-red-500 font-bold text-center mt-2">
        Sudoku Solver
      </h1>

      {/* Hamburger menu on desktop */}
      <DesktopHamburger />

      {/* Your Sudoku Inbox */}
       <Outlet/>
    </div>
  );
}

export default App;
