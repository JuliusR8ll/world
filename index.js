const earth = document.getElementById("earth");
const final = document.getElementById("final");
const select = document.getElementById("quality");
const text = document.getElementById("text");

select.addEventListener("change", () => {
  const value = select.value;

  let scale;

  switch (value) {
    case "144":
      scale = 20;
      text.innerText = "hmm... something is there 👀";
      break;
    case "240":
      scale = 40;
      text.innerText = "wait... 🤔";
      break;
    case "360":
      scale = 60;
      text.innerText = "getting clearer...";
      break;
    case "480":
      scale = 80;
      text.innerText = "almost there...";
      break;
    case "720":
      scale = 120;
      text.innerText = "I think I see it 😳";
      break;
    case "1080":
      text.innerText = "It's you 💖";

      // trigger reveal
      earth.classList.add("hide-earth");
      final.classList.add("show-final");
      return;
  }

  // reset if not 1080
  earth.classList.remove("hide-earth");
  final.classList.remove("show-final");

  earth.style.width = scale + "px";
});