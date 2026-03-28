import { getMatrix } from './GetMatrix';
 import { isValidSudoku } from './Check';
import Inbox from "./Inbox"; 
import sudoku12 from './12X12';
import sudoku16 from './16X16';
import sudoku18 from './18X18';
import sudoku6 from './6X6';
// export function solveSudoku(matrix) {
//   let size = matrix.length; // e.g. 9, 12, 16, 18
//   let board = matrix.map(row => [...row]); // deep copy

//   // Determine block dimensions
//   let blockRows, blockCols;
//   if (size === 9) {
//     blockRows = 3; blockCols = 3;
//   } else if (size === 12) {
//     blockRows = 3; blockCols = 4;
//   } else if (size === 16) {
//     blockRows = 4; blockCols = 4;
//   } else if (size === 18) {
//     blockRows = 3; blockCols = 6;
//   } else {
//     throw new Error("Unsupported Sudoku size: " + size);
//   }

//   // Validation function
//   function isValid(r, c, val) {
//     // Row + Col check
//     for (let i = 0; i < size; i++) {
//       if (board[r][i] === val) return false;
//       if (board[i][c] === val) return false;
//     }

//     // Block check
//     let startRow = Math.floor(r / blockRows) * blockRows;
//     let startCol = Math.floor(c / blockCols) * blockCols;
//     for (let i = 0; i < blockRows; i++) {
//       for (let j = 0; j < blockCols; j++) {
//         if (board[startRow + i][startCol + j] === val) return false;
//       }
//     }

//     return true;
//   }

//   // Backtracking solver
//   function backtrack() {
//     for (let r = 0; r < size; r++) {
//       for (let c = 0; c < size; c++) {
//         if (board[r][c] === "") {
//           for (let d = 1; d <= size; d++) {
//             let val = String(d); // always use numbers
//             if (isValid(r, c, val)) {
//               board[r][c] = val;
//               if (backtrack()) return true;
//               board[r][c] = ""; // backtrack
//             }
//           }
//           return false; // no valid number found
//         }
//       }
//     }
//     return true; // solved
//   }

//   backtrack();
//   return board; // solved copy
// }
export function solveSudoku(matrix) {
  let size = matrix.length; // e.g. 6, 9, 12, 16
  let board = matrix.map(row => [...row]);

  // figure out block rows × block cols
  let blockRows, blockCols;

  if (size === 6) { blockRows = 2; blockCols = 3; }     // 6x6 sudoku → 2×3 blocks
  else if (size === 9) { blockRows = 3; blockCols = 3; }
  else if (size === 12) { blockRows = 3; blockCols = 4; }
  else if (size === 16) { blockRows = 4; blockCols = 4; }
  else if (size === 18) { blockRows = 3; blockCols = 6; }
  else throw new Error("Unsupported size");

  function isValid(r, c, val) {
    for (let i = 0; i < size; i++) {
      if (board[r][i] === val) return false;   // row
      if (board[i][c] === val) return false;   // col
    }

    let startRow = Math.floor(r / blockRows) * blockRows;
    let startCol = Math.floor(c / blockCols) * blockCols;

    for (let i = 0; i < blockRows; i++) {
      for (let j = 0; j < blockCols; j++) {
        if (board[startRow + i][startCol + j] === val) return false;
      }
    }
    return true;
  }

  function backtrack() {
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (board[r][c] === "") {
          for (let d = 1; d <= size; d++) {
            let val = String(d);
            if (isValid(r, c, val)) {
              board[r][c] = val;
              if (backtrack()) return true;
              board[r][c] = "";
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  backtrack();
  return board;
}
