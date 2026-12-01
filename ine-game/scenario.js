// ==========================================
// 0. タイトル画面の文字設定
// ==========================================
const GAME_TITLE = "ノベルゲーム";

// ==========================================
// 1. 仮画像データ（実際の画像を用意するまでのダミー）
// ==========================================
const DUMMY_BG = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38a3ff"/>
      <stop offset="100%" stop-color="#bce6ff"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="720" fill="url(#sky)"/>
  <circle cx="620" cy="240" r="95" fill="#fff" opacity="0.9"/>
  <circle cx="710" cy="260" r="110" fill="#fff" opacity="0.9"/>
  <circle cx="530" cy="270" r="75" fill="#fff" opacity="0.9"/>
  <rect x="0" y="0" width="340" height="520" fill="#f2df8d"/>
  <polygon points="0,0 340,0 380,120 340,520 0,520" fill="#e6cf73"/>
  <rect x="0" y="340" width="330" height="320" fill="#a8a8a8"/>
  <rect x="1020" y="120" width="260" height="450" fill="#f7e5d2"/>
  <polygon points="940,140 1280,0 1280,140" fill="#465985"/>
  <rect x="820" y="330" width="460" height="160" fill="#a87654"/>
  <rect x="820" y="480" width="460" height="240" fill="#8f8f8f"/>
  <rect x="990" y="0" width="36" height="720" fill="#9e9e9e" transform="rotate(-5 1000 360)"/>
  <ellipse cx="970" cy="210" rx="22" ry="65" fill="#ff7b29" stroke="#ddd" stroke-width="6"/>
  <polygon points="340,520 820,520 1100,720 0,720" fill="#70757a"/>
</svg>`);

const DUMMY_CHARA = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700">
  <path d="M 380 680 Q 350 180 150 130" fill="none" stroke="#4c9a2a" stroke-width="10" stroke-linecap="round"/>
  <path d="M 395 680 Q 380 260 240 240" fill="none" stroke="#5bb334" stroke-width="9" stroke-linecap="round"/>
  <path d="M 370 680 Q 340 420 420 260 Q 430 450 390 680 Z" fill="#68c43b"/>
  <path d="M 405 680 Q 440 500 540 390 Q 490 540 420 680 Z" fill="#58ad30"/>
  <g fill="#f5d11d" stroke="#e0b800" stroke-width="2">
    <circle cx="150" cy="135" r="16"/><circle cx="132" cy="155" r="17"/>
    <circle cx="118" cy="180" r="18"/><circle cx="105" cy="208" r="18"/>
    <circle cx="94" cy="238" r="18"/><circle cx="85" cy="270" r="17"/>
    <circle cx="78" cy="302" r="16"/><circle cx="74" cy="334" r="15"/>
    <circle cx="240" cy="245" r="16"/><circle cx="226" cy="270" r="17"/>
    <circle cx="215" cy="298" r="18"/><circle cx="206" cy="328" r="18"/>
    <circle cx="200" cy="360" r="17"/><circle cx="196" cy="392" r="16"/>
  </g>
</svg>`);

// ==========================================
// 2. 画像の登録（実際のファイル名に書き換え）
// ==========================================
const GAME_ASSETS = {
  bg: {
    title: "./images/classroom-front-1.png", // ← タイトルの背景に classroom-front-1 を指定
    street: "./images/street.png",
    "town-1": "./images/town-1.png",
    "school-gate-1": "./images/school-gate-1.png",
    "classroom-front-1": "./images/classroom-front-1.png",
  },
  chara: {
    "friend-kari": "./images/friend-kari.png",
    "teacher-kari": "./images/teacher-kari.png",
    "ine-1": "./images/ine-1.png",
  },
  ui: {
    titleLogo: "",
    titleChara: "./images/ine-1.png",        // ← タイトルの立ち絵に ine-1 を指定
  }
};

// ==========================================
// 3. 用語解説データ（単語と説明文を登録）
// ==========================================
const GAME_GLOSSARY = {
  "稲穂": "イネの花が咲いたあとに実る穂のこと。\n秋になると黄金色に実り、重みで頭を垂れる。",
  "カーブミラー": "見通しの悪い交差点や曲がり角に設置される鏡。\n死角にいる車や歩行者を確認するために使われる。"
};

// ==========================================
// 4. メッセージ・選択肢・移動演出
// ==========================================
const SCRIPT_TEXT = `
@bg off
@chara 無
## 第一章 活着期

@bg town-1
春風が吹く道を車は走り、人々は歩き続ける。

# 農 林雄
俺の名前は農 林雄、どこにでもいる高校二年生

なあ〇〇、今日の4限ってなんやっけ？

@chara friend-kari 無 -> 中心
# 友人
4限は数学やな、なんか小テストあるらしいぜ？

#
こいつは友人の水 産雄、こいつもどこにでもいる高校二年生だ

# 農 林雄
まじかぁ‥今のやつよく分かってないねんなぁ

#
他愛もない会話を続けながら人で溢れかえる校門を潜り抜ける。

@bg school-gate-1
# 水 産雄
そういえば、あの話聞いたか？

# 農 林雄
あ？なんの話だ？

# 水 産雄
お前聞いてないのかよ？どうやらうちのクラスに、転校生が来るらしいぞ‥！

# 農 林雄
転校生ぃ？こんな時期に？

# 水 産雄
おう、なんか田舎から引っ越してきて色々遅れた結果らしいぞ

しかも噂によると、その転校生、『女の子』らしいぞ‥！

? (　´_ゝ｀)へー -> *route-1_1 | ほぅ、そうなのか -> *route-1_2

*route-1_1
# 水 産雄
おうなんだテメェその顔は、ちょっとは興味もてよ女だぞ女！

# 農 林雄
そう言われてもなぁ‥

# 水 産雄
もしかしたら通学路の曲がり角でぶつかって恋が始まるかもしれねぇだろ！？

# 農 林雄
もう教室目の前だぞ

# 水 産雄
ちぇ、夢のないやつめ

@bg classroom-front-1
# 農 林雄
なくて結構。それよりお前、進路希望の提出物出したか？あれ、今日の朝礼までじゃなかったか？
-> *route-1_end

*route-1_2
# 水 産雄
もしかしたら仲良くなってあんなことやそんなこと‥

# 農 林雄
告った女子全員に振られたお前じゃ無理やろ

# 水 産雄
もしかしたら通学路の曲がり角でぶつかって恋が始まるかもしれねぇだろ！？

# 農 林雄
もう目の前教室だけどな

# 水 産雄
夢くらい見させてくれよ！

@bg classroom-front-1
# 農 林雄
悪かったな。それよりお前、進路希望の提出物出したか？あれ、今日の朝礼までじゃなかったか？
-> *route-1_end

*route-1_end
# 水 産雄
‥あ゛

# 農 林雄
夢を見るより先に、現実見るんだな

@chara friend-kari 中心 -> 無
#
自分の席に着き、大慌てでプリントを仕上げる友の背中を鑑賞する。

キーンコーンカーンコーン

チャイムが鳴り、掲示物を見ていた人も窓際で談笑していた人も揃って席に着く

起立、礼

おはようございます

着席

生徒がそろって席に着き、目の前の先生に視線を向ける

@chara teacher-kari 無 -> 中心
# 先生
え〜今日はとっても重要な連絡があります

なんと、このクラスに転校生が来ました！

#
教室が一瞬にして喧騒に包まれる、人があっちこっちを向き、それぞれの憶測を話し出す

# 先生
はいはいみなさん落ち着いて、とりあえず入ってもらいましょう

@chara teacher-kari 中心 -> 無
#
教室が一瞬にして静かになる

皆が揃いも揃って開くドアを見つめる

@chara ine-1 右画面外 -> 中心
# 稲
‥

#
その姿にみな息をのんだ

黒板の緑にも劣らぬ青々とした稈についた葉を朝露が照らす

# 先生
え〜、〇〇高校から転校してきた『稲』さんです、みなさん仲良くしてくださいね

# 稲
稲です、みなさんよろしくお願いします

# 先生
では、あちらの空いている席に

#
稲さんは葉を大きく揺らしながら悠々と歩き、自分の隣の空いた席に座った

# 稲
初めまして、お隣、よろしくおねがいします

# 農 林雄
よ、よろしく‥

## １２：３０
chara ine-1 中心 -> 無

chara friend-kari 無 -> 中心
# 水 産雄
くそっ、なんでお前の隣なんだよ‥！

#
現時点で完成している部分はここまでです。

もう一度次へ進むとタイトルに戻ります。
`;
