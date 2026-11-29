const hobbywords = ["趣味","好きなこと","休みの日", "はまっている"];
const foodWords = ["食べ物", "ごはん"];
const hometownWords = ["出身", "どこから"]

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
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
     if (hasWord(question, hobbywords)) {
        message = "音楽を聴くことです。"; 
    } else if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "シーフードのアレルギーがあります。";
    } else if (hasWord(question, foodWords)) {
        message = "とんかつです。";
    } else if (hasWord(question, hometownWords)) {
        message = "蒲郡です。";
    } else if (question.includes("好き")){
        message = "猫が好きです。";
    } else {
        message = "その質問には、まだ答えられません。"
    }
    document.getElementById("reply").textContent = message;
}