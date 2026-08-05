(function () {
  "use strict";

  var questions = [
    {
      text: "독서모임에서 내 발언 차례가 돌아온다",
      options: [
        { label: "미리 할 말을 머릿속으로 정리해둔다", type: "A", score: 2 },
        { label: "떠오르는 대로 편하게 말한다", type: "D", score: 2 }
      ]
    },
    {
      text: "같이 읽는 사람이 나보다 훨씬 앞서 나갔다",
      options: [
        { label: "조급하고 눈치가 보인다", type: "B", score: 2 },
        { label: "내 속도대로 간다", type: "D", score: 1 }
      ]
    },
    {
      text: "책에서 마음에 남는 문장을 만나면",
      options: [
        { label: "형광펜이나 캡처로 저장해둔다", type: "C", score: 2 },
        { label: "그냥 지나간다", type: "B", score: 1 }
      ]
    },
    {
      text: "저장해둔 문장을 누군가에게 보여준 적이",
      options: [
        { label: "거의 없다", type: "C", score: 2 },
        { label: "종종 있다", type: "D", score: 1 }
      ]
    },
    {
      text: "단톡방에서 나는",
      options: [
        { label: "주로 읽기만 한다", type: "A", score: 2 },
        { label: "자주 글을 올린다", type: "D", score: 2 }
      ]
    },
    {
      text: "책을 읽기 전 리뷰를 찾아보다가",
      options: [
        { label: "스포일러를 당해 김샜던 적이 있다", type: "B", score: 2 },
        { label: "딱히 신경 안 쓴다", type: "D", score: 1 }
      ]
    },
    {
      text: "“이번 주까지 다 읽어오세요”라는 말을 들으면",
      options: [
        { label: "숙제 같아서 부담된다", type: "B", score: 2 },
        { label: "오히려 동기부여가 된다", type: "D", score: 2 }
      ]
    },
    {
      text: "내 감상에 누가 반박 댓글을 달면",
      options: [
        { label: "신경이 많이 쓰인다", type: "A", score: 2 },
        { label: "토론이니까 괜찮다", type: "D", score: 1 }
      ]
    }
  ];

  var results = {
    A: {
      title: "조용한 관찰자",
      desc: "말보다 글이 편한 당신. 좋은 문장에 고개를 끄덕이지만\n굳이 소리 내어 말하고 싶지는 않습니다.",
      feature: "댓글 대신 이모지 반응만으로도 참여가 인정됩니다.",
      percent: 22
    },
    B: {
      title: "나만의 속도",
      desc: "천천히 곱씹어 읽는 당신. 남의 진도에 쫓기고 싶지 않습니다.",
      feature: "내가 읽은 곳까지만 댓글이 열립니다. 스포일러 없음.",
      percent: 34
    },
    C: {
      title: "문장 수집가",
      desc: "좋은 문장을 모으는 당신. 하지만 그 문장을 나눌 곳이 없었습니다.",
      feature: "문장 위에 바로 댓글을 답니다. 맥락 설명이 필요 없습니다.",
      percent: 19
    },
    D: {
      title: "함께 읽는 사람",
      desc: "이야기 나누는 걸 즐기는 당신. 다만 시간 맞추기가 어려웠습니다.",
      feature: "정해진 시간 없이, 각자 편할 때 댓글로 대화합니다.",
      percent: 25
    }
  };

  var TYPE_PRIORITY = ["A", "B", "C", "D"];

  // 상태는 전부 JS 변수로만 관리 (localStorage/sessionStorage 미사용)
  var answers = new Array(questions.length).fill(null);
  var currentIndex = 0;
  var nickname = "";
  var currentResultType = null;

  var heroScreen = document.getElementById("hero");
  var quizScreen = document.getElementById("quiz");
  var resultScreen = document.getElementById("result");

  var startBtn = document.getElementById("start-quiz-btn");
  var backBtn = document.getElementById("back-btn");
  var progressFill = document.getElementById("progress-fill");
  var progressCount = document.getElementById("progress-count");
  var progressBar = document.querySelector(".progress-bar");
  var questionWrap = document.getElementById("question-wrap");
  var questionText = document.getElementById("question-text");
  var optionsWrap = document.getElementById("options");

  var nicknameInput = document.getElementById("nickname-input");
  var resultEyebrow = document.getElementById("result-eyebrow");
  var resultTitle = document.getElementById("result-title");
  var resultDesc = document.getElementById("result-desc");
  var resultFeatureText = document.getElementById("result-feature-text");
  var resultPercent = document.getElementById("result-percent");
  var ctaBtn = document.getElementById("cta-btn");
  var shareBtn = document.getElementById("share-btn");
  var retryBtn = document.getElementById("retry-btn");
  var toast = document.getElementById("toast");

  function showScreen(screen) {
    [heroScreen, quizScreen, resultScreen].forEach(function (s) {
      s.classList.remove("is-active");
    });
    screen.classList.add("is-active");
  }

  function renderQuestion() {
    var q = questions[currentIndex];

    questionText.textContent = q.text;
    optionsWrap.innerHTML = "";

    q.options.forEach(function (opt, optIndex) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", function () {
        selectAnswer(optIndex);
      });
      optionsWrap.appendChild(btn);
    });

    backBtn.disabled = currentIndex === 0;

    var progressPercent = (currentIndex / questions.length) * 100;
    progressFill.style.width = progressPercent + "%";
    progressCount.textContent = (currentIndex + 1) + " / " + questions.length;
    progressBar.setAttribute("aria-valuenow", currentIndex);
  }

  function transitionToQuestion(renderFn) {
    questionWrap.classList.add("is-fading");
    window.setTimeout(function () {
      renderFn();
      questionWrap.classList.remove("is-fading");
    }, 220);
  }

  function selectAnswer(optIndex) {
    answers[currentIndex] = optIndex;

    if (typeof gtag === "function") {
      gtag("event", "question_answered", { q_num: currentIndex + 1, choice: optIndex + 1 });
    }

    if (currentIndex < questions.length - 1) {
      transitionToQuestion(function () {
        currentIndex += 1;
        renderQuestion();
      });
    } else {
      progressFill.style.width = "100%";
      progressCount.textContent = questions.length + " / " + questions.length;
      window.setTimeout(showResult, 260);
    }
  }

  function goBack() {
    if (currentIndex === 0) return;
    transitionToQuestion(function () {
      currentIndex -= 1;
      renderQuestion();
    });
  }

  function computeResultType() {
    var scores = { A: 0, B: 0, C: 0, D: 0 };

    answers.forEach(function (optIndex, qIndex) {
      if (optIndex === null) return;
      var opt = questions[qIndex].options[optIndex];
      scores[opt.type] += opt.score;
    });

    var bestType = TYPE_PRIORITY[0];
    var bestScore = -1;

    TYPE_PRIORITY.forEach(function (type) {
      if (scores[type] > bestScore) {
        bestScore = scores[type];
        bestType = type;
      }
    });

    return bestType;
  }

  function showResult() {
    var type = computeResultType();
    var data = results[type];
    currentResultType = type;

    resultEyebrow.textContent = nickname ? nickname + "님의 독서 성향은" : "당신의 독서 성향은";
    resultTitle.textContent = data.title;
    resultDesc.textContent = data.desc;
    resultFeatureText.textContent = data.feature;
    resultPercent.textContent = "참여자의 " + data.percent + "%가 이 유형";

    if (typeof gtag === "function") {
      gtag("event", "quiz_result", { result_type: type });
    }

    showScreen(resultScreen);
  }

  function resetQuiz() {
    answers = new Array(questions.length).fill(null);
    currentIndex = 0;
    renderQuestion();
    showScreen(quizScreen);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  function shareResult() {
    var url = window.location.href;

    if (typeof gtag === "function") {
      gtag("event", "share_click");
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast("링크가 복사되었습니다");
      }).catch(function () {
        showToast("복사에 실패했습니다");
      });
    } else {
      var tempInput = document.createElement("textarea");
      tempInput.value = url;
      tempInput.style.position = "fixed";
      tempInput.style.opacity = "0";
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand("copy");
        showToast("링크가 복사되었습니다");
      } catch (err) {
        showToast("복사에 실패했습니다");
      }
      document.body.removeChild(tempInput);
    }
  }

  startBtn.addEventListener("click", function () {
    nickname = nicknameInput.value.trim();

    if (typeof gtag === "function") {
      gtag("event", "test_start");
    }

    renderQuestion();
    showScreen(quizScreen);
  });

  ctaBtn.addEventListener("click", function () {
    if (typeof gtag === "function") {
      gtag("event", "signup_click", { result_type: currentResultType });
    }
  });

  backBtn.addEventListener("click", goBack);
  shareBtn.addEventListener("click", shareResult);
  retryBtn.addEventListener("click", resetQuiz);
})();
