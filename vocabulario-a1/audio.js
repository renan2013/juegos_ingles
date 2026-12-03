const AudioFX = (() => {
  let ctx = null;
  let muted = false;

  function getCtx() {
    if (!ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        ctx = new AudioContextClass();
      }
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = "sine", delay = 0, volume = 0.12) {
    if (muted) return;
    const audioCtx = getCtx();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const start = audioCtx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(start);
    osc.stop(start + duration);
  }

  function playFlip() {
    playTone(520, 0.07, "triangle", 0, 0.07);
  }

  function playSuccess() {
    playTone(523.25, 0.12, "sine", 0, 0.12);
    playTone(659.25, 0.16, "sine", 0.08, 0.12);
  }

  function playError() {
    playTone(240, 0.14, "sawtooth", 0, 0.06);
    playTone(190, 0.18, "sawtooth", 0.1, 0.06);
  }

  function playWin() {
    playTone(523.25, 0.14, "sine", 0, 0.13);
    playTone(659.25, 0.14, "sine", 0.11, 0.13);
    playTone(783.99, 0.18, "sine", 0.22, 0.13);
    playTone(1046.5, 0.3, "sine", 0.34, 0.14);
  }

  function speakEnglish(text, rate = 0.95) {
    if (muted || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  }

  function toggleMute() {
    muted = !muted;
    if (muted && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return {
    playFlip,
    playSuccess,
    playError,
    playWin,
    speakEnglish,
    toggleMute,
    isMuted
  };
})();
