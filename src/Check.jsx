import { useState,useEffect } from "react";
import Inbox from "./Inbox";
import { getMatrix } from "./GetMatrix";

export function isValidSudoku(matrix) {// custom Hook create 
  const rows = Array.from({ length: 9 }, () => new Set());
  const cols = Array.from({ length: 9 }, () => new Set());
  const blocks = Array.from({ length: 9 }, () => new Set());

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      let val = matrix[r][c];
      if (val === "") continue; // 👈 only empty string treated as blank

      const b = Math.floor(r / 3) * 3 + Math.floor(c / 3); 

      if (rows[r].has(val) || cols[c].has(val) || blocks[b].has(val)) {
        return false; // duplicate found
      }
      
      rows[r].add(val);
      cols[c].add(val);
      blocks[b].add(val);
    }
  }
  return true;
}


  