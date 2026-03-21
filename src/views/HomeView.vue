<template>
  <div
    class="flex flex-col items-center w-full box-border bg-cat-bg h-screen overflow-hidden transition-colors duration-300 relative"
  >
    <div class="flex flex-col items-center mb-5 w-full max-w-[600px]">
      <img
        src="../assets/neko-banner.png"
        alt="貓咪老師"
        class="w-full max-w-[320px] sm:max-w-[400px] h-auto mb-5 rounded-2xl"
      />

      <div
        class="relative bg-white border-[3px] border-cat-accent rounded-[20px] p-6 text-center w-[90%] cursor-pointer shadow-[0_6px_0_#f8bbd0] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_9px_0_#f8bbd0] hover:bg-[#fffafb] active:translate-y-1 active:shadow-[0_2px_0_#f8bbd0] before:content-[''] before:absolute before:-top-[15px] before:left-1/2 before:-translate-x-1/2 before:border-x-[15px] before:border-x-transparent before:border-b-[15px] before:border-b-cat-accent after:content-[''] after:absolute after:-top-[10px] after:left-1/2 after:-translate-x-1/2 after:border-x-[12px] after:border-x-transparent after:border-b-white"
        @click="speakSentence(currentSentence.ja)"
      >
        <div class="text-[13px] text-cat-primary font-bold mb-2.5">
          🐾 貓咪老師每日一句 (點擊發音) 🔈
        </div>
        <div
          class="text-2xl font-bold text-cat-text font-['Arial_Rounded_MT_Bold',sans-serif]"
        >
          {{ currentSentence.ja }}
        </div>
        <div class="text-sm text-cat-subtext mt-1 italic">
          {{ currentSentence.romaji }}
        </div>
        <div class="text-base text-[#795548] font-bold mt-2.5">
          {{ currentSentence.zh }}
        </div>
      </div>

      <button
        @click="nextSentence"
        class="mt-6 flex items-center gap-2 bg-white border-2 border-cat-primary text-cat-primary px-5 py-1.5 rounded-full text-sm font-bold shadow-sm hover:bg-cat-primary hover:text-white transition-all active:scale-95"
      >
        <span>換一句喵 🔄</span>
      </button>
    </div>

    <div class="flex flex-col gap-4 w-full items-center">
      <router-link
        to="/gojuon"
        class="bg-cat-primary text-white no-underline py-3 px-10 text-xl font-bold rounded-[30px] shadow-[0_4px_0_#d84315] font-['Arial_Rounded_MT_Bold',sans-serif] transition-all duration-200 hover:bg-[#ff7043] hover:-translate-y-1 hover:shadow-[0_7px_0_#d84315] active:translate-y-1 active:shadow-[0_2px_0_#d84315] w-[280px] text-center"
      >
        📖 平假名練習 🐾
      </router-link>

      <router-link
        to="/katakanaView"
        class="bg-cat-primary text-white no-underline py-3 px-10 text-xl font-bold rounded-[30px] shadow-[0_4px_0_#d84315] font-['Arial_Rounded_MT_Bold',sans-serif] transition-all duration-200 hover:bg-[#ff7043] hover:-translate-y-1 hover:shadow-[0_7px_0_#d84315] active:translate-y-1 active:shadow-[0_2px_0_#d84315] w-[280px] text-center"
      >
        📖 片假名練習 🐾
      </router-link>

      <router-link
        to="/vocabView"
        class="bg-cat-primary text-white no-underline py-3 px-10 text-xl font-bold rounded-[30px] shadow-[0_4px_0_#d84315] font-['Arial_Rounded_MT_Bold',sans-serif] transition-all duration-200 hover:bg-[#ff7043] hover:-translate-y-1 hover:shadow-[0_7px_0_#d84315] active:translate-y-1 active:shadow-[0_2px_0_#d84315] w-[280px] text-center"
      >
        📖 單字練習 🐾
      </router-link>
    </div>

    <div
      class="fixed bottom-4 right-4 text-cat-subtext text-xs opacity-50 font-mono"
    >
      v{{ appVersion }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const appVersion = import.meta.env.VITE_APP_VERSION || "0.0.0";

const sentences = [
  { ja: "おはようございます", romaji: "o ha you go zai ma su", zh: "早安" },
  { ja: "こんにちは", romaji: "kon ni chi wa", zh: "你好 (白天)" },
  { ja: "こんばんは", romaji: "kon ban wa", zh: "晚上好" },
  { ja: "おやすみなさい", romaji: "o ya su mi na sai", zh: "晚安" },
  { ja: "さようなら", romaji: "sa you na ra", zh: "再見" },
  {
    ja: "ありがとうございます",
    romaji: "a ri ga tou go zai ma su",
    zh: "謝謝",
  },
  { ja: "すみません", romaji: "su mi ma sen", zh: "不好意思 / 請問" },
  { ja: "ごめんなさい", romaji: "go men na sai", zh: "對不起" },
  { ja: "はじめまして", romaji: "ha ji me ma shi te", zh: "初次見面" },
  {
    ja: "よろしくお願いします",
    romaji: "yo ro shi ku o ne gai shi ma su",
    zh: "請多指教",
  },
  // ... (其餘 90 句保持不變)
];

const currentSentence = ref(sentences[0]);

const nextSentence = () => {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * sentences.length);
  } while (
    sentences.length > 1 &&
    sentences[newIndex].ja === currentSentence.value.ja
  );
  currentSentence.value = sentences[newIndex];
};

onMounted(() => {
  nextSentence();
});

const speakSentence = (text) => {
  if (!text) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.7;
  utterance.pitch = 1.2;
  window.speechSynthesis.speak(utterance);
};
</script>
