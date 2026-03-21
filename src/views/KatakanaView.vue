<template>
  <div
    class="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-5 pb-32 bg-cat-bg box-border transition-colors duration-300"
  >
    <div class="w-full max-w-[650px] mb-4 sm:mb-6">
      <button @click="goBack" class="flex items-center gap-1 sm:gap-2 text-cat-text font-bold hover:text-cat-primary transition-colors cursor-pointer group">
        <span class="text-xl sm:text-2xl group-hover:-translate-x-1 transition-transform">⬅️</span>
        <span class="text-base sm:text-lg text-nowrap">返回貓咪教室</span>
      </button>
    </div>

    <div class="text-center mb-6 sm:mb-10">
      <h1 class="text-[clamp(24px,8vw,40px)] text-cat-text font-bold font-sans drop-shadow-[2px_2px_0px_rgba(244,143,177,0.3)]">
        片假名練習教室 🐾
      </h1>
      <p class="text-cat-subtext font-bold mt-2 text-sm sm:text-lg italic">點擊卡片查看外來語單字！Meow~</p>
    </div>

    <div class="grid grid-cols-5 gap-2 sm:gap-4 w-full max-w-[650px] justify-items-center">
      <div 
        v-for="(item, index) in gojuonList" :key="index"
        class="group w-full aspect-square flex flex-col justify-center items-center relative overflow-visible select-none outline-none"
        :class="[item.kana ? 'bg-white border-[2px] sm:border-[4px] border-[#f7f3e9] rounded-t-[15px] sm:rounded-t-[25px] rounded-b-[10px] sm:rounded-b-[18px] cursor-pointer transition-all duration-200 shadow-[0_4px_0_#f0e6cc] hover:border-cat-accent hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_8px_0_#f8bbd0] active:translate-y-[2px] active:shadow-[0_2px_0_#f8bbd0]' : 'bg-transparent border-none shadow-none cursor-default']"
        @click="item.kana ? openDetail(item) : null"
      >
        <template v-if="item.kana">
          <div class="absolute -top-[10px] sm:-top-[16px] left-0 w-full h-[15px] sm:h-[25px]">
            <span class="absolute w-0 h-0 border-l-[8px] sm:border-l-[14px] border-r-[8px] sm:border-r-[14px] border-b-[12px] sm:border-b-[22px] border-transparent border-b-[#fff3e0] rounded-[4px] left-1 -rotate-15 transition-colors group-hover:border-b-[#f8bbd0]"></span>
            <span class="absolute w-0 h-0 border-l-[8px] sm:border-l-[14px] border-r-[8px] sm:border-r-[14px] border-b-[12px] sm:border-b-[22px] border-transparent border-b-[#fff3e0] rounded-[4px] right-1 rotate-15 transition-colors group-hover:border-b-[#f8bbd0]"></span>
          </div>
          <div class="text-[clamp(20px,5.5vw,48px)] font-bold text-cat-text leading-none">{{ item.kana }}</div>
          <div class="text-[clamp(10px,2.5vw,18px)] text-cat-subtext mt-0.5 sm:mt-1 font-medium">{{ item.romaji }}</div>
        </template>
      </div>
    </div>

    <div class="fixed bottom-0 left-0 w-full p-4 sm:p-8 flex justify-center pointer-events-none z-40">
      <button @click="startQuiz" class="pointer-events-auto bg-cat-primary text-white text-lg sm:text-2xl font-bold py-3 sm:py-5 px-10 sm:px-16 rounded-full shadow-[0_5px_0_#d84315] hover:bg-orange-500 transition-all flex items-center gap-3 group">
        <span>開始測驗</span>
        <span class="group-hover:rotate-12 transition-transform text-2xl sm:text-3xl">🐾</span>
      </button>
    </div>

    <transition name="detail-fade">
      <div 
        v-if="isDetailActive" 
        ref="detailContainer"
        @scroll="handleDetailScroll"
        class="fixed inset-0 z-50 bg-cat-bg overflow-y-auto grow custom-scrollbar"
      >
        <div class="sticky top-0 z-30 w-full flex flex-col items-center">
          <div class="absolute inset-0 bg-white/80 backdrop-blur-md border-b border-cat-accent/20 transition-opacity duration-200" :style="{ opacity: Math.min(scrollOffset / 150, 1) }"></div>
          <button @click="closeDetail" class="absolute top-6 right-6 text-3xl text-cat-subtext hover:text-cat-primary z-40 bg-white/50 rounded-full w-10 h-10 flex items-center justify-center">✕</button>
          <div class="relative flex flex-col items-center transition-all duration-100 ease-out z-30 pt-16 pb-6" :style="headerStyle">
            <div @click="speakJapanese(selectedItem.kana)" class="font-bold text-cat-text cursor-pointer leading-none drop-shadow-sm">{{ selectedItem.kana }}</div>
            <div class="text-xl text-cat-subtext font-bold mt-2 uppercase tracking-widest" :style="{ opacity: 1 - scrollOffset / 100 }">{{ selectedItem.romaji }}</div>
          </div>
        </div>

        <div class="relative z-10 w-full max-w-4xl mx-auto px-4 pb-20 mt-4">
          <h3 class="text-xl font-bold text-cat-text mb-6 flex items-center gap-2 px-2"><span>🐾</span> 片假名常用外來語</h3>
          <div class="grid grid-cols-2 gap-3 sm:gap-6">
            <div v-for="(vocab, idx) in vocabulary[selectedItem.kana]" :key="idx" @click="speakJapanese(vocab.word)" class="bg-white p-4 sm:p-6 rounded-[24px] flex flex-col justify-center items-center text-center cursor-pointer hover:border-cat-accent border-2 border-transparent transition-all shadow-sm hover:shadow-md active:bg-pink-50 min-h-[120px]">
              <div class="text-2xl sm:text-3xl font-bold text-cat-text mb-1">{{ vocab.word }}</div>
              <div class="text-sm text-cat-subtext italic mb-2">{{ vocab.romaji }}</div>
              <div class="text-cat-primary font-bold text-lg border-t border-cat-bg w-full pt-2 mt-auto">{{ vocab.mean }}</div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <transition name="quiz-fade">
      <div v-if="isQuizActive" class="fixed inset-0 z-50 bg-cat-bg flex flex-col items-center h-screen overflow-hidden p-6 sm:p-10">
        <button @click="isQuizActive = false" class="absolute top-4 right-4 sm:top-8 sm:right-8 text-3xl sm:text-5xl text-cat-subtext hover:text-cat-primary transition-colors z-50">✕</button>
        <div class="flex flex-col items-center w-full max-w-[800px] h-full justify-evenly">
          <div class="text-cat-subtext font-bold text-lg sm:text-2xl tracking-widest shrink-0">第 {{ currentQuestionIndex + 1 }} / 10 題</div>
          <div class="bg-white rounded-[30px] sm:rounded-[60px] shadow-2xl flex items-center justify-center border-[4px] sm:border-[12px] border-white relative w-full max-w-[280px] sm:max-w-[450px] aspect-square max-h-[35vh] shrink-0">
            <div class="absolute -top-[5%] left-1/2 -translate-x-1/2 flex justify-between w-[60%] pointer-events-none">
              <div class="w-0 h-0 border-l-[15px] sm:border-l-[25px] border-r-[15px] sm:border-r-[25px] border-b-[25px] sm:border-b-[40px] border-transparent border-b-black -rotate-12"></div>
              <div class="w-0 h-0 border-l-[15px] sm:border-l-[25px] border-r-[15px] sm:border-r-[25px] border-b-[25px] sm:border-b-[40px] border-transparent border-b-black rotate-12"></div>
            </div>
            <div class="text-cat-text font-bold leading-none select-none" style="font-size: min(20vh, 20vw);">{{ quizQuestion.kana }}</div>
          </div>
          <div class="grid grid-cols-2 gap-4 sm:gap-6 w-full max-w-[400px] sm:max-w-[600px] max-h-[40vh]">
            <button v-for="(option, idx) in quizOptions" :key="idx" @click="handleAnswer(option)" :disabled="showFeedback" class="flex items-center justify-center bg-white border-[3px] sm:border-[6px] rounded-[20px] sm:rounded-[35px] font-bold transition-all shadow-[0_4px_0_#f0e6cc] h-[8vh] sm:h-[12vh] text-2xl sm:text-5xl" :class="[showFeedback && option === quizQuestion.romaji ? 'bg-green-50 border-green-500 text-green-600 shadow-[0_5px_0_#166534]' : '', showFeedback && selectedAnswer === option && option !== quizQuestion.romaji ? 'bg-red-50 border-red-500 text-red-600 shadow-[0_5px_0_#991b1b]' : '', showFeedback && option !== quizQuestion.romaji && selectedAnswer !== option ? 'bg-gray-100 border-gray-200 text-gray-300 grayscale opacity-40 shadow-none' : '', !showFeedback ? 'border-[#f7f3e9] text-cat-text hover:border-cat-accent active:translate-y-1' : '']">{{ option }}</button>
          </div>
        </div>
        <div v-if="quizEnded" class="fixed inset-0 bg-white/95 flex flex-col items-center justify-center z-[60] p-6 text-center">
          <div class="text-[15vh] mb-4 animate-bounce">🏆</div>
          <h2 class="text-3xl sm:text-5xl font-bold text-cat-text mb-4">測驗結束！好厲害喵！</h2>
          <p class="text-xl sm:text-3xl text-cat-subtext mb-8 font-medium">答對題數：{{ score }} / 10</p>
          <button @click="isQuizActive = false; quizEnded = false;" class="bg-cat-primary text-white py-4 px-12 sm:px-20 rounded-full text-xl sm:text-3xl font-bold shadow-2xl">返回教室 🐾</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
const goBack = () => router.back();

const isDetailActive = ref(false);
const selectedItem = ref({});
const scrollOffset = ref(0);
const isQuizActive = ref(false);
const currentQuestionIndex = ref(0);
const quizQuestion = ref({});
const quizOptions = ref([]);
const showFeedback = ref(false);
const selectedAnswer = ref(null);
const score = ref(0);
const quizEnded = ref(false);

const handleDetailScroll = (e) => { scrollOffset.value = e.target.scrollTop; };
const headerStyle = computed(() => {
  const threshold = 150;
  const scale = Math.max(0.4, 1 - (scrollOffset.value / threshold) * 0.6);
  const translateY = Math.min(scrollOffset.value * 0.2, 20);
  return { fontSize: `clamp(4rem, ${scale * 10}rem, 10rem)`, transform: `translateY(-${translateY}px)` };
});

const openDetail = (item) => { selectedItem.value = item; isDetailActive.value = true; speakJapanese(item.kana); document.body.style.overflow = "hidden"; };
const closeDetail = () => { isDetailActive.value = false; document.body.style.overflow = ""; };

// --- 🎯 片假名單字庫 (精選外來語) ---
const vocabulary = {
  "ア": [{ word: "アイス", romaji: "aisu", mean: "冰淇淋" }, { word: "アメリカ", romaji: "amerika", mean: "美國" }, { word: "アクセサリー", romaji: "akusesarii", mean: "飾品" }],
  "イ": [{ word: "インク", romaji: "inku", mean: "墨水" }, { word: "イギリス", romaji: "igirisu", mean: "英國" }, { word: "イラスト", romaji: "irasuto", mean: "插畫" }],
  "ウ": [{ word: "ウイスキー", romaji: "uisukii", mean: "威士忌" }, { word: "ウェイター", romaji: "ueitaa", mean: "服務生" }, { word: "ウイルス", romaji: "uirusu", mean: "病毒" }],
  "エ": [{ word: "エアコン", romaji: "eakon", mean: "空調" }, { word: "エレベーター", romaji: "erebeetaa", mean: "電梯" }, { word: "エプロン", romaji: "epuron", mean: "圍裙" }],
  "オ": [{ word: "オレンジ", romaji: "orenji", mean: "柳橙" }, { word: "オートバイ", romaji: "ootobai", mean: "摩托車" }, { word: "オイル", romaji: "oiru", mean: "油" }],
  "カ": [{ word: "カメラ", romaji: "kamera", mean: "相機" }, { word: "カレー", romaji: "karee", mean: "咖哩" }, { word: "カレンダー", romaji: "karenda", mean: "日曆" }],
  "キ": [{ word: "ギター", romaji: "gitaa", mean: "吉他" }, { word: "キャンプ", romaji: "kyanpu", mean: "露營" }, { word: "キッチン", romaji: "kicchin", mean: "廚房" }],
  "ク": [{ word: "クラス", romaji: "kurasu", mean: "班級" }, { word: "クリスマス", romaji: "kurisumasu", mean: "聖誕節" }, { word: "クリーニング", romaji: "kuriiningu", mean: "乾洗" }],
  "ケ": [{ word: "ケーキ", romaji: "keeki", mean: "蛋糕" }, { word: "ケチャップ", romaji: "kechappu", mean: "番茄醬" }, { word: "ケース", romaji: "keesu", mean: "盒子" }],
  "コ": [{ word: "コーヒー", romaji: "koohii", mean: "咖啡" }, { word: "コップ", romaji: "koppu", mean: "杯子" }, { word: "コンピューター", romaji: "konpyuutaa", mean: "電腦" }],
  // ... 其餘 36 個片假名可以依此類推補齊
  "テ": [{ word: "テレビ", romaji: "terebi", mean: "電視" }, { word: "テーブル", romaji: "teeburu", mean: "桌子" }, { word: "テスト", romaji: "tesuto", mean: "測驗" }],
  "パ": [{ word: "パン", romaji: "pan", mean: "麵包" }, { word: "ピアノ", romaji: "piano", mean: "鋼琴" }, { word: "パーティー", romaji: "paatii", mean: "派對" }]
};

const gojuonList = ref([
  { kana: "ア", romaji: "a" }, { kana: "イ", romaji: "i" }, { kana: "ウ", romaji: "u" }, { kana: "エ", romaji: "e" }, { kana: "オ", romaji: "o" },
  { kana: "カ", romaji: "ka" }, { kana: "キ", romaji: "ki" }, { kana: "ク", romaji: "ku" }, { kana: "ケ", romaji: "ke" }, { kana: "コ", romaji: "ko" },
  { kana: "サ", romaji: "sa" }, { kana: "シ", romaji: "shi" }, { kana: "ス", romaji: "su" }, { kana: "セ", romaji: "se" }, { kana: "ソ", romaji: "so" },
  { kana: "タ", romaji: "ta" }, { kana: "チ", romaji: "chi" }, { kana: "ツ", romaji: "tsu" }, { kana: "テ", romaji: "te" }, { kana: "ト", romaji: "to" },
  { kana: "ナ", romaji: "na" }, { kana: "ニ", romaji: "ni" }, { kana: "ヌ", romaji: "nu" }, { kana: "ネ", romaji: "ne" }, { kana: "ノ", romaji: "no" },
  { kana: "ハ", romaji: "ha" }, { kana: "ヒ", romaji: "hi" }, { kana: "フ", romaji: "fu" }, { kana: "ヘ", romaji: "he" }, { kana: "ホ", romaji: "ho" },
  { kana: "マ", romaji: "ma" }, { kana: "ミ", romaji: "mi" }, { kana: "ム", romaji: "mu" }, { kana: "メ", romaji: "me" }, { kana: "モ", romaji: "mo" },
  { kana: "ヤ", romaji: "ya" }, { kana: "", romaji: "" }, { kana: "ユ", romaji: "yu" }, { kana: "", romaji: "" }, { kana: "ヨ", romaji: "yo" },
  { kana: "ラ", romaji: "ra" }, { kana: "リ", romaji: "ri" }, { kana: "ル", romaji: "ru" }, { kana: "レ", romaji: "re" }, { kana: "ロ", romaji: "ro" },
  { kana: "ワ", romaji: "wa" }, { kana: "", romaji: "" }, { kana: "", romaji: "" }, { kana: "", romaji: "" }, { kana: "ヲ", romaji: "wo" },
  { kana: "ン", romaji: "n" }, { kana: "", romaji: "" }, { kana: "", romaji: "" }, { kana: "", romaji: "" }, { kana: "", romaji: "" }
]);

const speakJapanese = (text) => {
  if (!text) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP"; utterance.rate = 0.7; utterance.pitch = 1.3;
  window.speechSynthesis.speak(utterance);
};

const startQuiz = () => { isQuizActive.value = true; currentQuestionIndex.value = 0; score.value = 0; quizEnded.value = false; generateNewQuestion(); };
const generateNewQuestion = () => {
  showFeedback.value = false; selectedAnswer.value = null;
  const validList = gojuonList.value.filter((i) => i.kana);
  const randomTarget = validList[Math.floor(Math.random() * validList.length)];
  quizQuestion.value = randomTarget;
  const wrongOptions = validList.filter((i) => i.romaji !== randomTarget.romaji).sort(() => Math.random() - 0.5).slice(0, 3).map((i) => i.romaji);
  quizOptions.value = [randomTarget.romaji, ...wrongOptions].sort(() => Math.random() - 0.5);
};
const handleAnswer = (option) => {
  selectedAnswer.value = option; showFeedback.value = true;
  if (option === quizQuestion.value.romaji) score.value++;
  setTimeout(() => { if (currentQuestionIndex.value < 9) { currentQuestionIndex.value++; generateNewQuestion(); } else { quizEnded.value = true; } }, 1000);
};
</script>

<style scoped>
.quiz-fade-enter-active, .quiz-fade-leave-active,
.detail-fade-enter-active, .detail-fade-leave-active { transition: opacity 0.3s ease; }
.quiz-fade-enter-from, .quiz-fade-leave-to,
.detail-fade-enter-from, .detail-fade-leave-to { opacity: 0; }

@keyframes pop { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.animate-pop { animation: pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #e0d9c6; border-radius: 10px; }
</style>