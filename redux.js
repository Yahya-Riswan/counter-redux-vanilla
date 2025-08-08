import { createStore } from "https://cdn.jsdelivr.net/npm/redux@4.2.1/es/redux.mjs";

// Initial state
const initialState = {
    value: 0
};

// Reducer function
function counterReducer(prevState = initialState, action) {
    switch (action.type) {
        case "Increment":
            return {
                ...prevState,
                value: prevState.value + 1
            };
        case "Decrement":
            return {
                ...prevState,
                value: prevState.value - 1
            };
        default:
            return prevState;
    }
}

// Create store
const store = createStore(counterReducer);

// Get initial state
const state = store.getState();

// Subscribe to store changes (update UI whenever state changes)
store.subscribe(() => {
    document.getElementById("Value").innerText = store.getState().value;
});

// Initial UI update
document.getElementById("Value").innerText = state.value;

// Increment button click handler
document.getElementById("add").addEventListener('click', () => {
    console.log("INC");
    store.dispatch({
        type: "Increment",
    });
});

// Decrement button click handler
document.getElementById("sub").addEventListener('click', () => {
    console.log("DEC");
    store.dispatch({
        type: "Decrement",
    });
});

console.log(state);
