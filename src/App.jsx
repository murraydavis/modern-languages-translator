import React, { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "modern_languages_api_entries_v1";
const SELECTED_LANG_STORAGE = "modern_languages_selected_lang_v1";
const API_KEY_STORAGE = "gemini_api_key_local_v1";
const LEGACY_KEY_STORAGE = "gemini_api_key_v1";
const SYNC_URL_STORAGE = "language_sync_url_v1";
const SYNC_TOKEN_STORAGE = "language_sync_token_v1";
const MODEL_NAME = "gemini-3.5-flash-lite";
const TTS_MODEL_NAME = "gemini-3.8-flash-tts";

const LANGUAGES = {
  French: {
    code: "French",
    short: "FR",
    badgeBg: "#1e3a8a",
    voice: "Aoede",
    diacritics: ["à", "â", "ç", "é", "è", "ê", "ë", "î", "ï", "ô", "ù", "û", "ü", "œ"],
    placeholder: "Enter French text (e.g., Longtemps, je me suis couché de bonne heure.)...",
    grammarFocus:
      "Note gender/number for nouns/adjectives, elisions/liaisons if relevant, and tense/mood/person/number plus infinitive lemma for verbs.",
    sample: {
      id: "sample-french-1",
      language: "French",
      inputText: "Longtemps, je me suis couché de bonne heure.",
      phonetic: "lohn-TAHN, | zhuh | muh | swee | koo-SHAY | duh | bun | UR",
      translation: "For a long time, I used to go to bed early.",
      parsing:
        '• Longtemps — adverb ("for a long time")\n• je — personal pronoun, 1st sg. subject ("I")\n• me — reflexive pronoun, 1st sg. ("myself")\n• suis couché — verb, 1st sg. passé composé of se coucher ("went to bed, lay down")\n• de bonne heure — adverbial phrase ("early")',
      source: "Marcel Proust, Du côté de chez Swann (À la recherche du temps perdu, Vol. 1)",
      updatedAt: "2026-12-30T12:00:00.000Z"
    }
  },
  German: {
    code: "German",
    short: "DE",
    badgeBg: "#1f2937",
    voice: "Charon",
    diacritics: ["ä", "ö", "ü", "Ä", "Ö", "Ü", "ß"],
    placeholder: "Enter German text (e.g., Wer reitet so spät durch Nacht und Wind?)...",
    grammarFocus:
      "Explicitly state grammatical case (nominative, accusative, dative, genitive), gender, and number for nouns/articles/pronouns/adjectives, and tense/mood/person/number plus infinitive lemma (noting separable prefixes) for verbs.",
    sample: {
      id: "sample-german-1",
      language: "German",
      inputText: "Wer reitet so spät durch Nacht und Wind?",
      phonetic: "VAIR | RY-tet | zoh | SHPAYT | doorkh | NAHKHT | oont | VINT",
      translation: "Who rides so late through night and wind?",
      parsing:
        '• Wer — interrogative pronoun, masc./fem. nom. sg. ("who")\n• reitet — verb, 3rd sg. pres. ind. of reiten ("rides")\n• so — adverb ("so")\n• spät — adverb / predicative adj. ("late")\n• durch — preposition + acc. ("through")\n• Nacht — noun, fem. acc. sg. of die Nacht ("night")\n• und — coordinating conjunction ("and")\n• Wind — noun, masc. acc. sg. of der Wind ("wind")',
      source: 'Johann Wolfgang von Goethe, "Erlkönig" (1782)',
      updatedAt: "2026-12-30T12:00:01.000Z"
    }
  },
  Spanish: {
    code: "Spanish",
    short: "ES",
    badgeBg: "#991b1b",
    voice: "Aoede",
    diacritics: ["á", "é", "í", "ó", "ú", "ü", "ñ", "¿", "¡"],
    placeholder: "Enter Spanish text (e.g., En un lugar de la Mancha, de cuyo nombre no quiero acordarme...)...",
    grammarFocus:
      "Note gender/number for nouns/articles/adjectives, clitic pronouns, and tense/mood (indicative vs. subjunctive)/person/number plus infinitive lemma for verbs.",
    sample: {
      id: "sample-spanish-1",
      language: "Spanish",
      inputText: "En un lugar de la Mancha, de cuyo nombre no quiero acordarme...",
      phonetic: "en | oon | loo-GAR | deh | lah | MAHN-chah, | deh | KOO-yoh | NOHM-breh | noh | KYEH-roh | ah-kor-DAR-meh",
      translation: "In a village of La Mancha, the name of which I have no desire to call to mind...",
      parsing:
        '• En — preposition ("in")\n• un — indefinite article, masc. sg. ("a")\n• lugar — noun, masc. sg. ("place, village")\n• de — preposition ("of, from")\n• la Mancha — proper noun, fem. sg. ("La Mancha")\n• cuyo — relative possessive adj., masc. sg. ("whose, of which")\n• nombre — noun, masc. sg. ("name")\n• no — adverb ("not")\n• quiero — verb, 1st sg. pres. ind. of querer ("I want, wish")\n• acordarme — infinitive of acordarse ("to remember") + 1st sg. enclitic pronoun me',
      source: "Miguel de Cervantes, Don Quijote de la Mancha, Part I, Chapter 1",
      updatedAt: "2026-12-30T12:00:02.000Z"
    }
  },
  Italian: {
    code: "Italian",
    short: "IT",
    badgeBg: "#065f46",
    voice: "Charon",
    diacritics: ["à", "è", "é", "ì", "ò", "ó", "ù"],
    placeholder: "Enter Italian text (e.g., Nel mezzo del cammin di nostra vita)...",
    grammarFocus:
      "Note gender/number for nouns/articles/adjectives, articulated prepositions (e.g., nel = in + il), and tense/mood/person/number plus infinitive lemma for verbs.",
    sample: {
      id: "sample-italian-1",
      language: "Italian",
      inputText: "Nel mezzo del cammin di nostra vita",
      phonetic: "nel | MED-dzoh | del | kahm-MEEN | dee | NOH-strah | VEE-tah",
      translation: "Midway upon the journey of our life",
      parsing:
        '• Nel — articulated preposition (in + il, masc. sg., "in the")\n• mezzo — noun, masc. sg. ("middle, midst")\n• del — articulated preposition (di + il, masc. sg., "of the")\n• cammin — noun, masc. sg., apocopated form of cammino ("journey, path")\n• di — preposition ("of")\n• nostra — possessive adjective, fem. sg. of nostro ("our")\n• vita — noun, fem. sg. ("life")',
      source: "Dante Alighieri, Divina Commedia, Inferno 1.1",
      updatedAt: "2026-12-30T12:00:03.000Z"
    }
  }
};

const INITIAL_ENTRIES = [
  LANGUAGES.French.sample,
  LANGUAGES.German.sample,
  LANGUAGES.Spanish.sample,
  LANGUAGES.Italian.sample
];

function pcm16ToWavBlob(base64Pcm, sampleRate = 24000) {
  const binary = atob(base64Pcm);
  const pcmBytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    pcmBytes[i] = binary.charCodeAt(i);
  }

  const buffer = new ArrayBuffer(44 + pcmBytes.length);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + pcmBytes.length, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, pcmBytes.length, true);

  new Uint8Array(buffer, 44).set(pcmBytes);
  return new Blob([buffer], { type: "audio/wav" });
}

function formatParsingBySentence(rawParsing, sourceText) {
  const flatLines = Array.isArray(rawParsing)
    ? rawParsing.flat().map((s) => String(s).trim()).filter(Boolean)
    : String(rawParsing || "")
        .split(/\r?\n+/)
        .map((s) => s.trim())
        .filter(Boolean);

  if (!flatLines.length) return "";

  const sentences = String(sourceText || "")
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentences.length <= 1) return flatLines.join("\n");

  const breakAfterIndices = new Set();
  let runningWords = 0;
  for (let i = 0; i < sentences.length - 1; i++) {
    const wordsInSentence = sentences[i]
      .replace(/[.,!?;:"“”‘’()[\]—–¿¡-]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    runningWords += wordsInSentence;
    if (runningWords > 0 && runningWords < flatLines.length) {
      breakAfterIndices.add(runningWords - 1);
    }
  }

  return flatLines
    .map((line, idx) => (breakAfterIndices.has(idx) ? line + "\n" : line))
    .join("\n");
}

export default function App() {
  const [selectedLang, setSelectedLang] = useState(() => {
    try {
      const saved = localStorage.getItem(SELECTED_LANG_STORAGE);
      if (saved && LANGUAGES[saved]) return saved;
    } catch {}
    return "French";
  });

  const [apiKey, setApiKey] = useState(() => {
    try {
      return localStorage.getItem(API_KEY_STORAGE) || localStorage.getItem(LEGACY_KEY_STORAGE) || "";
    } catch {
      return "";
    }
  });
  const [syncUrl, setSyncUrl] = useState(() => {
    try {
      return localStorage.getItem(SYNC_URL_STORAGE) || "";
    } catch {
      return "";
    }
  });
  const [syncToken, setSyncToken] = useState(() => {
    try {
      return localStorage.getItem(SYNC_TOKEN_STORAGE) || "";
    } catch {
      return "";
    }
  });
  const [showSettings, setShowSettings] = useState(() => {
    try {
      return !(localStorage.getItem(API_KEY_STORAGE) || localStorage.getItem(LEGACY_KEY_STORAGE));
    } catch {
      return true;
    }
  });

  const [entries, setEntries] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list) && list.length > 0) return list;
      }
    } catch {}
    return INITIAL_ENTRIES;
  });

  const initialSample = LANGUAGES[selectedLang].sample;
  const [activeId, setActiveId] = useState(initialSample.id);
  const [inputText, setInputText] = useState(initialSample.inputText);
  const [phonetic, setPhonetic] = useState(initialSample.phonetic);
  const [translation, setTranslation] = useState(initialSample.translation);
  const [parsing, setParsing] = useState(initialSample.parsing);
  const [source, setSource] = useState(initialSample.source || "");

  const [loading, setLoading] = useState(false);
  const [audioState, setAudioState] = useState("idle"); // "idle" | "loading" | "playing"
  const [syncing, setSyncing] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerShowAll, setDrawerShowAll] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const textareaRef = useRef(null);
  const autoTimerRef = useRef(null);
  const requestSeqRef = useRef(0);
  const activeAudioRef = useRef(null);
  const activeAudioUrlRef = useRef(null);
  const audioCacheRef = useRef(new Map());

  const langCfg = LANGUAGES[selectedLang] || LANGUAGES.French;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {}
  }, [entries]);

  useEffect(() => {
    if (syncUrl.trim() && syncToken.trim()) {
      syncWithCloud("sync", entries, null, true);
    }
    return () => stopActiveAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function stopActiveAudio() {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    if (activeAudioUrlRef.current) {
      URL.revokeObjectURL(activeAudioUrlRef.current);
      activeAudioUrlRef.current = null;
    }
    setAudioState("idle");
  }

  function handleLanguageSwitch(newLang) {
    if (!LANGUAGES[newLang] || newLang === selectedLang) return;
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    stopActiveAudio();
    requestSeqRef.current++;
    setLoading(false);

    setSelectedLang(newLang);
    try {
      localStorage.setItem(SELECTED_LANG_STORAGE, newLang);
    } catch {}

    const existingForLang = entries.find((e) => e.language === newLang);
    if (existingForLang) {
      setActiveId(existingForLang.id);
      setInputText(existingForLang.inputText || "");
      setPhonetic(existingForLang.phonetic || "");
      setTranslation(existingForLang.translation || "");
      setParsing(existingForLang.parsing || "");
      setSource(existingForLang.source || "Unknown/Common/Unattributed");
    } else {
      const sample = LANGUAGES[newLang].sample;
      setActiveId(sample.id);
      setInputText(sample.inputText);
      setPhonetic(sample.phonetic);
      setTranslation(sample.translation);
      setParsing(sample.parsing);
      setSource(sample.source);
    }
  }

  function insertDiacritic(char) {
    const el = textareaRef.current;
    if (!el) {
      handleInputChange(inputText + char);
      return;
    }
    const start = el.selectionStart ?? inputText.length;
    const end = el.selectionEnd ?? inputText.length;
    const updated = inputText.slice(0, start) + char + inputText.slice(end);
    handleInputChange(updated);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + char.length, start + char.length);
    });
  }

  function handleApiKeyChange(val) {
    setApiKey(val);
    try {
      const trimmed = val.trim();
      localStorage.setItem(API_KEY_STORAGE, trimmed);
      localStorage.setItem(LEGACY_KEY_STORAGE, trimmed);
    } catch {}
  }

  function handleSyncUrlChange(val) {
    setSyncUrl(val);
    try {
      localStorage.setItem(SYNC_URL_STORAGE, val.trim());
    } catch {}
  }

  function handleSyncTokenChange(val) {
    setSyncToken(val);
    try {
      localStorage.setItem(SYNC_TOKEN_STORAGE, val.trim());
    } catch {}
  }

  function toast(m) {
    setStatusMsg(m);
    setTimeout(() => setStatusMsg((cur) => (cur === m ? "" : cur)), 3200);
  }

  async function syncWithCloud(action = "sync", localList = entries, deleteId = null, silent = false) {
    const url = syncUrl.trim();
    const token = syncToken.trim();
    if (!url || !token) return;

    setSyncing(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          token,
          app: "modern_languages",
          action,
          entries: localList,
          id: deleteId
        })
      });
      const data = await res.json();
      if (!data.ok) {
        if (!silent) toast("Sync error: " + (data.error || "Unknown error"));
        return;
      }
      if (Array.isArray(data.entries)) {
        setEntries(data.entries);
        if (!silent) toast(`Synced (${data.entries.length} entries)`);
      }
    } catch (err) {
      if (!silent) toast("Sync failed: " + (err?.message || "Network error"));
    } finally {
      setSyncing(false);
    }
  }

  async function runAnalyze(rawSource, targetLang = selectedLang) {
    const cleanInput = String(rawSource || "").trim();
    if (!cleanInput) {
      setPhonetic("");
      setTranslation("");
      setParsing("");
      setSource("");
      return;
    }

    const cleanKey = apiKey.trim();
    if (!cleanKey) {
      setShowSettings(true);
      toast("Paste your Gemini API key above first");
      return;
    }

    const cfg = LANGUAGES[targetLang] || LANGUAGES.French;
    const seq = ++requestSeqRef.current;
    const wordCount = cleanInput.split(/\s+/).filter(Boolean).length;
    const shouldParse = wordCount <= 35;

    setLoading(true);
    setStatusMsg("");

    const systemPrompt = `You are an expert ${cfg.code} philologist, translator, and language tutor.
The user will provide ${cfg.code} text (a word, phrase, sentence, or short passage).

Return valid JSON with exactly four fields:
- "phonetic": Clear English phonetic pronunciation guide reflecting standard educated ${cfg.code} pronunciation, using " | " between words, hyphens between syllables, and ALL-CAPS for the primary stressed syllable.
- "translation": Natural, accurate English translation of the ${cfg.code} text (if a single word, give the primary meaning followed by 1–2 common nuances in parentheses).
- "parsing": ${
      shouldParse
        ? `An array of concise word-by-word morphological gloss strings (one string per word in order, NO markdown tables). Each word string must follow: "• [Word form] — [part of speech], [grammatical features] of [dictionary lemma] (\\"[contextual gloss]\\")" or for uninflected words: "• [Word form] — [part of speech] (\\"[gloss]\\")". ${cfg.grammarFocus}`
        : `An empty array [] because the input exceeds 35 words.`
    }
- "source": Identify the origin if the text is a recognizable quote, literary passage, poem, song lyric, film line, historical speech, or well-known proverb in ${cfg.code} (e.g., Author, Title, Section/Act/Chapter, or Proverb). If the input is a textbook exercise, everyday conversational sentence, invented phrase, or cannot be confidently identified, output the exact string: "Unknown/Common/Unattributed".`;

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${encodeURIComponent(cleanKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemPrompt }]
            },
            contents: [
              {
                role: "user",
                parts: [{ text: cleanInput }]
              }
            ],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
              responseSchema: {
                type: "OBJECT",
                properties: {
                  phonetic: { type: "STRING" },
                  translation: { type: "STRING" },
                  parsing: { type: "ARRAY", items: { type: "STRING" } },
                  source: { type: "STRING" }
                },
                required: ["phonetic", "translation", "parsing", "source"]
              }
            }
          })
        }
      );

      const data = await response.json();
      if (seq !== requestSeqRef.current) return;

      if (!response.ok) {
        const errMsg = data?.error?.message || `API error (${response.status})`;
        toast(errMsg);
        setLoading(false);
        return;
      }

      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        toast("Empty response from Gemini");
        setLoading(false);
        return;
      }

      const cleanedJson = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      const parsed = JSON.parse(cleanedJson);

      setPhonetic(parsed.phonetic || "");
      setTranslation(parsed.translation || "");
      setParsing(formatParsingBySentence(parsed.parsing, cleanInput));
      setSource((parsed.source || "").trim() || "Unknown/Common/Unattributed");
    } catch (err) {
      if (seq === requestSeqRef.current) {
        toast("Request failed: " + (err?.message || "Network error"));
      }
    } finally {
      if (seq === requestSeqRef.current) {
        setLoading(false);
      }
    }
  }

  async function handleListen() {
    if (audioState === "playing") {
      stopActiveAudio();
      return;
    }
    if (audioState === "loading") return;

    const cleanIn = inputText.trim();
    if (!cleanIn) return;

    const cleanKey = apiKey.trim();
    if (!cleanKey) {
      setShowSettings(true);
      toast("Paste your Gemini API key above first");
      return;
    }

    setAudioState("loading");

    try {
      const voiceName = langCfg.voice;
      const cacheKey = `${selectedLang}:${voiceName}:${cleanIn}`;
      let blob = audioCacheRef.current.get(cacheKey);

      if (!blob) {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL_NAME}:generateContent?key=${encodeURIComponent(cleanKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: {
                parts: [
                  {
                    text: `Read the user's ${selectedLang} text aloud directly in natural native ${selectedLang} pronunciation. Speak ONLY the provided text—do not add any introductory phrase, translation, or commentary.`
                  }
                ]
              },
              contents: [
                {
                  parts: [{ text: cleanIn }]
                }
              ],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName }
                  }
                }
              }
            })
          }
        );

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data?.error?.message || `Audio API error (${response.status})`);
        }

        const inlineData = data?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (!inlineData?.data) {
          throw new Error("No audio data returned");
        }

        if (inlineData.mimeType?.includes("wav")) {
          const bin = atob(inlineData.data);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          blob = new Blob([bytes], { type: "audio/wav" });
        } else {
          blob = pcm16ToWavBlob(inlineData.data, 24000);
        }
        audioCacheRef.current.set(cacheKey, blob);
      }

      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeAudioRef.current = audio;
      activeAudioUrlRef.current = url;
      setAudioState("playing");

      audio.onended = () => {
        if (activeAudioRef.current === audio) stopActiveAudio();
      };
      audio.onerror = () => {
        if (activeAudioRef.current === audio) stopActiveAudio();
      };

      await audio.play();
    } catch (err) {
      stopActiveAudio();
      toast("Audio error: " + (err?.message || "Playback failed"));
    }
  }

  function handleInputChange(val) {
    stopActiveAudio();
    setInputText(val);
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);

    if (!val.trim()) {
      requestSeqRef.current++;
      setLoading(false);
      setPhonetic("");
      setTranslation("");
      setParsing("");
      setSource("");
      return;
    }

    autoTimerRef.current = setTimeout(() => {
      runAnalyze(val, selectedLang);
    }, 700);
  }

  function handleClear() {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    stopActiveAudio();
    requestSeqRef.current++;
    setLoading(false);
    setInputText("");
    setPhonetic("");
    setTranslation("");
    setParsing("");
    setSource("");
  }

  function handleNew() {
    handleClear();
    setActiveId(null);
    toast(`New ${selectedLang} entry ready`);
  }

  function handleSave() {
    const cleanIn = inputText.trim();
    if (!cleanIn) {
      toast("Enter text first");
      return;
    }
    const now = new Date().toISOString();
    const cleanSource = source.trim() || "Unknown/Common/Unattributed";
    let updatedList;

    if (activeId && entries.some((e) => e.id === activeId)) {
      updatedList = entries.map((e) =>
        e.id === activeId
          ? {
              ...e,
              language: selectedLang,
              inputText: cleanIn,
              phonetic,
              translation,
              parsing,
              source: cleanSource,
              updatedAt: now
            }
          : e
      );
      toast("Updated entry");
    } else {
      const id = "entry-" + Date.now();
      updatedList = [
        {
          id,
          language: selectedLang,
          inputText: cleanIn,
          phonetic,
          translation,
          parsing,
          source: cleanSource,
          updatedAt: now
        },
        ...entries
      ];
      setActiveId(id);
      toast("Saved");
    }
    setEntries(updatedList);
    if (syncUrl.trim() && syncToken.trim()) {
      syncWithCloud("sync", updatedList, null, true);
    }
  }

  function handleLoad(entry) {
    if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    stopActiveAudio();
    const entryLang = entry.language && LANGUAGES[entry.language] ? entry.language : selectedLang;
    setSelectedLang(entryLang);
    try {
      localStorage.setItem(SELECTED_LANG_STORAGE, entryLang);
    } catch {}
    setActiveId(entry.id);
    setInputText(entry.inputText || "");
    setPhonetic(entry.phonetic || "");
    setTranslation(entry.translation || "");
    setParsing(entry.parsing || "");
    setSource(entry.source || "Unknown/Common/Unattributed");
    setDrawerOpen(false);
    toast(`Loaded ${entryLang} entry`);
  }

  function handleDelete(id, e) {
    e.stopPropagation();
    stopActiveAudio();
    const updatedList = entries.filter((item) => item.id !== id);
    setEntries(updatedList);
    if (activeId === id) setActiveId(null);
    toast("Deleted entry");
    if (syncUrl.trim() && syncToken.trim()) {
      syncWithCloud("delete", updatedList, id, true);
    }
  }

  async function handleCopy(text, fieldName) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(""), 1500);
    } catch {
      toast("Clipboard unavailable");
    }
  }

  const hasText = Boolean(inputText.trim());
  const syncConfigured = Boolean(syncUrl.trim() && syncToken.trim());
  const langEntriesCount = entries.filter((e) => e.language === selectedLang).length;
  const displayedEntries = drawerShowAll
    ? entries
    : entries.filter((e) => e.language === selectedLang);

  const pal = {
    bg: "#f5f5f7",
    card: "#ffffff",
    sub: "#f0f2f6",
    line: "#e2e5ec",
    fg: "#1d1d1f",
    mut: "#6e6e73",
    acc: "#0071e3",
    accFg: "#ffffff"
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: pal.bg,
        color: pal.fg,
        fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        padding: "20px 16px 48px"
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 16
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                backgroundColor: langCfg.badgeBg,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Palatino, Georgia, serif",
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: 0.8,
                border: "1px solid " + pal.line
              }}
            >
              {langCfg.short}
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>
                Modern Languages Translator
              </h1>
              <div style={{ fontSize: 13, color: pal.mut }}>
                French, German, Spanish &amp; Italian • Audio, Phonetics, Translation, Parsing &amp; Source
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
            <select
              aria-label="Select language"
              value={selectedLang}
              onChange={(e) => handleLanguageSwitch(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: 10,
                border: "1px solid " + pal.acc,
                backgroundColor: pal.card,
                color: pal.fg,
                fontWeight: 700,
                fontSize: 13,
                cursor: "pointer",
                outline: "none"
              }}
            >
              <option value="French">French</option>
              <option value="German">German</option>
              <option value="Spanish">Spanish</option>
              <option value="Italian">Italian</option>
            </select>

            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                border: "1px solid " + pal.line,
                backgroundColor: pal.card,
                color: apiKey && syncConfigured ? "#1e7e34" : pal.fg,
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer"
              }}
            >
              {apiKey ? (syncConfigured ? "Key & Sync ✓" : "Key ✓ / Sync") : "Setup"}
            </button>
            {syncConfigured && (
              <button
                type="button"
                disabled={syncing}
                onClick={() => syncWithCloud("sync", entries, null, false)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 10,
                  border: "1px solid " + pal.line,
                  backgroundColor: pal.card,
                  color: pal.fg,
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: syncing ? "wait" : "pointer"
                }}
              >
                {syncing ? "Syncing..." : "Sync"}
              </button>
            )}
            <button
              type="button"
              onClick={handleNew}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                border: "1px solid " + pal.line,
                backgroundColor: pal.card,
                color: pal.fg,
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer"
              }}
            >
              + New
            </button>
            <button
              type="button"
              onClick={handleSave}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                border: "none",
                backgroundColor: pal.acc,
                color: pal.accFg,
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer"
              }}
            >
              {activeId ? "Update" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                border: "1px solid " + pal.line,
                backgroundColor: pal.card,
                color: pal.fg,
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer"
              }}
            >
              Saved ({langEntriesCount}/{entries.length})
            </button>
          </div>
        </header>

        {showSettings && (
          <div
            style={{
              backgroundColor: pal.card,
              border: "1px solid " + pal.line,
              borderRadius: 14,
              padding: "14px",
              marginBottom: 14,
              display: "flex",
              flexDirection: "column",
              gap: 10
            }}
          >
            <div>
              <label
                htmlFor="gemini-key"
                style={{ display: "block", fontSize: 11, fontWeight: 700, color: pal.mut, marginBottom: 4 }}
              >
                GEMINI API KEY (SHARED ACROSS APPS ON THIS DEVICE)
              </label>
              <input
                id="gemini-key"
                type="password"
                value={apiKey}
                onChange={(e) => handleApiKeyChange(e.target.value)}
                placeholder="Paste AIzaSy... key from 1Password"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  border: "1px solid " + pal.line,
                  borderRadius: 8,
                  padding: "7px 10px",
                  fontSize: 14,
                  backgroundColor: pal.sub,
                  color: pal.fg,
                  outline: "none"
                }}
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <div style={{ flex: "2 1 260px" }}>
                <label
                  htmlFor="sync-url"
                  style={{ display: "block", fontSize: 11, fontWeight: 700, color: pal.mut, marginBottom: 4 }}
                >
                  GOOGLE APPS SCRIPT SYNC URL (OPTIONAL — SYNCS MAC, IPAD &amp; IPHONE)
                </label>
                <input
                  id="sync-url"
                  type="text"
                  value={syncUrl}
                  onChange={(e) => handleSyncUrlChange(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    border: "1px solid " + pal.line,
                    borderRadius: 8,
                    padding: "7px 10px",
                    fontSize: 14,
                    backgroundColor: pal.sub,
                    color: pal.fg,
                    outline: "none"
                  }}
                />
              </div>
              <div style={{ flex: "1 1 160px" }}>
                <label
                  htmlFor="sync-token"
                  style={{ display: "block", fontSize: 11, fontWeight: 700, color: pal.mut, marginBottom: 4 }}
                >
                  SYNC PASSPHRASE
                </label>
                <input
                  id="sync-token"
                  type="password"
                  value={syncToken}
                  onChange={(e) => handleSyncTokenChange(e.target.value)}
                  placeholder="Passphrase"
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    border: "1px solid " + pal.line,
                    borderRadius: 8,
                    padding: "7px 10px",
                    fontSize: 14,
                    backgroundColor: pal.sub,
                    color: pal.fg,
                    outline: "none"
                  }}
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              {syncConfigured && (
                <button
                  type="button"
                  onClick={() => syncWithCloud("sync", entries, null, false)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 8,
                    border: "none",
                    backgroundColor: pal.acc,
                    color: pal.accFg,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Sync Now
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                style={{
                  padding: "8px 14px",
                  borderRadius: 8,
                  border: "1px solid " + pal.line,
                  backgroundColor: pal.sub,
                  color: pal.fg,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                Done
              </button>
            </div>
          </div>
        )}

        {statusMsg && (
          <div
            style={{
              padding: "8px 14px",
              borderRadius: 10,
              backgroundColor: pal.sub,
              border: "1px solid " + pal.line,
              marginBottom: 12,
              fontSize: 13,
              color: pal.acc,
              fontWeight: 500
            }}
          >
            {statusMsg}
          </div>
        )}

        {/* 1. Source Language Input Box */}
        <section
          style={{
            backgroundColor: pal.card,
            border: "1px solid " + pal.line,
            borderRadius: 16,
            padding: 16,
            marginBottom: 14
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
              marginBottom: 8
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: pal.mut }}>
              INPUT ({selectedLang.toUpperCase()})
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
                  runAnalyze(inputText, selectedLang);
                }}
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  border: "none",
                  backgroundColor: loading ? pal.mut : pal.acc,
                  color: pal.accFg,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: loading ? "wait" : "pointer"
                }}
              >
                {loading ? "Analyzing..." : "Translate & Parse"}
              </button>
              <button
                type="button"
                disabled={!hasText || audioState === "loading"}
                onClick={handleListen}
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  border: "1px solid " + pal.line,
                  backgroundColor: pal.sub,
                  color: pal.fg,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: !hasText || audioState === "loading" ? "not-allowed" : "pointer",
                  opacity: !hasText ? 0.55 : 1
                }}
              >
                {audioState === "loading" ? "Loading..." : audioState === "playing" ? "Stop" : "Listen"}
              </button>
              <button
                type="button"
                onClick={() => handleCopy(inputText, "input")}
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  border: "1px solid " + pal.line,
                  backgroundColor: pal.sub,
                  color: pal.fg,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {copiedField === "input" ? "Copied!" : "Copy"}
              </button>
              <button
                type="button"
                onClick={handleClear}
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  border: "1px solid " + pal.line,
                  backgroundColor: pal.sub,
                  color: pal.fg,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                Clear
              </button>
            </div>
          </div>

          <textarea
            ref={textareaRef}
            value={inputText}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            autoFocus
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                e.preventDefault();
                if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
                runAnalyze(inputText, selectedLang);
              }
            }}
            rows={4}
            placeholder={langCfg.placeholder}
            style={{
              width: "100%",
              resize: "vertical",
              border: "none",
              outline: "none",
              backgroundColor: "transparent",
              color: pal.fg,
              fontSize: 19,
              lineHeight: 1.65,
              fontFamily: "Palatino, Georgia, serif"
            }}
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 5,
              paddingTop: 8,
              borderTop: "1px solid " + pal.line
            }}
          >
            {langCfg.diacritics.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => insertDiacritic(ch)}
                style={{
                  minWidth: 30,
                  padding: "3px 7px",
                  borderRadius: 6,
                  border: "1px solid " + pal.line,
                  backgroundColor: pal.sub,
                  color: pal.fg,
                  fontSize: 14,
                  fontFamily: "Palatino, Georgia, serif",
                  cursor: "pointer"
                }}
              >
                {ch}
              </button>
            ))}
          </div>
        </section>

        {/* 2. English Phonetic Equivalent */}
        <section
          style={{
            backgroundColor: pal.card,
            border: "1px solid " + pal.line,
            borderRadius: 16,
            padding: 16,
            marginBottom: 14
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: pal.mut }}>
              ENGLISH PHONETIC EQUIVALENT
            </span>
            <button
              type="button"
              onClick={() => handleCopy(phonetic, "phonetic")}
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                border: "1px solid " + pal.line,
                backgroundColor: pal.sub,
                color: pal.fg,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {copiedField === "phonetic" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div
            style={{
              minHeight: 38,
              fontSize: 16,
              lineHeight: 1.6,
              color: pal.fg,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word"
            }}
          >
            {phonetic || (
              <span style={{ color: pal.mut, fontSize: 14 }}>
                {selectedLang} phonetic pronunciation appears here...
              </span>
            )}
          </div>
        </section>

        {/* 3. English Translation */}
        <section
          style={{
            backgroundColor: pal.card,
            border: "1px solid " + pal.line,
            borderRadius: 16,
            padding: 16,
            marginBottom: 14
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: pal.mut }}>ENGLISH TRANSLATION</span>
            <button
              type="button"
              onClick={() => handleCopy(translation, "translation")}
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                border: "1px solid " + pal.line,
                backgroundColor: pal.sub,
                color: pal.fg,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {copiedField === "translation" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div
            style={{
              minHeight: 38,
              fontSize: 16,
              lineHeight: 1.6,
              color: pal.fg,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word"
            }}
          >
            {translation || (
              <span style={{ color: pal.mut, fontSize: 14 }}>
                English translation appears here...
              </span>
            )}
          </div>
        </section>

        {/* 4. Simple Parsing */}
        <section
          style={{
            backgroundColor: pal.card,
            border: "1px solid " + pal.line,
            borderRadius: 16,
            padding: 16,
            marginBottom: 14
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: pal.mut }}>
              SIMPLE PARSING (WORD-BY-WORD)
            </span>
            <button
              type="button"
              onClick={() => handleCopy(parsing, "parsing")}
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                border: "1px solid " + pal.line,
                backgroundColor: pal.sub,
                color: pal.fg,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {copiedField === "parsing" ? "Copied!" : "Copy"}
            </button>
          </div>
          <div
            style={{
              minHeight: 54,
              fontSize: 15,
              lineHeight: 1.75,
              color: pal.fg,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word"
            }}
          >
            {parsing || (
              <span style={{ color: pal.mut, fontSize: 14 }}>
                Word-by-word morphological parsing appears here...
              </span>
            )}
          </div>
        </section>

        {/* 5. Source (Editable) */}
        <section
          style={{
            backgroundColor: pal.card,
            border: "1px solid " + pal.line,
            borderRadius: 16,
            padding: 16
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8
            }}
          >
            <label htmlFor="source-field" style={{ fontSize: 12, fontWeight: 700, color: pal.mut }}>
              SOURCE
            </label>
            <button
              type="button"
              onClick={() => handleCopy(source, "source")}
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                border: "1px solid " + pal.line,
                backgroundColor: pal.sub,
                color: pal.fg,
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              {copiedField === "source" ? "Copied!" : "Copy"}
            </button>
          </div>
          <input
            id="source-field"
            type="text"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            placeholder="Unknown/Common/Unattributed"
            style={{
              width: "100%",
              boxSizing: "border-box",
              border: "1px solid " + pal.line,
              borderRadius: 8,
              padding: "8px 10px",
              fontSize: 15,
              backgroundColor: pal.sub,
              color: pal.fg,
              outline: "none"
            }}
          />
        </section>

        {/* Saved Entries Drawer */}
        {drawerOpen && (
          <div
            onClick={() => setDrawerOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0,0,0,0.45)",
              display: "flex",
              justifyContent: "flex-end",
              zIndex: 50
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 420,
                height: "100%",
                backgroundColor: pal.card,
                color: pal.fg,
                padding: 20,
                overflowY: "auto",
                borderLeft: "1px solid " + pal.line
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 12
                }}
              >
                <h2 style={{ margin: 0, fontSize: 18 }}>
                  Saved ({displayedEntries.length})
                </h2>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setDrawerShowAll((v) => !v)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: 8,
                      border: "1px solid " + pal.line,
                      backgroundColor: pal.sub,
                      color: pal.fg,
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    {drawerShowAll ? `${selectedLang} Only` : `All (${entries.length})`}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "1px solid " + pal.line,
                      backgroundColor: pal.sub,
                      color: pal.fg,
                      cursor: "pointer"
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {displayedEntries.map((entry) => {
                  const eLang = entry.language || "French";
                  const eCfg = LANGUAGES[eLang] || LANGUAGES.French;
                  return (
                    <div
                      key={entry.id}
                      onClick={() => handleLoad(entry)}
                      style={{
                        padding: 14,
                        borderRadius: 12,
                        border: "1px solid " + (entry.id === activeId ? pal.acc : pal.line),
                        backgroundColor: pal.sub,
                        cursor: "pointer"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <span
                            style={{
                              padding: "2px 6px",
                              borderRadius: 5,
                              backgroundColor: eCfg.badgeBg,
                              color: "#ffffff",
                              fontSize: 10,
                              fontWeight: 700
                            }}
                          >
                            {eCfg.short}
                          </span>
                          <strong
                            style={{
                              fontSize: 16,
                              fontFamily: "Palatino, Georgia, serif"
                            }}
                          >
                            {entry.inputText}
                          </strong>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(entry.id, e)}
                          style={{
                            border: "none",
                            background: "transparent",
                            color: "#e04848",
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: "pointer"
                          }}
                        >
                          Delete
                        </button>
                      </div>
                      {entry.translation && (
                        <div style={{ marginTop: 4, fontSize: 13, color: pal.mut }}>{entry.translation}</div>
                      )}
                      {entry.source && (
                        <div style={{ marginTop: 4, fontSize: 12, color: pal.mut }}>
                          Source: {entry.source}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
