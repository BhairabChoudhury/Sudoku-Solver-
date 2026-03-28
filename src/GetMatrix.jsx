
  import Inbox
   from "./Inbox";
export const  getMatrix = (cells,size) => {
    let matrix = [];// so it behave like array 
    for (let r = 0; r < size; r++) {
      matrix.push(cells.slice(r * size, (r + 1) * size));// slice concept store 9 element in each row 
    }  
    return matrix;
  };