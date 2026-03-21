<template>
  <div
    class="h-screen w-full flex flex-col bg-cat-bg box-border transition-colors duration-300 overflow-hidden relative"
  >
    <div class="shrink-0 p-4 sm:p-6 w-full max-w-[650px] mx-auto z-20">
      <button
        @click="goBack"
        class="flex items-center gap-1 sm:gap-2 text-cat-text font-bold hover:text-cat-primary transition-colors cursor-pointer group"
      >
        <span class="text-xl sm:text-2xl group-hover:-translate-x-1 transition-transform">⬅️</span>
        <span class="text-base sm:text-lg text-nowrap">返回貓咪教室</span>
      </button>
    </div>

    <div class="text-center mb-6 sm:mb-10 shrink-0">
      <h1
        class="text-[clamp(24px,8vw,40px)] text-cat-text font-bold font-sans drop-shadow-[2px_2px_0px_rgba(244,143,177,0.3)]"
      >
        {{ selectedCategory ? selectedCategory.name : '主題單字館 🐾' }}
      </h1>
      <p class="text-cat-subtext font-bold mt-2 text-sm sm:text-lg italic">
        {{ selectedCategory ? '點擊卡片聽發音！🔈 Meow~' : '想學習哪一種類別的單字呢？Meow~' }}
      </p>
    </div>

    <transition name="fade-slide" mode="out-in">
      <div
        v-if="!selectedCategory"
        key="menu"
        class="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-8"
      >
        <div
          class="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl mx-auto pb-20"
        >
          <div
            v-for="(cat, key) in vocabData"
            :key="key"
            @click="selectCategory(cat)"
            class="group relative bg-white border-[2px] sm:border-[4px] border-[#f7f3e9] rounded-t-[25px] rounded-b-[18px] p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 shadow-[0_6px_0_#f0e6cc] hover:-translate-y-1 hover:shadow-[0_9px_0_#f8bbd0] hover:border-cat-accent active:translate-y-1 active:shadow-none"
          >
            <div
              class="absolute -top-3 left-1/2 -translate-x-1/2 flex justify-between w-20 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <div class="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[15px] border-transparent border-b-cat-accent -rotate-12"></div>
              <div class="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[15px] border-transparent border-b-cat-accent rotate-12"></div>
            </div>

            <div class="text-5xl mb-4 group-hover:scale-110 transition-transform">
              {{ cat.icon }}
            </div>
            <div class="text-lg font-bold text-cat-text font-sans">{{ cat.name }}</div>
            <div class="text-xs text-cat-subtext mt-1 italic font-medium">
              {{ cat.words.length }} Words
            </div>
          </div>
        </div>
      </div>

      <div
        v-else
        key="list"
        class="flex-1 overflow-y-auto custom-scrollbar p-4 pb-32"
      >
        <div class="max-w-4xl mx-auto">
          <div class="flex justify-start mb-6 px-2">
            <button
              @click="selectedCategory = null"
              class="text-cat-primary font-bold hover:underline flex items-center gap-1"
            >
              ⬅️ 重選類別
            </button>
          </div>

          <div class="grid grid-cols-2 gap-3 sm:gap-6">
            <div
              v-for="(vocab, idx) in selectedCategory.words"
              :key="idx"
              @click="speakJapanese(vocab.ja)"
              class="group bg-white border-[2px] sm:border-[4px] border-[#f7f3e9] rounded-t-[20px] rounded-b-[15px] p-4 sm:p-6 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-200 shadow-[0_4px_0_#f0e6cc] hover:border-cat-accent hover:-translate-y-1 hover:shadow-[0_8px_0_#f8bbd0] active:translate-y-[2px] active:shadow-none min-h-[120px]"
            >
              <div class="text-2xl sm:text-3xl font-bold text-cat-text mb-1 font-sans">
                {{ vocab.ja }}
              </div>
              <div class="text-xs text-cat-subtext italic mb-2 uppercase font-medium">
                {{ vocab.romaji }}
              </div>
              <div
                class="text-cat-primary font-bold text-base border-t border-cat-bg w-full pt-2 mt-auto"
              >
                {{ vocab.zh }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <div
      class="fixed bottom-4 right-4 text-cat-subtext text-[10px] opacity-30 font-mono z-50"
    >
      v{{ appVersion }}
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
// ✨ 1. 匯入剛剛建立的 JSON 資料
import vocabData from "@/data/vocabulary.json"; 

const router = useRouter();
const appVersion = import.meta.env.VITE_APP_VERSION || "1.0.0";
const selectedCategory = ref(null);

const goBack = () => {
  if (selectedCategory.value) {
    selectedCategory.value = null;
  } else {
    router.push("/");
  }
};

const selectCategory = (cat) => {
  selectedCategory.value = cat;
};

const speakJapanese = (text) => {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.7;
  utterance.pitch = 1.2;
  window.speechSynthesis.speak(utterance);
};

</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e0d9c6;
  border-radius: 10px;
}
</style>
