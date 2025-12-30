let eng = ["hello", "book", "apple", "dog", "computer"];
let vie = ["xin chào", "quyển sách", "quả táo", "con chó", "máy tính"];

function tracuu() {
    let input = document.getElementById("word").value.toLowerCase();
    let result = document.getElementById("result");

    let index = -1;

    for (let i = 0; i < eng.length; i++) {
        if (eng[i] === input) {
            index = i;
            break;
        }
    }

    if (index !== -1) {
        result.innerHTML = "Nghĩa tiếng Việt: " + vie[index];
    } else {
        result.innerHTML = "Không tìm thấy";
    }
}
