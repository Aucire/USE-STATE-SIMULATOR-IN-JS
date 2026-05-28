
        // REACTS USE-STATE SIMULATOR


//An array that holds all state values for every useState call.
const states = [];

// This tracks the useState call we're currently on.
let cursor = 0;

//USESTATE FUNCTION
function useState(initialValue) {

  //The current cursor position for this state position.
  const index = cursor;

  //sets the initial value the FIRST time this state is created.
  if (states[index] === undefined) {
    states[index] = initialValue;
  }

  // setState updates the value at this state's specific slot
  function setState(newValue) {
    states[index] = newValue; 
    render();// re-render the component with new state
  }

  //gives next useState call a fresh slot
  cursor++;

  //Return current value and setstate function
  return [states[index], setState];
}


// This simulates a functional component
function Counter() {
  const [count, setCount] = useState(0);       
  const [name, setName]   = useState("JAMES")

  console.log(`Name: ${name} | Count: ${count}`)

  return { count, name, setCount, setName };
}

//RENDER FUNCTION
function render() {
  cursor = 0;   //resets cursor before every render
  Counter();
}


const component = Counter(); 
// RE-RENDERS
component.setCount(10);       
component.setCount(250);      
component.setName("OSIRE");  