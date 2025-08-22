let login = document.querySelector('#login')
let loginpass = document.querySelector('#password')
let pad = document.querySelector('#one')

let correctLogin = "abdulaziz";
let correctPass = "123456";

function eye() {
  let pass = document.getElementById("password");
  if (pass.type === "password") {
    pass.type = "text";
  } else {
    pass.type = "password";
  }
}

function checkLogin() {
  let login = document.getElementById("login").value;
  let password = document.getElementById("password").value;

  if (login === correctLogin && password === correctPass) {
    alert("✅ Siz to‘g‘ri parol kiritdingiz!");
      location.href = './pop.html' 
  } else {
    alert("❌ Login yoki parol noto‘g‘ri!");
  }

}