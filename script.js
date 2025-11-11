document.getElementById("trialForm").addEventListener("submit", function(event) {
  event.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    alert("Please fill out all fields.");
  } else {
    alert("Thank you " + name + "! Your trial registration has been submitted.");
  }
});