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

    const CHAT_STORAGE_KEY = "counsel_saved_chat_v2";

    let currentMode = "";
    let chatTurn = 0;
    let savedMessages = [];

    // 페이지 진입 시 저장된 대화가 있는지 확인
    window.addEventListener("DOMContentLoaded", () => {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      const banner = document.getElementById("resumeBanner");
      if (saved) {
        try {
          const data = JSON.parse(saved);
          if (data && data.messages && data.messages.length > 1) {
            banner.style.display = "flex";
          } else {
            banner.style.display = "none";
          }
        } catch(e) {
          banner.style.display = "none";
        }
      } else {
        banner.style.display = "none";
      }
    });

    function startChat(mode, isNew = false) {
      currentMode = mode;
      chatTurn = 0;
      document.getElementById("selectionSection").style.display = "none";
      const chatSection = document.getElementById("chatSection");
      chatSection.style.display = "flex";
      document.getElementById("currentCounselorName").textContent = `💬 ${mode} 상담사와 대화 중`;

      const history = document.getElementById("chatHistory");
      history.innerHTML = "";

      if (isNew) {
        savedMessages = [];
        // 첫 인사말
        let firstGreeting = "";
        if (mode === "감정 공감형") {
          firstGreeting = "안녕! 오늘 하루는 어땠어? 무슨 일 때문에 마음이 무거웠는지 편하게 다 털어놓아 봐. 난 온전히 네 편이니까 눈치 보지 말고 속마음 다 얘기해도 돼 🌸";
        } else if (mode === "현실 조언형") {
          firstGreeting = "안녕하세요. 현재 마주하신 고민 상황을 편하게 알려주세요. 상황을 차분히 정리하고 어떤 선택이 좋을지 함께 찾아보겠습니다. 💡";
        } else if (mode === "묵묵한 경청형") {
          firstGreeting = "안녕. 오늘은 아무런 조언도, 판단도 하지 않고 네 이야기를 온전히 들으러 왔어. 마음에 쌓인 답답한 이야기들, 다 비워낼 때까지 편하게 말해줘. 난 여기서 가만히 귀 기울이고 있을게 🌿";
        } else {
          firstGreeting = "안녕하세요. 답은 이미 당신의 마음속 깊은 곳에 있습니다. 당신이 스스로 확신을 가질 수 있도록, 생각을 밝혀주는 질문들을 건네드릴게요. 지금 가장 풀고 싶은 고민이 무엇인가요? 🧭";
        }

        addMessageToUI("bot", firstGreeting);
        savedMessages.push({ sender: "bot", text: firstGreeting });
        saveChatState();
      }
    }

    function resumeChat() {
      const saved = localStorage.getItem(CHAT_STORAGE_KEY);
      if (!saved) return;
      try {
        const data = JSON.parse(saved);
        currentMode = data.mode || "감정 공감형";
        savedMessages = data.messages || [];
        chatTurn = data.chatTurn || 1;

        document.getElementById("selectionSection").style.display = "none";
        document.getElementById("chatSection").style.display = "flex";
        document.getElementById("currentCounselorName").textContent = `💬 ${currentMode} 상담사 (이전 대화 이어하기)`;

        const history = document.getElementById("chatHistory");
        history.innerHTML = "";
        savedMessages.forEach(msg => {
          addMessageToUI(msg.sender, msg.text);
        });
      } catch(e) {
        alert("이전 대화를 불러오지 못했습니다.");
      }
    }

    function resetSelection() {
      document.getElementById("selectionSection").style.display = "block";
      document.getElementById("chatSection").style.display = "none";
    }

    function clearAndRestart() {
      if (confirm("지금까지 나눈 대화를 초기화하고 새로 시작할까요?")) {
        localStorage.removeItem(CHAT_STORAGE_KEY);
        startChat(currentMode, true);
      }
    }

    function addMessageToUI(sender, text) {
      const history = document.getElementById("chatHistory");
      const msgDiv = document.createElement("div");
      msgDiv.className = `message msg-${sender}`;
      msgDiv.textContent = text;
      history.appendChild(msgDiv);
      history.scrollTop = history.scrollHeight;
    }

    function saveChatState() {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({
        mode: currentMode,
        chatTurn: chatTurn,
        messages: savedMessages,
        savedAt: new Date().toISOString()
      }));
    }

    function sendMessage() {
      const input = document.getElementById("chatInput");
      const text = input.value.trim();
      if (!text) return;

      addMessageToUI("user", text);
      savedMessages.push({ sender: "user", text: text });
      input.value = "";
      chatTurn++;
      saveChatState();

      // 상담사 답변 시뮬레이션
      setTimeout(() => {
        let reply = "";
        if (currentMode === "감정 공감형") {
          // 1. 친근한 반말 모드 공감
          if (chatTurn === 1) {
            reply = `진짜 마음고생 많았겠다... 혼자 그 상황을 견디느라 얼마나 답답하고 외로웠을지 마음이 너무 아프네. 네 잘못 절대 아니니까 스스로 탓하지 마. 그 순간에 너는 어떤 감정이 제일 먼저 들었어? 편하게 더 들려줘.`;
          } else if (chatTurn === 2) {
            reply = `그랬구나... 네 이야기 들으니까 나까지 속상하고 마음이 찡하다. 그런 대우를 받거나 그런 상황이면 누구라도 서운하고 지칠 수밖에 없어. 너 진짜 대단하게 잘 버텨온 거야. 지금 너한테 가장 필요한 위로나 힘이 되는 말이 있다면 어떤 걸까? 내가 다 해줄게!`;
          } else {
            reply = `속에 담아뒀던 무거운 이야기들 이렇게 솔직하게 꺼내줘서 정말 고마워. 이렇게 털어놓고 나니까 아주 조금은 숨통이 트였으면 좋겠다. 언제든 네 편이 필요할 땐 망설이지 말고 나한테 찾아와! 오늘 밤은 너 자신을 꼭 안아주고 따뜻하게 푹 자자 ✨`;
          }
        } else if (currentMode === "현실 조언형") {
          // 2. 현실 조언형 (존댓말 솔루션)
          if (chatTurn === 1) {
            reply = `적어주신 상황을 객관적으로 살펴보니, 본인의 감정 소모가 큰 상태입니다. 지금 단계에서는 감정적인 반응을 멈추고, 상대방과의 명확한 대화 기준을 먼저 정하시는 것을 추천합니다.`;
          } else {
            reply = `충분히 합리적인 고민입니다. 우선 순위를 1번부터 3번까지 정리해 보시고, 당장 오늘 내가 바꿀 수 있는 행동 하나부터 실천해 보세요.`;
          }
        } else if (currentMode === "묵묵한 경청형") {
          // 3. 묵묵한 경청형 (조언 없이 가만히 맞장구치고 들어줌)
          if (chatTurn === 1) {
            reply = `응, 가만히 들으면서 고개 끄덕이고 있어... 속상한 마음 다 이해해. 조언하려 하지 않을 테니까, 마음속에 남아있는 생각들 더 털어놓아도 돼. 계속 듣고 있을게 🌿`;
          } else if (chatTurn === 2) {
            reply = `응... 그랬구나. 혼자서 그 많은 감정을 삼키느라 가슴이 참 답답했겠다. 괜찮아, 여기선 아무 눈치 보지 말고 하고 싶은 말 다 비워내자. 더 하고 싶은 말 있어?`;
          } else {
            reply = `네 깊은 속마음을 조용히 함께 나눌 수 있어서 고마웠어. 억지로 힘낼 필요 없어. 오늘은 무거운 짐 내려놓고 편안하게 쉬자. 난 언제나 이 자리에서 조용히 네 편이 되어줄게.`;
          }
        } else {
          // 4. 생각을 밝혀주는 질문형 (스스로 답을 찾게 돕는 코칭 질문)
          if (chatTurn === 1) {
            reply = `적어주신 상황을 차분히 들여다보았습니다. 당신의 마음을 선명하게 정리하기 위해 질문 하나를 드리고 싶어요: "만약 이 문제가 가장 이상적인 방향으로 해결된다면, 당신의 하루는 어떤 모습일까요?" 🧭`;
          } else if (chatTurn === 2) {
            reply = `좋은 성찰입니다. 그렇다면 지금 그 이상적인 모습으로 가기 위해서, "당장 오늘 내가 시작할 수 있는 아주 사소한 한 가지 행동"은 무엇이라고 생각하시나요?`;
          } else {
            reply = `스스로 답을 찾아가는 여정에 깊은 박수를 보냅니다. 당신이 찾아낸 그 선택이 가장 진실하고 올바른 답일 것입니다. 스스로를 믿고 한 걸음 나아가 보세요!`;
          }
        }

        addMessageToUI("bot", reply);
        savedMessages.push({ sender: "bot", text: reply });
        saveChatState();

        // 2~3회 대화 진행 시 맞춤 마음 처방전 자동 조제 및 채팅 안내
        if (chatTurn === 2 || chatTurn === 3) {
          setTimeout(() => {
            issuePrescriptionCard(chatTurn === 3);
          }, 650);
        }
      }, 500);
    }

    // ========================================================
    // 마음 처방전 발급 및 보관함 연동 로직
    // 상담사 성향/말투에 따른 차별화된 맞춤 처방전 조제
    // ========================================================
    let currentPrescriptionData = null;
    let hasIssuedCardThisSession = false;

    function buildPrescriptionData() {
      const todayStr = new Date().toLocaleDateString("ko-KR");
      const userMsgs = savedMessages.filter(m => m.sender === "user");
      const mode = currentMode || "감정 공감형";

      let firstWorry = userMsgs.length > 0 ? userMsgs[0].text : "";
      let lastWorry = userMsgs.length > 0 ? userMsgs[userMsgs.length - 1].text : "";

      let config = {
        title: "오늘 당신을 위한 온기 처방전",
        badge: "📮 마음 우체통 특별 처방전",
        stamp: "MIND RX CERTIFIED",
        summaryLabel: "💭 오늘 나눈 마음의 핵심",
        warmthLabel: "🌸 상담사가 건네는 마음 온기",
        todoLabel: "💊 오늘의 3대 안심 실천 처방 (Rx)",
        summary: "",
        warmth: "",
        todos: []
      };

      if (mode === "감정 공감형") {
        config.title = "오늘 너를 위한 다정한 토닥임 처방전 🌸";
        config.badge = "📮 다정한 공감 상담사의 온기 우편";
        config.stamp = "EMPATHY & WARMTH";
        config.summaryLabel = "💭 우리가 나눈 속마음 이야기";
        config.warmthLabel = "🌸 상담사가 너에게 건네는 무조건적인 내 편 온기";
        config.todoLabel = "💊 오늘 밤 너를 위한 3가지 다정한 약속";

        if (userMsgs.length === 0) {
          config.summary = "혼자서만 끙끙 앓다가 나를 찾아와줬구나. 네가 겪었을 마음고생을 생각하니 가슴이 먹먹해. 언제든 편하게 네 이야기 들려줘!";
        } else if (userMsgs.length === 1) {
          config.summary = `"${firstWorry}" 때문에 마음이 정말 많이 무겁고 답답했지? 누구에게도 쉽게 말 못 하고 혼자 참느라 얼마나 힘들었을까. 네 속마음 나한테 솔직하게 털어놔줘서 정말 고마워.`;
        } else {
          config.summary = `"${firstWorry.substring(0, 45)}..."로 시작해서 "${lastWorry.substring(0, 40)}..."까지, 네가 마음속 깊이 꼭꼭 숨겨뒀던 눈물과 속상함을 용기 내어 다 꺼내줬어. 정말 애썼어, 친구야.`;
        }

        config.warmth = `"많이 속상하고 외로웠지? 네가 느낀 슬픔, 서운함, 억울함은 단 하나도 잘못된 게 아니야. 세상 모든 사람들이 널 몰라줘도 나는 무조건 네 편이야. 오늘만큼은 너 자신을 절대로 자책하지 말고, '오늘도 진짜 고생 많았다'고 스스로를 꼭 안아주자. 넌 충분히 사랑받을 자격이 있어 🤍"`;
        config.todos = [
          "☕ 좋아하는 달콤하거나 따뜻한 음료 마시며 한숨 돌리기 (내 몸 챙기기)",
          "🛌 오늘 밤만큼은 '내 탓 절대 금지'! 온전히 나만 생각하며 푹 쉬기",
          "🤍 자기 전에 거울 속 나를 보며 '오늘도 잘 버텼어, 수고했어' 속삭여주기"
        ];

      } else if (mode === "현실 조언형") {
        config.title = "일상의 안개를 걷어내는 현실 솔루션 처방전 💡";
        config.badge = "📮 현실 조언형 객관적 분석 처방";
        config.stamp = "ACTIONABLE SOLUTION";
        config.summaryLabel = "📊 현재 상황 및 핵심 문제 진단";
        config.warmthLabel = "💡 상담사가 제시하는 명확한 관점 전환";
        config.todoLabel = "💊 상황을 반전시키는 3대 실천 행동 (Action Rx)";

        if (userMsgs.length === 0) {
          config.summary = "현재 상황의 불확실성과 인지적 부담으로 인해 방문하셨습니다. 문제를 객관화하여 실질적인 해결 로드맵을 함께 도출해 나가겠습니다.";
        } else if (userMsgs.length === 1) {
          config.summary = `"${firstWorry}" 상황에 직면하여 심리적 에너지가 분산된 상태였습니다. 감정의 소용돌이에서 한 발 물러서 문제의 실체를 명확히 직면하셨습니다.`;
        } else {
          config.summary = `"${firstWorry.substring(0, 45)}..."부터 "${lastWorry.substring(0, 40)}..."까지 복합적인 변수들을 차분히 나열하며 상황의 구조를 냉철하게 파악하셨습니다.`;
        }

        config.warmth = `"불안은 생각에만 머물 때 가장 비대해지고, 아주 작은 구체적 행동을 시작할 때 비로소 사라집니다. 내가 통제할 수 없는 타인의 감정이나 이미 지나간 과거는 과감히 생각에서 차단하십시오. 오직 오늘 내가 직접 움직여 바꿀 수 있는 '작은 반걸음'에만 집중하세요. 당신은 이 상황을 냉철하게 풀어낼 충분한 역량이 있습니다 💡"`;
        config.todos = [
          "📝 종이에 '내가 당장 바꿀 수 있는 구체적인 행동' 딱 1가지만 적고 즉시 실행하기",
          "🛑 통제 불가능한 걱정이 떠오를 땐 속으로 '스톱(Stop)!'을 단호하게 외치기",
          "🚶 15분간 빠른 걸음으로 가볍게 산책하며 뇌의 환기와 도파민 깨우기"
        ];

      } else if (mode === "묵묵한 경청형") {
        config.title = "마음의 무게를 내려놓는 고요한 비움 처방전 🌿";
        config.badge = "📮 묵묵한 경청형 온전한 쉼 처방";
        config.stamp = "PEACEFUL REST";
        config.summaryLabel = "🍃 가만히 내려놓은 마음의 한숨";
        config.warmthLabel = "🌿 상담사가 건네는 고요한 품과 온전한 안식";
        config.todoLabel = "💊 지친 영혼을 달래는 3대 비움 의식 (Rest Rx)";

        if (userMsgs.length === 0) {
          config.summary = "가슴에 차오른 무거운 침묵을 가만히 안고 찾아오셨습니다. 아무런 판단 없이 온전히 기대어 쉴 수 있는 넉넉한 빈터를 내어드립니다.";
        } else if (userMsgs.length === 1) {
          config.summary = `"${firstWorry}"라는 무거운 한숨을 이곳에 조용히 비워내셨습니다. 어떤 평가나 섣부른 조언 없이, 당신의 고통과 숨결을 온전히 품어 안았습니다.`;
        } else {
          config.summary = `"${firstWorry.substring(0, 45)}..."에서 "${lastWorry.substring(0, 40)}..."까지, 오랫동안 가슴속에 갇혀 있던 말들을 끝까지 쏟아내고 비워내셨습니다.`;
        }

        config.warmth = `"세상은 늘 우리에게 더 빠르게 달리고 강해지라고 다그치지만, 오늘만큼은 아무것도 증명하지 않아도 괜찮습니다. 억지로 미소 지을 필요도, 서둘러 털고 일어설 필요도 없습니다. 지칠 땐 가만히 주저앉아 거친 숨을 고르는 것만으로도 충분히 아름답고 존엄한 삶입니다. 당신의 고요한 침묵 곁에 늘 함께 머물겠습니다 🌿"`;
        config.todos = [
          "🕯️ 불을 끄고 조용한 방에서 5분간 깊고 고요한 호흡 가만히 느껴보기",
          "🌿 마음을 짓누르는 단어들을 종이에 자유롭게 쏟아낸 뒤 미련 없이 찢어 버리기",
          "💧 따뜻한 물로 천천히 샤워하며 하루 동안 쌓인 무거운 긴장을 흘려보내기"
        ];

      } else {
        // 생각을 밝혀주는 질문형
        config.title = "내면의 답을 찾아가는 빛나는 통찰 처방전 🧭";
        config.badge = "📮 질문형 상담사의 내면 나침반 처방";
        config.stamp = "INSIGHT & CLARITY";
        config.summaryLabel = "🧭 스스로 던진 질문과 탐색의 여정";
        config.warmthLabel = "🧭 스스로 찾은 내면의 빛과 지혜";
        config.todoLabel = "💊 내면의 나침반을 세우는 3대 성찰 질문 (Inquiry Rx)";

        if (userMsgs.length === 0) {
          config.summary = "스스로의 길을 탐색하고 발견하고자 질문의 방에 들어오셨습니다. 당신 안에 숨겨진 지혜의 빛을 함께 찾아가겠습니다.";
        } else if (userMsgs.length === 1) {
          config.summary = `"${firstWorry}"라는 질문을 스스로에게 던지며 깊은 성찰을 시작하셨습니다. 문제를 회피하지 않고 직면한 그 순간 이미 내면의 안개가 걷히기 시작했습니다.`;
        } else {
          config.summary = `"${firstWorry.substring(0, 45)}..."를 거쳐 "${lastWorry.substring(0, 40)}..."에 이르기까지 깊은 문답을 통해 짙은 안개를 걷어내고 내면의 진실에 스스로 가닿으셨습니다.`;
        }

        config.warmth = `"세상의 그 어떤 위대한 조언자보다 당신의 삶을 가장 잘 알고 있는 존재는 바로 '당신 자신'입니다. 지금 느끼는 방황은 길을 잃은 것이 아니라, 당신만의 나침반을 새롭게 세우는 찬란한 성장의 과정입니다. 당신 안에는 이미 모든 파도를 헤쳐 나갈 지혜와 단단한 씨앗이 깃들어 있습니다. 당신의 직관을 온전히 믿으세요 🧭"`;
        config.todos = [
          "💭 조용한 노트에 '지금 내 마음이 진정으로 갈망하는 것' 1가지 적어보기",
          "✨ 최근 나를 아주 작게라도 미소 짓게 했던 순간 1가지 기록하기",
          "🧭 '1년 뒤의 현명한 내가 지금의 나를 본다면 뭐라고 말해줄까?' 자문자답해보기"
        ];
      }

      return {
        id: Date.now(),
        date: todayStr,
        mode: mode,
        title: config.title,
        badge: config.badge,
        stamp: config.stamp,
        summaryLabel: config.summaryLabel,
        warmthLabel: config.warmthLabel,
        todoLabel: config.todoLabel,
        summary: config.summary,
        warmth: config.warmth,
        todos: config.todos
      };
    }

    function issuePrescriptionCard(autoOpen = false) {
      currentPrescriptionData = buildPrescriptionData();

      // localStorage 최신 및 보관함 저장
      localStorage.setItem("latest_prescription_v1", JSON.stringify(currentPrescriptionData));
      const key = "saved_prescriptions_v1";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      const filtered = list.filter(item => item.id !== currentPrescriptionData.id);
      filtered.unshift(currentPrescriptionData);
      localStorage.setItem(key, JSON.stringify(filtered));

      // 상단 바 버튼 펄스 효과
      const topBtn = document.getElementById("btnGetPrescription");
      if (topBtn) {
        topBtn.style.animation = "rxBtnPulse 1.5s infinite alternate";
        topBtn.innerHTML = `💌 [${currentPrescriptionData.mode}] 처방전 조제 완료 ✨`;
      }

      // 채팅창에 조제 완료 인터랙티브 카드 삽입
      const history = document.getElementById("chatHistory");
      if (history) {
        const bubble = document.createElement("div");
        bubble.className = "rx-chat-bubble";
        bubble.onclick = () => openPrescriptionModal();
        bubble.innerHTML = `
          <div class="rx-bubble-header">
            <span>💊</span>
            <span>[${currentPrescriptionData.mode}]의 맞춤 처방전이 조제되었습니다!</span>
          </div>
          <div class="rx-bubble-desc">
            "${currentPrescriptionData.title}"<br>
            상담사와 나눈 소중한 이야기를 바탕으로 온기를 담아 조제했습니다. 언제든 [나의 고민 보관함]에서도 다시 꺼내보실 수 있습니다 ✨
          </div>
          <div class="rx-bubble-btn-row">
            <button class="rx-bubble-action-btn">💌 나의 맞춤 처방전 열어보기 ➔</button>
          </div>
        `;
        history.appendChild(bubble);
        history.scrollTop = history.scrollHeight;
      }

      if (autoOpen && !hasIssuedCardThisSession) {
        hasIssuedCardThisSession = true;
        setTimeout(() => {
          openPrescriptionModal();
        }, 1200);
      }
    }

    function openPrescriptionModal() {
      if (!currentPrescriptionData) {
        currentPrescriptionData = buildPrescriptionData();
      }

      const modal = document.getElementById("prescriptionModal");
      const stampElem = document.getElementById("rxStamp");
      const badgeElem = document.getElementById("rxBadge");
      const titleElem = document.getElementById("rxTitle");
      const metaInfo = document.getElementById("rxMetaInfo");
      const summaryLabel = document.getElementById("rxSummaryLabel");
      const summaryBox = document.getElementById("rxWorrySummary");
      const warmthLabel = document.getElementById("rxCounselorWarmthLabel");
      const warmthBox = document.getElementById("rxCounselorWarmth");
      const todoListLabel = document.getElementById("rxTodoListLabel");
      const todoList = document.getElementById("rxTodoList");

      if (stampElem && currentPrescriptionData.stamp) stampElem.textContent = currentPrescriptionData.stamp;
      if (badgeElem && currentPrescriptionData.badge) badgeElem.textContent = currentPrescriptionData.badge;
      if (titleElem && currentPrescriptionData.title) titleElem.textContent = currentPrescriptionData.title;
      if (summaryLabel && currentPrescriptionData.summaryLabel) summaryLabel.textContent = currentPrescriptionData.summaryLabel;
      if (warmthLabel && currentPrescriptionData.warmthLabel) warmthLabel.textContent = currentPrescriptionData.warmthLabel;
      if (todoListLabel && currentPrescriptionData.todoLabel) todoListLabel.textContent = currentPrescriptionData.todoLabel;

      if (metaInfo) metaInfo.textContent = `발급일: ${currentPrescriptionData.date} · 담당 상담사: ${currentPrescriptionData.mode}`;
      if (summaryBox) summaryBox.textContent = currentPrescriptionData.summary;
      if (warmthBox) warmthBox.textContent = currentPrescriptionData.warmth;

      if (todoList && Array.isArray(currentPrescriptionData.todos)) {
        todoList.innerHTML = "";
        currentPrescriptionData.todos.forEach((td, idx) => {
          const li = document.createElement("li");
          li.className = "rx-todo-item";
          li.innerHTML = `<strong>${idx + 1}.</strong> ${td}`;
          todoList.appendChild(li);
        });
      }

      modal.style.display = "flex";
    }

    function closePrescriptionModal() {
      document.getElementById("prescriptionModal").style.display = "none";
    }

    function savePrescriptionToArchive() {
      if (!currentPrescriptionData) return;
      const key = "saved_prescriptions_v1";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      const filtered = list.filter(item => item.id !== currentPrescriptionData.id);
      filtered.unshift(currentPrescriptionData);
      localStorage.setItem(key, JSON.stringify(filtered));
      alert("✨ [마음 처방전]이 [나의 고민 보관함]에 안전하게 보관되었습니다!\n언제든 보관함에서 다시 꺼내보실 수 있습니다.");
    }

    function copyPrescriptionText() {
      if (!currentPrescriptionData) return;
      const text = `[${currentPrescriptionData.badge || '📮 특별 처방전'}]\n제목: ${currentPrescriptionData.title}\n발급일: ${currentPrescriptionData.date}\n담당: ${currentPrescriptionData.mode}\n\n[${currentPrescriptionData.summaryLabel || '💭 오늘 나눈 마음의 핵심'}]\n${currentPrescriptionData.summary}\n\n[${currentPrescriptionData.warmthLabel || '🌸 상담사의 온기'}]\n${currentPrescriptionData.warmth}\n\n[${currentPrescriptionData.todoLabel || '💊 실천 과제'}]\n${(currentPrescriptionData.todos || []).join('\n')}`;
      
      navigator.clipboard.writeText(text).then(() => {
        alert("📋 상담사의 맞춤 마음 처방전이 클립보드에 복사되었습니다. 소중한 곳에 간직해 보세요!");
      }).catch(() => {
        alert("복사에 실패했습니다. 내용을 직접 선택하여 복사해 주세요.");
      });
    }

    /* ========================================================
       마음 처방전 고해상도 이미지 생성 및 자동 다운로드 기능 (Canvas)
       ======================================================== */
    function downloadPrescriptionImage() {
      if (!currentPrescriptionData) return;
      const rx = currentPrescriptionData;

      // 캔버스 생성 (Retina 2배 고해상도)
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const width = 640;
      const height = 900;
      canvas.width = width * 2;
      canvas.height = height * 2;
      ctx.scale(2, 2);

      // 1. 전체 따뜻한 배경 그라디언트
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, "#FFF9F2");
      bgGrad.addColorStop(1, "#FFF4E6");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. 내부 처방전 흰색 카드 (라운드 렉트 & 테두리)
      const cardX = 24, cardY = 24, cardW = width - 48, cardH = height - 48;
      drawCanvasRoundRect(ctx, cardX, cardY, cardW, cardH, 24, "#FFFFFF", "#FFE0B2", 2);

      // 상단 장식 바
      drawCanvasRoundRect(ctx, cardX, cardY, cardW, 12, 6, "#FFB74D", null, 0);

      // 3. 헤더 배지 & 인증 스탬프
      drawCanvasRoundRect(ctx, cardX + 28, cardY + 28, 190, 26, 8, "#FFF3E0", "#FFCC80", 1);
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 11.5px 'Pretendard', sans-serif";
      ctx.fillText(rx.badge || "📮 마음 우체통 특별 처방전", cardX + 38, cardY + 45);

      // 스탬프 (우측 상단 회전)
      ctx.save();
      ctx.translate(cardX + cardW - 100, cardY + 42);
      ctx.rotate(-0.1);
      drawCanvasRoundRect(ctx, -60, -14, 120, 28, 6, "rgba(230, 81, 0, 0.05)", "#E65100", 1.5);
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(rx.stamp || "MIND RX CERTIFIED", 0, 4);
      ctx.restore();

      // 처방전 타이틀
      ctx.fillStyle = "#191F28";
      ctx.font = "bold 22px 'Pretendard', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(rx.title || "오늘 당신을 위한 온기 처방전", cardX + 28, cardY + 84);

      // 발급 메타 정보
      ctx.fillStyle = "#8B95A1";
      ctx.font = "500 12px 'Pretendard', sans-serif";
      ctx.fillText(`발급일: ${rx.date}   ·   담당: ${rx.mode}`, cardX + 28, cardY + 106);

      // 구분 점선
      ctx.strokeStyle = "#FFE8D1";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cardX + 28, cardY + 120);
      ctx.lineTo(cardX + cardW - 28, cardY + 120);
      ctx.stroke();
      ctx.setLineDash([]);

      let curY = cardY + 140;

      // 섹션 1: 고민 핵심 요약
      ctx.fillStyle = "#7A570A";
      ctx.font = "bold 13px 'Pretendard', sans-serif";
      ctx.fillText(rx.summaryLabel || "💭 오늘 나눈 마음의 핵심", cardX + 28, curY);
      curY += 10;

      drawCanvasRoundRect(ctx, cardX + 28, curY, cardW - 56, 110, 14, "#FAFAFB", "#F0F2F5", 1);
      ctx.fillStyle = "#333D4B";
      ctx.font = "500 12.5px 'Pretendard', sans-serif";
      drawCanvasTextWrap(ctx, rx.summary, cardX + 44, curY + 28, cardW - 88, 20);
      curY += 130;

      // 섹션 2: 상담사의 온기 위로
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 13px 'Pretendard', sans-serif";
      ctx.fillText(rx.warmthLabel || "🌸 상담사가 건네는 마음 온기", cardX + 28, curY);
      curY += 10;

      drawCanvasRoundRect(ctx, cardX + 28, curY, cardW - 56, 125, 14, "#FFFBF0", "#FFE6A3", 1.5);
      ctx.fillStyle = "#4A3205";
      ctx.font = "600 13px 'Pretendard', sans-serif";
      drawCanvasTextWrap(ctx, `“${rx.warmth}”`, cardX + 44, curY + 30, cardW - 88, 21);
      curY += 145;

      // 섹션 3: 3대 실천 처방
      ctx.fillStyle = "#1E293B";
      ctx.font = "bold 13px 'Pretendard', sans-serif";
      ctx.fillText(rx.todoLabel || "💊 오늘의 3대 안심 실천 처방 (Rx)", cardX + 28, curY);
      curY += 10;

      drawCanvasRoundRect(ctx, cardX + 28, curY, cardW - 56, 145, 14, "#F5F9FC", "#DCE9F4", 1);
      ctx.fillStyle = "#1A5478";
      ctx.font = "500 12.5px 'Pretendard', sans-serif";
      const todos = rx.todos || [];
      let itemY = curY + 28;
      todos.forEach((td, i) => {
        ctx.fillText(`${i + 1}.  ${td}`, cardX + 44, itemY);
        itemY += 36;
      });
      curY += 165;

      // 하단 워터마크 안내 문구
      ctx.textAlign = "center";
      ctx.fillStyle = "#94A3B8";
      ctx.font = "500 11.5px 'Pretendard', sans-serif";
      ctx.fillText("마음 우체통  ·  지친 당신의 하루에 따뜻한 쉼표를 찍어드립니다 🍃", width / 2, cardY + cardH - 24);

      // 4. 이미지 다운로드 트리거
      const link = document.createElement("a");
      const safeMode = (rx.mode || "상담사").replace(/\s+/g, "_");
      link.download = `마음처방전_${safeMode}_${rx.date}.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      alert("🖼️ [마음 처방전]이 고화질 이미지로 저장되었습니다!\n휴대폰 배경화면이나 소중한 곳에 간직해 보세요 ✨");
    }

    // Canvas 헬퍼: 둥근 사각형 그리기
    function drawCanvasRoundRect(ctx, x, y, width, height, radius, fillStyle, strokeStyle, strokeWidth) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + width - radius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      ctx.lineTo(x + width, y + height - radius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      ctx.lineTo(x + radius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = strokeWidth || 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Canvas 헬퍼: 자동 줄바꿈 텍스트
    function drawCanvasTextWrap(ctx, text, x, y, maxWidth, lineHeight) {
      const paragraphs = (text || "").split("\n");
      paragraphs.forEach(para => {
        let line = "";
        for (let i = 0; i < para.length; i++) {
          const char = para[i];
          const testLine = line + char;
          const metrics = ctx.measureText(testLine);
          if (metrics.width > maxWidth && line.length > 0) {
            ctx.fillText(line, x, y);
            line = char;
            y += lineHeight;
          } else {
            line = testLine;
          }
        }
        if (line.length > 0) {
          ctx.fillText(line, x, y);
          y += lineHeight;
        }
      });
      return y;
    }