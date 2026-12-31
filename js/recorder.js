/* ==========================================================================
   Germanly — Temporary Pronunciation Recorder (Zero Dependencies)
   Uses native MediaRecorder API. Recordings live ONLY in memory (Blob URL)
   and are automatically revoked/deleted when navigating away.
   ========================================================================== */
(function () {
  let mediaRecorder = null;
  let activeStream = null;
  let chunks = [];
  let currentBlobUrl = null;
  let currentAudio = null;
  let currentKey = null;
  let isRecording = false;

  function isSupported() {
    return Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }

  function stopPlayback() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
  }

  function releaseStream() {
    if (activeStream) {
      activeStream.getTracks().forEach((t) => t.stop());
      activeStream = null;
    }
  }

  function clear() {
    stopPlayback();
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try {
        mediaRecorder.stop();
      } catch {
        // Ignore stop error
      }
    }
    mediaRecorder = null;
    isRecording = false;
    releaseStream();
    if (currentBlobUrl) {
      URL.revokeObjectURL(currentBlobUrl);
      currentBlobUrl = null;
    }
    chunks = [];
    currentKey = null;
  }

  async function start(key, { onStop, onError } = {}) {
    if (!isSupported()) {
      if (onError) onError('Microphone recording is not supported in this browser.');
      return false;
    }

    // Clear any previous temporary recording
    clear();
    currentKey = key;

    try {
      activeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : '';

      mediaRecorder = mimeType ? new MediaRecorder(activeStream, { mimeType }) : new MediaRecorder(activeStream);
      chunks = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      mediaRecorder.onstop = () => {
        isRecording = false;
        releaseStream();
        if (chunks.length > 0 && currentKey === key) {
          const blob = new Blob(chunks, { type: mediaRecorder?.mimeType || 'audio/webm' });
          currentBlobUrl = URL.createObjectURL(blob);
          if (onStop) onStop(currentBlobUrl);
        }
      };

      mediaRecorder.start();
      isRecording = true;
      return true;
    } catch (err) {
      releaseStream();
      isRecording = false;
      const msg =
        err && err.name === 'NotAllowedError'
          ? 'Microphone permission denied. Please allow mic access to practice pronunciation.'
          : 'Could not access microphone. Please check your audio device.';
      if (onError) onError(msg);
      return false;
    }
  }

  function stop() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
    }
  }

  function playMine({ onStart, onEnd } = {}) {
    if (!currentBlobUrl) return;
    stopPlayback();
    window.GermanlyTTS?.stop();
    const audio = new Audio(currentBlobUrl);
    currentAudio = audio;
    audio.onplay = () => onStart && onStart();
    audio.onended = () => onEnd && onEnd();
    audio.onerror = () => onEnd && onEnd();
    audio.play().catch(() => onEnd && onEnd());
  }

  function compare(nativeText, { onPhase, onDone } = {}) {
    if (!currentBlobUrl) return;
    stopPlayback();
    if (onPhase) onPhase('native');
    window.GermanlyTTS.speak(nativeText, {
      onEnd: () => {
        setTimeout(() => {
          if (!currentBlobUrl) {
            if (onDone) onDone();
            return;
          }
          if (onPhase) onPhase('mine');
          playMine({
            onEnd: () => onDone && onDone(),
          });
        }, 350);
      },
    });
  }

  window.GermanlyRecorder = {
    isSupported,
    start,
    stop,
    clear,
    playMine,
    compare,
    hasRecording: (key) => Boolean(currentBlobUrl && (!key || currentKey === key)),
    isRecording: () => isRecording,
  };
})();
