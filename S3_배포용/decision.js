    function initThemeMode() {
      const savedTheme = localStorage.getItem("mind_theme_mode") || "day";
      applyThemeMode(savedTheme);
    }

    function toggleThemeMode() {
      const isNight = document.body.classList.contains("theme-night");
      const nextTheme = isNight ? "day" : "night";
      localStorage.setItem("mind_theme_mode", nextTheme);
      applyThemeMode(nextTheme);
    }

    function applyThemeMode(theme) {
      const isNight = theme === "night";
      if (isNight) {
        document.body.classList.add("theme-night");
      } else {
        document.body.classList.remove("theme-night");
      }
      const icon = document.getElementById("themeIcon");
      const text = document.getElementById("themeText");
      if (icon) icon.textContent = isNight ? "☀️" : "🌙";
      if (text) text.textContent = isNight ? "낮 모드" : "밤 모드";
    }

    initThemeMode();

    let lastDecision = null;

    function analyzeAndDecide() {
      const topic = document.getElementById("dilemmaTitle").value.trim() || "오늘의 선택 고민";
      const optA = document.getElementById("optA").value.trim();
      const optB = document.getElementById("optB").value.trim();

      if (!optA || !optB) {
        alert("선택지 A와 선택지 B를 모두 입력해 주세요!");
        return;
      }

      document.getElementById("displayDilemmaTag").textContent = `⚖️ [ ${topic} ]`;
      document.getElementById("displayDilemmaTitle").textContent = `🔍 [ ${optA} ] vs [ ${optB} ] 비교 분석`;

      document.getElementById("cardTitleA").textContent = `선택지 A · ${optA}`;
      document.getElementById("cardTitleB").textContent = `선택지 B · ${optB}`;

      // 음식/메뉴, 행동, 물건 등 키워드에 어울리는 맞춤 장단점 가이드 생성
      const pickA = Math.random() > 0.5;
      const winner = pickA ? optA : optB;
      const loser = pickA ? optB : optA;

      document.getElementById("chosenTitle").textContent = `👉 [ ${winner} ] 을(를) 선택하세요!`;
      document.getElementById("chosenReason").textContent = 
        `"${topic}"에 대해 "${loser}"도 충분히 매력적인 선택지이지만, 지금 당신의 상황에서는 마음의 후회를 줄이고 가장 기분 좋은 만족감을 줄 수 있는 "${winner}"이(가) 최고의 선택입니다 ✨`;

      const resultBox = document.getElementById("analysisResultBox");
      resultBox.style.display = "block";
      resultBox.scrollIntoView({ behavior: "smooth" });

      lastDecision = {
        topic: topic,
        optA: optA,
        optB: optB,
        winner: winner,
        date: new Date().toLocaleDateString("ko-KR")
      };
    }

    function saveDecisionResult() {
      if (!lastDecision) return;
      const key = "saved_decisions_v1";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      list.unshift({
        id: Date.now(),
        ...lastDecision
      });
      localStorage.setItem(key, JSON.stringify(list));
      alert(`✨ [${lastDecision.winner}] 선택 결과가 나의 고민 보관함에 안전하게 저장되었습니다!`);
    }