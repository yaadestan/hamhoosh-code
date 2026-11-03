// script.js
// modelِ رایگان — dar zaman-e khandan az mostanadat-e Gemini check kon:
const MODEL = "gemini-flash-latest";
const URL = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";

const askBtn = document.querySelector("#ask");

askBtn.addEventListener("click", async function () {
  const key = document.querySelector("#key").value.trim();
  const prompt = document.querySelector("#prompt").value.trim();
  const status = document.querySelector("#status");
  const answer = document.querySelector("#answer");

  answer.textContent = "";
  if (key === "" || prompt === "") {
    status.textContent = "کلید و سؤال را بگذار.";
    return;
  }
  status.textContent = "در حالِ فکر کردن…";
  askBtn.disabled = true;

  try {
    const res = await fetch(URL + "?key=" + key, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: "تو یک دستیارِ فارسی، دقیق و کوتاه‌گو هستی." }]
        },
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (res.status === 429) {
      status.textContent = "سهمیهٔ الان تمام شد؛ کمی بعد دوباره امتحان کن.";
      return;
    }
    if (!res.ok) {
      status.textContent = "خطا از سرور: " + res.status;
      return;
    }

    const data = await res.json();
    const text = data.candidates[0].content.parts[0].text;
    status.textContent = "";
    answer.textContent = text;
  } catch (e) {
    status.textContent = "در اینترنت یا کلیدت مشکلی هست؛ دوباره امتحان کن.";
  } finally {
    askBtn.disabled = false;
  }
});
