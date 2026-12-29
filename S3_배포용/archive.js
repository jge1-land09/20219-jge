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

    let currentTab = "all";

    window.addEventListener("DOMContentLoaded", () => {
      loadArchiveData();
    });

    function refreshArchive() {
      loadArchiveData();
    }

    function switchTab(tab, el) {
      currentTab = tab;
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      el.classList.add("active");
      renderRecords();
    }

    let archiveData = {
      weather: null,
      prescriptions: [],
      counsel: null,
      solutions: [],
      decisions: [],
      bamboo: []
    };

    function loadArchiveData() {
      // 1. 마음 날씨
      try {
        const savedWeather = localStorage.getItem("today_mind_weather");
        archiveData.weather = savedWeather ? JSON.parse(savedWeather) : null;
      } catch(e) { archiveData.weather = null; }

      // 2. 마음 처방전
      try {
        const savedRx = localStorage.getItem("saved_prescriptions_v1");
        archiveData.prescriptions = savedRx ? JSON.parse(savedRx) : [];
      } catch(e) { archiveData.prescriptions = []; }

      // 3. 고민 상담
      try {
        const savedCounsel = localStorage.getItem("counsel_saved_chat_v2");
        archiveData.counsel = savedCounsel ? JSON.parse(savedCounsel) : null;
      } catch(e) { archiveData.counsel = null; }

      // 4. 문제 해결
      try {
        const savedSolutions = localStorage.getItem("saved_solutions_v1");
        archiveData.solutions = savedSolutions ? JSON.parse(savedSolutions) : [];
      } catch(e) { archiveData.solutions = []; }

      // 5. 선택 도우미
      try {
        const savedDecisions = localStorage.getItem("saved_decisions_v1");
        archiveData.decisions = savedDecisions ? JSON.parse(savedDecisions) : [];
      } catch(e) { archiveData.decisions = []; }

      // 6. 대나무숲
      try {
        const savedBamboo = localStorage.getItem("bamboo_posts_v2");
        archiveData.bamboo = savedBamboo ? JSON.parse(savedBamboo) : [];
      } catch(e) { archiveData.bamboo = []; }

      // 통계 수치 업데이트
      document.getElementById("countPrescription").textContent = `${archiveData.prescriptions.length}건`;
      document.getElementById("countCounsel").textContent = (archiveData.counsel && archiveData.counsel.messages && archiveData.counsel.messages.length > 1) ? "1건" : "0건";
      document.getElementById("countSolution").textContent = `${archiveData.solutions.length}건`;
      document.getElementById("countDecision").textContent = `${archiveData.decisions.length}건`;
      document.getElementById("countBamboo").textContent = `${archiveData.bamboo.length}건`;

      // 날씨 배너 렌더링
      renderWeatherBanner();

      // 기록 목록 렌더링
      renderRecords();
    }

    function renderWeatherBanner() {
      const container = document.getElementById("weatherBannerContainer");
      if (!archiveData.weather) {
        container.innerHTML = `
          <div class="weather-summary-banner" style="background: #FAFAFB; border-color: #E5E8EB;">
            <div class="weather-summary-icon">🌤️</div>
            <div class="weather-summary-content">
              <h4>오늘의 마음 날씨가 아직 기록되지 않았어요</h4>
              <p>첫 페이지에서 오늘 느끼는 감정 날씨를 선택하시면 마음에 닿는 따뜻한 문장을 함께 남겨드립니다.</p>
            </div>
          </div>
        `;
        return;
      }

      const w = archiveData.weather;
      container.innerHTML = `
        <div class="weather-summary-banner">
          <div class="weather-summary-icon">${w.icon || '☀️'}</div>
          <div class="weather-summary-content">
            <h4>오늘의 마음 날씨: <strong>${w.name}</strong> (${w.date || '오늘'})</h4>
            <p>${w.quote}</p>
          </div>
        </div>
      `;
    }

    function renderRecords() {
      const container = document.getElementById("recordList");
      container.innerHTML = "";

      let items = [];

      // 마음 처방전 추가
      if (currentTab === "all" || currentTab === "prescription") {
        archiveData.prescriptions.forEach(rx => {
          items.push({
            type: "prescription",
            date: rx.date || "최근",
            data: rx
          });
        });
      }

      // 상담 대화 추가
      if (archiveData.counsel && archiveData.counsel.messages && archiveData.counsel.messages.length > 1) {
        if (currentTab === "all" || currentTab === "counsel") {
          items.push({
            type: "counsel",
            date: archiveData.counsel.savedAt ? new Date(archiveData.counsel.savedAt).toLocaleDateString("ko-KR") : "최근",
            data: archiveData.counsel
          });
        }
      }

      // 문제 해결 추가
      if (currentTab === "all" || currentTab === "solution") {
        archiveData.solutions.forEach(sol => {
          items.push({
            type: "solution",
            date: sol.date || "최근",
            data: sol
          });
        });
      }

      // 선택 도우미 추가
      if (currentTab === "all" || currentTab === "decision") {
        archiveData.decisions.forEach(dec => {
          items.push({
            type: "decision",
            date: dec.date || "최근",
            data: dec
          });
        });
      }

      // 대나무숲 추가
      if (currentTab === "all" || currentTab === "bamboo") {
        archiveData.bamboo.forEach(post => {
          items.push({
            type: "bamboo",
            date: post.time || "최근",
            data: post
          });
        });
      }

      if (items.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <span class="empty-icon">📮</span>
            <div class="empty-title">보관된 마음 기록이 없습니다</div>
            <p class="empty-desc">고민 상담, 문제 해결, 선택 도우미를 이용하시고 [저장하기]를 누르시면<br>이곳에 당신의 소중한 고민 해결 과정이 안전하게 차곡차곡 쌓입니다.</p>
          </div>
        `;
        return;
      }

      // 아이템 카드 생성
      items.forEach(item => {
        const card = document.createElement("div");
        card.className = "record-card";

        if (item.type === "prescription") {
          const rx = item.data;
          card.innerHTML = `
            <div class="record-header">
              <span class="record-tag tag-prescription">💌 ${escapeHtml(rx.badge || '마음 처방전')} · ${escapeHtml(rx.mode)}</span>
              <span class="record-date">${item.date}</span>
            </div>
            <div class="record-title">${escapeHtml(rx.title || '오늘 당신을 위한 맞춤 처방전')}</div>
            <div style="font-size: 0.92rem; color: #4E5968; margin-bottom: 0.75rem; line-height: 1.5;">${escapeHtml(rx.summary)}</div>
            <div class="record-body" style="background: #FFFBF0; border: 1px solid #FFE6A3;">
              <strong style="color: #E65100;">${escapeHtml(rx.warmthLabel || '🌸 상담사의 온기 처방')}:</strong><br>
              ${escapeHtml(rx.warmth)}<br><br>
              <strong>${escapeHtml(rx.todoLabel || '💊 실천 과제')}:</strong><br>
              ${(rx.todos || []).map(t => `• ${escapeHtml(t)}`).join("<br>")}
            </div>
            <div class="record-actions">
              <button class="btn-small btn-secondary" onclick="copySavedPrescription(${rx.id})">📋 텍스트 복사</button>
              <button class="btn-small btn-secondary" style="color: #E65100; font-weight: 700;" onclick="downloadSavedPrescriptionImage(${rx.id})">📥 이미지 저장</button>
              <button class="btn-small btn-primary-link" onclick="window.open('counsel.html', '_blank')">상담실 가기</button>
              <button class="btn-small btn-danger" onclick="deletePrescription(${rx.id})">삭제</button>
            </div>
          `;
        } else if (item.type === "counsel") {
          const c = item.data;
          const userMsgCount = c.messages.filter(m => m.sender === "user").length;
          card.innerHTML = `
            <div class="record-header">
              <span class="record-tag tag-counsel">💬 고민 상담</span>
              <span class="record-date">${item.date}</span>
            </div>
            <div class="record-title">상담사 [${c.mode}]와의 마음 대화 (${userMsgCount}번의 고백)</div>
            <div class="record-body">
              마지막 나눈 대화: "${c.messages[c.messages.length - 1].text.substring(0, 70)}..."
              <div class="chat-preview-box" id="chatPreviewBox" style="display: none;">
                ${c.messages.map(m => `<div class="chat-bubble-mini bubble-${m.sender}"><strong>${m.sender === 'bot' ? c.mode : '나'}:</strong> ${m.text}</div>`).join("")}
              </div>
            </div>
            <div class="record-actions">
              <button class="btn-small btn-secondary" onclick="toggleChatPreview(this)">대화 내용 전체 보기</button>
              <button class="btn-small btn-primary-link" onclick="window.open('counsel.html', '_blank')">상담 계속하기</button>
              <button class="btn-small btn-danger" onclick="deleteCounsel()">삭제</button>
            </div>
          `;
        } else if (item.type === "solution") {
          const s = item.data;
          card.innerHTML = `
            <div class="record-header">
              <span class="record-tag tag-solution">💡 문제 해결 · ${escapeHtml(s.category)}</span>
              <span class="record-date">${escapeHtml(item.date)}</span>
            </div>
            <div class="record-title">“${escapeHtml(s.problem)}”</div>
            <div class="record-body">
              ${s.issue ? `<div style="margin-bottom:0.4rem; color:#1A5478; font-weight:700; font-size:0.88rem;">🏷️ 핵심 진단: ${escapeHtml(s.issue)}</div>` : ''}
              ${s.script ? `<div style="background:#F2F8FC; border-left:3px solid #2F729C; padding:0.5rem 0.75rem; border-radius:8px; font-size:0.88rem; color:#1E3A8A; margin-bottom:0.4rem; line-height:1.5;"><strong>실천 대화 스크립트:</strong> ${escapeHtml(s.script)}</div>` : '<strong>✨ 3단계 실천 로드맵이 도출된 기록:</strong><br>감정 객관화 ➔ 핵심 원인 분석 ➔ 오늘 바로 실천할 수 있는 작은 한 걸음 솔루션'}
              ${s.microAction ? `<div style="font-size:0.84rem; color:#92400E; margin-top:0.3rem;">⚡ <strong>오늘의 5분 액션:</strong> ${escapeHtml(s.microAction)}</div>` : ''}
            </div>
            <div class="record-actions">
              <button class="btn-small btn-primary-link" onclick="window.open('solution.html', '_blank')">문제 해결 재시작</button>
              <button class="btn-small btn-danger" onclick="deleteSolution(${s.id})">삭제</button>
            </div>
          `;
        } else if (item.type === "decision") {
          const d = item.data;
          card.innerHTML = `
            <div class="record-header">
              <span class="record-tag tag-decision">⚖️ 선택 도우미</span>
              <span class="record-date">${item.date}</span>
            </div>
            <div class="record-title">선택지 A: [${escapeHtml(d.optA)}] vs 선택지 B: [${escapeHtml(d.optB)}]</div>
            <div class="record-body">
              🎯 <strong>AI 도우미의 최종 추천:</strong> <span style="color: #E65100; font-weight: 700;">[${escapeHtml(d.winner)}]</span><br>
              두 선택지의 장단점 비교 및 마음 가치 평가를 통해 후회 없는 선택을 도와드렸습니다.
            </div>
            <div class="record-actions">
              <button class="btn-small btn-primary-link" onclick="window.open('decision.html', '_blank')">다시 결정하기</button>
              <button class="btn-small btn-danger" onclick="deleteDecision(${d.id})">삭제</button>
            </div>
          `;
        } else if (item.type === "bamboo") {
          const b = item.data;
          const commentCount = b.comments ? b.comments.length : 0;
          card.innerHTML = `
            <div class="record-header">
              <span class="record-tag tag-bamboo">🎋 대나무숲 · ${b.age || '전체'} ${b.topic ? '· ' + b.topic : ''}</span>
              <span class="record-date">${b.time || '최근'}</span>
            </div>
            <div class="record-title">${escapeHtml(b.content)}</div>
            <div class="record-body">
              작성자: <strong>${b.author}</strong> | 공감: <strong>👍 ${b.likes || 0}개</strong> | 댓글: <strong>💬 ${commentCount}개</strong>
            </div>
            <div class="record-actions">
              <button class="btn-small btn-primary-link" onclick="window.open('bamboo.html', '_blank')">대나무숲 바로가기</button>
              <button class="btn-small btn-danger" onclick="deleteBambooPost(${b.id})">삭제</button>
            </div>
          `;
        }

        container.appendChild(card);
      });
    }

    function toggleChatPreview(btn) {
      const box = btn.closest(".record-card").querySelector("#chatPreviewBox");
      if (box.style.display === "none") {
        box.style.display = "flex";
        btn.textContent = "대화 접기";
      } else {
        box.style.display = "none";
        btn.textContent = "대화 내용 전체 보기";
      }
    }

    function deletePrescription(id) {
      if (confirm("저장된 마음 처방전을 삭제할까요?")) {
        archiveData.prescriptions = archiveData.prescriptions.filter(p => p.id !== id);
        localStorage.setItem("saved_prescriptions_v1", JSON.stringify(archiveData.prescriptions));
        loadArchiveData();
      }
    }

    function copySavedPrescription(id) {
      const p = archiveData.prescriptions.find(item => item.id === id);
      if (!p) return;
      const text = `[${p.badge || '📮 마음 우체통 특별 처방전'}]\n제목: ${p.title || '온기 처방전'}\n발급일: ${p.date}\n담당: ${p.mode}\n\n[${p.summaryLabel || '💭 고민 요약'}]\n${p.summary}\n\n[${p.warmthLabel || '🌸 상담사의 온기'}]\n${p.warmth}\n\n[${p.todoLabel || '💊 실천 과제'}]\n${(p.todos || []).join("\n")}`;
      navigator.clipboard.writeText(text).then(() => {
        alert("📋 상담사의 맞춤 마음 처방전 내용이 클립보드에 복사되었습니다!");
      });
    }

    function downloadSavedPrescriptionImage(id) {
      const rx = archiveData.prescriptions.find(item => item.id === id);
      if (!rx) return;

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const width = 640;
      const height = 900;
      canvas.width = width * 2;
      canvas.height = height * 2;
      ctx.scale(2, 2);

      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, "#FFF9F2");
      bgGrad.addColorStop(1, "#FFF4E6");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const cardX = 24, cardY = 24, cardW = width - 48, cardH = height - 48;
      drawCanvasRoundRect(ctx, cardX, cardY, cardW, cardH, 24, "#FFFFFF", "#FFE0B2", 2);
      drawCanvasRoundRect(ctx, cardX, cardY, cardW, 12, 6, "#FFB74D", null, 0);

      drawCanvasRoundRect(ctx, cardX + 28, cardY + 28, 190, 26, 8, "#FFF3E0", "#FFCC80", 1);
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 11.5px 'Pretendard', sans-serif";
      ctx.fillText(rx.badge || "📮 마음 우체통 특별 처방전", cardX + 38, cardY + 45);

      ctx.save();
      ctx.translate(cardX + cardW - 100, cardY + 42);
      ctx.rotate(-0.1);
      drawCanvasRoundRect(ctx, -60, -14, 120, 28, 6, "rgba(230, 81, 0, 0.05)", "#E65100", 1.5);
      ctx.fillStyle = "#E65100";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(rx.stamp || "MIND RX CERTIFIED", 0, 4);
      ctx.restore();

      ctx.fillStyle = "#191F28";
      ctx.font = "bold 22px 'Pretendard', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(rx.title || "오늘 당신을 위한 온기 처방전", cardX + 28, cardY + 84);

      ctx.fillStyle = "#8B95A1";
      ctx.font = "500 12px 'Pretendard', sans-serif";
      ctx.fillText(`발급일: ${rx.date}   ·   담당: ${rx.mode}`, cardX + 28, cardY + 106);

      ctx.strokeStyle = "#FFE8D1";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cardX + 28, cardY + 120);
      ctx.lineTo(cardX + cardW - 28, cardY + 120);
      ctx.stroke();
      ctx.setLineDash([]);

      let curY = cardY + 140;

      ctx.fillStyle = "#7A570A";
      ctx.font = "bold 13px 'Pretendard', sans-serif";
      ctx.fillText(rx.summaryLabel || "💭 오늘 나눈 마음의 핵심", cardX + 28, curY);
      curY += 10;

      drawCanvasRoundRect(ctx, cardX + 28, curY, cardW - 56, 110, 14, "#FAFAFB", "#F0F2F5", 1);
      ctx.fillStyle = "#333D4B";
      ctx.font = "500 12.5px 'Pretendard', sans-serif";
      drawCanvasTextWrap(ctx, rx.summary, cardX + 44, curY + 28, cardW - 88, 20);
      curY += 130;

      ctx.fillStyle = "#E65100";
      ctx.font = "bold 13px 'Pretendard', sans-serif";
      ctx.fillText(rx.warmthLabel || "🌸 상담사가 건네는 마음 온기", cardX + 28, curY);
      curY += 10;

      drawCanvasRoundRect(ctx, cardX + 28, curY, cardW - 56, 125, 14, "#FFFBF0", "#FFE6A3", 1.5);
      ctx.fillStyle = "#4A3205";
      ctx.font = "600 13px 'Pretendard', sans-serif";
      drawCanvasTextWrap(ctx, `“${rx.warmth}”`, cardX + 44, curY + 30, cardW - 88, 21);
      curY += 145;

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

      ctx.textAlign = "center";
      ctx.fillStyle = "#94A3B8";
      ctx.font = "500 11.5px 'Pretendard', sans-serif";
      ctx.fillText("마음 우체통  ·  지친 당신의 하루에 따뜻한 쉼표를 찍어드립니다 🍃", width / 2, cardY + cardH - 24);

      const link = document.createElement("a");
      const safeMode = (rx.mode || "상담사").replace(/\s+/g, "_");
      link.download = `마음처방전_${safeMode}_${rx.date}.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      alert("🖼️ 보관함에 보관된 [마음 처방전]이 고화질 이미지로 저장되었습니다!");
    }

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

    function deleteCounsel() {
      if (confirm("저장된 상담 대화 기록을 삭제할까요?")) {
        localStorage.removeItem("counsel_saved_chat_v2");
        loadArchiveData();
      }
    }

    function deleteSolution(id) {
      if (confirm("해당 문제 해결 기록을 삭제할까요?")) {
        archiveData.solutions = archiveData.solutions.filter(s => s.id !== id);
        localStorage.setItem("saved_solutions_v1", JSON.stringify(archiveData.solutions));
        loadArchiveData();
      }
    }

    function deleteDecision(id) {
      if (confirm("해당 선택 결정 기록을 삭제할까요?")) {
        archiveData.decisions = archiveData.decisions.filter(d => d.id !== id);
        localStorage.setItem("saved_decisions_v1", JSON.stringify(archiveData.decisions));
        loadArchiveData();
      }
    }

    function deleteBambooPost(id) {
      if (confirm("해당 대나무숲 글을 보관함에서 삭제할까요?")) {
        archiveData.bamboo = archiveData.bamboo.filter(b => b.id !== id);
        localStorage.setItem("bamboo_posts_v2", JSON.stringify(archiveData.bamboo));
        loadArchiveData();
      }
    }

    function clearAllData() {
      if (confirm("⚠️ 경고: 보관함의 모든 고민 기록(상담 내역, 해결책, 선택 기록, 대나무숲 글, 마음 처방전)을 정말 전체 삭제하시겠습니까?")) {
        localStorage.removeItem("counsel_saved_chat_v2");
        localStorage.removeItem("saved_prescriptions_v1");
        localStorage.removeItem("saved_solutions_v1");
        localStorage.removeItem("saved_decisions_v1");
        localStorage.removeItem("bamboo_posts_v2");
        localStorage.removeItem("today_mind_weather");
        alert("모든 기록이 초기화되었습니다.");
        loadArchiveData();
      }
    }

    function escapeHtml(str) {
      if (!str) return "";
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }