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

    const SOLUTION_STORAGE_KEY = "saved_solutions_v1";

    // 카테고리별 기본 템플릿
    const categoryData = {
      "친구 문제": {
        placeholder: "예) 친구가 자꾸 약속 시간에 30분씩 늦는데, 기분 안 나쁘게 똑부러지게 말하는 법을 알고 싶어요.",
        examples: ["약속 시간에 자꾸 늦는 친구", "돈 빌려가고 안 갚는 친구", "내 약점을 장난처럼 말하는 친구", "무리에서 은근히 소외되는 느낌"]
      },
      "가족 문제": {
        placeholder: "예) 부모님께서 제 진로에 대해 일방적으로 반대하시고 대화가 통하지 않아 너무 답답해요.",
        examples: ["진로 문제로 부모님과의 갈등", "지나친 사생활 간섭과 카톡 검사", "형제·자매와의 비교와 편애", "대화만 하면 싸움으로 번질 때"]
      },
      "학업 / 성적": {
        placeholder: "예) 시험 기간만 되면 집중이 안 되고 불안해서 자꾸 스마트폰만 보게 되는데 극복하고 싶어요.",
        examples: ["시험 전 불안감과 스마트폰 중독", "공부 계획만 거창하고 실천 부족", "노력에 비해 성적이 안 나와 번아웃", "벼락치기 습관 고치기"]
      },
      "직장 / 알바": {
        placeholder: "예) 알바 사장님이 근무 시간 외에 과도한 연락을 하거나 원래 계약에 없던 일을 시키셔서 곤란해요.",
        examples: ["근무 외 시간 연락 및 무리한 지시", "상사의 날카로운 말투와 텃세", "계약 외 부당 업무 및 시급 문제", "퇴사 및 이직 타이밍 고민"]
      },
      "기타 일상": {
        placeholder: "예) 남의 부탁을 거절하는 게 너무 어렵고 미안해서 늘 손해를 보는데 단호해지는 법을 알고 싶어요.",
        examples: ["거절 못해서 손해보는 습관", "꼬리를 무는 불안과 불면증", "남의 시선과 눈치를 너무 볼 때", "욱하는 감정 조절이 어려울 때"]
      }
    };

    // 구체적 상황 맞춤형 해결책 지식베이스 (다양한 키워드 패턴 및 실천 가이드)
    const customSolutionDatabase = [
      // 1. 친구 / 지인 관계
      {
        category: "친구 문제",
        keywords: ["시간", "늦", "약속", "지각", "기다", "30분", "10분", "한시간", "상습"],
        issueTag: "약속 시간 상습 지각 및 시간 존중 문제",
        insight: "상대방의 지각 습관은 악의가 없더라도 내 시간을 무시당하는 기분을 일으켜 관계를 갉아먹습니다. 화를 내거나 비꼬지 않고, '기다리는 내 시간의 소중함'을 명확한 선으로 그어야 합니다.",
        step1Title: "감정적인 비난 멈추고 객관적 피해 사실(Fact) 정리하기",
        step1Desc: "상대방의 성격이나 인성을 공격하면 방어기제가 작동합니다. '너는 왜 매번 개념 없이 늦어?' 대신 '오늘 약속 30분 지연으로 다음 일정이 밀렸고 기다리느라 에너지가 많이 쓰였다'는 팩트에만 집중하세요.",
        step2Title: "나-전달법(I-Message) 기반 실전 대화 스크립트",
        script: `"OO아, 우리 만날 때마다 약속 시간이 20~30분씩 밀리면 내 다음 일정도 꼬이고, 내 시간을 존중받지 못하는 것 같아서 마음이 많이 상해. 다음부터는 약속 시간 꼭 지켜줬으면 좋겠어."`,
        step3Title: "사전 바운더리(Boundary) 행동 규칙 정하기",
        step3Desc: "다음 약속을 잡을 때 미리 부드럽게 대처 규칙을 선언해 두세요. '다음에는 15분 이상 늦으면 나 먼저 서점에 들어가 있거나 카페에서 혼자 쉬고 있을게'라고 통보하여 내가 하염없이 기다리지 않도록 주도권을 찾으세요.",
        microAction: "다음 약속을 잡을 때 '이번엔 우리 정시에 딱 만나자!'고 상냥하지만 똑부러지게 사전 리마인드 톡 남기기"
      },
      {
        category: "친구 문제",
        keywords: ["돈", "빌려", "안 갚", "갚", "비용", "계산", "더치페이", "엔빵", "금전", "송금", "입금"],
        issueTag: "금전 대여 미상환 및 정산 불명확 문제",
        insight: "돈 이야기를 꺼내는 것이 어색해 미루면 상대방은 '잊었나 보다' 생각하거나 갚아야 할 긴장감을 잃게 됩니다. 금전 관계는 명확할수록 친구 사이가 오래 지속됩니다.",
        step1Title: "서운함 뒤로하고 '명확한 사실과 금액' 준비하기",
        step1Desc: "계좌 이체 내역이나 빌려준 날짜, 정확한 금액을 캡처하거나 메모해 두세요. 모호하게 '그때 그거...' 하지 않고 숫자로 명확히 제시하는 것이 서로 감정 소모를 줄이는 지름길입니다.",
        step2Title: "부담을 덜어주되 기한을 못 박는 똑부러진 대화 스크립트",
        script: `"OO아, 지난번에 빌려줬던 OO원, 이번 주 OO일까지 계좌로 보내줄 수 있을까? 나도 이번 달 고정 지출이랑 카드값 정산해야 해서 확인이 필요해서 그래!"`,
        step3Title: "관계 보호를 위한 금전 바운더리 철칙 세우기",
        step3Desc: "이번 건을 돌려받은 후에는 '아무리 친해도 돈거래는 하지 않는다'는 나만의 원칙을 세우세요. '앞으로는 서로 깔끔하게 바로바로 더치페이하자'고 사전에 선을 긋는 것이 건강한 우정의 조건입니다.",
        microAction: "메모장에 빌려준 날짜/금액을 적고, 위 대화 스크립트를 복사해 상대방 메신저로 지금 정중히 전송하기"
      },
      {
        category: "친구 문제",
        keywords: ["장난", "약점", "외모", "비하", "조롱", "선 넘", "무시", "소문", "뒷담", "말실수", "상처"],
        issueTag: "장난을 빙자한 선 넘는 발언 및 무례한 태도",
        insight: "어색한 분위기를 피하려고 같이 웃어넘기면 상대는 '이 정도는 장난으로 통하는구나' 착각하고 수위를 높입니다. 불쾌한 표현에는 그 자리에서 정색하고 선을 보여주어야 합니다.",
        step1Title: "웃어넘기지 않고 즉각적인 '표정 굳히기'와 3초 침묵",
        step1Desc: "불쾌한 말이 나오는 순간 즉시 미소를 거두고 상대방의 눈을 3초간 가만히 응시하세요. 이 짧은 침묵만으로도 상대방은 '분위기가 싸늘해졌다'는 경고를 강하게 느낍니다.",
        step2Title: "단호하고 군더더기 없는 불쾌감 명시 스크립트",
        script: `"OO아, 방금 그 말은 장난이라도 나한테는 전혀 유쾌하지 않고 기분 나빠. 내 약점(외모/성향)에 대해서는 그런 식으로 장난치지 않았으면 좋겠어."`,
        step3Title: "가스라이팅 시 거리두기 및 인간관계 재정리",
        step3Desc: "단호히 말했는데도 '장난인데 왜 이렇게 예민해?'라며 내 감정을 탓한다면, 그 사람은 상대를 배려할 줄 모르는 미성숙한 사람입니다. 서서히 사적인 만남을 줄이고 심리적 거리를 두세요.",
        microAction: "다음에 선 넘는 장난이 나왔을 때 웃지 않고 바로 '그 말은 선 넘었어'라고 말하는 장면을 머릿속으로 3회 시뮬레이션하기"
      },
      {
        category: "친구 문제",
        keywords: ["따돌림", "소외", "무리", "왕따", "은근", "눈치", "외톨이", "친구들", "단톡방", "어색"],
        issueTag: "친구 무리 내 은근한 소외감 및 관계 불균형",
        insight: "여러 명이 모인 무리에서는 주도권과 역학이 끊임없이 변합니다. 소외감을 느낀다고 해서 과도하게 눈치를 보거나 굽히고 들어가면 관계의 비대칭이 더 심해집니다.",
        step1Title: "무리 전체에 억지로 맞추려는 불안감 내려놓기",
        step1Desc: "모든 사람에게 사랑받거나 무리의 중심이 될 필요는 없습니다. 집단의 분위기에 일희일비하기보다, 내 고유한 에너지와 하루 일과에 집중하며 담담함을 유지하세요.",
        step2Title: "1:1 소통 중심의 관계 재편성 대화법",
        script: `"무리 전체에 연연하기보다, 그중 나와 결이 가장 잘 맞고 마음이 통하는 친구 1명과 단둘이 가볍게 차 한잔하거나 과제/취미를 나누며 깊이 있는 1:1 유대감을 만드세요."`,
        step3Title: "새로운 소셜 풀(Pool) 확장 및 자존감 보호",
        step3Desc: "한 무리에 내 인간관계 전체를 걸지 마세요. 동아리, 학원, 다른 그룹, 취미 모임 등으로 시야를 넓히면 '세상에 좋은 사람은 얼마든지 많다'는 심리적 여유가 생깁니다.",
        microAction: "최근 나에게 다정하고 편안하게 대해주었던 다른 지인이나 가족에게 짧고 따뜻한 안부 톡 하나 보내기"
      },

      // 2. 가족 관계
      {
        category: "가족 문제",
        keywords: ["진로", "꿈", "대학", "전공", "취업", "미래", "반대", "적성", "하고 싶은", "부모님"],
        issueTag: "진로 및 장래 희망에 대한 부모님과의 의견 충돌",
        insight: "부모님이 내 진로를 반대하시는 진짜 이유는 나를 꺾으려는 것이 아니라, '자식이 먹고살기 힘들까 봐' 느끼는 부모님 세대의 불안 때문입니다. 감정적 반발 대신 '불안 해소'로 접근해야 대화가 열립니다.",
        step1Title: "반대의 본질인 '불안감'을 인정하고 감정 분리하기",
        step1Desc: "'왜 내 꿈을 무시해?'라고 소리치면 부모님은 '아직 철이 없어서 저런다'고 확신하게 됩니다. 부모님의 반대를 공격이 아닌 '걱정의 서툰 표현'으로 바라보세요.",
        step2Title: "감정 호소 대신 객관적 계획표(Fact Sheet) 제시 스크립트",
        script: `"부모님, 제 미래를 걱정해 주시는 마음 잘 알아요. 제가 왜 이 길을 가고 싶은지, 앞으로 6개월~1년간 어떤 자격증과 포트폴리오를 준비할지 구체적인 실행 계획표를 적어왔어요. 10분만 제 이야기 들어봐 주실 수 있나요?"`,
        step3Title: "기한부 타협안(Sunset Clause) 제시하기",
        step3Desc: "'딱 1년만 제가 세운 계획대로 도전해 보고, 정해진 목표(합격/취업/성과)를 내지 못하면 부모님이 제안하신 방향도 진지하게 검토하겠습니다'처럼 데드라인을 제시해 안심시켜 드리세요.",
        microAction: "내가 가고자 하는 진로의 구체적인 3개월 실행 계획을 A4 용지 한 장에 단정한 표로 정리해보기"
      },
      {
        category: "가족 문제",
        keywords: ["간섭", "잔소리", "감시", "사생활", "카톡", "통금", "폰", "방문", "방", "통제"],
        issueTag: "가족의 과도한 사생활 간섭 및 자율성 침해",
        insight: "부모님의 간섭은 자녀의 독립을 받아들이는 과정에서 오는 불안과 정보 불투명성에서 촉발됩니다. 짜증 내기보다 '성인으로서의 안심 시그널'을 먼저 주는 것이 간섭을 줄이는 열쇠입니다.",
        step1Title: "묻기 전에 먼저 상황을 알리는 '선제적 공유'",
        step1Desc: "'어디 가? 누구 만나?'라고 캐묻기 전에, '오늘 친구 OO이랑 도서관 갔다가 8시에 귀가할게요'라고 먼저 짧게 정보를 던져주면 부모님의 감시 욕구가 크게 줄어듭니다.",
        step2Title: "공간과 사생활 존중을 요청하는 성숙한 대화 스크립트",
        script: `"엄마/아빠, 저도 이제 제 행동에 스스로 책임을 지는 연습을 해야 할 나이인 것 같아요. 제 방에 오실 때 노크를 먼저 해주시거나 제 개인 소지품을 존중해 주시면, 제가 더 성숙하고 책임감 있게 행동하겠습니다."`,
        step3Title: "일상 속 실질적인 자립 영역 넓히기",
        step3Desc: "내 방 청소, 빨래, 일정 관리 등 생활 속에서 스스로 해결하는 영역을 넓혀보세요. 부모님의 손길이 닿는 부분이 적어질수록 잔소리와 통제의 명분도 자연스럽게 사라집니다.",
        microAction: "오늘 외출/귀가 전 부모님이 묻기 전에 내가 먼저 '몇 시까지 들어갈게요'라고 다정한 선제 카톡 보내보기"
      },
      {
        category: "가족 문제",
        keywords: ["비교", "형제", "자매", "남매", "오빠", "언니", "동생", "편애", "누구는", "차별"],
        issueTag: "형제·자매와의 비교 및 차별 대우로 인한 상처",
        insight: "부모님의 비교는 부모님 본인의 미숙함과 불안의 투영일 뿐, 나의 고유한 가치를 증명하지 못합니다. 타인의 시선과 내 자존감을 분리하는 연습이 필요합니다.",
        step1Title: "비교의 프레임에서 빠져나와 나만의 속도 인정하기",
        step1Desc: "형제와 나는 태어난 기질도, 잘하는 분야도 전혀 다른 독립된 인격체입니다. 부모님의 비교 발언을 '절대적 평가'가 아닌 '부모님의 개인적 편향'으로 한 귀로 흘리는 마음의 방패를 세우세요.",
        step2Title: "상처받은 감정을 차분하고 또박또박 표현하는 스크립트",
        script: `"엄마/아빠, OO이와 비교하시는 말씀을 들을 때마다 제 노력 전체가 부정당하는 기분이 들어서 마음이 너무 아프고 무기력해져요. 저만의 장점과 노력을 있는 그대로 인정해 주시면 좋겠어요."`,
        step3Title: "나만의 경쟁 상대를 '어제의 나'로 고정하기",
        step3Desc: "남과의 비교는 끝없는 피로감만 남깁니다. 어제의 나보다 오늘 한 걸음 더 발전한 것, 내가 오늘 해낸 작은 일에 스스로 칭찬 스티커를 붙여주세요.",
        microAction: "오늘 내가 다른 사람과 상관없이 잘 해낸 나만의 고유한 장점 1가지를 메모장에 적어보기"
      },

      // 3. 학업 / 성적
      {
        category: "학업 / 성적",
        keywords: ["스마트폰", "폰", "유튜브", "릴스", "쇼츠", "딴짓", "인스타", "미루", "게으름", "집중"],
        issueTag: "스마트폰 과의존 및 공부 집중력 분산",
        insight: "스마트폰 중독은 의지력 부족이 아니라, 수백 명의 엔지니어가 도파민을 자극하도록 정밀하게 설계한 알고리즘 때문입니다. 의지로 버티려 하지 말고 '물리적 환경 차단'으로 승부해야 합니다.",
        step1Title: "의지력 대신 '물리적 마찰력(Friction)' 만들기",
        step1Desc: "스마트폰이 책상 위에 눈에 보이는 것만으로도 뇌의 인지 기능이 20% 저하됩니다. 공부 시작 전 휴대폰을 가방 속 깊은 곳, 다른 방, 또는 거실 서랍에 넣어 손이 바로 닿지 않게 하세요.",
        step2Title: "진입 장벽을 극단적으로 낮추는 '10분 마이크로 스타트'",
        script: `"'오늘 4시간 내내 완벽히 집중해야지'라는 거대한 목표는 뇌를 압도해 스마트폰 회피를 부릅니다. '딱 15분만 타이머 맞추고 문제 3개만 풀고 그만두자'로 뇌를 속여 진입 장벽을 완전히 낮추세요."`,
        step3Title: "뽀모도로 25분 집중 + 5분 도파민 보상 루틴",
        step3Desc: "25분 동안 휴대폰을 일절 보지 않고 공부한 뒤, 알람이 울리면 5분간 마음껏 쉬는 사이클을 2회만 반복해 보세요. 작은 성공 경험이 집중력 회복의 도화선이 됩니다.",
        microAction: "지금 즉시 스마트폰을 비행기 모드나 방해금지로 바꾸고 책상에서 3m 떨어진 곳에 놓아두기"
      },
      {
        category: "학업 / 성적",
        keywords: ["성적", "시험", "불안", "벼락치기", "공부", "망", "점수", "모의고사", "내신", "수능", "번아웃"],
        issueTag: "시험 전 과도한 불안감 및 성적 하락 스트레스",
        insight: "'시험을 망치면 어쩌지?'라는 통제 불가능한 미래에 대한 걱정은 뇌를 마비시킵니다. 내가 지금 당장 통제할 수 있는 유일한 영역인 '지금 눈앞의 한 페이지'로 초점을 좁혀야 합니다.",
        step1Title: "통제 불가능한 '결과' 대신 통제 가능한 '오늘의 행위'에 집중",
        step1Desc: "시험 점수는 시험 당일의 컨디션과 난이도에 좌우되지만, '오늘 기출문제 5개 오답 정리하기'는 내 100% 통제권 안에 있습니다. 통제 가능한 일에만 에너지를 쏟으세요.",
        step2Title: "선택과 집중: 빈출 핵심 개념 3가지 압축 공략",
        script: `"전 범위를 다 못 볼까 봐 초조하다면, 얇고 넓게 훑지 말고 시험에 무조건 출제되는 핵심 공식/개념 2~3개만 골라 '이 유형만큼은 무조건 맞힌다'는 타겟형 압축 학습으로 전환하세요."`,
        step3Title: "신체 이완을 위한 4-4-4 박스 호흡법",
        step3Desc: "불안으로 가슴이 답답할 때는 코로 4초 들이마시고, 4초 숨을 멈추고, 입으로 4초 천천히 내뱉는 호흡을 3회 반복하세요. 자율신경계가 안정되면서 뇌에 산소가 공급됩니다.",
        microAction: "오늘 시험 범위 중 가장 헷갈리지만 자주 나오는 핵심 1단원을 골라 책갈피 꽂아두기"
      },

      // 4. 직장 / 알바
      {
        category: "직장 / 알바",
        keywords: ["퇴근", "연락", "단톡", "주말", "휴일", "카톡", "지시", "업무외", "야근"],
        issueTag: "근무 시간 외 과도한 연락 및 사생활 침해",
        insight: "근로계약서에 정해진 시간 외에 즉각 답변하지 않는 것은 근로자의 당연한 권리입니다. 퇴근 후 연락에 즉시 답장하는 습관이 굳어지면 상대방은 이를 당연한 의무로 여기게 됩니다.",
        step1Title: "퇴근 즉시 알림 분리 및 심리적 오프(Off) 스위치 켜기",
        step1Desc: "퇴근 후에는 업무 단톡방을 무음/숨김 처리하고, 알림이 울릴 때마다 가슴이 철렁 내려앉지 않도록 개인 메신저와 철저히 분리하세요.",
        step2Title: "정중하지만 즉답을 유예하는 완벽한 쿠션어 스크립트",
        script: `"사장님(매니저님), 퇴근 후 개인 일정이 있어 답변이 늦었습니다. 남겨주신 내용은 메모해 두었으며, 내일 출근 즉시 꼼꼼하게 확인하여 차질 없이 진행하겠습니다. 편안한 저녁 되세요!"`,
        step3Title: "객관적 근로 사실 기록 및 장기적 대응",
        step3Desc: "휴일 업무 지시가 반복되어 일상이 훼손된다면 날짜와 지시 내용을 캡처해 두세요. 면담 시 '퇴근 후 즉각 대응이 어려워 업무 집중도가 떨어지니 출근 시간에 일괄 전달해 주시길 부탁드린다'고 정중히 협의하세요.",
        microAction: "퇴근 후 메신저 알림을 '방해금지'로 설정하고, 위 쿠션어 답변 스크립트를 메모장에 복사해두기"
      },
      {
        category: "직장 / 알바",
        keywords: ["상사", "사장", "매니저", "텃세", "폭언", "말투", "가스라이팅", "부당", "알바", "괴롭힘"],
        issueTag: "직장/알바 내 부당한 대우 및 날카로운 언행",
        insight: "상대방이 소리를 지르거나 인격을 모독하는 것은 그 사람의 인격 미성숙과 감정 조절 실패 때문이지, 내가 부족해서가 아닙니다. 마음속에 단단한 투명 유리벽을 세워 상처를 튕겨내야 합니다.",
        step1Title: "상사의 화와 나의 가치를 철저히 분리하기",
        step1Desc: "'내가 뭘 잘못했나?' 자책하지 마세요. 상대방의 화는 상대방의 문제입니다. 업무적 피드백과 감정적 배설을 명확히 구분하여 사실만 취하고 감정은 버리세요.",
        step2Title: "감정을 섞지 않고 업무적 팩트로 환원시키는 스크립트",
        script: `"죄송하지만 구체적으로 어느 부분을 수정하면 좋을지 명확한 가이드를 주시면 바로 시정하도록 하겠습니다." (감정싸움에 말려들지 않고 차분한 눈빛으로 사실 관계만 묻기)`,
        step3Title: "육하원칙에 따른 사실 일지(Fact Log) 기록 및 나 보호하기",
        step3Desc: "불합리한 지시나 폭언이 있다면 날짜, 시간, 발언 내용, 목격자를 차분히 기록해 두세요. 환경이 나를 지속적으로 파괴한다면 나를 지키기 위해 이직이나 퇴사를 결단하는 것도 용기 있는 선택입니다.",
        microAction: "오늘 있었던 일 중 부당했던 상황을 감정 빼고 날짜/시간과 함께 비밀 메모에 차분히 적어두기"
      },

      // 5. 기타 일상 / 심리
      {
        category: "기타 일상",
        keywords: ["거절", "부탁", "호구", "손해", "미안", "착한", "거절못", "눈치"],
        issueTag: "타인의 부탁을 거절하지 못해 겪는 과부하와 피로",
        insight: "내가 무리한 부탁을 거절했다고 해서 나를 떠나갈 사람이라면, 애초에 나를 존중하는 관계가 아닙니다. 나의 에너지와 한계를 먼저 챙기는 것은 결코 이기적인 행동이 아닙니다.",
        step1Title: "'거절은 부탁에 대한 거절이지, 인격 거절이 아니다' 명심",
        step1Desc: "상대방의 요청을 거절하는 것은 내 현재 상황에 맞지 않기 때문일 뿐, 상대를 싫어해서가 아닙니다. 미안한 마음에 주눅 들지 말고 담백한 태도를 유지하세요.",
        step2Title: "핑계 없이 깔끔하고 단호한 완곡 거절 스크립트",
        script: `"부탁해 줘서 고맙지만, 지금 내가 맡은 일정(과제/업무)이 빠듯해서 이번에는 도와주기 어려울 것 같아. 미안하지만 다른 방법(또는 다른 분)을 찾아봐 줬으면 좋겠어!"`,
        step3Title: "즉답을 피하는 '골든 타임 룰' 실천하기",
        step3Desc: "부탁을 들었을 때 그 자리에서 바로 대답하지 마세요. '지금 내 일정을 먼저 확인해 봐야 해서 30분 뒤에 다시 알려줄게'라고 버퍼 시간을 벌면 감정에 휩쓸리지 않고 거절할 수 있습니다.",
        microAction: "다음에 부탁이 오면 무조건 1초 만에 '확인해보고 30분 뒤에 알려줄게'라고 말하는 연습 해보기"
      },
      {
        category: "기타 일상",
        keywords: ["불안", "잠", "불면", "우울", "무기력", "생각", "꼬리", "걱정", "자책", "과거"],
        issueTag: "꼬리를 무는 불안한 생각과 심리적 무기력",
        insight: "불안은 머릿속 추상적인 생각에 머물 때 눈덩이처럼 불어납니다. 보이지 않는 걱정을 종이 위로 끄집어내 시각화하는 순간, 뇌는 상황을 객관적으로 파악하고 안정을 찾기 시작합니다.",
        step1Title: "머릿속 생각을 종이에 그대로 쏟아내는 '브레인 덤프(Brain Dump)'",
        step1Desc: "종이 한 장을 꺼내 지금 두렵고 불안한 생각들을 필터링 없이 있는 그대로 적어보세요. 글자로 옮겨 적는 행위 자체만으로도 편도체의 흥분이 가라앉습니다.",
        step2Title: "'통제 가능한 것'과 '불가능한 것'으로 분류하는 마인드셋",
        script: `"적어둔 걱정 목록 중 내가 지금 당장 바꿀 수 없는 것은 과감히 선을 긋고, 내가 오늘 당장 할 수 있는 1가지 행동(따뜻한 차 마시기, 창문 환기 등)에만 집중하세요."`,
        step3Title: "신체 움직임을 통한 뇌 리셋 루틴",
        step3Desc: "무기력할 때는 생각으로 생각을 고칠 수 없습니다. 자리에서 일어나 가볍게 스트레칭을 하거나 15분간 바깥바람을 쐬며 산책하세요. 몸을 움직일 때 세로토닌이 분비됩니다.",
        microAction: "지금 당장 자리에서 일어나 기지개를 시원하게 켜고 찬물 한 컵 천천히 마시기"
      }
    ];

    let currentCategory = "친구 문제";

    function selectChip(el, category) {
      document.querySelectorAll(".chip-btn").forEach(btn => btn.classList.remove("active"));
      el.classList.add("active");
      currentCategory = category;
      updateExampleUI();
    }

    function updateExampleUI() {
      const data = categoryData[currentCategory];
      const textarea = document.getElementById("problemText");
      textarea.placeholder = data.placeholder;

      const container = document.getElementById("exampleChipsContainer");
      container.innerHTML = "";

      data.examples.forEach(exText => {
        const chip = document.createElement("span");
        chip.className = "example-chip";
        chip.textContent = exText;
        chip.onclick = () => {
          textarea.value = `[${exText}] 상황인데, 감정적으로 휘둘리지 않고 지혜롭게 대처하는 구체적인 실천 해결책이 궁금해요.`;
        };
        container.appendChild(chip);
      });
    }

    // 상황 텍스트 분석 및 맞춤형 솔루션 도출 엔진
    function analyzeSituation(category, userText) {
      const lowerText = userText.toLowerCase();

      // 1. 데이터베이스에서 키워드 매칭 스코어링
      let bestMatch = null;
      let highestScore = 0;

      customSolutionDatabase.forEach(item => {
        let score = 0;
        if (item.category === category) score += 2; // 동일 카테고리 가산점

        item.keywords.forEach(kw => {
          if (lowerText.includes(kw)) {
            score += 3;
          }
        });

        if (score > highestScore) {
          highestScore = score;
          bestMatch = item;
        }
      });

      // 매칭 스코어가 있는 경우 해당 맞춤형 솔루션 반환
      if (bestMatch && highestScore >= 3) {
        return {
          issueTag: bestMatch.issueTag,
          insight: bestMatch.insight,
          step1Title: bestMatch.step1Title,
          step1Desc: bestMatch.step1Desc,
          step2Title: bestMatch.step2Title,
          script: bestMatch.script,
          step3Title: bestMatch.step3Title,
          step3Desc: bestMatch.step3Desc,
          microAction: bestMatch.microAction
        };
      }

      // 2. 범용 폴백: 사용자의 입력 상황을 분석하여 생성하는 지능형 맞춤 로드맵
      const cleanSnippet = userText.length > 50 ? userText.substring(0, 50) + "..." : userText;
      return {
        issueTag: `${category} 관련 복합 상황 해결`,
        insight: `입력하신 상황("${cleanSnippet}")을 면밀히 분석한 결과, 상대방이나 외부 환경의 변화를 기다리기보다 '내가 통제할 수 있는 내 행동과 반응'에 초점을 맞추는 것이 문제 해결의 시작점입니다.`,
        step1Title: "1단계 (감정 분리 및 상황 객관화): 사실과 해석 분리하기",
        step1Desc: "현재 상황에서 느껴지는 서운함이나 불안 같은 감정을 온전히 인정하되, '실제로 일어난 객관적 팩트'와 '내 머릿속 추측/불안'을 분리하여 종이에 적어보세요.",
        step2Title: "2단계 (명확하고 단호한 의사소통): 나-전달법 실천",
        script: `"상대방을 비난하지 않고 '이런 상황이 반복되면 내 에너지가 소모되고 힘들다'는 내 상태를 담백하게 전하는 실전 화법을 구사하세요."`,
        step3Title: "3단계 (나를 지키는 바운더리 설정): 재발 방지 안전장치",
        step3Desc: "동일한 스트레스가 다시 발생했을 때 내가 어떻게 반응할지(거리두기, 정중한 거절, 도움 요청 등) 나만의 행동 기준을 명확히 정립해 두세요.",
        microAction: "지금 메모장을 열고 현재 상황에서 '내가 통제할 수 있는 일 1가지'를 적고 즉시 실천하기"
      };
    }

    let lastGeneratedSolution = null;

    function findSolution() {
      const text = document.getElementById("problemText").value.trim();
      if (!text) {
        alert("고민되는 상황을 구체적으로 적어주세요!");
        return;
      }

      const resultBox = document.getElementById("solutionResult");
      const solution = analyzeSituation(currentCategory, text);
      lastGeneratedSolution = {
        category: currentCategory,
        problem: text,
        solution: solution,
        date: new Date().toLocaleDateString("ko-KR")
      };

      // 1. 헤더 및 진단 정보 반영
      document.getElementById("resultCategoryTitle").textContent = `💡 [${currentCategory}] 실천 해결 가이드`;
      document.getElementById("diagBadge").textContent = solution.issueTag;
      document.getElementById("diagUserText").textContent = `“${text}”`;
      document.getElementById("diagInsight").textContent = solution.insight;

      // 2. 3단계 로드맵 렌더링
      const stepContainer = document.getElementById("solutionStepContent");
      stepContainer.innerHTML = `
        <div class="step-card">
          <div class="step-header-row">
            <span class="step-num-badge">1단계</span>
            <span class="step-title">${escapeHtml(solution.step1Title)}</span>
          </div>
          <p class="step-desc">${escapeHtml(solution.step1Desc)}</p>
        </div>

        <div class="step-card" style="border-left: 4px solid #2F729C;">
          <div class="step-header-row">
            <span class="step-num-badge">2단계</span>
            <span class="step-title">${escapeHtml(solution.step2Title)}</span>
          </div>
          <div class="script-quote-box" id="activeScriptText">
            ${escapeHtml(solution.script)}
          </div>
          <button class="btn-copy-script" onclick="copyActiveScript(this)">
            📋 위 대화 스크립트 복사하기
          </button>
        </div>

        <div class="step-card">
          <div class="step-header-row">
            <span class="step-num-badge">3단계</span>
            <span class="step-title">${escapeHtml(solution.step3Title)}</span>
          </div>
          <p class="step-desc">${escapeHtml(solution.step3Desc)}</p>
        </div>
      `;

      // 3. 5분 마이크로 액션 반영
      document.getElementById("microActionText").textContent = solution.microAction;

      // 4. 스크롤 이동
      resultBox.style.display = "block";
      resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function escapeHtml(str) {
      if (!str) return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    // 대화 스크립트 복사 기능
    function copyActiveScript(btn) {
      const scriptBox = document.getElementById("activeScriptText");
      if (!scriptBox) return;
      const text = scriptBox.textContent.trim();
      navigator.clipboard.writeText(text).then(() => {
        const orig = btn.innerHTML;
        btn.innerHTML = "✓ 복사 완료! ✨";
        btn.style.background = "#E1F2E8";
        btn.style.borderColor = "#22C55E";
        btn.style.color = "#15803D";
        setTimeout(() => {
          btn.innerHTML = orig;
          btn.style.background = "#FFFFFF";
          btn.style.borderColor = "#CBDCEB";
          btn.style.color = "#245A7D";
        }, 1500);
      }).catch(() => {
        alert("클립보드 복사에 실패했습니다. 텍스트를 직접 드래그해 복사해 주세요.");
      });
    }

    // 전체 솔루션 복사
    function copyFullSolution() {
      if (!lastGeneratedSolution) return;
      const s = lastGeneratedSolution.solution;
      const fullText = `[마음 우체통 문제 해결 솔루션]
카테고리: ${lastGeneratedSolution.category}
상황: ${lastGeneratedSolution.problem}
핵심 진단: ${s.issueTag}

1단계: ${s.step1Title}
- ${s.step1Desc}

2단계: ${s.step2Title}
실천 스크립트:
${s.script}

3단계: ${s.step3Title}
- ${s.step3Desc}

오늘의 5분 액션: ${s.microAction}`;

      navigator.clipboard.writeText(fullText).then(() => {
        alert("✨ 전체 실천 해결책이 클립보드에 복사되었습니다! 필요한 곳에 붙여넣어 활용하세요.");
      });
    }

    // 해결책을 로컬 스토리지에 영구 저장
    function saveCurrentSolution() {
      if (!lastGeneratedSolution) return;

      const savedList = JSON.parse(localStorage.getItem(SOLUTION_STORAGE_KEY) || "[]");
      const newItem = {
        id: Date.now(),
        category: lastGeneratedSolution.category,
        problem: lastGeneratedSolution.problem,
        issue: lastGeneratedSolution.solution.issueTag,
        script: lastGeneratedSolution.solution.script,
        microAction: lastGeneratedSolution.solution.microAction,
        date: lastGeneratedSolution.date
      };

      savedList.unshift(newItem);
      localStorage.setItem(SOLUTION_STORAGE_KEY, JSON.stringify(savedList));
      alert("✨ 맞춤형 실천 해결책이 안전하게 저장되었습니다! 하단 기록 및 '고민 보관함'에서 언제든 다시 확인하실 수 있습니다.");
      renderSavedSolutions();
    }

    function renderSavedSolutions() {
      const savedList = JSON.parse(localStorage.getItem(SOLUTION_STORAGE_KEY) || "[]");
      const section = document.getElementById("historySection");
      const listContainer = document.getElementById("savedSolutionsList");

      if (savedList.length === 0) {
        section.style.display = "none";
        return;
      }

      section.style.display = "block";
      listContainer.innerHTML = "";

      savedList.forEach(item => {
        const div = document.createElement("div");
        div.className = "history-card";
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem; flex-wrap:wrap; gap:0.3rem;">
            <div style="display:flex; align-items:center; gap:0.4rem;">
              <span style="font-weight:800; color:#1A5478; font-size:0.92rem;">#${escapeHtml(item.category)}</span>
              ${item.issue ? `<span style="background:#EBF4FA; color:#23648E; font-size:0.75rem; font-weight:700; padding:0.15rem 0.45rem; border-radius:6px;">${escapeHtml(item.issue)}</span>` : ''}
            </div>
            <span style="font-size:0.8rem; color:#8B95A1;">${escapeHtml(item.date)}</span>
          </div>
          <p style="font-size:0.95rem; color:#1E293B; font-weight:600; margin-bottom:0.4rem; line-height:1.45;">“${escapeHtml(item.problem)}”</p>
          ${item.script ? `<div style="font-size:0.85rem; color:#1E3A8A; background:#F2F8FC; border-left:3px solid #2F729C; padding:0.5rem 0.75rem; border-radius:8px; margin-top:0.35rem; line-height:1.5;"><strong>실천 대화 스크립트:</strong> ${escapeHtml(item.script)}</div>` : ''}
          ${item.microAction ? `<div style="font-size:0.82rem; color:#92400E; margin-top:0.4rem;">⚡ <strong>오늘의 액션:</strong> ${escapeHtml(item.microAction)}</div>` : ''}
        `;
        listContainer.appendChild(div);
      });
    }

    // 초기화
    updateExampleUI();
    renderSavedSolutions();