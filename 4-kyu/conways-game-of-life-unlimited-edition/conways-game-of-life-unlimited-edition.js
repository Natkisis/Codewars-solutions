        bottom = i;
      }
    }
​
    if (top === -1) return [];
​
​
    for (let j = 0; j < cols; j++) {
      let hasOneInCol = false;
​
      for (let i = 0; i < rows; i++) {
        if (grid[i][j] === 1) {
          hasOneInCol = true;
          break;
        }
      }
​
      if (hasOneInCol) {
        if (left === -1) left = j;
        right = j;
      }
    }
​
​
    const trimed = [];
    for (let i = top; i <= bottom; i++) {
      let newRow = grid[i].slice(left, right + 1);
      trimed.push(newRow);
    }
    return trimed;
  }