<template>
  <div
    class="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-5 pb-32 bg-cat-bg box-border transition-colors duration-300"
  >
    <div class="w-full max-w-[650px] mb-4 sm:mb-6">
      <button
        @click="goBack"
        class="flex items-center gap-1 sm:gap-2 text-cat-text font-bold hover:text-cat-primary transition-colors cursor-pointer group"
      >
        <span
          class="text-xl sm:text-2xl group-hover:-translate-x-1 transition-transform"
          >⬅️</span
        >
        <span class="text-base sm:text-lg text-nowrap">返回貓咪教室</span>
      </button>
    </div>

    <div class="text-center mb-6 sm:mb-10">
      <h1
        class="text-[clamp(24px,8vw,40px)] text-cat-text font-bold font-sans drop-shadow-[2px_2px_0px_rgba(244,143,177,0.3)]"
      >
        平假名練習教室 🐾
      </h1>
      <p class="text-cat-subtext font-bold mt-2 text-sm sm:text-lg italic">
        點擊卡片查看 10 個單字與發音！Meow~
      </p>
    </div>

    <div
      class="grid grid-cols-5 gap-2 sm:gap-4 w-full max-w-[650px] justify-items-center"
    >
      <div
        v-for="(item, index) in gojuonList"
        :key="index"
        class="group w-full aspect-square flex flex-col justify-center items-center relative overflow-visible select-none outline-none"
        :class="[
          item.kana
            ? 'bg-white border-[2px] sm:border-[4px] border-[#f7f3e9] rounded-t-[15px] sm:rounded-t-[25px] rounded-b-[10px] sm:rounded-b-[18px] cursor-pointer transition-all duration-200 shadow-[0_4px_0_#f0e6cc] hover:border-cat-accent hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_8px_0_#f8bbd0] active:translate-y-[2px] active:shadow-[0_2px_0_#f8bbd0]'
            : 'bg-transparent border-none shadow-none cursor-default',
        ]"
        @click="item.kana ? openDetail(item) : null"
      >
        <template v-if="item.kana">
          <div
            class="absolute -top-[10px] sm:-top-[16px] left-0 w-full h-[15px] sm:h-[25px]"
          >
            <span
              class="absolute w-0 h-0 border-l-[8px] sm:border-l-[14px] border-r-[8px] sm:border-r-[14px] border-b-[12px] sm:border-b-[22px] border-transparent border-b-[#fff3e0] rounded-[4px] left-1 -rotate-15 transition-colors group-hover:border-b-[#f8bbd0]"
            ></span>
            <span
              class="absolute w-0 h-0 border-l-[8px] sm:border-l-[14px] border-r-[8px] sm:border-r-[14px] border-b-[12px] sm:border-b-[22px] border-transparent border-b-[#fff3e0] rounded-[4px] right-1 rotate-15 transition-colors group-hover:border-b-[#f8bbd0]"
            ></span>
          </div>
          <div
            class="text-[clamp(20px,5.5vw,48px)] font-bold text-cat-text leading-none"
          >
            {{ item.kana }}
          </div>
          <div
            class="text-[clamp(10px,2.5vw,18px)] text-cat-subtext mt-0.5 sm:mt-1 font-medium"
          >
            {{ item.romaji }}
          </div>
        </template>
      </div>
    </div>

    <div
      class="fixed bottom-0 left-0 w-full p-4 sm:p-8 flex justify-center pointer-events-none z-40"
    >
      <button
        @click="startQuiz"
        class="pointer-events-auto bg-cat-primary text-white text-lg sm:text-2xl font-bold py-3 sm:py-5 px-10 sm:px-16 rounded-full shadow-[0_5px_0_#d84315] hover:bg-orange-500 transition-all flex items-center gap-3 group"
      >
        <span>開始測驗</span>
        <span
          class="group-hover:rotate-12 transition-transform text-2xl sm:text-3xl"
          >🐾</span
        >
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
          <div
            class="absolute inset-0 bg-white/80 backdrop-blur-md border-b border-cat-accent/20 transition-opacity duration-200"
            :style="{ opacity: Math.min(scrollOffset / 150, 1) }"
          ></div>

          <button
            @click="closeDetail"
            class="absolute top-6 right-6 text-3xl text-cat-subtext hover:text-cat-primary z-40 bg-white/50 rounded-full w-10 h-10 flex items-center justify-center"
          >
            ✕
          </button>

          <div
            class="relative flex flex-col items-center transition-all duration-100 ease-out z-30 pt-16 pb-6"
            :style="headerStyle"
          >
            <div
              @click="speakJapanese(selectedItem.kana)"
              class="font-bold text-cat-text cursor-pointer leading-none drop-shadow-sm"
            >
              {{ selectedItem.kana }}
            </div>
            <div
              class="text-xl text-cat-subtext font-bold mt-2 uppercase tracking-widest"
              :style="{ opacity: 1 - scrollOffset / 100 }"
            >
              {{ selectedItem.romaji }}
            </div>
          </div>
        </div>

        <div class="relative z-10 w-full max-w-4xl mx-auto px-4 pb-20 mt-4">
          <h3
            class="text-xl font-bold text-cat-text mb-6 flex items-center gap-2 px-2"
          >
            <span>🐾</span> 10 個精選練習單字
          </h3>

          <div class="grid grid-cols-2 gap-3 sm:gap-6">
            <div
              v-for="(vocab, idx) in vocabulary[selectedItem.kana]"
              :key="idx"
              @click="speakJapanese(vocab.word)"
              class="bg-white p-4 sm:p-6 rounded-[24px] flex flex-col justify-center items-center text-center cursor-pointer hover:border-cat-accent border-2 border-transparent transition-all shadow-sm hover:shadow-md active:bg-pink-50 min-h-[120px]"
            >
              <div class="text-2xl sm:text-3xl font-bold text-cat-text mb-1">
                {{ vocab.word }}
              </div>
              <div class="text-sm text-cat-subtext italic mb-2">
                {{ vocab.romaji }}
              </div>
              <div
                class="text-cat-primary font-bold text-lg border-t border-cat-bg w-full pt-2 mt-auto"
              >
                {{ vocab.mean }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <transition name="quiz-fade">
      <div
        v-if="isQuizActive"
        class="fixed inset-0 z-50 bg-cat-bg flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden"
      >
        <button
          @click="isQuizActive = false"
          class="absolute top-6 sm:top-10 right-6 sm:right-10 text-4xl sm:text-5xl text-cat-subtext hover:text-cat-primary transition-colors"
        >
          ✕
        </button>
        <div class="mb-12 text-cat-subtext font-bold text-xl tracking-widest">
          第 {{ currentQuestionIndex + 1 }} / 10 題
        </div>
        <div
          class="bg-white p-10 sm:p-20 rounded-[40px] sm:rounded-[60px] shadow-2xl mb-10 sm:mb-16 flex items-center justify-center border-6 sm:border-[12px] border-white relative w-[85vw] max-w-[340px] sm:max-w-[480px]"
        >
          <div
            class="text-9xl sm:text-[14rem] font-bold text-cat-text leading-none select-none"
          >
            {{ quizQuestion.kana }}
          </div>
        </div>
        <div
          class="grid grid-cols-2 gap-4 sm:gap-8 w-[90vw] max-w-[400px] sm:max-w-[550px]"
        >
          <button
            v-for="(option, idx) in quizOptions"
            :key="idx"
            @click="handleAnswer(option)"
            :disabled="showFeedback"
            class="py-6 sm:py-10 px-2 bg-white border-[4px] sm:border-[6px] rounded-[25px] sm:rounded-[35px] text-2xl sm:text-5xl font-bold transition-all shadow-[0_5px_0_#f0e6cc]"
            :class="[
              showFeedback && option === quizQuestion.romaji
                ? 'bg-green-50 border-green-500 text-green-600 shadow-[0_5px_0_#166534]'
                : '',
              showFeedback &&
              selectedAnswer === option &&
              option !== quizQuestion.romaji
                ? 'bg-red-50 border-red-500 text-red-600 shadow-[0_5px_0_#991b1b]'
                : '',
              showFeedback &&
              option !== quizQuestion.romaji &&
              selectedAnswer !== option
                ? 'bg-gray-100 border-gray-200 text-gray-300 grayscale opacity-40 shadow-none'
                : '',
              !showFeedback
                ? 'border-[#f7f3e9] text-cat-text hover:border-cat-accent active:translate-y-1'
                : '',
            ]"
          >
            {{ option }}
          </button>
        </div>
        <div
          v-if="quizEnded"
          class="fixed inset-0 bg-white/95 flex flex-col items-center justify-center z-[60] p-6 text-center"
        >
          <div class="text-8xl mb-6 animate-bounce">🏆</div>
          <h2 class="text-3xl sm:text-5xl font-bold text-cat-text mb-4">
            太棒了！測驗結束
          </h2>
          <p class="text-xl sm:text-3xl text-cat-subtext mb-12 font-medium">
            答對題數：{{ score }} / 10
          </p>
          <button
            @click="
              isQuizActive = false;
              quizEnded = false;
            "
            class="bg-cat-primary text-white py-4 sm:py-6 px-12 sm:px-20 rounded-full text-xl sm:text-3xl font-bold shadow-2xl"
          >
            返回教室休息 🐾
          </button>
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

// --- 詳細資料與收縮 Header 邏輯 ---
const isDetailActive = ref(false);
const selectedItem = ref({});
const scrollOffset = ref(0);
const detailContainer = ref(null);

const handleDetailScroll = (e) => {
  scrollOffset.value = e.target.scrollTop;
};

const headerStyle = computed(() => {
  const threshold = 150; // 捲動多少距離完成收縮
  const scale = Math.max(0.4, 1 - (scrollOffset.value / threshold) * 0.6);
  const translateY = Math.min(scrollOffset.value * 0.2, 20); // 稍微往上移
  return {
    fontSize: `clamp(4rem, ${scale * 10}rem, 10rem)`,
    transform: `translateY(-${translateY}px)`,
  };
});

const openDetail = (item) => {
  selectedItem.value = item;
  scrollOffset.value = 0;
  isDetailActive.value = true;
  speakJapanese(item.kana);
  document.body.style.overflow = "hidden"; // 禁止底層捲動
};

const closeDetail = () => {
  isDetailActive.value = false;
  document.body.style.overflow = ""; // 恢復捲動
};

// --- 🎯 每個日文 10 個單字（總計 460 個） ---
const vocabulary = {
  あ: [
    { word: "あい", romaji: "ai", mean: "愛" },
    { word: "あか", romaji: "aka", mean: "紅色" },
    { word: "あお", romaji: "ao", mean: "藍色" },
    { word: "あき", romaji: "aki", mean: "秋天" },
    { word: "あさ", romaji: "asa", mean: "早上" },
    { word: "あめ", romaji: "ame", mean: "雨/糖果" },
    { word: "あした", romaji: "ashita", mean: "明天" },
    { word: "あたま", romaji: "atama", mean: "頭" },
    { word: "あに", romaji: "ani", mean: "哥哥" },
    { word: "あね", romaji: "ane", mean: "姊姊" },
  ],
  い: [
    { word: "いえ", romaji: "ie", mean: "房子" },
    { word: "いぬ", romaji: "inu", mean: "狗" },
    { word: "いす", romaji: "isu", mean: "椅子" },
    { word: "いち", romaji: "ichi", mean: "一" },
    { word: "いろ", romaji: "iro", mean: "顏色" },
    { word: "いし", romaji: "ishi", mean: "石頭" },
    { word: "いか", romaji: "ika", mean: "烏賊" },
    { word: "いちご", romaji: "ichigo", mean: "草莓" },
    { word: "いけ", romaji: "ike", mean: "池塘" },
    { word: "いと", romaji: "ito", mean: "線" },
  ],
  う: [
    { word: "うみ", romaji: "umi", mean: "大海" },
    { word: "うし", romaji: "ushi", mean: "牛" },
    { word: "うた", romaji: "uta", mean: "歌" },
    { word: "うち", romaji: "uchi", mean: "家" },
    { word: "うま", romaji: "uma", mean: "馬" },
    { word: "うさぎ", romaji: "usagi", mean: "兔子" },
    { word: "うしろ", romaji: "ushiro", mean: "後面" },
    { word: "うそ", romaji: "uso", mean: "謊言" },
    { word: "うで", romaji: "ude", mean: "手臂" },
    { word: "うどん", romaji: "udon", mean: "烏龍麵" },
  ],
  え: [
    { word: "え", romaji: "e", mean: "圖畫" },
    { word: "えき", romaji: "eki", mean: "車站" },
    { word: "えん", romaji: "en", mean: "圓" },
    { word: "えだ", romaji: "eda", mean: "樹枝" },
    { word: "えび", romaji: "ebi", mean: "蝦子" },
    { word: "えがお", romaji: "egao", mean: "笑容" },
    { word: "えほん", romaji: "ehon", mean: "繪本" },
    { word: "えいが", romaji: "eiga", mean: "電影" },
    { word: "えんぴつ", romaji: "enpitsu", mean: "鉛筆" },
    { word: "えらぶ", romaji: "erabu", mean: "選擇" },
  ],
  お: [
    { word: "おかね", romaji: "okane", mean: "錢" },
    { word: "おとこ", romaji: "otoko", mean: "男人" },
    { word: "おんな", romaji: "onna", mean: "女人" },
    { word: "おちゃ", romaji: "ocha", mean: "茶" },
    { word: "おかし", romaji: "okashi", mean: "點心" },
    { word: "おふろ", romaji: "ofuro", mean: "洗澡" },
    { word: "おにぎり", romaji: "onigiri", mean: "飯糰" },
    { word: "おなまえ", romaji: "onamae", mean: "名字" },
    { word: "おてら", romaji: "otera", mean: "寺廟" },
    { word: "おべんとう", romaji: "obentou", mean: "便當" },
  ],
  か: [
    { word: "かさ", romaji: "kasa", mean: "傘" },
    { word: "かめ", romaji: "kame", mean: "烏龜" },
    { word: "かお", romaji: "kao", mean: "臉" },
    { word: "かみ", romaji: "kami", mean: "紙/頭髮" },
    { word: "かぜ", romaji: "kaze", mean: "風/感冒" },
    { word: "かばん", romaji: "kaban", mean: "包包" },
    { word: "かぎ", romaji: "kagi", mean: "鑰匙" },
    { word: "かい", romaji: "kai", mean: "貝殼" },
    { word: "かた", romaji: "kata", mean: "肩膀" },
    { word: "かに", romaji: "kani", mean: "螃蟹" },
  ],
  き: [
    { word: "き", romaji: "ki", mean: "樹" },
    { word: "きく", romaji: "kiku", mean: "聽/菊花" },
    { word: "きいろ", romaji: "kiiro", mean: "黃色" },
    { word: "きっぷ", romaji: "kippu", mean: "票" },
    { word: "きりん", romaji: "kirin", mean: "長頸鹿" },
    { word: "きもの", romaji: "kimono", mean: "和服" },
    { word: "きのこ", romaji: "kinoko", mean: "蘑菇" },
    { word: "きんぎょ", romaji: "kingyo", mean: "金魚" },
    { word: "きょう", romaji: "kyou", mean: "今天" },
    { word: "きらい", romaji: "kirai", mean: "討厭" },
  ],
  く: [
    { word: "くち", romaji: "kuchi", mean: "嘴巴" },
    { word: "くつ", romaji: "kutsu", mean: "鞋子" },
    { word: "くも", romaji: "kumo", mean: "雲" },
    { word: "くま", romaji: "kuma", mean: "熊" },
    { word: "くるま", romaji: "kuruma", mean: "車" },
    { word: "くすり", romaji: "kusuri", mean: "藥" },
    { word: "くび", romaji: "kubi", mean: "脖子" },
    { word: "くに", romaji: "kuni", mean: "國家" },
    { word: "くろ", romaji: "kuro", mean: "黑色" },
    { word: "くだもの", romaji: "kudamono", mean: "水果" },
  ],
  け: [
    { word: "け", romaji: "ke", mean: "毛" },
    { word: "けむり", romaji: "kemuri", mean: "煙" },
    { word: "けさ", romaji: "kesa", mean: "今早" },
    { word: "けしき", romaji: "keshiki", mean: "風景" },
    { word: "けっこん", romaji: "kekkon", mean: "結婚" },
    { word: "けいたい", romaji: "keitai", mean: "手機" },
    { word: "けしごむ", romaji: "keshigomu", mean: "橡皮擦" },
    { word: "けいかく", romaji: "keikaku", mean: "計畫" },
    { word: "けいさつ", romaji: "keisatsu", mean: "警察" },
    { word: "けいざい", romaji: "keizai", mean: "經濟" },
  ],
  こ: [
    { word: "こころ", romaji: "kokoro", mean: "心" },
    { word: "こども", romaji: "kodomo", mean: "小孩" },
    { word: "こめ", romaji: "kome", mean: "米" },
    { word: "こえ", romaji: "koe", mean: "聲音" },
    { word: "ことば", romaji: "kotoba", mean: "語言" },
    { word: "こたつ", romaji: "kotatsu", mean: "暖桌" },
    { word: "こんや", romaji: "konya", mean: "今晚" },
    { word: "こうえん", romaji: "kouen", mean: "公園" },
    { word: "こうばん", romaji: "kouban", mean: "派出所" },
    { word: "こたえ", romaji: "kotae", mean: "答案" },
  ],
  さ: [
    { word: "さかな", romaji: "sakana", mean: "魚" },
    { word: "さくら", romaji: "sakura", mean: "櫻花" },
    { word: "さけ", romaji: "sake", mean: "酒" },
    { word: "さる", romaji: "saru", mean: "猴子" },
    { word: "さいふ", romaji: "saifu", mean: "錢包" },
    { word: "さとう", romaji: "satou", mean: "糖" },
    { word: "さら", romaji: "sara", mean: "盤子" },
    { word: "さわ", romaji: "sawa", mean: "小溪" },
    { word: "さむい", romaji: "samui", mean: "冷" },
    { word: "さんぽ", romaji: "sanpo", mean: "散步" },
  ],
  し: [
    { word: "しか", romaji: "shika", mean: "鹿" },
    { word: "しお", romaji: "shio", mean: "鹽" },
    { word: "しま", romaji: "shima", mean: "島" },
    { word: "しろ", romaji: "shiro", mean: "白色" },
    { word: "しんぶん", romaji: "shinbun", mean: "報紙" },
    { word: "しゅくだい", romaji: "shukudai", mean: "作業" },
    { word: "しょうゆ", romaji: "shouyu", mean: "醬油" },
    { word: "しゃしん", romaji: "shashin", mean: "照片" },
    { word: "しずか", romaji: "shizuka", mean: "安靜" },
    { word: "しごと", romaji: "shigoto", mean: "工作" },
  ],
  す: [
    { word: "すし", romaji: "sushi", mean: "壽司" },
    { word: "すいか", romaji: "suika", mean: "西瓜" },
    { word: "すずめ", romaji: "suzume", mean: "麻雀" },
    { word: "すな", romaji: "suna", mean: "沙" },
    { word: "すみ", romaji: "sumi", mean: "角落" },
    { word: "すてき", romaji: "suteki", mean: "極好" },
    { word: "すき", romaji: "suki", mean: "喜歡" },
    { word: "すうじ", romaji: "suuji", mean: "數字" },
    { word: "すずしい", romaji: "suzushii", mean: "涼爽" },
    { word: "すべる", romaji: "suberu", mean: "滑" },
  ],
  せ: [
    { word: "せんせい", romaji: "sensei", mean: "老師" },
    { word: "せなか", romaji: "senaka", mean: "背部" },
    { word: "せっけん", romaji: "sekken", mean: "肥皂" },
    { word: "せかい", romaji: "sekai", mean: "世界" },
    { word: "せいと", romaji: "seito", mean: "學生" },
    { word: "せんたく", romaji: "sentaku", mean: "洗衣" },
    { word: "せんそう", romaji: "sensou", mean: "戰爭" },
    { word: "せんす", romaji: "sensu", mean: "扇子" },
    { word: "せいかつ", romaji: "seikatsu", mean: "生活" },
    { word: "せびろ", romaji: "sebiro", mean: "西裝" },
  ],
  そ: [
    { word: "そら", romaji: "sora", mean: "天空" },
    { word: "そば", romaji: "soba", mean: "蕎麥麵" },
    { word: "そと", romaji: "soto", mean: "外面" },
    { word: "そうじ", romaji: "souji", mean: "打掃" },
    { word: "そふ", romaji: "sofu", mean: "祖父" },
    { word: "そぼ", romaji: "sobo", mean: "祖母" },
    { word: "それ", romaji: "sore", mean: "那個" },
    { word: "そして", romaji: "soshite", mean: "然後" },
    { word: "その", romaji: "sono", mean: "那..." },
    { word: "そだてる", romaji: "sodateru", mean: "養育" },
  ],
  た: [
    { word: "たこ", romaji: "tako", mean: "章魚" },
    { word: "たい", romaji: "tai", mean: "鯛魚" },
    { word: "たまご", romaji: "tamago", mean: "蛋" },
    { word: "たべる", romaji: "taberu", mean: "吃" },
    { word: "たかい", romaji: "takai", mean: "高/貴" },
    { word: "たんじょうび", romaji: "tanjoubi", mean: "生日" },
    { word: "たのしい", romaji: "tanoshii", mean: "快樂" },
    { word: "たいよう", romaji: "taiyou", mean: "太陽" },
    { word: "たすける", romaji: "tasukeru", mean: "幫助" },
    { word: "たび", romaji: "tabi", mean: "旅行" },
  ],
  ち: [
    { word: "ち", romaji: "chi", mean: "血" },
    { word: "ちち", romaji: "chichi", mean: "父親" },
    { word: "ちず", romaji: "chizu", mean: "地圖" },
    { word: "ちいさい", romaji: "chiisai", mean: "小的" },
    { word: "ちかてつ", romaji: "chikatetsu", mean: "地鐵" },
    { word: "ちから", romaji: "chikara", mean: "力量" },
    { word: "ちきゅう", romaji: "chikyuu", mean: "地球" },
    { word: "ちかい", romaji: "chikai", mean: "近的" },
    { word: "ちゅうごく", romaji: "chuugoku", mean: "中國" },
    { word: "ちゅうい", romaji: "chuui", mean: "注意" },
  ],
  つ: [
    { word: "つくえ", romaji: "tsukue", mean: "桌子" },
    { word: "つち", romaji: "tsuchi", mean: "土地" },
    { word: "つき", romaji: "tsuki", mean: "月亮" },
    { word: "つばめ", romaji: "tsubame", mean: "燕子" },
    { word: "つよい", romaji: "tsuyoi", mean: "強的" },
    { word: "つめたい", romaji: "tsumetai", mean: "冰的" },
    { word: "つくる", romaji: "tsukuru", mean: "做" },
    { word: "つかう", romaji: "tsukau", mean: "使用" },
    { word: "つれる", romaji: "tsureru", mean: "帶領" },
    { word: "つなぐ", romaji: "tsunagu", mean: "連線" },
  ],
  て: [
    { word: "て", romaji: "te", mean: "手" },
    { word: "てがみ", romaji: "tegami", mean: "信" },
    { word: "てんき", romaji: "tenki", mean: "天氣" },
    { word: "てんぷら", romaji: "tenpura", mean: "天婦羅" },
    { word: "てつどう", romaji: "tetsudou", mean: "鐵路" },
    { word: "てんしん", romaji: "tenshin", mean: "點心" },
    { word: "てんらんかい", romaji: "tenrankai", mean: "展覽" },
    { word: "てつだう", romaji: "tetsudau", mean: "幫忙" },
    { word: "ていねい", romaji: "teinei", mean: "有禮貌" },
    { word: "てきとう", romaji: "tekitou", mean: "適當" },
  ],
  と: [
    { word: "とり", romaji: "tori", mean: "鳥" },
    { word: "とら", romaji: "tora", mean: "老虎" },
    { word: "とけい", romaji: "tokei", mean: "鐘錶" },
    { word: "とまと", romaji: "tomato", mean: "番茄" },
    { word: "ともだち", romaji: "tomodachi", mean: "朋友" },
    { word: "とおい", romaji: "tooi", mean: "遠的" },
    { word: "とまる", romaji: "tomaru", mean: "停" },
    { word: "とぶ", romaji: "tobu", mean: "飛" },
    { word: "としょかん", romaji: "toshokan", mean: "圖書館" },
    { word: "とる", romaji: "toru", mean: "拿" },
  ],
  な: [
    { word: "なす", romaji: "nasu", mean: "茄子" },
    { word: "なつ", romaji: "natsu", mean: "夏天" },
    { word: "なまえ", romaji: "namae", mean: "名字" },
    { word: "ならう", romaji: "narau", mean: "學習" },
    { word: "ながい", romaji: "nagai", mean: "長的" },
    { word: "なく", romaji: "naku", mean: "哭" },
    { word: "なげる", romaji: "nageru", mean: "投" },
    { word: "なな", romaji: "nana", mean: "七" },
    { word: "なに", romaji: "nani", mean: "什麼" },
    { word: "なる", romaji: "naru", mean: "變成" },
  ],
  に: [
    { word: "にじ", romaji: "niji", mean: "彩虹" },
    { word: "にく", romaji: "niku", mean: "肉" },
    { word: "にし", romaji: "nishi", mean: "西" },
    { word: "にわ", romaji: "niwa", mean: "庭院" },
    { word: "にっき", romaji: "nikki", mean: "日記" },
    { word: "にんじん", romaji: "ninjin", mean: "紅蘿蔔" },
    { word: "にちようび", romaji: "nichiyoubi", mean: "週日" },
    { word: "にほん", romaji: "nihon", mean: "日本" },
    { word: "にげる", romaji: "逃跑", mean: "にげる" },
    { word: "にる", romaji: "niru", mean: "煮" },
  ],
  ぬ: [
    { word: "ぬの", romaji: "nunp", mean: "布" },
    { word: "ぬる", romaji: "nuru", mean: "塗抹" },
    { word: "ぬぐ", romaji: "nugu", mean: "脫" },
    { word: "ぬれる", romaji: "nureru", mean: "濕" },
    { word: "ぬか", romaji: "nuka", mean: "糠" },
    { word: "ぬすむ", romaji: "nusumu", mean: "偷" },
    { word: "ぬるい", romaji: "nurui", mean: "溫的" },
    { word: "ぬりえ", romaji: "nurie", mean: "著色" },
    { word: "ぬのじ", romaji: "nunoji", mean: "布料" },
    { word: "ぬま", romaji: "numa", mean: "沼澤" },
  ],
  ね: [
    { word: "ねこ", romaji: "neko", mean: "貓咪" },
    { word: "ねる", romaji: "neru", mean: "睡覺" },
    { word: "ねつ", romaji: "netsu", mean: "發燒" },
    { word: "ねがい", romaji: "negai", mean: "願望" },
    { word: "ねだん", romaji: "nedan", mean: "價格" },
    { word: "ねむい", romaji: "nemui", mean: "睏" },
    { word: "ねずみ", romaji: "nezumi", mean: "老鼠" },
    { word: "ねくたい", romaji: "nekutai", mean: "領帶" },
    { word: "ねんど", romaji: "nendo", mean: "黏土" },
    { word: "ねっきゅう", romaji: "nekkyuu", mean: "熱氣球" },
  ],
  の: [
    { word: "のど", romaji: "nodo", mean: "喉嚨" },
    { word: "のみもの", romaji: "nomimono", mean: "飲料" },
    { word: "のる", romaji: "noru", mean: "搭乘" },
    { word: "のむ", romaji: "nomu", mean: "喝" },
    { word: "のり", romaji: "nori", mean: "海苔" },
    { word: "のびる", romaji: "nobiru", mean: "伸展" },
    { word: "のこる", romaji: "nokoru", mean: "剩下" },
    { word: "のうか", romaji: "nouka", mean: "農家" },
    { word: "のぼる", romaji: "noboru", mean: "登" },
    { word: "のんびり", romaji: "nonbiri", mean: "悠閒" },
  ],
  は: [
    { word: "はな", romaji: "hana", mean: "花" },
    { word: "はし", romaji: "hashi", mean: "橋/筷子" },
    { word: "はこ", romaji: "hako", mean: "箱子" },
    { word: "はる", romaji: "haru", mean: "春天" },
    { word: "はは", romaji: "haha", mean: "母親" },
    { word: "はい", romaji: "hai", mean: "是" },
    { word: "はしる", romaji: "hashiru", mean: "跑" },
    { word: "はたらく", romaji: "hataraku", mean: "工作" },
    { word: "はじめて", romaji: "hajimete", mean: "初次" },
    { word: "はち", romaji: "hachi", mean: "八" },
  ],
  ひ: [
    { word: "ひ", romaji: "hi", mean: "火" },
    { word: "ひかり", romaji: "hikari", mean: "光" },
    { word: "ひだり", romaji: "hidari", mean: "左邊" },
    { word: "ひつじ", romaji: "hitsuji", mean: "羊" },
    { word: "ひまわり", romaji: "himawari", mean: "向日葵" },
    { word: "ひこうき", romaji: "hikouki", mean: "飛機" },
    { word: "ひる", romaji: "hiru", mean: "中午" },
    { word: "ひろい", romaji: "hiroi", mean: "寬廣" },
    { word: "ひらがな", romaji: "hiragana", mean: "平假名" },
    { word: "ひく", romaji: "hiku", mean: "拉/彈" },
  ],
  ふ: [
    { word: "ふね", romaji: "fune", mean: "船" },
    { word: "ふで", romaji: "fude", mean: "筆" },
    { word: "ふゆ", romaji: "fuyu", mean: "冬天" },
    { word: "ふく", romaji: "fuku", mean: "衣服" },
    { word: "ふじさん", romaji: "fujisan", mean: "富士山" },
    { word: "ふうせん", romaji: "fuusen", mean: "氣球" },
    { word: "ふかい", romaji: "fukai", mean: "深的" },
    { word: "ふとい", romaji: "futoi", mean: "粗的" },
    { word: "ふるい", romaji: "furui", mean: "舊的" },
    { word: "ふえる", romaji: "fueru", mean: "增加" },
  ],
  へ: [
    { word: "へび", romaji: "hebi", mean: "蛇" },
    { word: "へや", romaji: "heya", mean: "房間" },
    { word: "へん", romaji: "hen", mean: "奇怪" },
    { word: "へそ", romaji: "heso", mean: "肚臍" },
    { word: "へた", romaji: "heta", mean: "拙劣" },
    { word: "へる", romaji: "heru", mean: "減少" },
    { word: "へいわ", romaji: "heiwa", mean: "和平" },
    { word: "へんじ", romaji: "henji", mean: "回答" },
    { word: "へいき", romaji: "heiki", mean: "不在乎" },
    { word: "へんしん", romaji: "henshin", mean: "變身" },
  ],
  ほ: [
    { word: "ほし", romaji: "hoshi", mean: "星星" },
    { word: "ほん", romaji: "hon", mean: "書" },
    { word: "ほね", romaji: "hone", mean: "骨頭" },
    { word: "ほうき", romaji: "houki", mean: "掃帚" },
    { word: "ほしい", romaji: "hoshii", mean: "想要" },
    { word: "ほそい", romaji: "hosoi", mean: "細的" },
    { word: "ほほえむ", romaji: "hohoemu", mean: "微笑" },
    { word: "ほめる", romaji: "homeru", mean: "稱讚" },
    { word: "ほどう", romaji: "hodou", mean: "步道" },
    { word: "ほうりつ", romaji: "houritsu", mean: "法律" },
  ],
  ま: [
    { word: "まち", romaji: "machi", mean: "城市" },
    { word: "まど", romaji: "mado", mean: "窗戶" },
    { word: "まる", romaji: "maru", mean: "圓" },
    { word: "まめ", romaji: "mame", mean: "豆子" },
    { word: "まくら", romaji: "makura", mean: "枕頭" },
    { word: "まける", romaji: "makeru", mean: "輸" },
    { word: "まつ", romaji: "matsu", mean: "等" },
    { word: "まつり", romaji: "matsuri", mean: "祭典" },
    { word: "まいにち", romaji: "mainichi", mean: "每天" },
    { word: "まじめ", romaji: "majime", mean: "認真" },
  ],
  み: [
    { word: "みみ", romaji: "mimi", mean: "耳朵" },
    { word: "みち", romaji: "michi", mean: "路" },
    { word: "みず", romaji: "mizu", mean: "水" },
    { word: "みかん", romaji: "mikan", mean: "橘子" },
    { word: "みどり", romaji: "midori", mean: "綠色" },
    { word: "みえる", romaji: "mieru", mean: "看見" },
    { word: "みる", romaji: "miru", mean: "看" },
    { word: "みらい", romaji: "mirai", mean: "未來" },
    { word: "みじかい", romaji: "mijikai", mean: "短的" },
    { word: "みせ", romaji: "mise", mean: "店" },
  ],
  む: [
    { word: "むし", romaji: "mushi", mean: "昆蟲" },
    { word: "むね", romaji: "mune", mean: "胸" },
    { word: "むら", romaji: "mura", mean: "村" },
    { word: "むすめ", romaji: "musume", mean: "女兒" },
    { word: "むすこ", romaji: "musuko", mean: "兒子" },
    { word: "むずかしい", romaji: "muzukashii", mean: "難" },
    { word: "むかう", romaji: "mukau", mean: "前往" },
    { word: "むかし", romaji: "mukashi", mean: "以前" },
    { word: "むしば", romaji: "mushiba", mean: "蛀牙" },
    { word: "むり", romaji: "muri", mean: "不可能" },
  ],
  め: [
    { word: "め", romaji: "me", mean: "眼睛" },
    { word: "めがね", romaji: "megane", mean: "眼鏡" },
    { word: "めし", romaji: "meshi", mean: "飯" },
    { word: "める", romaji: "meru", mean: "郵件" },
    { word: "めだか", romaji: "medaka", mean: "青鱂" },
    { word: "めずらしい", romaji: "mezurashii", mean: "罕見" },
    { word: "めでたい", romaji: "medetai", mean: "喜慶" },
    { word: "めいし", romaji: "meishi", mean: "名片" },
    { word: "めいじ", romaji: "meiji", mean: "明治" },
    { word: "めぐむ", romaji: "megumu", mean: "恩惠" },
  ],
  も: [
    { word: "もも", romaji: "momo", mean: "桃子" },
    { word: "もり", romaji: "mori", mean: "森林" },
    { word: "もち", romaji: "mochi", mean: "麻糬" },
    { word: "もの", romaji: "mono", mean: "物品" },
    { word: "もどる", romaji: "modoru", mean: "返回" },
    { word: "もらう", romaji: "morau", mean: "拿到" },
    { word: "もしもし", romaji: "moshimoshi", mean: "喂" },
    { word: "もえる", romaji: "moeru", mean: "燃燒" },
    { word: "もくてき", romaji: "mokuteki", mean: "目的" },
    { word: "もん", romaji: "mon", mean: "門" },
  ],
  や: [
    { word: "やま", romaji: "yama", mean: "山" },
    { word: "やさい", romaji: "yasai", mean: "蔬菜" },
    { word: "やすみ", romaji: "yasumi", mean: "休息" },
    { word: "やさしい", romaji: "yasashii", mean: "溫柔" },
    { word: "やね", romaji: "yane", mean: "屋頂" },
    { word: "やせる", romaji: "yaseru", mean: "瘦" },
    { word: "やきゅう", romaji: "yakyuu", mean: "棒球" },
    { word: "やくそく", romaji: "yakusoku", mean: "約定" },
    { word: "やきとり", romaji: "yakitori", mean: "烤雞串" },
    { word: "やる", romaji: "yaru", mean: "做" },
  ],
  ゆ: [
    { word: "ゆき", romaji: "yuki", mean: "雪" },
    { word: "ゆめ", romaji: "yume", mean: "夢" },
    { word: "ゆび", romaji: "yubi", mean: "手指" },
    { word: "ゆか", romaji: "yuka", mean: "地板" },
    { word: "ゆうれい", romaji: "yuurei", mean: "幽靈" },
    { word: "ゆうびん", romaji: "yuubin", mean: "郵件" },
    { word: "ゆれる", romaji: "yureru", mean: "搖晃" },
    { word: "ゆるす", romaji: "yurusu", mean: "原諒" },
    { word: "ゆうめい", romaji: "yuumei", mean: "有名" },
    { word: "ゆうがた", romaji: "yuugata", mean: "傍晚" },
  ],
  よ: [
    { word: "よる", romaji: "yoru", mean: "晚上" },
    { word: "よむ", romaji: "yomu", mean: "讀" },
    { word: "よこ", romaji: "yoko", mean: "旁邊" },
    { word: "よわい", romaji: "yowai", mean: "弱的" },
    { word: "よやく", romaji: "yoyaku", mean: "預約" },
    { word: "よろこぶ", romaji: "yorokobu", mean: "高興" },
    { word: "よろしく", romaji: "yoroshiku", mean: "請多指教" },
    { word: "よぶ", romaji: "yobu", mean: "呼喚" },
    { word: "よる", romaji: "yoru", mean: "順路" },
    { word: "よてい", romaji: "yotei", mean: "預定" },
  ],
  ら: [
    { word: "らくだ", romaji: "rakuda", mean: "駱駝" },
    { word: "らいねん", romaji: "rainen", mean: "明年" },
    { word: "らいげつ", romaji: "raigetsu", mean: "下月" },
    { word: "らいしゅう", romaji: "raishuu", mean: "下週" },
    { word: "ラジオ", romaji: "rajio", mean: "收音機" },
    { word: "ラーメン", romaji: "raamen", mean: "拉麵" },
    { word: "らく", romaji: "raku", mean: "輕鬆" },
    { word: "らいおん", romaji: "raion", mean: "獅子" },
    { word: "らんち", romaji: "ranchi", mean: "午餐" },
    { word: "らいにち", romaji: "rainichi", mean: "來日" },
  ],
  り: [
    { word: "りんご", romaji: "ringo", mean: "蘋果" },
    { word: "りす", romaji: "risu", mean: "松鼠" },
    { word: "りか", romaji: "rika", mean: "理科" },
    { word: "りゅう", romaji: "ryuu", mean: "龍" },
    { word: "りょこう", romaji: "ryokou", mean: "旅行" },
    { word: "りょうり", romaji: "ryouri", mean: "料理" },
    { word: "りゆう", romaji: "riyuu", mean: "理由" },
    { word: "りかい", romaji: "rikai", mean: "理解" },
    { word: "りゅうがく", romaji: "ryuugaku", mean: "留學" },
    { word: "りょうしん", romaji: "ryoushin", mean: "父母" },
  ],
  る: [
    { word: "るす", romaji: "rusu", mean: "不在家" },
    { word: "るび", romaji: "rubi", mean: "注音" },
    { word: "るい", romaji: "rui", mean: "種類" },
    { word: "るすばん", romaji: "rusuban", mean: "看家" },
    { word: "みる", romaji: "miru", mean: "看" },
    { word: "ねる", romaji: "neru", mean: "睡覺" },
    { word: "たべる", romaji: "taberu", mean: "吃" },
    { word: "くる", romaji: "kuru", mean: "來" },
    { word: "はしる", romaji: "hashiru", mean: "跑" },
    { word: "あたる", romaji: "ataru", mean: "中獎" },
  ],
  れ: [
    { word: "れい", romaji: "rei", mean: "零" },
    { word: "れきし", romaji: "rekishi", mean: "歷史" },
    { word: "れんしゅう", romaji: "renshuu", mean: "練習" },
    { word: "れいぞうこ", romaji: "reizouko", mean: "冰箱" },
    { word: "れっしゃ", romaji: "ressha", mean: "列車" },
    { word: "れんらく", romaji: "renraku", mean: "聯絡" },
    { word: "れもん", romaji: "remon", mean: "檸檬" },
    { word: "れんあい", romaji: "renai", mean: "戀愛" },
    { word: "ればー", romaji: "rebaa", mean: "肝臟" },
    { word: "れんga", romaji: "renga", mean: "磚" },
  ],
  ろ: [
    { word: "ろく", romaji: "roku", mean: "六" },
    { word: "ろうか", romaji: "rouka", mean: "走廊" },
    { word: "ろうそく", romaji: "rousoku", mean: "蠟燭" },
    { word: "ろけっと", romaji: "roketto", mean: "火箭" },
    { word: "ろぼっと", romaji: "robotto", mean: "機器人" },
    { word: "ろくおん", romaji: "rokuon", mean: "錄音" },
    { word: "ろてんぶろ", romaji: "rotenburo", mean: "露天風呂" },
    { word: "ろせん", romaji: "rosen", mean: "路線" },
    { word: "ろまん", romaji: "roman", mean: "浪漫" },
    { word: "ろじ", romaji: "roji", mean: "巷" },
  ],
  わ: [
    { word: "わに", romaji: "wani", mean: "鱷魚" },
    { word: "わた", romaji: "wata", mean: "棉" },
    { word: "わらう", romaji: "warau", mean: "笑" },
    { word: "わかる", romaji: "wakaru", mean: "明白" },
    { word: "わたし", romaji: "watashi", mean: "我" },
    { word: "わすれる", romaji: "wasureru", mean: "忘記" },
    { word: "わかい", romaji: "wakai", mean: "年輕" },
    { word: "わるい", romaji: "warui", mean: "壞" },
    { word: "わごむ", romaji: "wagomu", mean: "橡皮筋" },
    { word: "わんわん", romaji: "wanwan", mean: "汪汪" },
  ],
  を: [
    { word: "ほんをよむ", romaji: "hon o yomu", mean: "看書" },
    { word: "おちゃをのむ", romaji: "ocha o nomu", mean: "喝茶" },
    { word: "ごはんをたべる", romaji: "gohan o taberu", mean: "吃飯" },
    { word: "てをあらう", romaji: "te o arau", mean: "洗手" },
    { word: "うたをうたう", romaji: "uta o utau", mean: "唱歌" },
    { word: "かおをあらう", romaji: "kao o arau", mean: "洗臉" },
    { word: "はをみがく", romaji: "ha o migaku", mean: "刷牙" },
    { word: "そらをみる", romaji: "sora o miru", mean: "看天空" },
    { word: "えをかく", romaji: "e o kaku", mean: "畫圖" },
    { word: "みずをかう", romaji: "mizu o kau", mean: "買水" },
  ],
  ん: [
    { word: "ぱん", romaji: "pan", mean: "麵包" },
    { word: "きりん", romaji: "kirin", mean: "長頸鹿" },
    { word: "みかん", romaji: "mikan", mean: "橘子" },
    { word: "かばん", romaji: "kaban", mean: "包包" },
    { word: "ほん", romaji: "hon", mean: "書" },
    { word: "ぺん", romaji: "pen", mean: "筆" },
    { word: "しんぶん", romaji: "shinbun", mean: "報紙" },
    { word: "てんぷら", romaji: "tenpura", mean: "天婦羅" },
    { word: "だいこん", romaji: "daikon", mean: "白蘿蔔" },
    { word: "らいおん", romaji: "raion", mean: "獅子" },
  ],
};

// --- 測驗與發音邏輯 (保持原樣) ---
const isQuizActive = ref(false);
const currentQuestionIndex = ref(0);
const quizQuestion = ref({});
const quizOptions = ref([]);
const showFeedback = ref(false);
const selectedAnswer = ref(null);
const score = ref(0);
const quizEnded = ref(false);

const playSound = (isCorrect) => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  if (isCorrect) {
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.1);
  } else {
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.3);
  }
  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
  osc.start();
  osc.stop(ctx.currentTime + 0.3);
};

const startQuiz = () => {
  isQuizActive.value = true;
  currentQuestionIndex.value = 0;
  score.value = 0;
  quizEnded.value = false;
  generateNewQuestion();
};
const generateNewQuestion = () => {
  showFeedback.value = false;
  selectedAnswer.value = null;
  const validList = gojuonList.value.filter((i) => i.kana);
  const randomTarget = validList[Math.floor(Math.random() * validList.length)];
  quizQuestion.value = randomTarget;
  const wrongOptions = validList
    .filter((i) => i.romaji !== randomTarget.romaji)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)
    .map((i) => i.romaji);
  quizOptions.value = [randomTarget.romaji, ...wrongOptions].sort(
    () => Math.random() - 0.5,
  );
};

const handleAnswer = (option) => {
  selectedAnswer.value = option;
  showFeedback.value = true;
  const isCorrect = option === quizQuestion.value.romaji;
  if (isCorrect) score.value++;
  playSound(isCorrect);
  setTimeout(() => {
    if (currentQuestionIndex.value < 9) {
      currentQuestionIndex.value++;
      generateNewQuestion();
    } else {
      quizEnded.value = true;
    }
  }, 1000);
};

const speakJapanese = (text) => {
  if (!text) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.rate = 0.7;
  utterance.pitch = 1.3;
  window.speechSynthesis.speak(utterance);
};

const gojuonList = ref([
  { kana: "あ", romaji: "a" },
  { kana: "い", romaji: "i" },
  { kana: "う", romaji: "u" },
  { kana: "え", romaji: "e" },
  { kana: "お", romaji: "o" },
  { kana: "か", romaji: "ka" },
  { kana: "き", romaji: "ki" },
  { kana: "く", romaji: "ku" },
  { kana: "け", romaji: "ke" },
  { kana: "こ", romaji: "ko" },
  { kana: "さ", romaji: "sa" },
  { kana: "し", romaji: "shi" },
  { kana: "す", romaji: "su" },
  { kana: "せ", romaji: "se" },
  { kana: "そ", romaji: "so" },
  { kana: "た", romaji: "ta" },
  { kana: "ち", romaji: "chi" },
  { kana: "つ", romaji: "tsu" },
  { kana: "て", romaji: "te" },
  { kana: "と", romaji: "to" },
  { kana: "な", romaji: "na" },
  { kana: "に", romaji: "ni" },
  { kana: "ぬ", romaji: "nu" },
  { kana: "ね", romaji: "ne" },
  { kana: "の", romaji: "no" },
  { kana: "は", romaji: "ha" },
  { kana: "ひ", romaji: "hi" },
  { kana: "ふ", romaji: "fu" },
  { kana: "へ", romaji: "he" },
  { kana: "ほ", romaji: "ho" },
  { kana: "ま", romaji: "ma" },
  { kana: "み", romaji: "mi" },
  { kana: "む", romaji: "mu" },
  { kana: "め", romaji: "me" },
  { kana: "も", romaji: "mo" },
  { kana: "や", romaji: "ya" },
  { kana: "", romaji: "" },
  { kana: "ゆ", romaji: "yu" },
  { kana: "", romaji: "" },
  { kana: "よ", romaji: "yo" },
  { kana: "ら", romaji: "ra" },
  { kana: "り", romaji: "ri" },
  { kana: "る", romaji: "ru" },
  { kana: "れ", romaji: "re" },
  { kana: "ろ", romaji: "ro" },
  { kana: "わ", romaji: "wa" },
  { kana: "", romaji: "" },
  { kana: "", romaji: "" },
  { kana: "", romaji: "" },
  { kana: "を", romaji: "wo" },
  { kana: "ん", romaji: "n" },
  { kana: "", romaji: "" },
  { kana: "", romaji: "" },
  { kana: "", romaji: "" },
  { kana: "", romaji: "" },
]);
</script>

<style scoped>
.quiz-fade-enter-active,
.quiz-fade-leave-active,
.detail-fade-enter-active,
.detail-fade-leave-active {
  transition: opacity 0.3s ease;
}
.quiz-fade-enter-from,
.quiz-fade-leave-to,
.detail-fade-enter-from,
.detail-fade-leave-to {
  opacity: 0;
}

@keyframes pop {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
.animate-pop {
  animation: pop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* 自訂捲軸樣式 */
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
