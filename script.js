const rolls_container = document.getElementsByClassName("rolls")[0];
function rollDice() {
    let roll = Math.round(Math.random() * 6) + 1;
    const result = document.createElement("div");
    const remove_btn = document.createElement("button");
    const title = document.createElement("h2");
    const clear_btn = document.createElement("button");
    rolls_container.appendChild(result);
    title.textContent = "roll:" + roll;
    remove_btn.textContent = "X";
    result.appendChild(title);
    result.appendChild(remove_btn);
    result.style.display = "flex";
    result.style.justifyContent = "space-between"
    result.style.width = "300px";
    result.style.backgroundColor = "white";
    result.style.borderRadius = "10px"
    result.style.margin = "10px";
    remove_btn.style.width = "20px";
    remove_btn.style.height = "20px";
    remove_btn.style.textAlign = "center";
    remove_btn.style.margin = "auto 10px";
    remove_btn.style.backgroundColor = "red";
    remove_btn.style.border = "none";
    remove_btn.style.color = "white";
    remove_btn.style.borderRadius = "5px";
    remove_btn.addEventListener("click", function() {
        result.remove();
    });
}