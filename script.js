// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let message =
    document.getElementById("message").value;

    if(
        name === "" ||
        email === "" ||
        message === ""
    ){

        alert(
            "Please fill all fields."
        );

        return;
    }

    if(
        !email.includes("@")
    ){

        alert(
            "Please enter a valid email."
        );

        return;
    }

    alert(
        "Message Sent Successfully 🚀"
    );

    document
    .getElementById("contactForm")
    .reset();

});


// Add Task

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let taskText =
    taskInput.value.trim();

    if(taskText === ""){

        alert(
            "Please enter a task."
        );

        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML = `

        <span>${taskText}</span>

        <button onclick="removeTask(this)">
            Remove
        </button>

    `;

    document
    .getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";
}


// Remove Task

function removeTask(button){

    button.parentElement.remove();

}