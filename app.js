// CRUD

// create
// read
// update
// delete

//get the input box and ol from the html

const input = document.querySelector("#input")
const ol = document.querySelector("#ol")


//this array will store all todo items
const allTodos = [] //empty array


function renderTodo(){   // // Function that displays the todos on the page

    ol.innerHTML= ""; // clear the list before re-adding items

    for(i = 0; i < allTodos.length; i++){
        // for all todos add a <li> with delete and edit button
        
        //we use innerHtml += to add a new li each time
        //backticks allow multi-time string and variables
        // ${allTodos[i]} inserts the todo text from the array
        // deleteTodo(${i}) and editTodo(${i}) send the index, so we know which item to edit/delete
        ol.innerHTML +=`
        <li>${allTodos[i]}
        <button onclick = "deleteTodo(${i})">Delete</button>            
        <button onclick = "editTodo(${i})">Edit</button>            
        
        </li>`
        
            }    
        
        
        }
        
        
//runs when user clicks "add"        
function addTodo(){
    allTodos.push(input.value);  // push the input value into the array 
    renderTodo(); // redisplay the updated value 
    input.value = ""; //clear the input field
}


// Deletes the specific todo using its index 

function deleteTodo(index){
    allTodos.splice(index , 1)
    console.log("Index deleted", index);
    renderTodo()
}


function editTodo(index){
    const updateVal = prompt("Enter updated value" , allTodos[index]);
    allTodos[index] = updateVal // replace the old value with the updated one 
    renderTodo() // update list display

}