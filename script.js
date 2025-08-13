let btn = document.getElementsByClassName("suggest");
for (let i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", function() {
    for (let j = 0; j < btn.length; j++) {
      btn[j].style.backgroundColor = "";
      btn[j].style.color = "white";
    }
    this.style.backgroundColor = "white";
    this.style.color = "black";
  });
}
