function calculateWater() {
  const input = document.getElementById("blocks").value;
  const heights = input.split(",").map(num => parseInt(num.trim(), 10));

  if (heights.some(isNaN)) {
    alert("Please enter valid numbers separated by commas!");
    return;
  }

  const totalWater = trapWater(heights);

  document.getElementById("result").innerText = 
    `Total Water Stored: ${totalWater} units`;

  drawVisualization(heights);
}

function trapWater(heights) {
  let left = 0, right = heights.length - 1;
  let leftMax = 0, rightMax = 0;
  let water = 0;

  while (left < right) {
    if (heights[left] < heights[right]) {
      if (heights[left] >= leftMax) {
        leftMax = heights[left];
      } else {
        water += leftMax - heights[left];
      }
      left++;
    } else {
      if (heights[right] >= rightMax) {
        rightMax = heights[right];
      } else {
        water += rightMax - heights[right];
      }
      right--;
    }
  }
  return water;
}

function drawVisualization(heights) {
  const container = document.getElementById("visual");
  container.innerHTML = ""; // clear previous

  const n = heights.length;
  const maxHeight = Math.max(...heights);

  // Step 1: Compute water trapped at each index
  let leftMax = Array(n).fill(0);
  let rightMax = Array(n).fill(0);

  leftMax[0] = heights[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
  }

  rightMax[n - 1] = heights[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
  }

  const water = [];
  for (let i = 0; i < n; i++) {
    water[i] = Math.max(0, Math.min(leftMax[i], rightMax[i]) - heights[i]);
  }

  // Step 2: Build a table grid
  const table = document.createElement("table");
  table.style.borderCollapse = "collapse";
  table.style.margin = "20px auto";

  for (let row = maxHeight; row > 0; row--) {
    const tr = document.createElement("tr");

    for (let col = 0; col < n; col++) {
      const td = document.createElement("td");
      td.style.width = "30px";
      td.style.height = "30px";
      td.style.border = "1px solid #999";

      // Check if this row is inside a block
      if (heights[col] >= row) {
        td.style.background = "yellow"; // block
      } 
      // Otherwise, check if it's inside trapped water
      else if (heights[col] + water[col] >= row) {
        td.style.background = "blue"; // water
      }

      tr.appendChild(td);
    }

    table.appendChild(tr);
  }

  container.appendChild(table);
}
