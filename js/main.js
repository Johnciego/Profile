function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、来てくれてありがとう。Much appreciated!";
}
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
     if (question.includes("趣味") || question.includes("好きなこと") || question.includes("休みの日")) {
        message = "音楽を聴くことです。"; 
    } else if (question.includes("食べ物") && question.includes("嫌い")) {
        message = "シーフードのアレルギーがあります。";
    } else if (question.includes("食べ物") || question.includes("ごはん")) {
        message = "とんかつです。";
    } else if (question.includes("出身")) {
        message = "蒲郡です。";
    } else if (question.includes("好き")){
        message = "猫が好きです。";
    } else {
        message = "その質問には、まだ答えられません。"
    }
    document.getElementById("reply").textContent = message;
}