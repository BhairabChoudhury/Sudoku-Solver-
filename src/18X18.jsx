
import { useState } from 'react';  
import './App.css';
import { getMatrix } from './GetMatrix';
import { isValidSudoku } from './Check';
import { solveSudoku } from './Solve';

function Sudoku18() {
  const size = 18;
  const [cells, setCells] = useState(Array(size * size).fill("")); // each cell " " initialized 
  const [statusmsg,setStatusmsg] =useState("");// for text for valid or not 
   const [statusColor,setStatusColor]=useState("");

  // Step 2: handle input change
  const handleChange = (i, value) => {
    if (!/^[1-9]?$/.test(value)) return; // only allow 1-9 or empty
    const newCells = [...cells];//
    newCells[i] = value; // set the each value 
    setCells(newCells);
  };

     // Reset input matrix
     const Reset= ()=>{ 
           const newcell=[...cells];// first store array in newcell then 
         for(let i=0;i<size*size;i++ ){
           newcell[i]="";// store empthy value 
           setCells(newcell);
         }
     }

  // convert 2D matrix -> 1D flat array
  const flattenMatrix = (matrix) => {
    return matrix.flat();
  }

   const  Valid=()=>{
          setStatusmsg("Valid Sudoku Input");
          setStatusColor("green");
   }
    
  const Invalid = () => {
    setStatusmsg(" Invalid Sudoku Input");
    setStatusColor("red");
    
  };

// Delete Message 
   const DeleteMessage=()=>{
      setStatusmsg("");  
       
   }

  return (
    <div className="w-screen h-screen overflow-y-auto bg-blue-200 flex flex-col items-center">
      {/* Heading */}
      <h1 className="text-center text-3xl text-red-600 mt-6">Input Grid</h1>

      {/* Sudoku Grid */}
      <div className="flex justify-center items-center flex-0.5">
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${size}, 40px)` }} // each cell 40px
        >
          {Array.from({ length: size * size }).map((_, i) => (
            <input
              key={i}
              type="text"
              value={cells[i]}// import line  . by useState we change input gride value 
              onChange={(e) => handleChange(i, e.target.value)} // take input value 
              maxLength="1" // max value < 10
              className="w-10 h-10 text-center border border-gray-400 focus:outline"
            />
          ))}
        </div>
      </div>

      <div className='mt-5'>
        {/* Check validity button */}
          <button
          className="ml-3 px-4 py-2 bg-green-500 text-white rounded 
                     hover:bg-green-600 hover:scale-105 transition-transform duration-200"
          onClick={() => {
            const matrix = getMatrix(cells,size); // set the matrix 
            const valid = isValidSudoku(matrix); // use return value from Check.jsx
            valid ? Valid() : Invalid();
          }}
        >
          Check validity
        </button>

        {/* Solve button */}
        <button  
          className="ml-3 px-4 py-2 bg-blue-500 text-white rounded 
                     hover:bg-blue-600 hover:scale-105 transition-transform duration-200"
          onClick={() => {
            const matrix = getMatrix(cells,size); // set the matrix 
            const solved = solveSudoku(matrix);// solve the sudoku
            console.log(solved);
            setCells(flattenMatrix(solved)); // update grid with solution means it hepl to show  solved input 
          }}
        >  
          Solve
        </button>
        {/* Reset Button */ }
         <button  
          className="ml-3 px-4 py-2 bg-blue-500 text-white rounded 
                     hover:bg-blue-600 hover:scale-105 transition-transform duration-200"
          onClick={() =>{
             Reset()
              DeleteMessage();   
            }}
        >  
          Reset Input 
        </button>
      </div>
      <p  id='text'  style={{color:statusColor}} className='mt-4 text-2xl'>{ statusmsg}</p>
    </div>
  )
}

export default Sudoku18;


//setCells(flattenMatrix(solved));
//React automatically updates all <input> values because each input’s value={cells[i]}.
//You don’t need to manually set each input; setCells handles it.

