document.addEventListener("DOMContentLoaded",() => {
    const container1 = document.getElementById("container1");
    const container2 = document.getElementById("container2");
    const ratingBtns = document.querySelectorAll('.btn');
    const selectedOutput = document.getElementById('selection-output');
    const submit = document.getElementById("submit");

    let selectedrating = null;

    ratingBtns.forEach(button =>{
        button.addEventListener("click", () =>{
        const previouslySelected = document.querySelector(".btn.selected");

        if(previouslySelected && previouslySelected !== button) {
            previouslySelected.classList.remove("selected");

        }
        button.classList.toggle("selected");
         if(button.classList.contains("selected")) {
            selectedrating = button.textContent;
         }
         else{
            selectedrating = null;
         }
            
        });
    });

    submit.addEventListener('click', (e) => {
        e.preventDefault();

        if(selectedrating !== null) {
            selectedOutput.textContent = `You selected "${selectedrating} out of 5"`;
            container1.style.display = 'none';
            container2.style.display = "block";
        }else{
            alert("Please select a rating before submitting.")
        }
    });
});