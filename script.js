const button = document.getElementById("btn");
const message = document.getElementById("msg");

button.addEventListener("click", () => {
  message.textContent = "网站已经成功运行啦！";
});