<template>
  <div
    class="flex flex-col items-center p-5 pb-16 w-full box-border bg-cat-bg min-h-screen transition-colors duration-300"
  >
    <div class="flex flex-col items-center mb-5 w-full max-w-[600px]">
      <img
        src="../assets/neko-banner.png"
        alt="貓咪老師"
        class="w-full max-w-[400px] h-auto mb-5 rounded-2xl"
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

    <div class="my-5 w-full flex justify-center">
      <router-link
        to="/gojuon"
        class="bg-cat-primary text-white no-underline py-4 px-10 text-xl font-bold rounded-[30px] shadow-[0_5px_0_#d84315] font-['Arial_Rounded_MT_Bold',sans-serif] transition-all duration-200 hover:bg-[#ff7043] hover:-translate-y-1 hover:shadow-[0_8px_0_#d84315] active:translate-y-1 active:shadow-[0_2px_0_#d84315]"
      >
        📖 進入平假名練習 🐾
      </router-link>
    </div>

    <div class="mt-auto pt-10 text-cat-subtext text-xs opacity-50">
      v{{ appVersion }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

// 讀取環境變數中的版本號 🐾
const appVersion = import.meta.env.VITE_APP_VERSION || "0.0.0";

const sentences = [
  // --- 基礎問候 (1-10) ---
  { ja: "おはようございます", romaji: "o ha you go zai ma su", zh: "早安" },
  { ja: "こんにちは", romaji: "kon ni chi wa", zh: "你好 (白天)" },
  { ja: "こんばんは", romaji: "kon ban wa", zh: "晚上好" },
  { ja: "おやすみなさい", romaji: "o ya su mi na sai", zh: "晚安" },
  { ja: "さようなら", romaji: "sa you na ra", zh: "再見" },
  { ja: "ありがとうございます", romaji: "a ri ga tou go zai ma su", zh: "謝謝" },
  { ja: "すみません", romaji: "su mi ma sen", zh: "不好意思 / 請問" },
  { ja: "ごめんなさい", romaji: "go men na sai", zh: "對不起" },
  { ja: "はじめまして", romaji: "ha ji me ma shi te", zh: "初次見面" },
  { ja: "よろしくお願いします", romaji: "yo ro shi ku o ne gai shi ma su", zh: "請多指教" },

  // --- 生活禮儀 (11-20) ---
  { ja: "いただきます", romaji: "i ta da ki ma su", zh: "我要開動了" },
  { ja: "ごちそうさまでした", romaji: "go chi sou sa ma de shi ta", zh: "多謝款待" },
  { ja: "行ってきます", romaji: "it te ki ma su", zh: "我出門了" },
  { ja: "行ってらっしゃい", romaji: "it te rash shai", zh: "路上小心" },
  { ja: "ただいま", romaji: "ta dai ma", zh: "我回來了" },
  { ja: "おかえりなさい", romaji: "o ka e ri na sai", zh: "你回來了" },
  { ja: "お疲れ様でした", romaji: "o tsu ka re sa ma de shi ta", zh: "辛苦了" },
  { ja: "お先に失礼します", romaji: "o sa ki ni shi tsu re i shi ma su", zh: "我先告辭了" },
  { ja: "お元気ですか", romaji: "o gen ki de su ka", zh: "你好嗎？" },
  { ja: "はい、元気です", romaji: "hai, gen ki de su", zh: "是的，我很好" },

  // --- 貓咪與可愛風格 (21-30) ---
  { ja: "にゃ～ん", romaji: "nya~n", zh: "喵～" },
  { ja: "猫が大好きです", romaji: "ne ko ga dai su ki de su", zh: "我最喜歡貓了" },
  { ja: "お腹が空いたにゃ", romaji: "o na ka ga su i ta nya", zh: "肚子餓了喵" },
  { ja: "眠いにゃん", romaji: "ne mu i nyan", zh: "好睏喔喵" },
  { ja: "遊びたいにゃ", romaji: "a so bi tai nya", zh: "我想玩耍喵" },
  { ja: "ゴロゴロ", romaji: "go ro go ro", zh: "(貓咪呼嚕聲)" },
  { ja: "肉球、触る？", romaji: "ni ku kyuu, sa wa ru?", zh: "要摸肉球嗎？" },
  { ja: "ちゅ～る、食べたい", romaji: "chu~ru, ta be tai", zh: "想吃肉泥" },
  { ja: "散歩に行こう", romaji: "san po ni i kou", zh: "去散步吧" },
  { ja: "一緒にお昼寝しよう", romaji: "is sho ni o hi ru ne shi you", zh: "一起睡午覺吧" },

  // --- 心情與評價 (31-50) ---
  { ja: "すごいですね", romaji: "su go i de su ne", zh: "好厲害喔" },
  { ja: "美味しいです", romaji: "o i shi i de su", zh: "很好吃" },
  { ja: "楽しいです", romaji: "ta no shi i de su", zh: "很開心" },
  { ja: "嬉しいです", romaji: "u re shi i de su", zh: "很高興" },
  { ja: "可愛いです", romaji: "ka wa i i de su", zh: "好可愛" },
  { ja: "綺麗ですね", romaji: "ki re i de su ne", zh: "好漂亮喔" },
  { ja: "本当ですか", romaji: "hon tou de su ka", zh: "真的嗎？" },
  { ja: "大丈夫ですよ", romaji: "dai jou bu de su yo", zh: "沒關係的" },
  { ja: "頑張ってください", romaji: "gan bat te ku da sai", zh: "請加油" },
  { ja: "頑張ります", romaji: "gan ba ri ma su", zh: "我會努力的" },
  { ja: "最高です", romaji: "sai kou de su", zh: "最棒了" },
  { ja: "素晴らしいです", romaji: "su ba ra shi i de su", zh: "太精彩了" },
  { ja: "残念ですね", romaji: "zan nen de su ne", zh: "太可惜了" },
  { ja: "びっくりしました", romaji: "bik ku ri shi ma shi ta", zh: "嚇了我一跳" },
  { ja: "面白いですね", romaji: "o mo shi ro i de su ne", zh: "真有趣" },
  { ja: "不思議ですね", romaji: "fu shi gi de su ne", zh: "真不可思議" },
  { ja: "恥ずかしいです", romaji: "ha zu ka shi i de su", zh: "好害羞" },
  { ja: "懐かしいですね", romaji: "na tsu ka shi i de su ne", zh: "真令人懷念" },
  { ja: "楽しみです", romaji: "ta no shi mi de su", zh: "好期待" },
  { ja: "安心しました", romaji: "an shin shi ma shi ta", zh: "放心了" },

  // --- 常用動作 (51-70) ---
  { ja: "何ですか", romaji: "nan de su ka", zh: "是什麼呢？" },
  { ja: "どこですか", romaji: "do ko de su ka", zh: "在哪裡？" },
  { ja: "いつですか", romaji: "i tsu de su ka", zh: "是什麼時候？" },
  { ja: "誰ですか", romaji: "da re de su ka", zh: "是誰？" },
  { ja: "どうしてですか", romaji: "dou shi te de su ka", zh: "為什麼？" },
  { ja: "いくらですか", romaji: "i ku ra de su ka", zh: "多少錢？" },
  { ja: "わかりました", romaji: "wa ka ri ma shi ta", zh: "我明白了" },
  { ja: "わかりません", romaji: "wa ka ri ma sen", zh: "我不明白" },
  { ja: "知っています", romaji: "shit te i ma su", zh: "我知道" },
  { ja: "知りません", romaji: "shi ri ma sen", zh: "我不知道" },
  { ja: "ちょっと待ってください", romaji: "chot to mat te ku da sai", zh: "請稍等一下" },
  { ja: "もう一度お願いします", romaji: "mou i chi do o ne gai shi ma su", zh: "請再說一次" },
  { ja: "ゆっくり話してください", romaji: "yuk ku ri ha na shi te ku da sai", zh: "請慢一點說" },
  { ja: "これをください", romaji: "ko re o ku da sai", zh: "請給我這個" },
  { ja: "助けてください", romaji: "ta su ke te ku da sai", zh: "請幫幫我" },
  { ja: "お腹がいっぱいです", romaji: "o na ka ga ip pai de su", zh: "肚子好飽" },
  { ja: "喉が渇きました", romaji: "no do ga ka wa ki ma shi ta", zh: "我渴了" },
  { ja: "忘れました", romaji: "wa su re ma shi ta", zh: "我忘了" },
  { ja: "間に合いました", romaji: "ma ni ai ma shi ta", zh: "趕上了" },
  { ja: "疲れました", romaji: "tsu ka re ma shi ta", zh: "我累了" },

  // --- 天氣與感受 (71-85) ---
  { ja: "いい天気ですね", romaji: "i i ten ki de su ne", zh: "天氣真好呢" },
  { ja: "雨が降っています", romaji: "a me ga fut te i ma su", zh: "正在下雨" },
  { ja: "暑いですね", romaji: "a tsu i de su ne", zh: "好熱喔" },
  { ja: "寒いですね", romaji: "sa mu i de su ne", zh: "好冷喔" },
  { ja: "涼しいですね", romaji: "su zu shi i de su ne", zh: "很涼快呢" },
  { ja: "風が強いです", romaji: "ka ze ga tsu yo i de su", zh: "風很大" },
  { ja: "暗くなりました", romaji: "ku ra ku na ri ma shi ta", zh: "變暗了" },
  { ja: "喉が痛いです", romaji: "no do ga i ta i de su", zh: "喉嚨痛" },
  { ja: "頭が痛いです", romaji: "a ta ma ga i ta i de su", zh: "頭痛" },
  { ja: "気分が悪いです", romaji: "ki bun ga wa ru i de su", zh: "身體不舒服" },
  { ja: "眠れません", romaji: "ne mu re ma sen", zh: "睡不著" },
  { ja: "お腹が痛いです", romaji: "o na ka ga i ta i de su", zh: "肚子痛" },
  { ja: "風邪を引きました", romaji: "ka ze o hi ki ma shi ta", zh: "感冒了" },
  { ja: "薬を飲みました", romaji: "ku su ri o no mi ma shi ta", zh: "吃藥了" },
  { ja: "お大事に", romaji: "o dai ji ni", zh: "請保重" },

  // --- 短促回應與口語 (86-100) ---
  { ja: "そうですね", romaji: "sou de su ne", zh: "是這樣呢" },
  { ja: "いいですよ", romaji: "i i de su yo", zh: "可以喔" },
  { ja: "ダメです", romaji: "da me de su", zh: "不行喔" },
  { ja: "もちろん", romaji: "mo chi ron", zh: "當然" },
  { ja: "たぶん", romaji: "ta bun", zh: "大概吧" },
  { ja: "なるほど", romaji: "na ru ho do", zh: "原來如此" },
  { ja: "やっぱり", romaji: "yap pa ri", zh: "果然" },
  { ja: "まさか", romaji: "ma sa ka", zh: "難道 / 怎麼可能" },
  { ja: "そんな", romaji: "son na", zh: "那樣的 / 怎麼會" },
  { ja: "とにかく", romaji: "to ni ka ku", zh: "總之" },
  { ja: "絕對に", romaji: "zet tai ni", zh: "絕對" },
  { ja: "最後に", romaji: "sai go ni", zh: "最後" },
  { ja: "また明日", romaji: "ma ta a shi ta", zh: "明天見" },
  { ja: "おやすみ", romaji: "o ya su mi", zh: "晚安 (口語)" },
  { ja: "またにゃん", romaji: "ma ta nyan", zh: "再見喵" },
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