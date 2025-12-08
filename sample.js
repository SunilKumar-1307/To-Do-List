function Addlist(){
    const input = document.getElementById("t1");
    const tasktext = input.value.trim();

    if (tasktext == "") {
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");
    li.textContent = tasktext;

    const action = document.createElement("div");
                
    const delbtn = document.createElement("button");
    delbtn.textContent = "Delete";
    delbtn.onclick = function() {
        li.remove();
    };

    action.appendChild(delbtn);
    li.appendChild(action);

    document.getElementById("u1").prepend(li);

    input.value = "";
}