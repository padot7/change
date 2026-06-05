// Elements references
const lengthInputs = {
  inch: document.getElementById('input-inch'),
  foot: document.getElementById('input-foot'),
  cm: document.getElementById('input-cm'),
  mm: document.getElementById('input-mm')
};

const weightInputs = {
  g: document.getElementById('input-g'),
  kg: document.getElementById('input-kg'),
  lb: document.getElementById('input-lb'),
  oz: document.getElementById('input-oz')
};

// Formats number to eliminate floating point issues (up to 8 decimal places, removing trailing zeros)
function formatNumber(num) {
  if (num === 0) return '0';
  let str = num.toFixed(8);
  if (str.indexOf('.') !== -1) {
    str = str.replace(/\.?0+$/, ''); // Trim trailing zeros and unnecessary decimal points
  }
  return str;
}

// Length Conversion logic (Base unit: mm)
function updateLength(sourceId) {
  const sourceInput = document.getElementById(sourceId);
  const val = parseFloat(sourceInput.value);
  
  if (isNaN(val) || sourceInput.value === '') {
    // Clear all other inputs if the source is cleared
    Object.keys(lengthInputs).forEach(key => {
      if (lengthInputs[key].id !== sourceId) {
        lengthInputs[key].value = '';
      }
    });
    return;
  }
  
  // Convert source value to millimeters (mm)
  let mmValue = 0;
  if (sourceId === 'input-mm') {
    mmValue = val;
  } else if (sourceId === 'input-cm') {
    mmValue = val * 10;
  } else if (sourceId === 'input-inch') {
    mmValue = val * 25.4;
  } else if (sourceId === 'input-foot') {
    mmValue = val * 304.8;
  }
  
  // Calculate and update all other length fields
  Object.keys(lengthInputs).forEach(key => {
    const input = lengthInputs[key];
    if (input.id !== sourceId) {
      let converted = 0;
      if (input.id === 'input-mm') {
        converted = mmValue;
      } else if (input.id === 'input-cm') {
        converted = mmValue / 10;
      } else if (input.id === 'input-inch') {
        converted = mmValue / 25.4;
      } else if (input.id === 'input-foot') {
        converted = mmValue / 304.8;
      }
      input.value = formatNumber(converted);
    }
  });
}

// Weight Conversion logic (Base unit: g)
function updateWeight(sourceId) {
  const sourceInput = document.getElementById(sourceId);
  const val = parseFloat(sourceInput.value);
  
  if (isNaN(val) || sourceInput.value === '') {
    // Clear all other inputs if the source is cleared
    Object.keys(weightInputs).forEach(key => {
      if (weightInputs[key].id !== sourceId) {
        weightInputs[key].value = '';
      }
    });
    return;
  }
  
  // Convert source value to grams (g)
  let gValue = 0;
  if (sourceId === 'input-g') {
    gValue = val;
  } else if (sourceId === 'input-kg') {
    gValue = val * 1000;
  } else if (sourceId === 'input-lb') {
    gValue = val * 453.59237;
  } else if (sourceId === 'input-oz') {
    gValue = val * 28.349523125;
  }
  
  // Calculate and update all other weight fields
  Object.keys(weightInputs).forEach(key => {
    const input = weightInputs[key];
    if (input.id !== sourceId) {
      let converted = 0;
      if (input.id === 'input-g') {
        converted = gValue;
      } else if (input.id === 'input-kg') {
        converted = gValue / 1000;
      } else if (input.id === 'input-lb') {
        converted = gValue / 453.59237;
      } else if (input.id === 'input-oz') {
        converted = gValue / 28.349523125;
      }
      input.value = formatNumber(converted);
    }
  });
}

// Switch between Length and Weight tabs
function switchTab(type) {
  const lengthBtn = document.getElementById('tab-length');
  const weightBtn = document.getElementById('tab-weight');
  const lengthCard = document.getElementById('card-length');
  const weightCard = document.getElementById('card-weight');
  
  if (type === 'length') {
    lengthBtn.classList.add('active');
    weightBtn.classList.remove('active');
    lengthCard.classList.add('active');
    weightCard.classList.remove('active');
  } else {
    weightBtn.classList.add('active');
    lengthBtn.classList.remove('active');
    weightCard.classList.add('active');
    lengthCard.classList.remove('active');
  }
}

// Copy value to clipboard with micro-interaction feedback
function copyValue(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input.value) return;
  
  navigator.clipboard.writeText(input.value).then(() => {
    const originalIcon = btn.innerHTML;
    // Switch to checkmark icon
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    `;
    btn.classList.add('copied');
    
    // Revert back after 1.5s
    setTimeout(() => {
      btn.innerHTML = originalIcon;
      btn.classList.remove('copied');
    }, 1500);
  }).catch(err => {
    console.error('复制失败:', err);
  });
}

// Bind event listeners to input elements
document.addEventListener('DOMContentLoaded', () => {
  // Bind Length inputs
  Object.keys(lengthInputs).forEach(key => {
    const input = lengthInputs[key];
    if (input) {
      input.addEventListener('input', () => updateLength(input.id));
    }
  });
  
  // Bind Weight inputs
  Object.keys(weightInputs).forEach(key => {
    const input = weightInputs[key];
    if (input) {
      input.addEventListener('input', () => updateWeight(input.id));
    }
  });
});
