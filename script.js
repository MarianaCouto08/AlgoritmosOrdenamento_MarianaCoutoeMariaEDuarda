
const numberInput = document.getElementById('numberInput');
const bubbleSortBtn = document.getElementById('bubbleSortBtn');
const selectionSortBtn = document.getElementById('selectionSortBtn');
const insertionSortBtn = document.getElementById('insertionSortBtn');
const mergeSortBtn = document.getElementById('mergeSortBtn');
const originalList = document.getElementById('originalList');
const sortedList = document.getElementById('sortedList');


function parseInput(input) {
    return input.split(',').map(num => parseInt(num.trim())).filter(num => !isNaN(num));
}


function bubbleSort(arr) {
    const array = [...arr];
    const n = array.length;
    const steps = [];
    
    steps.push([...array], "Início");
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          
            const stepState = [...array].map((val, idx) => ({
                value: val,
                highlight: idx === j || idx === j + 1
            }));
            steps.push(stepState, `Comparando ${array[j]} e ${array[j+1]}`);
            
            if (array[j] > array[j + 1]) {
               
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                
                
                const swapState = [...array].map((val, idx) => ({
                    value: val,
                    highlight: idx === j || idx === j + 1,
                    swapped: true
                }));
                steps.push(swapState, `Trocou ${array[j+1]} e ${array[j]}`);
            }
        }
        
        
        const sortedState = [...array].map((val, idx) => ({
            value: val,
            sorted: idx >= n - i - 1
        }));
        steps.push(sortedState, `Elemento ${array[n-i-1]} na posição final`);
    }
    
    steps.push([...array], "Ordenação completa!");
    return { sortedArray: array, steps };
}


function selectionSort(arr) {
    const array = [...arr];
    const n = array.length;
    const steps = [];
    
    steps.push([...array], "Início");
    
    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        
     
        const minState = [...array].map((val, idx) => ({
            value: val,
            highlight: idx === i,
            minCandidate: idx === i
        }));
        steps.push(minState, `Procurando mínimo a partir da posição ${i}`);
        
        for (let j = i + 1; j < n; j++) {
         
            const compareState = [...array].map((val, idx) => ({
                value: val,
                highlight: idx === minIndex || idx === j,
                minCandidate: idx === minIndex
            }));
            steps.push(compareState, `Comparando ${array[minIndex]} com ${array[j]}`);
            
            if (array[j] < array[minIndex]) {
                minIndex = j;
             
                const newMinState = [...array].map((val, idx) => ({
                    value: val,
                    highlight: idx === minIndex,
                    minCandidate: idx === minIndex
                }));
                steps.push(newMinState, `Novo mínimo encontrado: ${array[minIndex]}`);
            }
        }
        
        if (minIndex !== i) {
            
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
            
           
            const swapState = [...array].map((val, idx) => ({
                value: val,
                highlight: idx === i || idx === minIndex,
                swapped: true
            }));
            steps.push(swapState, `Trocou ${array[minIndex]} e ${array[i]}`);
        }
        
       
        const sortedState = [...array].map((val, idx) => ({
            value: val,
            sorted: idx <= i
        }));
        steps.push(sortedState, `Elemento ${array[i]} na posição final`);
    }
    
    steps.push([...array], "Ordenação completa!");
    return { sortedArray: array, steps };
}


function insertionSort(arr) {
    const array = [...arr];
    const n = array.length;
    const steps = [];
    
    steps.push([...array], "Início");
    
    for (let i = 1; i < n; i++) {
        let key = array[i];
        let j = i - 1;
        
        
        const keyState = [...array].map((val, idx) => ({
            value: val,
            highlight: idx === i,
            key: idx === i
        }));
        steps.push(keyState, `Inserindo elemento ${key} na posição correta`);
        
        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            
           
            const shiftState = [...array].map((val, idx) => ({
                value: val,
                highlight: idx === j || idx === j + 1,
                shifting: true
            }));
            steps.push(shiftState, `Deslocando ${array[j]} para direita`);
            
            j--;
        }
        
        array[j + 1] = key;
        
      
        const insertState = [...array].map((val, idx) => ({
            value: val,
            highlight: idx === j + 1,
            inserted: true
        }));
        steps.push(insertState, `Elemento ${key} inserido na posição ${j + 1}`);
    }
    
    steps.push([...array], "Ordenação completa!");
    return { sortedArray: array, steps };
}


function mergeSort(arr, depth = 0, steps = []) {
    if (arr.length <= 1) {
        steps.push({
            array: [...arr],
            depth,
            action: `Array de tamanho 1: [${arr}] - já ordenado`
        });
        return { sortedArray: arr, steps };
    }
    
    const middle = Math.floor(arr.length / 2);
    const left = arr.slice(0, middle);
    const right = arr.slice(middle);
    
    steps.push({
        array: [...arr],
        depth,
        action: `Dividindo: [${left}] | [${right}]`
    });
    
    const leftResult = mergeSort(left, depth + 1, steps);
    const rightResult = mergeSort(right, depth + 1, steps);
    
    const merged = merge(leftResult.sortedArray, rightResult.sortedArray, depth, steps);
    
    steps.push({
        array: [...merged.sortedArray],
        depth,
        action: `Mesclado: [${merged.sortedArray}]`
    });
    
    return merged;
}

function merge(left, right, depth, steps) {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    steps.push({
        left: [...left],
        right: [...right],
        depth,
        action: `Mesclando: [${left}] + [${right}]`
    });
    
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
            result.push(left[leftIndex]);
            steps.push({
                left: [...left],
                right: [...right],
                result: [...result],
                depth,
                action: `Pegando ${left[leftIndex]} da esquerda`
            });
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            steps.push({
                left: [...left],
                right: [...right],
                result: [...result],
                depth,
                action: `Pegando ${right[rightIndex]} da direita`
            });
            rightIndex++;
        }
    }
    
    const finalResult = result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
    
    steps.push({
        result: [...finalResult],
        depth,
        action: `Resultado da mesclagem: [${finalResult}]`
    });
    
    return { sortedArray: finalResult, steps };
}

function displayResults(originalArray, result, algorithm) {
    originalList.textContent = originalArray.join(', ');
    
    let displayHTML = `<div class="algorithm-name">${algorithm}</div>`;
    displayHTML += `<div class="final-result">Array ordenado: [${result.sortedArray.join(', ')}]</div>`;
    
    if (algorithm !== 'Merge Sort') {
       
        displayHTML += `<div class="steps-container">`;
        result.steps.forEach((step, index) => {
            if (index % 2 === 0) {
                const state = step;
                const description = result.steps[index + 1];
                
                displayHTML += `<div class="step">`;
                displayHTML += `<div class="array-state">`;
                
                if (Array.isArray(state) && state[0] && typeof state[0] === 'object') {
                    
                    state.forEach(item => {
                        let classNames = 'array-element';
                        if (item.highlight) classNames += ' highlight';
                        if (item.sorted) classNames += ' sorted';
                        if (item.swapped) classNames += ' swapped';
                        if (item.key) classNames += ' key';
                        if (item.minCandidate) classNames += ' min-candidate';
                        if (item.shifting) classNames += ' shifting';
                        if (item.inserted) classNames += ' inserted';
                        
                        displayHTML += `<span class="${classNames}">${item.value}</span>`;
                    });
                } else {
                    
                    state.forEach(item => {
                        displayHTML += `<span class="array-element">${item}</span>`;
                    });
                }
                
                displayHTML += `</div>`;
                displayHTML += `<div class="step-description">${description}</div>`;
                displayHTML += `</div>`;
            }
        });
        displayHTML += `</div>`;
    } else {
       
        displayHTML += `<div class="steps-container">`;
        result.steps.forEach(step => {
            displayHTML += `<div class="step" style="margin-left: ${step.depth * 20}px">`;
            if (step.left && step.right) {
                displayHTML += `<div class="merge-state">`;
                displayHTML += `Esquerda: [${step.left}] | Direita: [${step.right}]`;
                if (step.result) {
                    displayHTML += ` → Resultado: [${step.result}]`;
                }
                displayHTML += `</div>`;
            } else {
                displayHTML += `<div class="array-state">[${step.array}]</div>`;
            }
            displayHTML += `<div class="step-description">${step.action}</div>`;
            displayHTML += `</div>`;
        });
        displayHTML += `</div>`;
    }
    
    sortedList.innerHTML = displayHTML;
}

// Event Listeners
bubbleSortBtn.addEventListener('click', () => {
    const inputArray = parseInput(numberInput.value);
    if (inputArray.length === 0) {
        alert('Por favor, digite uma sequência válida de números.');
        return;
    }
    
    const result = bubbleSort(inputArray);
    displayResults(inputArray, result, 'Bubble Sort');
});

selectionSortBtn.addEventListener('click', () => {
    const inputArray = parseInput(numberInput.value);
    if (inputArray.length === 0) {
        alert('Por favor, digite uma sequência válida de números.');
        return;
    }
    
    const result = selectionSort(inputArray);
    displayResults(inputArray, result, 'Selection Sort');
});

insertionSortBtn.addEventListener('click', () => {
    const inputArray = parseInput(numberInput.value);
    if (inputArray.length === 0) {
        alert('Por favor, digite uma sequência válida de números.');
        return;
    }
    
    const result = insertionSort(inputArray);
    displayResults(inputArray, result, 'Insertion Sort');
});

mergeSortBtn.addEventListener('click', () => {
    const inputArray = parseInput(numberInput.value);
    if (inputArray.length === 0) {
        alert('Por favor, digite uma sequência válida de números.');
        return;
    }
    
    const result = mergeSort(inputArray);
    displayResults(inputArray, result, 'Merge Sort');
});

// Exemplo inicial
numberInput.value = "5,3,8,1";
const initialArray = parseInput(numberInput.value);
originalList.textContent = initialArray.join(', ');