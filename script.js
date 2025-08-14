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
    const response = await fetch("https://polinashneider.space/user", {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': 'Bearer: AnastasiyaZhurko'    
      },
      body: JSON.stringify(formData)
    });

    if (response.status >= 200 && response.status < 300) {
      const result = await response.json();
      showNotification("🎉 Данные успешно отправлены!", "success");
      console.log("Ответ сервера:", result);
      form.reset();
    } else {
      showNotification(`❌ Ошибка: ${response.status} ${response.statusText}`, "error");
      console.log("Север вернул ошибку:", response.status);
    }
  } catch (error) {
    showNotification("⚠️ Ошибка сети. Проверьте подключение.", "error");
    console.log("Ошибка запроса:", error);
  }
});

function showNotification(message, type) {
  const notification = document.createElement("div");
  notification.textContent = message;

  notification.classList.add("notification");

  if (type === "success") {
    notification.classList.add("success");
  } else if (type === "error") {
    notification.classList.add("error");
  }

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 4000);
}
