const sound1 = document.querySelector("#sound-1");
const sound2 = document.querySelector("#sound-2");
const sound3 = document.querySelector("#sound-3");
const sound4 = document.querySelector("#sound-4");
const sound5 = document.querySelector("#sound-5");
const sound6 = document.querySelector("#sound-6");
const sound7 = document.querySelector("#sound-7");
const sound8 = document.querySelector("#sound-8");
const sound9 = document.querySelector("#sound-9");

const drums = document.querySelectorAll(".drum-pad");
const display = document.querySelector("#display");

const texts = {
  Q: "Heater 1",
  W: "Heater 2",
  E: "Heater 3",
  A: "Heater 4",
  S: "Clap",
  D: "Open-HH",
  Z: "Kick-n'-Hat",
  X: "Kick",
  C: "Closed-HH",
};

drums.forEach((drum) => {
  drum.addEventListener("click", (e) => {
    const audio = e.currentTarget.querySelector(".clip");

    if (audio) {
      audio.play();
      display.innerText = texts[audio.id];
    }
  });
});

document.addEventListener("keydown", (event) => {
  const audio = document.querySelector(`#${event.key.toUpperCase()}`);

  if (audio) {
    audio.play();
    display.innerText = texts[event.key.toUpperCase()];
  }
});
