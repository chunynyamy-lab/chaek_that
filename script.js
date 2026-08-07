(function () {
  "use strict";

  var questions = [
    {
      text: "나는 책을 읽을 때",
      options: [
        { label: "손으로 넘기는 맛이 있는 종이책이 더 좋아", type: "C", score: 1 },
        { label: "언제 어디서든 펼칠 수 있는 전자책이 더 좋아", type: "A", score: 1 }
      ]
    },
    {
      text: "교환독서가 재밌다던데",
      options: [
        { label: "그래도 책은 혼자 푹 빠져서 읽는 게 좋아", type: "C", score: 2 },
        { label: "친구들이 남긴 흔적을 발견하면서 읽는게 좋아", type: "B", score: 2 }
      ]
    },
    {
      text: "독서모임에 참여해 본다면?",
      options: [
        { label: "새로운 사람들과 책 얘기 하는 거 좋아!", type: "D", score: 2 },
        { label: "사람들 만나기는 좀 부담스러운걸~", type: "A", score: 2 }
      ]
    },
    {
      text: "미치게 좋은 책을 만났을 때",
      options: [
        { label: "리뷰, 영상, 댓글을 한참 찾아봐", type: "B", score: 2 },
        { label: "친구를 붙잡고 영업을 시작해", type: "D", score: 2 }
      ]
    },
    {
      text: "책을 다 읽고 감상을 나누고 싶을 때",
      options: [
        { label: "내 해석을 말이나 글로 표현하는 게 더 좋아", type: "A", score: 1 },
        { label: "사람들의 다양한 해석을 듣거나 찾아보는 게 더 좋아", type: "B", score: 2 }
      ]
    },
    {
      text: "감상을 표현할 때 나는",
      options: [
        { label: "대화하면서 바로 풀어낼 때 더 잘 표현돼", type: "D", score: 1 },
        { label: "글로 천천히 정리할 때 더 잘 표현돼", type: "A", score: 2 }
      ]
    },
    {
      text: "책 이야기를 나눌 때 더 편한 공간은",
      options: [
        { label: "댓글과 메시지로 편하게 나눌 수 있는 온라인", type: "C", score: 1 },
        { label: "표정과 목소리를 마주할 수 있는 오프라인", type: "D", score: 2 }
      ]
    }
  ];

  var results = {
    A: {
      title: "잼얘 헌터",
      desc: "오프라인 모임의 어색한 공기는 질색이지만, 뻐렁치는 감상은 어떻게든 털어놔야 직성이 풀려요.\n누군가 갑자기 의견을 물어보면 머릿속이 하얘져도, 키보드 앞에서는 완벽한 논리와 찰진 드립을 구사하죠.\n나와 똑같은 문장에 꽂힌 사람을 발견하고 텍스트로 티키타카를 주고받는 '내적 친밀감'을 은근히 즐기는 타입입니다.",
      feature: "실시간 대화는 부담스럽지만 할 말은 많은 당신. 책댓에서 내 템포에 맞춰 문장 단위로 잼얘를 시작해 보세요.",
      percent: 32
    },
    B: {
      title: "감상 도둑",
      desc: "내 생각을 나서서 말하기보단, 다른 사람들의 감상을 스펀지처럼 흡수하는 걸 즐겨요.\n\"이 문장을 이렇게도 생각하네?\" 하며 남들의 통찰력을 훔쳐보는 게 책 읽는 재미 중 하나죠.\n억지로 내 의견을 쥐어짜 내야 하는 독서모임보다는, 사람들이 남겨둔 흔적과 코멘트를 조용히 구경하는 게 훨씬 편하고 재밌어요.",
      feature: "내 감상을 억지로 짜낼 필요 없어요. 책댓에서 사람들이 남긴 밑줄과 코멘트를 훔쳐보며 읽는 재미를 두 배로 키워보세요.",
      percent: 28
    },
    C: {
      title: "활자 중독자",
      desc: "인간관계의 피로함보다는 활자가 주는 안정감이 훨씬 편한 진짜 책 덕후.\n남들의 시선이나 감상에 휩쓸리기보다는, 오롯이 책과 나에게만 집중하는 마이웨이 독서가예요.\n모임에 나갈 시간에 책을 한 권 더 읽는 걸 선호하지만, 기가 막힌 문장을 발견했을 땐 그 아래에 코멘트 하나쯤 툭 남겨두고 싶어질 때가 있어요.",
      feature: "혼자만의 독서 흐름은 지키면서 남들의 생각도 궁금하다면? 책댓에서 내가 원하는 문장의 코멘트만 쏙쏙 확인해 보세요.",
      percent: 18
    },
    D: {
      title: "프로 영업러",
      desc: "\"이 책 안 읽은 사람 없게 해주세요!\" 인생 책을 만나면 주변에 동네방네 소문내야 에너지가 채워져요.\n내 해석을 열정적으로 나누는 걸 좋아하지만, 매번 시간 맞춰 사람을 모으는 것도 일이죠.\n한 번 쏟아내고 허무하게 날아가 버리는 오프라인 대화가 늘 아쉬웠다면, 당신의 영업 멘트를 영원히 담아둘 공간이 필요해요.",
      feature: "영업할 친구가 바닥났다면? 책댓에 내 감상을 공유하고, 365일 새로운 사람들에게 책얘를 신청해보세요.",
      percent: 22
    }
  };

  var TYPE_PRIORITY = ["A", "B", "C", "D"];

  // 상태는 전부 JS 변수로만 관리 (localStorage/sessionStorage 미사용)
  var answers = new Array(questions.length).fill(null);
  var currentIndex = 0;
  var nickname = "";
  var currentResultType = null;
  var isSharedView = false;
  var friendType = null;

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

  var compareRow = document.getElementById("compare-row");
  var compareMyTitle = document.getElementById("compare-my-title");
  var compareFriendTitle = document.getElementById("compare-friend-title");
  var comparePercent = document.getElementById("compare-percent");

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

  function renderResultContent(type) {
    var data = results[type];
    currentResultType = type;

    resultTitle.textContent = data.title;
    resultDesc.textContent = data.desc;
    resultFeatureText.textContent = data.feature;
    resultPercent.textContent = "참여자의 " + data.percent + "%가 이 유형";
  }

  function showResult() {
    var type = computeResultType();
    renderResultContent(type);

    resultEyebrow.textContent = nickname ? nickname + "님의 독서 성향은" : "당신의 독서 성향은";
    retryBtn.textContent = "다시 하기";
    isSharedView = false;

    if (friendType && results[friendType]) {
      compareMyTitle.textContent = results[type].title;
      compareFriendTitle.textContent = results[friendType].title;
      comparePercent.textContent = (Math.floor(Math.random() * 5) + 95) + "% 케미";
      compareRow.classList.add("is-visible");
    } else {
      compareRow.classList.remove("is-visible");
    }

    if (typeof gtag === "function") {
      gtag("event", "quiz_result", { result_type: type });
    }

    showScreen(resultScreen);
  }

  function showSharedResult(type) {
    renderResultContent(type);

    resultEyebrow.textContent = "친구가 공유한 독서 성향은";
    retryBtn.textContent = "나도 해보기";
    isSharedView = true;
    friendType = type;
    compareRow.classList.remove("is-visible");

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
    var url = window.location.origin + window.location.pathname + "?result=" + currentResultType;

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
  retryBtn.addEventListener("click", function () {
    if (isSharedView) {
      showScreen(heroScreen);
    } else {
      resetQuiz();
    }
  });

  var sharedType = new URLSearchParams(window.location.search).get("result");
  if (sharedType && results[sharedType]) {
    showSharedResult(sharedType);
  }
})();
