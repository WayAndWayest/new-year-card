const story = {
  start: {
    text: "Стартуем?",
    img: "images/dog-ask.gif",
    choices: [
      { label: "ты достоевского читал", next: "yes_1" },
      { label: "я и гоголя читал", next: "no_branch" }
    ]
  },

  // да 
  yes_1: {
    text: "16 декабря - это ",
    img: "images/dog-ask.gif",
    choices: [
      { label: "наверное чето крутое", next: "yes_2" },
      { label: "ну это че то не крутое", next: "yes_no_1" }
    ]
  },
  yes_no_1:{
 text: "не выебывайся пж 😡💢 ",
    img: "images/dog-ask.gif",
    choices: [
        { label: "еще раз", next: "yes_1" }
    ]
},
  
  yes_2: {
    text: "у стейси есть новогоднее настроение?",
    img: "images/dog-ask.gif",
    choices: [
      { label: "она уже вторая снегурочка", next: "yes_3" },
      { label: "вообще нет, она мерзнет(", next: "yes_no_2" }
    ]
  },
  yes_no_2:{
 text: " надо исправить, согрей ее",
    img: "images/dog-ask.gif",
    choices: [
        { label: "еще раз", next: "yes_2" }
    ]
},
  yes_3: {
    text: "ты писал письмо деду морозу? ",
    img: "images/dog-ask.gif",
    choices: [
      { label: "да, тебе", next: "yes_4" },
      { label: "нет, не верю в холодных(уже как два часа) дедушек", next: "yes_no_3" }
    ]
  },
    yes_no_3:{
 text: "а зряಠ_ಠ",
    img: "images/dog-ask.gif",
    choices: [
        { label: "а ну ка еще раз", next: "yes_3" }
    ]
},
  yes_4: {
    text: "ты — ..?",
    img: "images/dog-ask.gif",
    choices: [
      { label: "радость", next: "yes_final" },
      { label: "пакость", next: "yes_no_4" }
    ]
  },
    yes_no_4:{
 text: "ну ты почти угадал 😕",
    img: "images/dog-ask.gif",
    choices: [
        { label: "еще разок", next: "yes_4" }
    ]
},
  yes_final: {
    text: "С НОВЫМ ГОДОМ!!! люблю ❤️ (фу, сопли)",
    img: "images/dog-happy.gif",
    choices: [
      { label: "Начать заново", next: "start" }
    ]
  },

  // нет
  no_branch: {
    text: "урыл",
    img: "images/dog-ask.gif",
    choices: [
        { label: "Начать заново", next: "start" }
    ]
  }
};

function showStep(stepKey) {
  const step = story[stepKey];

  document.getElementById("question").textContent = step.text;

  const imgEl = document.getElementById("scene-img") || document.querySelector("img");
  if (imgEl && step.img) {
    imgEl.src = step.img;
  }

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  if (step.choices) {
    step.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = choice.label;
      btn.addEventListener("click", () => showStep(choice.next));
      container.appendChild(btn);
    });
  }

  if (stepKey === "yes_final" && typeof confetti === "function") {
    confetti({
      particleCount: 140,
      spread: 85,
      origin: { y: 0.6 }
    });
  }
}

showStep("start");


