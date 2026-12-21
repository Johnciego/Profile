// ==================================================
// ① 日本語で決める（コードより先に書いて、commit する）
// ==================================================
// 1行企画：音楽が好きな人が、アーティストの名前を入れると、曲の名前の一覧が出るアプリ
// 使う API：Itunes Search
// 入れるもの：アーティストの名前
// 画面に出す値（返事の中の名前のまま）：trackName
// 止める入力：（何も入れていない）なら、「名前を入れてから押してください」と出して止める


// ==================================================
// ② 仮のデータ（API の返事から、使う値だけを、外側の名前ごと写す）
// ==================================================
const data = {
    results: [
        {trackName: "Cruel Summer"},
        {trackName: "Shake It Off"},
        {trackName: "Blank Space"}
    ]
    // ここに写す
};


// ==================================================
// ③ 門番：止めるなら知らせる文を、通してよいなら "" を返す（１２-５と同じ形）
//    今日（１２-Ａ）はこのままでよい。1/18（１４-Ａ）に、①の「止める入力」を if で書く
// ==================================================
function checkInput(keyword) {
    // 1/18 に、ここに if を書く（①の「止める入力」）
    return "";
}


// ==================================================
// ④ 画面に出す：箱を空にして、仮のデータから部品を作って足す
// ==================================================
// 画面に出す手順（日本語で）：
// 1.　結果の箱を空にする
// 2.　results から曲を１つずつ取り出す
// 3.　曲の名前を入れたカードを作って、箱に足す
function showResult(keyword) {
    const box = document.getElementById("result");
    box.textContent = "";
    const note = document.createElement("p");
    note.textContent = "（仮のデータ）「" + keyword + "」の結果";
    box.appendChild(note);
    // ここに、data から値を取り出し、部品を作って box に足すコードを書く
    for (const song of data.results) {
        const card = document.createElement("div");
        card.className = "card";
        const title = document.createElement("h3")
        title.textContent = song.trackName;
        card.appendChild(title);
        box.appendChild(card);
    }
}


// ==================================================
// ⑤ 送ったとき（１２-５の send と同じ形・書き換えなくてよい）
// ==================================================
function send(event) {
    event.preventDefault();
    const keyword = document.getElementById("keyword").value;
    const error = checkInput(keyword);
    if (error !== "") {
        document.getElementById("input-error").textContent = error;
        document.getElementById("keyword").classList.add("error");
        return;
    }
    document.getElementById("input-error").textContent = "";
    document.getElementById("keyword").classList.remove("error");
    showResult(keyword);
}

document.getElementById("search-form").addEventListener("submit", send);
