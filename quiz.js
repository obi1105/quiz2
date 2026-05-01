const quizDatas =[ 
    {
        question: "用語の説明などの長い文章を折りたたむときに使うHTMLのタグは？", 
        choices: ["detailsタグ", "imgタグ", "summaryタグ"],
        answer: 0
    },

    {
        question: "フォントサイズを指定するとき、ルート要素（一番外側の要素）のフォントサイズを1とする相対単位は？",
        choices: ["px", "em", "rem"],
        answer:2
    },

    {
        question: "レスポンシブデザインにおいてメディアクエリの機能をつけるときの、デザイン切り替えの分岐点のことを何という？",
        choices: ["チェンジポイント", "ブレークポイント", "ティーポイント"],
        answer:1
    },

    {
        question: "Ajaxにおけるクッキーの特性ではないのはどれ？",
        choices: ["セキュリティ性が低い", "ブラウザに情報を保存する", "有効期限が短い"],
        answer:2
    },

    {
        question: "HTTPメソッドでデータを操作するとき、一部更新を行うものはどれ？",
        choices: ["PATCH", "PUT", "POST"],
        answer:0
    }
];

let currentIndex = 0; //グローバル変数で今どこにいるかを書いておく

const showQuiz = () => { //問題文と選択肢を表示する関数
    let getCheckBtn = document.getElementById('checkBtn'); //「回答する」ボタンのDOM要素を取得
    getCheckBtn.disabled = false; //回答するボタン押せるようにする

    let getResult = document.getElementById('result'); //結果が表示されるpタグのDOM要素を取得
    getResult.textContent = ""; //結果が表示されるところは空欄にしておく

    let quizData = quizDatas[currentIndex]; //現在のインデックスのクイズを取得
    const getQuestion = document.getElementById('question'); //問題文が入るh2のDOM要素を取得
    getQuestion.textContent = quizData.question; //問題文にquizDataのquestionを入れる

    const getProgress = document.getElementById('progress'); //問題番号が入る部分のDOM要素を取得
    getProgress.textContent = currentIndex +1 + "/" +  quizDatas.length; //問題番号は今のインデックス+１と総問題数
    
    const getChoice = document.getElementById('choices'); //選択肢が入る親要素のDOM要素を取得
    getChoice.innerHTML = ""; //選択肢をリセット

    /*
    quizData.choices.forEach((choice, index) => { //choices配列の数だけラジオボタンを作る処理（配列の中身を一つずつ順番に取り出す）
        const label = document.createElement('label'); //label要素を作る
        const radio = document.createElement('input'); //input要素を作る
        label.classList.add('choice'); //作ったlabelにクラス名choiceをつける
        radio.type = "radio"; //inputのtyapeを指定
        radio.name = "choices"; //ラジオボタンのnameをつける
        radio.value = index; //valueに各選択肢は何番目かを保存
        label.appendChild(radio);
        label.append(quizData.choices[0]);
        getChoice.appendChild(label);
    });
    */

    for(let i = 0; i < quizData.choices.length; i++) { //繰り返し処理でquizDataのchoicesの数だけ選択肢の要素を作る
        const label = document.createElement('label'); //label要素を作る
        //const radio = document.createElement('input');
        label.classList.add('choice'); //labelにクラス名をつける
       // radio.type = "radio"; //inputのtyapeを指定
       // radio.name = "choices"; //ラジオボタンのnameをつける
       // radio.value = i;
        //label.appendChild(radio);
        label.innerHTML = `<input type="radio" name = "choices" value = "${i}"> ${quizData.choices[i]}`; //labelにラジオボタンのHTML要素をつける。内容は繰り返し処理で取得した選択肢
        getChoice.appendChild(label); //labelをchoicesの子要素として追加
    
    } 


/*
    //選択肢1
    const label1 = document.createElement('label');
    label1.textContent = quizData.choices[0];
    
    const radio1 = document.createElement('input');
    radio1.type = "radio";
    radio1.name = "choices";

    label1.prepend(radio1);
    getChoice.appendChild(label1);

    //選択肢2
    const label2 = document.createElement('label');
    label2.textContent = quizData.choices[1];

    const radio2 = document.createElement('input');
    radio2.type = "radio";
    radio2.name = "choices";

    label2.prepend(radio2);
    getChoice.appendChild(label2);

    //選択肢3
    const label3 = document.createElement('label');
    label3.textContent = quizData.choices[2];

    const radio3 = document.createElement('input');
    radio3.type = "radio";
    radio3.name = "choices";

    label3.prepend(radio3);
    getChoice.appendChild(label3);
*/
};

showQuiz();

let score = 0; //スコアは初めは０

//回答するボタンを押したときの処理
//const getCheckBtn = document.getElementById('checkBtn'); //「回答する」ボタンのDOM要素を取得
let getResult = document.getElementById('result'); //結果が表示されるpタグのDOM要素を取得
let getCheckBtn = document.getElementById('checkBtn'); //「回答する」ボタンのDOM要素を取得
getCheckBtn.addEventListener('click',() => { //クリックした時のイベント処理を追加
    let selected = document.querySelector('input[name="choices"]:checked'); //選択されているラジオボタンを取得。name=choicesの中で選択されたものを取得
    const quizData = quizDatas[currentIndex];

    let userAnswer = Number(selected.value); //ユーザーが選んだラジオボタンのvalueを取得 Numberで文字列を数字に変換する
    if(userAnswer === quizData.answer){ //もし選んだものの番号がanswerの番号と一致したら
        getResult.textContent = '〇正解！'; //正解の時の文字列を表示
        score++; //scoreに+１
    } else {
        getResult.textContent = '×不正解！'; //それ以外は不正解の時の文字列を表示
    };

    sessionStorage.setItem('score', score); //成績を取得
    getCheckBtn.disabled = true; //回答ボタンを押せなくする


});




//次へのボタンを押したときcurrentIndexに＋1する currentIndex++
    const getnextBtn = document.getElementById('nextBtn'); //「次へ」ボタンのDOM要素を取得
    getnextBtn.addEventListener('click', () => { //イベント処理を追加
        let selected = document.querySelector('input[name="choices"]:checked'); //選択されているラジオボタンを取得。name=choicesの中で選択されたものを取得
        if(selected === null){ //何も選ばれてないときアラートを表示、次に進まない

        alert('回答を選択してください');

        return;
    };
        currentIndex ++ //currentIndexに1ずつ足していく
    if(currentIndex < quizDatas.length) { //currntIndexが問題数より少なければ問題を表示
        showQuiz();
    } else if(currentIndex === quizDatas.length){ //最後の問題まで来たらゴール画面に遷移
        sessionStorage.setItem('max', quizDatas.length);
        location.href = "result.html";
    };
    });

    
/*
const getSubmitBtn = document.getElementById('submit');
getSubmitBtn.addEventListener('click',() => {
    const getResult = document.getElementById('result');
    const answers = quizData[i].answer;
    if( === answers) {
        getResult.textContent = "〇正解！";
    } else{
        getResult.textContent = "×不正解！ + answers";
    };
}); */