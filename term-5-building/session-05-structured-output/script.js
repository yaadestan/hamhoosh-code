// script.js
// modelِ رایگان — dar zaman-e khandan az mostanadat-e Gemini check kon:
const MODEL = "gemini-flash-latest";
const URL = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";

const makeBtn = document.querySelector("#make");

makeBtn.addEventListener("click", async function () {
  const key = document.querySelector("#key").value.trim();
  const topic = document.querySelector("#topic").value.trim();
  const status = document.querySelector("#status");
  const cards = document.querySelector("#cards");

  cards.textContent = "";
  status.textContent = "در حالِ ساختن…";

  const res = await fetch(URL + "?key=" + key, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: "تو سازندهٔ فلش‌کارتی. فقط یک آرایهٔ JSON از شیءهایی با کلیدِ question و answer برگردان، بدونِ هیچ متنِ اضافه." }]
      },
      contents: [{ parts: [{ text: "پنج فلش‌کارتِ کوتاه دربارهٔ: " + topic }] }],
      generationConfig: { responseMimeType: "application/json" }
    })
  });

  const data = await res.json();
  const raw = data.candidates[0].content.parts[0].text;

  let list;
  try {
    list = JSON.parse(raw);
  } catch (e) {
    status.textContent = "مدل چیزی داد که JSON سالم نبود؛ دوباره امتحان کن.";
    return;
  }

  if (!Array.isArray(list)) {
    status.textContent = "خروجی یک فهرست نبود؛ دوباره امتحان کن.";
    return;
  }

  status.textContent = "";
  for (const card of list) {
    const box = document.createElement("div");
    box.classList.add("card");

    const q = document.createElement("p");
    q.classList.add("q");
    q.textContent = card.question;

    const a = document.createElement("p");
    a.classList.add("a");
    a.textContent = card.answer;

    box.append(q);
    box.append(a);
    cards.append(box);
  }
});
