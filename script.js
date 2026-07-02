function myFunction() {
  var openn = document.getElementById("mynav");
  if (openn.className === "nav") {
    openn.className += " open";
  } else {
    openn.className = "nav";
  }
}