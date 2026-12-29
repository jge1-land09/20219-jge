    // 인라인 스크립트 백업: 단일 파일로 열렸을 때도 100% 작동
    document.addEventListener("DOMContentLoaded", () => {
      const btnCounsel = document.getElementById("btnCounsel");
      const btnSolution = document.getElementById("btnSolution");
      const btnDecision = document.getElementById("btnDecision");
      const btnBamboo = document.getElementById("btnBamboo");
      const btnOpenArchive = document.getElementById("btnOpenArchive");

      if (btnCounsel) btnCounsel.onclick = () => window.open("counsel.html", "_blank");
      if (btnSolution) btnSolution.onclick = () => window.open("solution.html", "_blank");
      if (btnDecision) btnDecision.onclick = () => window.open("decision.html", "_blank");
      if (btnBamboo) btnBamboo.onclick = () => window.open("bamboo.html", "_blank");
      if (btnOpenArchive) btnOpenArchive.onclick = () => window.open("archive.html", "_blank");

      loadSavedMindWeather();
      loadTodayFortune();
      initCheerTicker();
      initThemeMode();
    });

    /* ========================================================
       낮과 밤 모드 (야간 모드) 전환 토글 로직
       ======================================================== */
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

    function selectMindWeather(weatherName, icon, quote) {
      document.querySelectorAll(".weather-btn").forEach(btn => {
        if (btn.getAttribute("data-weather") === weatherName) {
          btn.classList.add("active");
        } else {
          btn.classList.remove("active");
        }
      });

      const msgBox = document.getElementById("weatherMessageBox");
      const quoteSpan = document.getElementById("weatherQuote");
      quoteSpan.textContent = quote;
      msgBox.style.display = "block";

      const weatherData = {
        name: weatherName,
        icon: icon,
        quote: quote,
        date: new Date().toLocaleDateString("ko-KR")
      };
      localStorage.setItem("today_mind_weather", JSON.stringify(weatherData));
    }

    function loadSavedMindWeather() {
      const saved = localStorage.getItem("today_mind_weather");
      if (!saved) return;
      try {
        const data = JSON.parse(saved);
        if (data.name) {
          document.querySelectorAll(".weather-btn").forEach(btn => {
            if (btn.getAttribute("data-weather") === data.name) {
              btn.classList.add("active");
            }
          });
          const msgBox = document.getElementById("weatherMessageBox");
          const quoteSpan = document.getElementById("weatherQuote");
          quoteSpan.textContent = data.quote;
          msgBox.style.display = "block";
        }
      } catch(e) {}
    }

    /* ========================================================
       1번: 오늘의 위로 포춘쿠키 로직 (하루에 딱 1번만 오픈)
       ======================================================== */
    const fortuneMessages = [
      "오늘 하루도 버텨낸 당신은 이미 충분히 빛나고 멋져요 ✨",
      "잠깐 쉬어가도 길을 잃는 건 아니에요. 숨을 깊게 쉬어보세요 🍃",
      "스스로에게 조금 더 다정해져도 괜찮은 하루예요 ☕",
      "서두르지 않아도 괜찮아요. 당신만의 속도로 걷고 있으니까요 🐢",
      "어둠 속에서도 별은 빛나요. 당신의 내일은 분명 더 맑을 거예요 🌟",
      "완벽하지 않아도 괜찮아요. 진심을 다한 당신의 오늘이 소중해요 🤍",
      "오늘 받은 상처는 바람에 날려 보내고, 당신의 미소만 남기기로 해요 🎈",
      "지친 마음에 오늘은 가장 따뜻한 음료 한 잔을 선물해 주세요 🍵",
      "당신이 있어 세상 어딘가가 분명 더 따뜻해졌답니다 🌸",
      "누군가에게 말하지 못한 고민도, 언젠가 눈부신 성장의 밑거름이 될 거예요 🌱",
      "지금 느끼는 혼란은 더 좋은 선택을 찾아가는 아름다운 과정이에요 🧭",
      "토닥토닥, 오늘 하루도 정말 고생 많으셨어요 💌"
    ];

    function getTodayKey() {
      // 매일 아침 9시 리셋: 현재 시각에서 9시간 전을 기준으로 당일 주기(YYYY-MM-DD) 산출
      const shifted = new Date(Date.now() - 9 * 60 * 60 * 1000);
      const y = shifted.getFullYear();
      const m = String(shifted.getMonth() + 1).padStart(2, "0");
      const d = String(shifted.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    function loadTodayFortune() {
      const saved = localStorage.getItem("mind_fortune_today");
      if (!saved) return;

      try {
        const data = JSON.parse(saved);
        const today = getTodayKey();

        // 오늘 이미 열어본 경우
        if (data.date === today && data.message) {
          showOpenedFortune(data.message);
        }
      } catch(e) {}
    }

    function showOpenedFortune(message) {
      const fortunePaper = document.getElementById("fortunePaper");
      const fortuneText = document.getElementById("fortuneText");
      const hint = document.getElementById("fortuneTapHint");
      const btn = document.getElementById("btnOpenCookie");
      const btnText = document.getElementById("cookieBtnText");
      const cookieIcon = document.getElementById("cookieIcon");

      if (fortunePaper) fortunePaper.style.display = "flex";
      if (fortuneText) fortuneText.textContent = `“${message}”`;
      if (hint) hint.textContent = "오늘의 위로 메시지예요 🤍 (매일 아침 9시 리셋)";
      if (cookieIcon) cookieIcon.textContent = "✨";

      if (btn) {
        btn.classList.add("disabled");
        if (btnText) btnText.textContent = "✓ 오늘 열어봄 (매일 9시 리셋)";
        btn.onclick = null;
      }
      const cookieWrapper = document.getElementById("btnFortuneCookie");
      if (cookieWrapper) cookieWrapper.onclick = null;
    }

    function crackFortuneCookie() {
      const today = getTodayKey();
      const saved = localStorage.getItem("mind_fortune_today");

      if (saved) {
        try {
          const data = JSON.parse(saved);
          if (data.date === today) {
            alert("포춘쿠키는 하루에 한 번만 열어볼 수 있어요!\n매일 아침 9시에 새로운 쿠키가 찾아옵니다 🥠✨");
            return;
          }
        } catch(e) {}
      }

      const cookieIcon = document.getElementById("cookieIcon");
      const fortunePaper = document.getElementById("fortunePaper");
      const fortuneText = document.getElementById("fortuneText");
      const hint = document.getElementById("fortuneTapHint");
      const btn = document.getElementById("btnOpenCookie");
      const btnText = document.getElementById("cookieBtnText");

      // 쿠키 쪼개지는 애니메이션
      if (cookieIcon) {
        cookieIcon.style.transform = "scale(1.25) rotate(12deg)";
        cookieIcon.textContent = "✨";
      }

      // 오늘의 포춘 메시지 랜덤 선택
      const randomIndex = Math.floor(Math.random() * fortuneMessages.length);
      const selectedMessage = fortuneMessages[randomIndex];

      // 오늘 날짜로 저장 (하루 1회 제한)
      const fortuneData = {
        date: today,
        message: selectedMessage
      };
      localStorage.setItem("mind_fortune_today", JSON.stringify(fortuneData));

      // 종이 표시 및 애니메이션
      if (fortunePaper) {
        fortunePaper.style.display = "flex";
        fortunePaper.style.animation = "none";
        void fortunePaper.offsetWidth;
        fortunePaper.style.animation = "paperAppear 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)";
      }

      if (fortuneText) fortuneText.textContent = `“${selectedMessage}”`;
      if (hint) hint.textContent = "오늘 하루 당신을 위한 따뜻한 문장이에요 🍀 (매일 아침 9시 리셋)";

      // 버튼 상태 변경: 오늘 열어봄
      if (btn) {
        btn.classList.add("disabled");
        if (btnText) btnText.textContent = "✓ 오늘 열어봄 (매일 9시 리셋)";
        btn.onclick = null;
      }
      const cookieWrapper = document.getElementById("btnFortuneCookie");
      if (cookieWrapper) cookieWrapper.onclick = null;
    }

    /* ========================================================
       5번: 우측 익명 마음 한마디 실시간 롤링 전광판 로직
       ======================================================== */
    const defaultCheers = [
      { text: "오늘 하루도 버텨내느라 정말 고생 많았어 🤍", author: "달빛 배달부", time: "방금 전", hearts: 24 },
      { text: "모두 시험/과제 잘 마무리하고 푹 쉬자!", author: "지나가는 친구", time: "1분 전", hearts: 18 },
      { text: "힘든 일은 지나가고 좋은 일만 가득할 거야 ✨", author: "따스한 햇살", time: "3분 전", hearts: 31 },
      { text: "우체통에 털어놓고 가벼운 마음으로 잠들길 바라 🌙", author: "마음 지킴이", time: "5분 전", hearts: 15 },
      { text: "너는 생각보다 훨씬 강하고 멋진 사람이야 🍀", author: "익명의 응원자", time: "7분 전", hearts: 29 },
      { text: "잠깐 쉬어가도 돼, 넘어져도 다시 일어나면 되니까!", author: "푸른 바람", time: "10분 전", hearts: 22 }
    ];

    let cheersList = [];
    let currentCheerIndex = 0;
    let tickerInterval = null;

    function initCheerTicker() {
      const saved = localStorage.getItem("mind_cheers_list");
      if (saved) {
        try {
          cheersList = JSON.parse(saved);
        } catch(e) {
          cheersList = [...defaultCheers];
        }
      } else {
        cheersList = [...defaultCheers];
      }

      displayCurrentCheer();

      // 4.5초마다 부드럽게 롤링 전환
      if (tickerInterval) clearInterval(tickerInterval);
      tickerInterval = setInterval(() => {
        currentCheerIndex = (currentCheerIndex + 1) % cheersList.length;
        displayCurrentCheer();
      }, 4500);
    }

    function displayCurrentCheer() {
      if (cheersList.length === 0) return;
      const item = cheersList[currentCheerIndex % cheersList.length];
      const tickerItem = document.getElementById("tickerItem");
      const tickerText = document.getElementById("tickerText");
      const tickerAuthor = document.getElementById("tickerAuthor");
      const tickerTime = document.getElementById("tickerTime");
      const heartCount = document.getElementById("heartCount");
      const heartIcon = document.getElementById("heartIcon");
      const btnCheerHeart = document.getElementById("btnCheerHeart");

      if (!tickerItem || !tickerText) return;

      tickerItem.style.animation = "none";
      void tickerItem.offsetWidth;
      tickerItem.style.animation = "tickerSlideIn 0.4s ease";

      tickerText.textContent = `"${item.text}"`;
      tickerAuthor.textContent = item.author || "익명의 마음";
      tickerTime.textContent = item.time || "방금 전";

      // 하트 수 및 좋아요 상태 반영
      const hearts = item.hearts || 0;
      if (heartCount) heartCount.textContent = hearts;

      let heartedList = [];
      try {
        heartedList = JSON.parse(localStorage.getItem("mind_hearted_cheers") || "[]");
      } catch(e) {}
      const isHearted = heartedList.includes(item.text);

      if (heartIcon) heartIcon.textContent = isHearted ? "❤️" : "🤍";
      if (btnCheerHeart) {
        if (isHearted) btnCheerHeart.classList.add("hearted");
        else btnCheerHeart.classList.remove("hearted");
      }
    }

    function toggleCheerHeart(e) {
      if (e) e.stopPropagation();
      if (cheersList.length === 0) return;
      const item = cheersList[currentCheerIndex % cheersList.length];
      if (!item) return;

      let heartedList = [];
      try {
        heartedList = JSON.parse(localStorage.getItem("mind_hearted_cheers") || "[]");
      } catch(e) {}

      const isAlreadyHearted = heartedList.includes(item.text);

      if (isAlreadyHearted) {
        item.hearts = Math.max(0, (item.hearts || 1) - 1);
        const idx = heartedList.indexOf(item.text);
        if (idx > -1) heartedList.splice(idx, 1);
      } else {
        item.hearts = (item.hearts || 0) + 1;
        heartedList.push(item.text);
        spawnFloatingHeart(e);
      }

      localStorage.setItem("mind_hearted_cheers", JSON.stringify(heartedList));
      localStorage.setItem("mind_cheers_list", JSON.stringify(cheersList));

      const heartCount = document.getElementById("heartCount");
      const heartIcon = document.getElementById("heartIcon");
      const btnCheerHeart = document.getElementById("btnCheerHeart");

      if (heartCount) heartCount.textContent = item.hearts;
      if (heartIcon) heartIcon.textContent = !isAlreadyHearted ? "❤️" : "🤍";
      if (btnCheerHeart) {
        if (!isAlreadyHearted) btnCheerHeart.classList.add("hearted");
        else btnCheerHeart.classList.remove("hearted");
      }
    }

    function spawnFloatingHeart(e) {
      const btn = document.getElementById("btnCheerHeart");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const p = document.createElement("span");
      p.className = "floating-heart-particle";
      p.textContent = Math.random() > 0.4 ? "💖" : "✨";
      p.style.left = `${rect.left + rect.width / 2 - 8}px`;
      p.style.top = `${rect.top - 8}px`;
      p.style.setProperty("--dx", `${(Math.random() - 0.5) * 24}px`);
      document.body.appendChild(p);
      setTimeout(() => { p.remove(); }, 850);
    }

    function submitCheerMessage() {
      const input = document.getElementById("tickerInput");
      const text = input.value.trim();
      if (!text) {
        alert("따뜻한 응원 한마디를 적어주세요 💌");
        input.focus();
        return;
      }

      const newCheer = {
        text: text,
        author: "나의 따뜻한 한마디 🌸",
        time: "방금 전",
        hearts: 1
      };

      cheersList.unshift(newCheer);
      if (cheersList.length > 20) cheersList.pop(); // 최대 20개 유지
      localStorage.setItem("mind_cheers_list", JSON.stringify(cheersList));

      input.value = "";
      currentCheerIndex = 0;
      displayCurrentCheer();

      // 입력 완료 안내
      const btn = document.querySelector(".ticker-submit-btn");
      const originalText = btn.textContent;
      btn.textContent = "완료! ✨";
      btn.style.background = "#059669";
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = "#2F729C";
      }, 1500);
    }
