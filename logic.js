const story = {
  start: {
    text: "Ты готов к Новому году?",
    img: "images/dog-ask.gif",
    choices: [
      { label: "Да!", next: "yes_1" },
      { label: "Нет...", next: "no_branch" }
    ]
  },

  // да 
  yes_1: {
    text: "Вопрос 1",
    img: "images/dog-ask.gif",
    choices: [
      { label: "Вариант 1", next: "yes_2" },
      { label: "Вариант 2", next: "yes_no_1" }
    ]
  },
  yes_no_1:{
 text: "да блин ну давай может да (・_・;)",
    img: "images/dog-ask.gif",
    choices: [
        { label: "еще раз", next: "yes_1" }
    ]
},
  
  yes_2: {
    text: "Вопрос 2 ",
    img: "images/dog-ask.gif",
    choices: [
      { label: "Вариант 1", next: "yes_3" },
      { label: "Вариант 2", next: "yes_no_2" }
    ]
  },
  yes_no_2:{
 text: "не ну дможет передумаешь? 🤔",
    img: "images/dog-ask.gif",
    choices: [
        { label: "еще раз", next: "yes_2" }
    ]
},
  yes_3: {
    text: "Вопрос 3 ",
    img: "images/dog-ask.gif",
    choices: [
      { label: "Вариант 1", next: "yes_4" },
      { label: "Вариант 2", next: "yes_no_3" }
    ]
  },
    yes_no_3:{
 text: "не ну дай там не это самое ಠ_ಠ",
    img: "images/dog-ask.gif",
    choices: [
        { label: "а ну ка еще раз", next: "yes_3" }
    ]
},
  yes_4: {
    text: "Вопрос 4 ",
    img: "images/dog-ask.gif",
    choices: [
      { label: "Вариант 1", next: "yes_final" },
      { label: "Вариант 2", next: "yes_no_4" }
    ]
  },
    yes_no_4:{
 text: "да блин ну че ты 😕",
    img: "images/dog-ask.gif",
    choices: [
        { label: "еще разок", next: "yes_4" }
    ]
},
  yes_final: {
    text: "Ура! Тогда держи подарок 🎁",
    img: "images/dog-happy.gif",
    choices: [
      { label: "Начать заново", next: "start" }
    ]
  },

  // нет
  no_branch: {
    text: "ну бля 😭.... подумай еще раз",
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


