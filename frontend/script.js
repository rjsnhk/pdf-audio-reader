const backendURL = "http://localhost:5000"; // change if backend hosted elsewhere

const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const statusDiv = document.getElementById("status");
const transcriptDiv = document.getElementById("transcript");

const controls = document.getElementById("controls");
const voiceSelect = document.getElementById("voiceSelect");
const rateInput = document.getElementById("rate");
const pitchInput = document.getElementById("pitch");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const stopBtn = document.getElementById("stopBtn");

let transcriptText = "";
let utterance = null;

function setStatus(msg, isError=false) {
  statusDiv.textContent = msg;
  statusDiv.style.color = isError ? "crimson" : "#374151";
}

uploadBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];
  if (!file) return setStatus("Please select a PDF.", true);

  const fd = new FormData();
  fd.append("file", file);

  setStatus("Uploading and extracting text...");
  try {
    const resp = await fetch(`${backendURL}/upload`, { method: "POST", body: fd });
    const data = await resp.json();

    if (data.error) {
      setStatus("⚠️ " + data.error, true);
      transcriptDiv.textContent = data.error;
      // still show controls so user can test with sample text
      controls.style.display = "flex";
      transcriptText = data.error; // fallback text for testing
      return;
    }

    transcriptText = data.text;
    transcriptDiv.textContent = data.text || "No text extracted.";
    setStatus(`✅ Extracted ${data.num_pages || 0} pages.`);
    controls.style.display = "flex"; // <— always show controls if we got here
    populateVoiceList();
  } catch (err) {
    setStatus("❌ Upload failed: " + err.message, true);
    console.error(err);
  }
});


// Web Speech API helpers
function populateVoiceList() {
  if (!("speechSynthesis" in window)) {
    setStatus("SpeechSynthesis not supported in this browser.", true);
    controls.style.display = "none";
    return;
  }

  const voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = "";
  voices.forEach((v, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `${v.name} (${v.lang})${v.default ? " — default" : ""}`;
    voiceSelect.appendChild(opt);
  });
}

// some browsers require waiting for voiceschanged event
if ("speechSynthesis" in window) {
  populateVoiceList();
  speechSynthesis.onvoiceschanged = populateVoiceList;
}

function stopSpeaking() {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
  utterance = null;
}

playBtn.addEventListener("click", () => {
  if (!transcriptText || transcriptText.trim().length === 0) {
    setStatus("No transcript to read.", true);
    return;
  }
  if (!("speechSynthesis" in window)) {
    setStatus("SpeechSynthesis not supported", true);
    return;
  }

  // If already speaking, restart
  stopSpeaking();

  // create utterance; to avoid very long single utterances (which may be truncated),
  // split into chunks by sentences. We'll chunk by ~3000 characters to be safe.
  const chunkSize = 3000;
  const chunks = [];
  let text = transcriptText.trim();
  while (text.length) {
    let chunk = text.slice(0, chunkSize);
    // try to cut at last sentence boundary
    const lastPeriod = chunk.lastIndexOf(". ");
    const lastNewline = chunk.lastIndexOf("\n");
    const cut = Math.max(lastPeriod, lastNewline);
    if (cut > Math.floor(chunkSize * 0.5)) {
      chunk = chunk.slice(0, cut + 1);
    }
    chunks.push(chunk.trim());
    text = text.slice(chunk.length).trim();
  }

  // queue chunks sequentially
  const selectedVoiceIndex = parseInt(voiceSelect.value || 0);
  const voices = speechSynthesis.getVoices();
  const chosenVoice = voices[selectedVoiceIndex] || null;
  const rate = parseFloat(rateInput.value) || 1;
  const pitch = parseFloat(pitchInput.value) || 1;

  // speak chunks one-by-one
  const speakChunk = (i) => {
    if (i >= chunks.length) return;
    const u = new SpeechSynthesisUtterance(chunks[i]);
    if (chosenVoice) u.voice = chosenVoice;
    u.rate = rate;
    u.pitch = pitch;
    u.onend = () => speakChunk(i+1);
    u.onerror = (e) => {
      console.error("Speech error:", e);
      setStatus("Speech error occurred.", true);
    };
    utterance = u;
    speechSynthesis.speak(u);
  };

  speakChunk(0);
  setStatus("Playing transcript...");
});

pauseBtn.addEventListener("click", () => {
  if ("speechSynthesis" in window && speechSynthesis.speaking) {
    speechSynthesis.pause();
    setStatus("Paused");
  }
});

resumeBtn.addEventListener("click", () => {
  if ("speechSynthesis" in window && speechSynthesis.paused) {
    speechSynthesis.resume();
    setStatus("Resumed");
  }
});

stopBtn.addEventListener("click", () => {
  stopSpeaking();
  setStatus("Stopped");
});
