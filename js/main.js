const hobbyWords = ["趣味","好きなこと","休みの日", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];
const artistWords = ["歌手","有名人"]
const youtuberWords = ["Youtuber","ユーチューバー","youtuber"]
const favpetWords = ["動物","ペット","Pet"]
const songWords = ["音楽","曲"]
const subjectWords = ["授業","科目"]
const favcolorWords = ["色","カラー","favorite color","好きな色"]

const favorites = [
    { name: "Taylor Swift", comment: "一番好きな歌手です。"},
    { name: "猫", comment: "飼ったことはないけど、猫を飼ってほしいです。"},
    { name: "音楽", comment: "どんな気持ちがあっても心を落ち着かせるために音楽を聴きます。"}
]

const recommend = document.getElementById("recommend");
//　打った言葉を受け取る
//　一覧を空にする
//　好きなものを１つずつ調べる
//　言葉が名前か説明に入っているか確認する
//　入っていたらカードを表示する
function showFavorites(){
    const word = document.getElementById("filter-word").value;
    recommend.textContent = "";
    
    for (const favorite of favorites){
        if (
            favorite.name.includes(word) ||
            favorite.comment.includes(word)
        ){
            const card = document.createElement("div");
            card.className = "card";

            const name = document.createElement("h3");
            name.textContent = favorite.name;

            const comment = document.createElement("p");
            comment.textContent = favorite.comment;

            card.appendChild(name);
            card.appendChild(comment);

            recommend.appendChild(card);
        }
    }
}
showFavorites();
const rules = [
    { words: ["嫌いな食べ物","苦手な食べ物"], reply: "シーフードのアレルギーがあります。"},
    { words: hobbyWords, reply: "音楽をきくことです。"},
    { words: favpetWords, reply: "猫が好きです。"},
    { words: songWords, reply: "好きな曲は All too Well (Taylor's Version) です。"},
    { words: subjectWords, reply: "数学とプログラミングが好きです。" },
    { words: youtuberWords, reply: "好きなYoutuberは ItsFunneh です。" },
    { words: artistWords, reply: "好きな歌手はTaylor SwiftとLANYです。" },
    { words: favcolorWords, reply: "好きな色は青です。" },
    { words: hometownWords, reply: "蒲郡です。" }

];
//create 5 questions of you own and pick 3 from the board
// for (const word of hobbywords) {
//     console.log(word);
// }
console.log("main.js を読み込みました");

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、来てくれてありがとう。Much appreciated!";
}

function hasWord(question, words) {
    for (const word of words) {
        // console.log(word);
        if(question.includes(word)) {
            return true;
        }
    }
    return false;
}
function addMessage(text, who){
    const bubble = document.createElement("p");
    bubble.textContent = text;
    bubble.className = "bubble " + who;
    document.getElementById("log").appendChild(bubble);
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
}
function findReply(question) {
    for (const rule of rules){
        if (hasWord(question, rule.words)){
            return rule.reply;
        }
    }
    return " ";
}

function weatherReply(city, data) {
    const max = data.daily.temperature_2m_max[1];
    const min = data.daily.temperature_2m_min[1];
    return "(仮データ) " + city + "の明日の最高気温は" + max + "度、最低気温は" + min + "度です。";
}

function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");

    if (question.includes("天気")) {
        const city = document.getElementById("city").value;
        addMessage(weatherReply(city, weather), "bot");
        return;

    }
    const message = findReply(question);
    if (message === " "){
        addMessage("その質問には、まだ答えらえられません。","but unknown");
    } else {
        addMessage(message, "bot");
    }
}
const weather = {
    "daily": {
    "time": [
      "2026-12-20",
      "2026-12-21"
    ],
    "temperature_2m_max": [9.1, 11.8],
    "temperature_2m_min": [4.3, 3.7]
  }
}

console.log(weather.daily.temperature_2m_max[0]);
let count = 0;
function showLength(){
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}
function clearLog(){
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("send-count").textContent = "送った回数：" + count + "回";
}

// 門番：止めるなら知らせる文を、通してよいなら "" を返す
// ① 質問が（空）なら、「質問を入れてから送ってください。」を返す
// ② 質問に「（天気）」を含み、しかも町が（空）なら、「天気を聞くときは、町を選んでから送ってください。」を返す
// ④ 質問が空白だけなら、「質問を入力してください。」を返す
// ③ どれにも当たらなければ、（””）を返す
function checkInput(question, city){
    if (question === ""){
        return "質問を入れてから送ってください。";
    }
    if (question.includes("天気")&& city === ""){
        return "天気を聴くときは、町を選んでから送ってください。";
    }
    if (question.trim() === ""){
        return "質問を入力してください。";
    }
    return "";
}

function send(event) {
    event.preventDefault();
    const question = document.getElementById("question").value;
    const city = document.getElementById("city").value;
    const error = checkInput(question, city);
    if (error !== "") {
        document.getElementById("input-error").textContent = error;
        document.getElementById("question").classList.add("error");
        return;
    }
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("send-count").textContent = "送った回数：" + count + "回";
}
function clearError() {
    document.getElementById("input-error").textContent ="";
    document.getElementById("question").classList.remove("error");
}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);
document.getElementById("filter-word").addEventListener("input", showFavorites);
document.getElementById("question").addEventListener("input", clearError);
document.getElementById("city").addEventListener("change", clearError);


