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

    const STORAGE_KEY = "bamboo_posts_v3";

    // 기본 초기 데이터: 여러 사람이 실제로 활발히 소통하는 느낌을 주는 다양한 연령/주제별 현실적인 이야기들
    const defaultPosts = [
      { 
        id: 1, 
        age: "20대", 
        topic: "직장", 
        author: "익명 184호", 
        time: "방금 전", 
        content: "오늘 첫 출근이라 엄청 긴장했는데 사수분이 따뜻한 음료수 건네주면서 '천천히 적응하면 돼요'라고 해주셔서 속으로 엄청 감동받았다... 나도 나중에 저런 선배가 되어야지.", 
        likes: 38, 
        comments: [
          { author: "익명 22호", text: "좋은 사수 만나셨네요! 적응 파이팅입니다 👍" },
          { author: "익명 89호", text: "그런 따뜻한 마음 간직하시면 분명 멋진 선배가 되실 거예요!" }
        ] 
      },
      { 
        id: 2, 
        age: "10대", 
        topic: "학업", 
        author: "익명 92호", 
        time: "5분 전", 
        content: "진짜 열심히 공부했는데 시험 성적이 생각만큼 안 나와서 속상하다 ㅠㅠ 그래도 여기서 털어놓고 내일부터 다시 힘내볼게! 다들 파이팅!", 
        likes: 52, 
        comments: [
          { author: "익명 105호", text: "노력한 과정 자체가 절대 사라지지 않아요. 토닥토닥 힘내요!" },
          { author: "익명 314호", text: "나도 지난번에 그랬는데, 금방 회복할 수 있을 거야 🤍" }
        ] 
      },
      { 
        id: 3, 
        age: "20대", 
        topic: "연애", 
        author: "익명 512호", 
        time: "14분 전", 
        content: "좋아하는 사람한테 카톡 답장이 3시간째 안 오는데... 읽씹은 아니지만 혼자 괜히 휴대폰만 만지작거리고 있어. 연락에 너무 일희일비하지 말아야지 다짐하면서도 쉽지 않네 💭", 
        likes: 29, 
        comments: [
          { author: "익명 44호", text: "바쁜 일이 있겠지 하고 맛있는 거 먹으면서 다른 데 집중해봐요!" },
          { author: "익명 99호", text: "완전 공감... 폰 뒤집어놓고 산책 한 바퀴 돌고 오기 추천!" }
        ] 
      },
      { 
        id: 4, 
        age: "10대", 
        topic: "친구", 
        author: "익명 277호", 
        time: "22분 전", 
        content: "친한 친구 셋이서 노는데 둘만 아는 얘기 할 때마다 소외감 느껴진 적 다들 있어? 내가 너무 소심하고 예민한 건가 싶어서 말도 못 꺼내겠어...", 
        likes: 41, 
        comments: [
          { author: "익명 8호", text: "절대 예민한 거 아니에요! 누구나 그런 상황이면 서운할 수 있어요." },
          { author: "익명 120호", text: "다음에 자연스럽게 '나도 그거 궁금하다!' 하고 껴보거나 단둘이 시간도 보내봐요 🌿" }
        ] 
      },
      { 
        id: 5, 
        age: "30대", 
        topic: "일상", 
        author: "익명 603호", 
        time: "35분 전", 
        content: "퇴근길에 올려다본 밤하늘 노을이 유난히 붉고 예쁘더라. 다들 오늘 하루 정말 수고 많았어요. 오늘 밤은 아무 걱정 없이 푹 자요 🌙", 
        likes: 67, 
        comments: [
          { author: "익명 701호", text: "덕분에 고단했던 하루가 따뜻해졌어요. 감사합니다 ☕" }
        ] 
      },
      { 
        id: 6, 
        age: "20대", 
        topic: "친구", 
        author: "익명 411호", 
        time: "48분 전", 
        content: "친구가 매번 약속 시간 20분씩 늦는데, 정작 자기가 기다릴 때는 엄청 짜증내서 너무 서운해... 이걸 어떻게 말해야 할까?", 
        likes: 34, 
        comments: [
          { author: "익명 77호", text: "기분 상하지 않게 '나도 내 시간이 소중해서 기다릴 때 속상해'라고 솔직히 말해보세요!" }
        ] 
      },
      { 
        id: 7, 
        age: "10대", 
        topic: "가족", 
        author: "익명 135호", 
        time: "1시간 전", 
        content: "엄마한테 사소한 일로 짜증 내고 방에 들어왔는데 바로 후회된다... 사과하고 싶은데 왜 미안하다는 말은 부모님한테 제일 어려울까?", 
        likes: 58, 
        comments: [
          { author: "익명 202호", text: "과일 하나 깎아서 슬쩍 갖다 드리면서 '엄마 아까 짜증 내서 미안해' 해보세요. 엄마도 다 아실 거예요 🤍" }
        ] 
      }
    ];

    function loadPosts() {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch(e) {
          return defaultPosts;
        }
      }
      return defaultPosts;
    }

    function savePosts(posts) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }

    let allPosts = loadPosts();
    let currentAge = "전체";
    let currentTopic = "전체";

    function setAgeFilter(el, age) {
      const parent = el.parentElement;
      parent.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
      el.classList.add("active");
      currentAge = age;
      renderFeed();
    }

    function setTopicFilter(el, topic) {
      const parent = el.parentElement;
      parent.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
      el.classList.add("active");
      currentTopic = topic;

      const postCatSelect = document.getElementById("postCat");
      if (topic !== "전체") {
        for (let i = 0; i < postCatSelect.options.length; i++) {
          if (postCatSelect.options[i].value === topic) {
            postCatSelect.selectedIndex = i;
            break;
          }
        }
      }
      renderFeed();
    }

    function renderFeed() {
      const feed = document.getElementById("feedList");
      feed.innerHTML = "";

      const filtered = allPosts.filter(post => {
        const matchAge = (currentAge === "전체" || post.age === currentAge);
        const matchTopic = (currentTopic === "전체" || post.topic === currentTopic);
        return matchAge && matchTopic;
      });

      if (filtered.length === 0) {
        feed.innerHTML = `
          <div style="text-align: center; padding: 3rem 1rem; color: #8B95A1;">
            <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">🎋 아직 이 조건에 등록된 이야기가 없어요.</p>
            <p style="font-size: 0.92rem;">첫 번째로 당신의 솔직한 속마음을 털어놓아 보세요!</p>
          </div>
        `;
        return;
      }

      filtered.forEach(post => {
        const commentsList = post.comments || [];
        const card = document.createElement("div");
        card.className = "post-card";
        card.innerHTML = `
          <div class="post-header">
            <div class="post-tags">
              <span class="tag-age">${post.age}</span>
              <span class="tag-cat">#${post.topic}</span>
            </div>
            <span class="post-author">${post.author} · ${post.time}</span>
          </div>
          <p class="post-body">${post.content}</p>
          <div class="post-actions">
            <button class="action-btn" onclick="likePost(this, ${post.id})">
              👍 공감 <span>${post.likes}</span>
            </button>
            <button class="action-btn" onclick="toggleComments(${post.id})">
              💬 댓글 <span id="cmtCount-${post.id}">${commentsList.length}</span>
            </button>
          </div>

          <!-- 댓글 목록 및 작성 영역 -->
          <div class="comments-section" id="commentsSection-${post.id}">
            <div id="commentsList-${post.id}">
              ${commentsList.map(c => `
                <div class="comment-item">
                  <span class="comment-author">${c.author}:</span>
                  <span>${c.text}</span>
                </div>
              `).join("")}
            </div>
            <div class="comment-input-bar">
              <input type="text" id="cmtInput-${post.id}" placeholder="따뜻한 응원의 댓글을 남겨보세요..." onkeydown="if(event.key==='Enter') addComment(${post.id})">
              <button class="btn-close-window" style="background:#EAF2EC; color:#1E5C2D; font-weight:700;" onclick="addComment(${post.id})">등록</button>
            </div>
          </div>
        `;
        feed.appendChild(card);
      });
    }

    function addPost() {
      const content = document.getElementById("postContent").value.trim();
      if (!content) {
        alert("털어놓을 이야기를 적어주세요!");
        return;
      }

      const age = document.getElementById("postAge").value;
      const topic = document.getElementById("postCat").value;

      const newPost = {
        id: Date.now(),
        age: age,
        topic: topic,
        author: "익명 (방금 등록)",
        time: "방금 전",
        content: content,
        likes: 1,
        comments: []
      };

      allPosts.unshift(newPost);
      savePosts(allPosts);
      document.getElementById("postContent").value = "";
      renderFeed();
    }

    // 👍 엄지척 공감 토글
    function likePost(btn, id) {
      const target = allPosts.find(p => p.id === id);
      if (target) {
        target.likes += 1;
        savePosts(allPosts);
        const span = btn.querySelector("span");
        span.textContent = target.likes;
        btn.classList.add("action-like-active");
      }
    }

    // 댓글창 열기/닫기
    function toggleComments(id) {
      const sec = document.getElementById(`commentsSection-${id}`);
      sec.style.display = (sec.style.display === "block") ? "none" : "block";
    }

    // 댓글 등록
    function addComment(id) {
      const input = document.getElementById(`cmtInput-${id}`);
      const text = input.value.trim();
      if (!text) return;

      const target = allPosts.find(p => p.id === id);
      if (target) {
        if (!target.comments) target.comments = [];
        target.comments.push({
          author: `익명 ${Math.floor(Math.random() * 800) + 100}호`,
          text: text
        });
        savePosts(allPosts);

        // UI 갱신
        const listDiv = document.getElementById(`commentsList-${id}`);
        const countSpan = document.getElementById(`cmtCount-${id}`);
        countSpan.textContent = target.comments.length;

        const newCmt = document.createElement("div");
        newCmt.className = "comment-item";
        newCmt.innerHTML = `<span class="comment-author">익명 (나):</span> <span>${text}</span>`;
        listDiv.appendChild(newCmt);

        input.value = "";
      }
    }

    // 초기 실행
    renderFeed();