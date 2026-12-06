const hobbyWords = ["趣味","好きなこと","休みの日", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"];
const artistWords = ["歌手","有名人"]
const youtuberWords = ["Youtuber","ユーチューバー","youtuber"]
const favpetWords = ["動物","ペット","Pet"]
const songWords = ["音楽","曲"]
const subjectWords = ["授業","科目"]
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
}
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
    let who = "bot";
     if (hasWord(question, hobbyWords)) {
        message = "音楽を聴くことです。"; 
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "シーフードのアレルギーがあります。";
    } else if (hasWord(question, favpetWords)){
        message = "猫が好きです";
    } else if (hasWord(question, songWords)){
        message = "好きな曲は All too Well (Taylor's Version) です";
        } else if (hasWord(question, subjectWords)){
        message = "数学とプログラミングが好きです" ;  
    } else if (hasWord(question, youtuberWords)){
        message = "好きなYoutuberは ItsFunneh です" ;  
    } else if (hasWord(question, artistWords)){
        message = "好きな歌手はTaylor SwiftとLANYです" ;  
    } else if (hasWord(question, foodWords)) {
        message = "とんかつです。";
    } else if (hasWord(question, hometownWords)) {
        message = "蒲郡です。";
    } else {
        message = "その質問には、まだ答えられません。";
        who = "bot unknown";
    }
    addMessage(question, "user");
    addMessage(message, who);
    // const bubble = document.createElement("p");
    // bubble.textContent = "シエゴ:" + message;
    // bubble.classList.add("bubble");
    // document.getElementById("log").appendChild(bubble);
}
