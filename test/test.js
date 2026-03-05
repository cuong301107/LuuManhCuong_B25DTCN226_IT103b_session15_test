let inputEmail = document.querySelector("#email");
let inputPassword = document.querySelector("#password");
let submit = document.querySelector("#submit");

submit.addEventListener("click", (event) => {
  event.preventDefault();
  let biTen = {
    email: inputEmail.value,
    password: inputPassword.value,
  };
  console.log(biTen);
});
