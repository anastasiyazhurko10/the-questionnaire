const form = document.querySelector(".form");
form.addEventListener("submit", async (event) => {
  // Предотвращает действие браузера по умолчанию. В данном случае — отправку формы
  // https://learn.javascript.ru/default-browser-action
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const secondName = document.getElementById("secondName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const agree = document.getElementById("agree").checked;

  const formData = {
    name,
    secondName,
    email,
    phone,
    agree
  };

  try {
    
  }
});

//fetch(`https://polinashneider.space/user`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': 'Bearer: AnastasiyaZhurko'    
    },
    body: JSON.stringify({
      "name": "Anastasiya",
      "secondName": "Zhurko",
      "phone": 375298768779,
      "email": "anastasiya.belanovich10@mail.ru",
      "agree": true
    })
