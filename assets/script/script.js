const taskInput = document.getElementById("submit");
const containerTask = document.querySelector("ul");
const taskDaSalvare = document.getElementById("testo");

taskInput.addEventListener("click", (event) => {
  if (taskDaSalvare.value === '') {
    alert("inserisci il task prima di inviare");
  } else {
    console.log(typeof taskDaSalvare.value);
    const taskDaFare = document.createElement("li");
    const tastoElimina = document.createElement("button");
    containerTask.appendChild(taskDaFare);
    taskDaFare.innerText = taskDaSalvare.value;
    taskDaSalvare.value = "";
    tastoElimina.innerText = "Elimina";
    taskDaFare.appendChild(tastoElimina);

    tastoElimina.addEventListener("click", function () {
      tastoElimina.parentNode.remove(tastoElimina);
    });
  }
});
