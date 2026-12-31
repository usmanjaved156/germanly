/* ==========================================================================
   Germanly — Natural German Audio (TTS) Service
   Supports:
   1. Built-in Browser Neural Voices (auto-prioritizes Natural/Neural German)
   2. Optional OpenAI TTS (gpt-4o-mini-tts / tts-1)
   3. Optional ElevenLabs Multilingual v2
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'germanly_tts_settings_v1';
  const audioCache = new Map();
  let currentAudio = null;

  const defaultSettings = {
    provider: 'browser', // 'browser' | 'openai' | 'elevenlabs'
    apiKey: '',
    voiceName: '',
    rate: 1.0, // 1.0 or 0.75
  };

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...defaultSettings, ...saved };
    } catch {
      return { ...defaultSettings };
    }
  }

  let settings = loadSettings();

  function saveSettings(next) {
    settings = { ...settings, ...next };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }

  function scoreGermanVoice(voice) {
    const name = (voice.name || '').toLowerCase();
    const lang = (voice.lang || '').toLowerCase();
    if (!lang.startsWith('de')) return -1;

    let score = 10;
    if (lang === 'de-de') score += 5;
    if (name.includes('natural') || name.includes('neural')) score += 40;
    if (name.includes('katja') || name.includes('conrad') || name.includes('amala')) score += 25;
    if (name.includes('google deutsch')) score += 22;
    if (name.includes('anna') || name.includes('helena') || name.includes('markus')) score += 15;
    if (name.includes('online')) score += 10;
    return score;
  }

  function getGermanVoices() {
    if (!('speechSynthesis' in window)) return [];
    const voices = window.speechSynthesis.getVoices() || [];
    return voices
      .filter((v) => (v.lang || '').toLowerCase().startsWith('de'))
      .sort((a, b) => scoreGermanVoice(b) - scoreGermanVoice(a));
  }

  function pickBestVoice() {
    const germanVoices = getGermanVoices();
    if (settings.voiceName) {
      const exact = germanVoices.find((v) => v.name === settings.voiceName);
      if (exact) return exact;
    }
    return germanVoices[0] || null;
  }

  function stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
  }

  async function speakBrowser(text, onStart, onEnd) {
    if (!('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }
    stop();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = settings.rate || 1.0;
    utter.pitch = 1.0;

    const voice = pickBestVoice();
    if (voice) utter.voice = voice;

    utter.onstart = () => onStart && onStart();
    utter.onend = () => onEnd && onEnd();
    utter.onerror = () => onEnd && onEnd();

    window.speechSynthesis.speak(utter);
  }

  async function playBlobUrl(url, onStart, onEnd) {
    stop();
    const audio = new Audio(url);
    audio.playbackRate = settings.rate || 1.0;
    currentAudio = audio;
    audio.onplay = () => onStart && onStart();
    audio.onended = () => onEnd && onEnd();
    audio.onerror = () => onEnd && onEnd();
    await audio.play();
  }

  async function speakOpenAI(text, onStart, onEnd) {
    const cacheKey = `openai:${text}`;
    if (audioCache.has(cacheKey)) {
      return playBlobUrl(audioCache.get(cacheKey), onStart, onEnd);
    }

    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini-tts',
        voice: 'coral',
        input: text,
        instructions: 'Speak in clear, natural, warm standard German (Hochdeutsch).',
      }),
    });

    if (!res.ok) throw new Error('OpenAI TTS request failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    audioCache.set(cacheKey, url);
    return playBlobUrl(url, onStart, onEnd);
  }

  async function speakElevenLabs(text, onStart, onEnd) {
    const cacheKey = `eleven:${text}`;
    if (audioCache.has(cacheKey)) {
      return playBlobUrl(audioCache.get(cacheKey), onStart, onEnd);
    }

    // Rachel / Multilingual v2 handles natural German smoothly
    const voiceId = '21m00Tcm4TlvDq8ikWAM';
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': settings.apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
    });

    if (!res.ok) throw new Error('ElevenLabs TTS request failed');
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    audioCache.set(cacheKey, url);
    return playBlobUrl(url, onStart, onEnd);
  }

  async function speak(text, { onStart, onEnd } = {}) {
    if (!text) return;
    try {
      if (settings.provider === 'openai' && settings.apiKey) {
        await speakOpenAI(text, onStart, onEnd);
        return;
      }
      if (settings.provider === 'elevenlabs' && settings.apiKey) {
        await speakElevenLabs(text, onStart, onEnd);
        return;
      }
    } catch (err) {
      console.warn('Cloud TTS failed, falling back to browser German voice:', err);
    }
    await speakBrowser(text, onStart, onEnd);
  }

  window.GermanlyTTS = {
    speak,
    stop,
    getSettings: () => ({ ...settings }),
    saveSettings,
    getGermanVoices,
    setRate(rate) {
      saveSettings({ rate });
    },
  };
})();
