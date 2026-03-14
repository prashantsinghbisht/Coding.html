const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const messageBox = document.getElementById("message");
const signBtn = document.getElementById("openbtn");
const signCard = document.getElementById("card");
const closeBtn = document.getElementById("closeBtn");
const box1 = document.getElementById("box1");
const bigBox = document.getElementById("bigbox1");
const closeBtn2 = document.getElementById("closeBtn2");
const messageBox2 = document.getElementById("message2");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");

submitBtn.addEventListener("click", () => {
  const name = nameInput.value;
  const email = emailInput.value;
  const password = passwordInput.value
  const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  if (!name || !email || !password) {
    messageBox.textContent = "Please fill the form completely";
  } else if (name.length < 8) {
    messageBox.textContent = "Please write name atleast 8 characters"
  } else if (!emailPattern.test(emailInput.value)) {
    messageBox.textContent = "Invalid email format.";
  } else {
    messageBox.textContent = "Sign up completely";
    messageBox.style.color = "Green"
    messageBox2.textContent = `Details - Your name - ${name}, email - ${email}, and password - ${password}`
    messageBox2.style.color = "white"
  }
  messageBox.style.opacity = "1";

  setTimeout(() => {
    messageBox.style.transition = "opacity 0.5s ease";
    messageBox.style.opacity = "0";
  }, 3000);
  ;
  messageBox2.style.opacity = "1";
  setTimeout(() => {
    messageBox2.style.transition = "opacity 0.5s ease";
    messageBox2.style.opacity = "0";
  }, 3000)
});
signBtn.addEventListener("click", () => {
  signCard.style.display = "flex";
  signCard.style.opacity = "0";
  signCard.style.transition = "opacity 0.4s ease";
  requestAnimationFrame(() => {
  signCard.style.opacity = "1";
  });
});
closeBtn.addEventListener("click", () => {
  signCard.style.transition = "opacity 0.4s ease";
  signCard.style.opacity = "0";
  setTimeout(() => {
  signCard.style.display = "none";
  }, 400);
});
box1.addEventListener("click", () => {
  bigBox.style.display = "block";
  bigBox.style.opacity = "0";
  bigBox.style.transition = "opacity 0.4s ease";
  requestAnimationFrame(() => {
  bigBox.style.opacity = "1";
  });
})
closeBtn2.addEventListener("click", () => {
  bigBox.style.transition = "opacity 0.4s ease";
  bigBox.style.opacity = "0";
  setTimeout(() => {
  bigBox.style.display = "none";
  }, 400);
});
