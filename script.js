// 1. 找到网页上的按钮和显示文字的地方
const button = document.getElementById("hello-button");
const message = document.getElementById("message");

// 2. 准备几句打招呼的话
const greetings = [
  "你好呀！很高兴认识你 👋",
  "谢谢你来看我的网站 🌸",
  "祝你今天开开心心 ☀️",
  "一起学编程吧 💻"
];

// 3. 记录按钮被点了几次
let count = 0;

// 4. 当按钮被点击时，做下面这些事
button.addEventListener("click", function () {
  count = count + 1;

  // 随机选一句话
  const index = Math.floor(Math.random() * greetings.length);

  // 把文字显示到网页上
  message.textContent = greetings[index] + "（你已经打了 " + count + " 次招呼）";
});
