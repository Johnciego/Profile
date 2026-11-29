function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、来てくれてありがとう。Much appreciated!";
}
function answer() {
    const question = document.getElementById("question").value;
    let message = "";
    if (question === "趣味は？") {
        message = "音楽を聴くことです。";
    } else if ( question === "好きな食べ物は？" ) {
        message = "とんかつです。";
    } else if ( question === "出身は？") {
        message = "蒲郡です。";
    } else {
        message = "その質問には、まだ答えられません。"
    }
    document.getElementById("reply").textContent = message;
}