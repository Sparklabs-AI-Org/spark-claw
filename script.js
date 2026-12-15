/* =========================
   SparkClaw — script.js
   - Bilingual (KO/EN) content dictionary
   - Language toggle with localStorage persistence
   - FAQ accordion
   - Nav scroll state + mobile menu
   - News section (Microlink-fallback or local overrides)
   - Insights section (long-form pieces by Jimmy Kim)
========================= */

(function () {
  'use strict';

  // ---- i18n dictionary ------------------------------------------------------
  const dict = {
    ko: {
      meta: {
        title: "SparkClaw — AI 네이티브 1인 창업자 프로그램",
        description: "스파크랩이 제안하는 에이전틱 AI 시대의 1인 창업자 전문 액셀러레이팅 프로그램. AI가 당신의 팀입니다."
      },
      nav: {
        apply: "지원하기", timeline: "일정",
        philosophy: "철학", benefits: "혜택", process: "프로세스", about: "스파크랩",
        news: "뉴스", insights: "인사이트", faq: "FAQ",
        program: "프로그램", updates: "소식",
        cta: "지원하기"
      },
      hero: {
        eyebrow: "스파크랩 · 2기 모집 중 · 12월 31일 마감",
        title: { line1: "AI가", line2: "당신의 팀", line3: "입니다." },
        sub: "SparkClaw는 에이전틱 AI 시대의 1인 및 소규모 팀 창업가를 위한 스파크랩의 첫 프로그램입니다.",
        ctaPrimary: "2기 지원하기",
        ctaSecondary: "프로그램 철학 읽기 →",
        stat1: { label: "초기 투자 규모", value: "1억 원 ~ 최대 2억 원 <span class=\"tips-note\">(TIPS 프로그램 연계)</span>" },
        stat2: { label: "지원 대상",     value: "1인 또는 소규모 팀의 AI 창업자" },
        stat3: { label: "운영 방식",     value: "100% 오프라인 그룹세션 (워크샵/강의/멘토링) + AI 커뮤니티 밋업" }
      },
      philosophy: {
        label: "01 — Philosophy",
        quote: {
          part1: "뛰어난 CEO의 핵심은",
          part2: "팀원을 얼마나 잘 이끄느냐",
          part3: "에 있습니다.",
          part4: "그 팀이 AI여도 마찬가지입니다."
        },
        body: {
          p1: "기획과 개발, 마케팅, 고객 대응까지 AI 에이전트가 담당하는 시대입니다. SparkClaw는 AI를 ‘도구’가 아닌 ‘팀원’으로 활용하는 창업가를 발굴합니다.",
          p2: "SparkClaw는 AI 네이티브 창업가 한 명 한 명에 투자하는 데서 멈추지 않습니다. 이들을 한 자리에 모아 국내에서 가장 강력한 <em class=\"accent\">AI 창업자 커뮤니티</em>를 만들어갑니다. 1인 창업가에게는 동료가 곧 가장 강력한 레버리지이기 때문입니다."
        },
        quote2: {
          part1: "세상을 바꾸는 건 아이디어가 아니라 실행입니다.",
          part2: "우리는 실행으로 증명하는 빌더(Builder)를 찾고 있습니다."
        },
        body2: {
          p1: "AI는 리서치와 개발의 장벽을 빠르게 무너뜨렸습니다. 이제 누구나 아이디어를 실행으로 옮길 수 있는 시대입니다.",
          p2: "우리는 아이디어보다 실행을, 계획보다 결과를 만들어내는 빌더(Builder)에게 주목합니다."
        }
      },
      benefits: {
        label: "02 — What You Get",
        title: "SparkClaw AI-Native Builder Stack",
        tagline: "창업 초기, 가장 필요한 것부터.",
        sub: "SparkClaw 참여 기업의 성장을 지원하기 위해 파트너사와 함께 AI 기업 맞춤형 크레딧 혜택을 제공합니다.",
        items: [
          { title: "초기 투자",             value: "1억 원 ~ 최대 2억 원 <span class=\"tips-note\">(TIPS 프로그램 연계)</span>",  desc: "집중 부트캠프를 통과한 창업가 대상 초기 투자." },
          { title: "AWS 크레딧",            value: "AI 인프라",     desc: "" },
          { title: "Anthropic Claude 크레딧", value: "AI 인프라",   desc: "" },
          { title: "GCP (Gemini)",          value: "AI 인프라",     desc: "" },
          { title: "Github 크레딧",         value: "AI 인프라",     desc: "" },
          { title: "AI 창업자 커뮤니티",     value: "네트워크",      desc: "커뮤니티형 세션 및 오프라인 밋업 개최" }
        ],
        more: {
          headline: "더 많은 글로벌 AI 파트너사가 합류 중입니다.",
          sub: "Builder Stack은 매월 확장됩니다."
        },
        partner: {
          title: "SparkClaw 파트너로 합류하고 싶으신가요?",
          sub: "AI 인프라·SaaS·서비스 분야 파트너십을 환영합니다.",
          cta: "파트너 문의하기 →"
        },
        note: "기업별 기존 사용량에 따라 팀별 제공 크레딧의 총량은 달라질 수 있습니다."
      },
      process: {
        label: "03 — How It Works",
        title: "선발은 네 단계로 진행됩니다.",
        sub: "이번 심사에서 투자로 이어지지 않아도, SparkClaw 커뮤니티와의 인연은 이어집니다.",
        steps: [
          { title: "온라인 지원",    desc: "모집 기간(12월 7일 ~ 12월 31일)에 홈페이지에서 지원서를 작성하여 제출." },
          { title: "서류 스크리닝",  desc: "학력 및 경력 무관, AI를 ‘팀원’처럼 운용한 방식을 중심으로 평가." },
          { title: "집중 부트캠프",  desc: "SparkClaw 크레딧 제공, 스파크랩 파트너들과 함께하는 몰입형 부트캠프 진행." },
          { title: "최종 투자 심사", desc: "통과 시 초기 투자 및 스파크랩 포트폴리오사 동일 혜택 제공." }
        ],
        note: "투자로 이어지지 않은 창업가는 Stage 2 · Stage 3 풀로 분류되어 후속 배치 우선 지원 자격과 커뮤니티 멤버십이 유지됩니다."
      },
      about: {
        label: "04 — About SparkLabs",
        title: "OpenAI, Anthropic, Perplexity에 투자한 액셀러레이터.",
        body: {
          p1: "스파크랩은 OpenAI, Anthropic, Perplexity는 물론, 2026년 SpaceX에 합병된 xAI와 2025년 NVIDIA와 기술 라이선스 계약을 맺고 핵심 인력이 합류한 Groq에 투자한 바 있습니다.",
          p2: "이제 스파크랩은 SparkClaw를 통해 국내 AI 분야의 우수 창업자를 선제 발굴, 육성하고자 합니다."
        },
        quote: {
          text: "“에이전틱 AI 시대에는 뛰어난 창업가 한 명이 AI 팀과 함께 시장을 바꿀 수 있습니다. SparkClaw는 그런 창업가들을 가장 먼저, 가장 깊이 이해하기 위한 프로그램입니다.”",
          cite: "김유진 · 스파크랩 공동대표"
        },
        facts: [
          "OpenAI · Anthropic · Perplexity · xAI · Groq 투자 이력",
          "글로벌 포트폴리오사"
        ]
      },
      news: {
        label: "05 — In the News",
        title: "언론이 주목한 SparkClaw",
        sub: "국내 주요 매체가 다룬 SparkClaw 관련 소식을 만나보세요.",
        cta: "기사 읽기 →",
        loading: "기사 불러오는 중…",
        publishers: {
          "donga.com": "동아일보",
          "mk.co.kr":  "매일경제",
          "mt.co.kr":  "머니투데이",
          "asiae.co.kr": "아시아경제",
          "default":   "보도"
        }
      },
      insights: {
        label: "06 — Insights",
        title: "SparkClaw Insight",
        sub: "AI 네이티브 창업자를 위한 조언.",
        stamp: "SparkClaw Insights"
      },
      faq: {
        label: "07 — FAQ",
        title: "자주 묻는 질문",
        items: [
          { q: "지원 비용이 있나요?",
            a: "지원 및 프로그램 참여에 드는 비용은 없습니다." },
          { q: "공동창업자 없이도 정말 지원할 수 있나요?",
            a: "네, SparkClaw는 1인 혹은 5인 이하의 창업가가 지원하는 프로그램입니다. 다만 고객 검증을 중시하는 스파크랩의 기본 선발 원칙은 SparkClaw에도 동일하게 적용됩니다." },
          { q: "아이디어 단계에서도 지원이 가능한가요?",
            a: "가능합니다. 해결하고자 하는 문제와 이를 풀어나가는 아이디어, 그리고 개발 중인 프로덕트를 지원서 내 데모 영상을 통해 소개해 주세요." },
          { q: "법인이 없어도 지원할 수 있나요?",
            a: "법인 설립 전인 예비창업자나 개인사업자도 지원할 수 있습니다. 다만 프로그램 종료 후 투자 대상으로 선정되시면, 투자 집행 전까지 법인으로 전환을 해주셔야 합니다." },
          { q: "여러 서비스(아이템)로 지원할 수 있나요?",
            a: "한 팀(지원자)당 하나의 아이템으로 1회만 지원할 수 있습니다. 현재 가장 집중하고 계시거나 성과가 뚜렷한 서비스로 지원해 주세요." },
          { q: "직장을 다니면서(겸업) 참여할 수 있나요?",
            a: "겸업 상태에서도 참여 가능합니다. 다만 2기는 100% 오프라인으로 운영되어, 세션 시간에 현장 참석이 필요합니다. 세션은 주 1~2회 오후 2시~5시를 중심으로 진행됩니다." },
          { q: "해외 창업가도 지원할 수 있나요?",
            a: "네, 지원이 가능하며 서류 심사 통과 후 1:1 인터뷰 또한 영어로 진행 가능합니다. 다만 프로그램 세션은 한국어로만 진행되며 영어 지원은 제공되지 않습니다. 그리고 모든 세션이 오프라인으로 진행되므로 부트캠프 기간 동안 한국에서 참석이 가능하셔야 합니다." },
          { q: "심사에서는 무엇을 중점적으로 보나요?",
            a: "SparkClaw는 AI를 팀원처럼 활용하는 창업가를 찾는 프로그램으로, AI 활용 역량과 함께 해결하려는 고객 문제와 시장 검증을 균형 있게 살펴봅니다." },
          { q: "제출한 지원서를 수정하거나 다시 제출할 수 있나요?",
            a: "중복 제출은 불가하며, 다시 제출하시더라도 처음 제출하신 지원서로 심사가 진행됩니다.<br>제출 후 수정이나 보완이 필요하시면 지원서 마감 전까지 이메일(<a href=\"mailto:batch@sparklabs.co.kr\">batch@sparklabs.co.kr</a>)로 아래 내용을 보내주세요. 심사 시 함께 반영하겠습니다.<br>- 팀명(서비스명) / 대표자명<br>- 수정할 문항<br>- 수정 답변 또는 추가 자료(파일명에 팀명 또는 서비스명 기재)" },
          { q: "마감 시각은 언제인가요?",
            a: "2026년 12월 31일 목요일 23:59(KST)까지입니다. 마감 직전에는 접속이 몰려 오류가 발생할 수 있으니 여유 있게 제출해 주세요." },
          { q: "온라인으로도 참여할 수 있나요?",
            a: "SparkClaw 2기는 오리엔테이션, 워크숍, 멘토링, 밋업 등 모든 세션을 100% 오프라인으로 진행하며 온라인 참여는 지원하지 않습니다. 세션은 역삼역 인근(마루180·마루360 등)에서 진행되며, 세부 장소는 일정별로 안내드립니다." },
          { q: "오프라인 세션에 참석하기 어려운 경우에도 지원할 수 있나요?",
            a: "지원은 가능합니다. 다만 SparkClaw 2기는 오프라인 참여를 전제로 운영되어 온라인으로만 참여하실 수는 없습니다.<br>참가팀에게는 오프라인 세션의 녹화본이 제공되므로, 부득이하게 참석하지 못한 세션은 녹화본으로 확인하실 수 있습니다. 다만 녹화본으로 보시는 경우 프로그램에서 팀에 기대하는 방향이나 달성해야 할 마일스톤 등 주요 안내를 현장 참석자보다 늦게 전달받으실 수 있다는 점 참고 부탁드립니다." },
          { q: "2기 일정은 어떻게 되나요?",
            a: "지원서 접수는 12월 7일(월) 오전 10시부터 12월 31일(목) 23:59까지이며, 서류 심사(1월 4일~15일), 1:1 인터뷰(1월 18일~2월 5일), 최종 선발(2월 15일~19일)을 거쳐 3월 3일(수)부터 4월 28일(수)까지 부트캠프가 진행됩니다.<br>서류 결과는 모든 지원자에게 이메일로 개별 안내드립니다. 일정은 운영 상황에 따라 변경될 수 있으며, 변경 시 홈페이지와 이메일로 공지합니다." },
          { q: "팀원과 함께 참석하거나 대신 참석할 수 있나요?",
            a: "대표자와 C-level 팀원 1인의 동반 참석은 가능합니다. 다만 팀원 단독 대리 참석이나 세션마다 참석자가 바뀌는 교차 참석은 추천드리지 않습니다. 세션이 서로 연계되어 있어 같은 참석자가 전 과정에 참여해야 효과가 있습니다." },
          { q: "SparkClaw에서 제공되는 AI 크레딧은 언제 제공되나요?",
            a: "AI 크레딧은 부트캠프 시작 후 팀별 신청하신 순서대로 순차적으로 지급됩니다. 제공 규모와 신청 방법은 선발된 팀에 한하여 프로그램 오리엔테이션에서 안내드립니다." },
          { q: "이번에 투자로 이어지지 않으면 어떻게 되나요?",
            a: "Stage 2 · Stage 3 풀로 분류되어 후속 배치 프로그램 우선 지원 자격과 커뮤니티 멤버십이 유지됩니다. 한 번의 심사로 인연이 끊기지 않도록 설계되어 있습니다." }
        ]
      },
      apply: {
        label: "Cohort 02 · 12월 31일(목) 23:59 마감",
        title: { line1: "SparkClaw 2기 ", line2: "지원서 접수", line3: " 중입니다." },
        sub: "지원 비용은 없습니다. 아래 지원서를 작성해 12월 31일(목) 23:59까지 제출해 주세요."
      },
      timeline: {
        label: "Program Timeline",
        title: "Cohort 02 일정",
        sub: "SparkClaw 2기 주요 일정입니다. 일정은 운영 상황에 따라 일부 변경될 수 있습니다.",
        items: [
          { date: "12월 7일 (월) ~ 12월 31일 (목)", title: "지원서 접수", desc: "12월 7일 오전 10시 오픈, 12월 31일 23:59 마감" },
          { date: "1월 4일 (월) ~ 1월 15일 (금)", title: "서류 심사", desc: "제출된 지원서 기반 1차 심사, 결과는 전원 이메일 안내" },
          { date: "1월 18일 (월) ~ 2월 5일 (금)", title: "1:1 인터뷰", desc: "서류 통과자 대상, 개별 연락 예정" },
          { date: "2월 15일 (월) ~ 2월 19일 (금)", title: "최종 선발", desc: "최종 참여팀 확정 및 개별 안내" },
          { date: "3월 3일 (수) ~ 4월 28일 (수)", title: "부트캠프", desc: "100% 오프라인 집중 부트캠프, AI 크레딧 제공" }
        ]
      },
      footer: {
        tagline: "SparkClaw Powered by SparkLabs AI",
        links: { sparklabs: "스파크랩", apply: "지원하기", contact: "문의하기", privacy: "개인정보 처리방침" },
        copy: "© 2026 SparkLabs. All rights reserved."
      }
    },

    en: {
      meta: {
        title: "SparkClaw — An accelerator for AI-native solo founders",
        description: "SparkLabs' first accelerator program purpose-built for solo founders in the era of Agentic AI. AI is your team."
      },
      nav: {
        apply: "Apply", timeline: "Timeline",
        philosophy: "Philosophy", benefits: "Benefits", process: "Process", about: "About",
        news: "News", insights: "Insights", faq: "FAQ",
        program: "Program", updates: "News",
        cta: "Apply"
      },
      hero: {
        eyebrow: "SparkLabs · Cohort 02 applications open · Close Dec 31",
        title: { line1: "AI is", line2: " your team", line3: "." },
        sub: "SparkClaw is SparkLabs' first program built for solo founders and small teams in the age of Agentic AI.",
        ctaPrimary: "Apply for Cohort 02",
        ctaSecondary: "Read our thesis →",
        stat1: { label: "Initial investment", value: "KRW 100M – up to 200M <span class=\"tips-note\">(via TIPS program)</span>" },
        stat2: { label: "Who we back",        value: "Solo & small-team AI founders" },
        stat3: { label: "Format",             value: "100% in-person group sessions (workshops, lectures & mentoring) + AI community meetups" }
      },
      philosophy: {
        label: "01 — Philosophy",
        quote: {
          part1: "A great CEO is defined",
          part2: "by how well they lead their team. ",
          part3: "",
          part4: "Even when that team is AI."
        },
        body: {
          p1: "Agentic AI now ships product, writes code, runs marketing, and handles customer ops. SparkClaw backs founders who treat AI not as a tool, but as a teammate.",
          p2: "SparkClaw doesn't stop at backing AI-native founders one by one. We bring them together to build <em class=\"accent\">Korea's strongest community of AI-native founders</em> — because for a solo operator, peers are the most powerful form of leverage."
        },
        quote2: {
          part1: "Ideas don't change the world — execution does.",
          part2: "We back the builders who prove it through what they ship."
        },
        body2: {
          p1: "AI has rapidly torn down the walls around research and development. We're now in an era where anyone can turn an idea into something real.",
          p2: "We pay attention to builders — those who choose execution over ideas, and outcomes over outlines."
        }
      },
      benefits: {
        label: "02 — What you get",
        title: "SparkClaw AI-Native Builder Stack",
        tagline: "The essentials — from day one.",
        sub: "Supporting the growth of SparkClaw companies — we offer tailored AI infrastructure credits in partnership with global leaders.",
        items: [
          { title: "Seed investment",           value: "KRW 100M – up to 200M <span class=\"tips-note\">(via TIPS program)</span>",   desc: "Initial check for founders who complete the intensive bootcamp." },
          { title: "AWS credits",               value: "AI infrastructure", desc: "" },
          { title: "Anthropic Claude credits",  value: "AI infrastructure", desc: "" },
          { title: "GCP (Gemini)",              value: "AI infrastructure", desc: "" },
          { title: "GitHub credits",            value: "AI infrastructure", desc: "" },
          { title: "AI founders community",     value: "Network",           desc: "Community-format sessions and offline meetups." }
        ],
        more: {
          headline: "More AI partners are joining the stack.",
          sub: "The Builder Stack keeps growing — every month."
        },
        partner: {
          title: "Want to join the Builder Stack?",
          sub: "We welcome AI infrastructure, SaaS, and service partnerships.",
          cta: "Become a partner →"
        },
        note: "Total credits provided per team may vary based on each provider's existing usage policies."
      },
      process: {
        label: "03 — How it works",
        title: "Four steps, one clear path.",
        sub: "Not funded this round? Your relationship with the SparkClaw community doesn't end there.",
        steps: [
          { title: "Online application", desc: "Submit the application on this site during the application period (Dec 7 – Dec 31)." },
          { title: "Screening",          desc: "Background and credentials don't matter. We focus on how you've operated AI as a teammate." },
          { title: "Intensive bootcamp", desc: "SparkClaw credits provided. A focused bootcamp alongside SparkLabs partners." },
          { title: "Investment decision", desc: "Founders who advance receive the initial check and the same benefits given to every SparkLabs portfolio company." }
        ],
        note: "Founders who aren't funded this round join SparkLabs' Stage 2 or Stage 3 pool — with priority access to future cohorts and ongoing community membership."
      },
      about: {
        label: "04 — About SparkLabs",
        title: "Investors in OpenAI, Anthropic, and Perplexity.",
        body: {
          p1: "SparkLabs has backed OpenAI, Anthropic, and Perplexity — alongside xAI (merged into SpaceX in 2026) and Groq (which signed a technology licensing deal with NVIDIA in 2025, with its core team joining NVIDIA).",
          p2: "Now, with SparkClaw, SparkLabs is going earlier — discovering and building Korea's strongest AI-native founders ahead of the rest of the market."
        },
        quote: {
          text: "“In the age of Agentic AI, a single outstanding founder can change a market alongside an AI team. SparkClaw exists to understand those founders — earlier and more deeply than anyone else.”",
          cite: "Eugene Kim · General Partner, SparkLabs"
        },
        facts: [
          "Investments include OpenAI, Anthropic, Perplexity, xAI & Groq",
          "Global portfolio companies"
        ]
      },
      news: {
        label: "05 — In the News",
        title: "SparkClaw in the press",
        sub: "What Korea's leading outlets are saying about SparkClaw.",
        cta: "Read article →",
        loading: "Loading article…",
        publishers: {
          "donga.com": "Donga Ilbo",
          "mk.co.kr":  "Maeil Business",
          "mt.co.kr":  "Money Today",
          "asiae.co.kr": "Asia Economy",
          "default":   "Press"
        }
      },
      insights: {
        label: "06 — Insights",
        title: "SparkClaw Insight",
        sub: "Advice for AI-native founders.",
        stamp: "SparkClaw Insights"
      },
      faq: {
        label: "07 — FAQ",
        title: "Frequently asked",
        items: [
          { q: "Is there a fee to apply?",
            a: "No. There is no cost to apply or to take part in the program." },
          { q: "Can I really apply without a co-founder?",
            a: "Yes. SparkClaw is for solo founders and teams of up to five. SparkLabs' core selection principle, a strong focus on customer validation, applies to SparkClaw as well." },
          { q: "Can I apply at the idea stage?",
            a: "Yes. Use the demo video in your application to show the problem you're solving, your approach, and the product you're building." },
          { q: "Do I need a registered company to apply?",
            a: "No. Pre-incorporation founders and sole proprietors can apply. If you're selected for investment after the program, you'll need to incorporate before the investment is made." },
          { q: "Can I apply with more than one product?",
            a: "Each team (applicant) can apply once, with one product. Choose the one you're most focused on or that has the clearest traction." },
          { q: "Can I take part while working another job?",
            a: "Yes. Cohort 02 runs 100% in person, though, so you'll need to attend sessions on site. Sessions are held once or twice a week, mainly between 2 and 5 p.m." },
          { q: "Can international founders apply?",
            a: "Yes. If you pass the application review, your 1:1 interview can be held in English. Program sessions, however, are in Korean only, with no English support. All sessions are in person, so you'll need to be in Korea for the bootcamp." },
          { q: "What do you look for in the review?",
            a: "SparkClaw looks for founders who work with AI as a teammate. We weigh your AI skills alongside the customer problem you're solving and how far you've validated the market." },
          { q: "Can I edit or resubmit my application?",
            a: "Duplicate submissions aren't accepted. If you submit again, we'll review your first application.<br>If you need to change or add something, email <a href=\"mailto:batch@sparklabs.co.kr\">batch@sparklabs.co.kr</a> before the deadline with the following, and we'll take it into account:<br>- Team (product) name / founder name<br>- The question you're updating<br>- Your revised answer or extra material (put your team or product name in the file name)" },
          { q: "When is the deadline?",
            a: "Thursday, December 31, 2026, 23:59 KST. Traffic spikes near the deadline can cause errors, so please submit early." },
          { q: "Can I take part online?",
            a: "Cohort 02 holds every session in person, including orientation, workshops, mentoring and meetups. Online participation isn't available. Sessions take place near Yeoksam Station (MARU180, MARU360 and others), and we'll share the venue for each session." },
          { q: "Can I apply if I can't always attend sessions in person?",
            a: "Yes, you can apply. Cohort 02 is built around in-person participation, though, so you can't take part online only.<br>Participating teams receive recordings of the in-person sessions, so you can catch up on any session you have to miss. If you rely on recordings, keep in mind that you may get key guidance, such as what the program expects of your team and the milestones to hit, later than those in the room." },
          { q: "What is the Cohort 02 schedule?",
            a: "Applications open Monday, December 7 at 10 a.m. and close Thursday, December 31 at 23:59 KST. Application review runs January 4–15, 1:1 interviews January 18 – February 5, and final selection February 15–19. The bootcamp runs from Wednesday, March 3 to Wednesday, April 28.<br>Every applicant will get their review result by email. Dates may change; if they do, we'll announce it on this site and by email." },
          { q: "Can a teammate attend with me, or instead of me?",
            a: "The founder may attend with one C-level teammate. We don't recommend a teammate attending alone, or rotating attendees between sessions. The sessions build on each other, so they work best when the same people attend throughout." },
          { q: "When are SparkClaw's AI credits provided?",
            a: "AI credits are issued after the bootcamp starts, in the order teams apply for them. Selected teams will learn the amounts and how to apply at the program orientation." },
          { q: "What if I don't receive investment this round?",
            a: "You'll join our Stage 2 or Stage 3 pool, with priority access to future cohorts and ongoing community membership. A single decision never ends the relationship." }
        ]
      },
      apply: {
        label: "Cohort 02 · Closes Dec 31, 23:59 KST",
        title: { line1: "Applications for ", line2: "Cohort 02", line3: " are open." },
        sub: "There is no application fee. Fill out the form below and submit it by Thursday, December 31, 23:59 KST."
      },
      timeline: {
        label: "Program Timeline",
        title: "Cohort 02 Schedule",
        sub: "Key dates for SparkClaw Cohort 02. Dates may shift slightly.",
        items: [
          { date: "Dec 7 (Mon) – Dec 31 (Thu)", title: "Application Period", desc: "Opens 10 a.m. Dec 7, closes 23:59 KST Dec 31" },
          { date: "Jan 4 (Mon) – Jan 15 (Fri)", title: "Application Review", desc: "First-round screening; every applicant hears back by email" },
          { date: "Jan 18 (Mon) – Feb 5 (Fri)", title: "1:1 Interviews", desc: "For shortlisted candidates; we'll reach out individually" },
          { date: "Feb 15 (Mon) – Feb 19 (Fri)", title: "Final Selection", desc: "Cohort confirmed and teams notified" },
          { date: "Mar 3 (Wed) – Apr 28 (Wed)", title: "Bootcamp", desc: "Intensive, fully in-person bootcamp with AI credits" }
        ]
      },
      footer: {
        tagline: "SparkClaw Powered by SparkLabs AI",
        links: { sparklabs: "SparkLabs", apply: "Apply", contact: "Contact", privacy: "Privacy Policy (KR)" },
        copy: "© 2026 SparkLabs. All rights reserved."
      }
    }
  };

  // ---- Utility: resolve dotted key path on dict --------------------------
  function resolve(obj, path) {
    return path.split('.').reduce((acc, part) => {
      if (acc == null) return undefined;
      return acc[part];
    }, obj);
  }

  // ---- Apply translations ------------------------------------------------
  function applyLang(lang) {
    const data = dict[lang] || dict.ko;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = resolve(data, key);
      if (typeof value === 'string') {
        if (/<(em|strong|br|span)[\s/>]/i.test(value)) {
          el.innerHTML = value;
        } else {
          el.textContent = value;
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = resolve(data, key);
      if (typeof value === 'string') el.setAttribute('placeholder', value);
    });

    if (data.meta) {
      if (data.meta.title) document.title = data.meta.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && data.meta.description) metaDesc.setAttribute('content', data.meta.description);
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    // Swap external apply links (Tally) to matching language
    document.querySelectorAll('[data-href-ko][data-href-en]').forEach(a => {
      a.setAttribute('href', lang === 'en' ? a.dataset.hrefEn : a.dataset.hrefKo);
    });

    // Swap Tally form to matching language
    const tallyFrame = document.getElementById('tally-form');
    if (tallyFrame) {
      const koSrc = tallyFrame.dataset.srcKo || tallyFrame.getAttribute('data-tally-src');
      const enSrc = tallyFrame.dataset.srcEn;
      const targetSrc = lang === 'en' ? enSrc : koSrc;
      if (targetSrc) {
        if (tallyFrame.src && tallyFrame.src.indexOf('tally.so') > -1) {
          if (tallyFrame.src !== targetSrc) tallyFrame.src = targetSrc;
        } else {
          tallyFrame.setAttribute('data-tally-src', targetSrc);
        }
      }
    }

    // Re-render the news cards (publisher, date format, CTA copy all swap)
    if (typeof newsRenderData !== 'undefined' && newsRenderData) {
      renderNews(lang);
    }

    // Re-render the insights cards
    if (typeof renderInsights === 'function') {
      renderInsights(lang);
    }

    try { localStorage.setItem('sparkclaw.lang', lang); } catch (_) {}
  }

  // ---- Language toggle wiring --------------------------------------------
  function initLangToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    let initial = 'ko';
    try {
      const saved = localStorage.getItem('sparkclaw.lang');
      if (saved && dict[saved]) initial = saved;
      else if (navigator.language && navigator.language.toLowerCase().startsWith('en')) initial = 'en';
    } catch (_) {}
    applyLang(initial);
  }

  // ---- FAQ accordion ------------------------------------------------------
  function initFaq() {
    document.querySelectorAll('.faq-item__q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item  = btn.parentElement;
        const panel = item.querySelector('.faq-item__a');
        const open  = btn.getAttribute('aria-expanded') === 'true';

        document.querySelectorAll('.faq-item__q[aria-expanded="true"]').forEach(other => {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            other.parentElement.querySelector('.faq-item__a').style.maxHeight = '0px';
          }
        });

        if (open) {
          btn.setAttribute('aria-expanded', 'false');
          panel.style.maxHeight = '0px';
        } else {
          btn.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });
  }

  // ---- Nav scroll state + mobile menu ------------------------------------
  function initNav() {
    const nav = document.querySelector('.nav');
    const toTop = document.getElementById('toTop');
    const onScroll = () => {
      if (window.scrollY > 8) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
      if (toTop) toTop.classList.toggle('is-visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) {
      toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const menuBtn = document.querySelector('.nav__menu');
    if (menuBtn) {
      menuBtn.addEventListener('click', () => {
        const open = document.body.classList.toggle('nav-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });

      document.querySelectorAll('.nav__links a').forEach(link => {
        link.addEventListener('click', () => {
          document.body.classList.remove('nav-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // ---- Notify form handler -----------------------------------------------
  function initNotifyForm() {
    const form = document.querySelector('.notify__form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      const action = form.getAttribute('action') || '';
      const isPlaceholder = action.includes('REPLACE_ME') || action.trim() === '';

      if (isPlaceholder) {
        e.preventDefault();
        showSuccess(form);
        return;
      }

      e.preventDefault();
      try {
        const res = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          showSuccess(form);
        } else {
          form.submit();
        }
      } catch (_) {
        form.submit();
      }
    });
  }

  function showSuccess(form) {
    const success = form.querySelector('.notify__success');
    const input   = form.querySelector('input[type="email"]');
    const submit  = form.querySelector('button[type="submit"]');
    if (success) success.hidden = false;
    if (input) { input.value = ''; input.disabled = true; }
    if (submit) submit.disabled = true;
  }

  // ---- News section ------------------------------------------------------
  const newsItems = [
    {
      url: "https://www.mt.co.kr/future/2026/10/19/2026101910043442480",
      publisher: "mt.co.kr",
      date: "2026-10-19",
      title: {
        ko: "10주만에 고객·PoC 확보하고 첫 매출까지…‘스파크클로 1기’ 성과",
        en: "Customers, PoCs and first revenue in 10 weeks: SparkClaw Cohort 1 results"
      },
      image: "assets/news/mt-2026101910043442480.jpg"
    },
    {
      url: "https://view.asiae.co.kr/article/2026081409353073689",
      publisher: "asiae.co.kr",
      date: "2026-08-14",
      title: {
        ko: "스파크랩, AI 창업가 육성 ‘스파크클로’ 부트캠프 진행",
        en: "SparkLabs kicks off the SparkClaw bootcamp for AI-native founders"
      },
      image: "assets/news/asiae-2026081409353073689.jpg"
    },
    {
      url: "https://view.asiae.co.kr/article/2026051214011695683",
      publisher: "asiae.co.kr",
      date: "2026-05-13",
      title: {
        ko: "“1인 창업가에 꽂혔다”…AC 업계, AI 시대 ‘솔로프러너’ 발굴 속도",
        en: "Accelerators race to find ‘solopreneurs’ in the AI era"
      },
      image: "assets/news/asiae-2026051214011695683.jpg"
    },
    {
      url: "https://www.donga.com/news/Economy/article/all/20260507/133881508/2",
      publisher: "donga.com",
      date: "2026-05-08",
      title: {
        ko: "“AI 팀원 이끄는 1인 창업자, 유니콘 기업 만드는 시대 왔다”",
        en: "“Solo founders leading AI teammates can now build unicorns”"
      },
      image: "assets/news/donga-133881508.jpg"
    },
    {
      url: "https://www.donga.com/news/Economy/article/all/20260507/133879312/1",
      publisher: "donga.com",
      date: "2026-05-07",
      title: {
        ko: "AI가 바꾼 창업 지형…노트북 하나로 ‘AI 팀원’ 꾸린다",
        en: "AI reshapes the startup landscape: build an ‘AI team’ with just a laptop"
      },
      image: "assets/news/donga-133879312.jpg"
    },
    {
      url: "https://www.mk.co.kr/article/12029383",
      publisher: "mk.co.kr",
      date: "2026-04-28",
      title: {
        ko: "스파크랩, 1인 AI 네이티브 창업 지원 프로그램 ‘스파크클로’ 론칭",
        en: "SparkLabs launches ‘SparkClaw,’ an accelerator for solo AI-native founders"
      },
      image: "assets/news/mk-12029383.jpg"
    }
  ];

  let newsRenderData = null;

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function formatNewsDate(input, lang) {
    if (!input) return "";
    const d = new Date(input);
    if (isNaN(d.getTime()) || d.getFullYear() < 2000) return "";
    if (lang === "en") {
      return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    }
    return d.getFullYear() + "." +
           String(d.getMonth() + 1).padStart(2, "0") + "." +
           String(d.getDate()).padStart(2, "0");
  }

  function publisherLabel(slug, lang) {
    const data = dict[lang] || dict.ko;
    const map = (data.news && data.news.publishers) || {};
    return map[slug] || map["default"] || slug;
  }

  function pickNewsTitle(item, lang) {
    if (item.title) {
      if (typeof item.title === "string") return item.title;
      return item.title[lang] || item.title.ko || item.title.en || item.url;
    }
    return item.url;
  }

  function renderNews(lang) {
    const grid = document.getElementById("newsGrid");
    if (!grid || !newsRenderData) return;
    const data = dict[lang] || dict.ko;
    const ctaText = (data.news && data.news.cta) || "Read article →";

    grid.innerHTML = newsRenderData.map(entry => {
      const { item } = entry;
      const title  = pickNewsTitle(item, lang);
      const image  = item.image || "";
      const dateStr = formatNewsDate(item.date, lang);
      const publisher = publisherLabel(item.publisher, lang);
      const initial = publisher ? publisher.charAt(0) : "·";

      const mediaHTML = image
        ? `<div class="news-card__media">
             <img class="news-card__img" src="${escapeHtml(image)}" alt="" loading="lazy" />
           </div>`
        : `<div class="news-card__media news-card__media--fallback">
             <span>${escapeHtml(initial)}</span>
           </div>`;

      return `
        <li class="news-card">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener"
             class="news-card__link" aria-label="${escapeHtml(title)}">
            ${mediaHTML}
            <div class="news-card__body">
              <div class="news-card__meta">
                <span class="news-card__publisher">${escapeHtml(publisher)}</span>
                ${dateStr ? `<span class="news-card__meta-sep" aria-hidden="true"></span>
                             <span class="news-card__date">${escapeHtml(dateStr)}</span>` : ""}
              </div>
              <h3 class="news-card__title">${escapeHtml(title)}</h3>
              <span class="news-card__cta">${escapeHtml(ctaText)}</span>
            </div>
          </a>
        </li>`;
    }).join("");
  }

  function initNews() {
    const grid = document.getElementById("newsGrid");
    if (!grid) return;
    newsRenderData = newsItems
      .slice()
      .sort((a, b) => {
        const ta = new Date(a.date).getTime() || 0;
        const tb = new Date(b.date).getTime() || 0;
        return tb - ta;
      })
      .map(item => ({ item }));
    renderNews(document.documentElement.lang || "ko");
  }

  // ---- Insights section --------------------------------------------------
  // Long-form pieces by Jimmy Kim. To add: append to insightsItems.
  // If `image` is omitted, falls back to a gradient cover with topic tag.
  const insightsItems = [
    {
      url: "/sparkclaw-insight-8-month-rule",
      date: "2026-11-02",
      author: { ko: "김호민 (Jimmy Kim)", en: "Jimmy Kim" },
      topic: { ko: "#프리시드", en: "#Pre-seed" },
      title: {
        ko: "8개월 룰과 겨울나기 — 지금 창업자가 해야 할 계산",
        en: "The 8-month rule — the math pre-seed founders should do now"
      },
      image: "assets/Insights/8-month-rule.jpg"
    },
    {
      url: "/sparkclaw-insight-quantum-round",
      date: "2026-11-02",
      author: { ko: "김호민 (Jimmy Kim)", en: "Jimmy Kim" },
      topic: { ko: "#시리즈A", en: "#Series A" },
      title: {
        ko: "Quantum Round — 아무도 안 가르쳐주는 비선형 펀딩",
        en: "Quantum Round — the non-linear funding nobody teaches"
      },
      image: "assets/Insights/quantum-round.jpg"
    },
    {
      url: "/sparkclaw-insight-korea-builders",
      date: "2026-06-27",
      author: { ko: "김호민 (Jimmy Kim)", en: "Jimmy Kim" },
      topic: { ko: "#VerticalAI", en: "#Vertical AI" },
      title: {
        ko: "한국이 AI 시대에 늦은 게 아닙니다 — 우리는 늘 Builder였습니다",
        en: "Korea isn't late to the AI era — we've always been builders"
      },
      image: "assets/Insights/korea-builders.jpg"
    },
    {
      url: "/sparkclaw-insight-vibe-coding-security",
      date: "2026-07-07",
      author: { ko: "김호민 (Jimmy Kim)", en: "Jimmy Kim" },
      topic: { ko: "#바이브코딩", en: "#Vibe Coding" },
      title: {
        ko: "AI가 대신 코드를 짜준다. 그런데 책임까지 져줄까?",
        en: "AI writes your code. But will it take responsibility?"
      },
      image: "assets/Insights/vibe-coding-security.jpg"
    },
    {
      url: "/sparkclaw-insight-ai-agent-teammate",
      date: "2026-05-10",
      author: { ko: "김호민 (Jimmy Kim)", en: "Jimmy Kim" },
      topic: { ko: "#AI에이전트", en: "#AI Agent" },
      title: {
        ko: "AI Agent를 팀원으로 쓴다는 것의 진짜 의미",
        en: "What it really means to bring on AI agents as teammates"
      },
      image: "assets/Insights/ai-agent-teammate.jpg"
    },
    {
      url: "/sparkclaw-insight-ai-founder",
      date: "2026-04-25",
      author: { ko: "김호민 (Jimmy Kim)", en: "Jimmy Kim" },
      topic: { ko: "#창업본질", en: "#Founder WHY" },
      title: {
        ko: "AI가 팀원인 시대, 그래도 변하지 않는 것",
        en: "In the era of AI teammates, what doesn't change"
      },
      image: "assets/Insights/ai-founder.jpg"
    }
  ];

  function renderInsights(lang) {
    const grid = document.getElementById("insightsGrid");
    if (!grid) return;
    const data = dict[lang] || dict.ko;
    const stampText = (data.insights && data.insights.stamp) || "SparkClaw Insights";

    const sorted = insightsItems.slice().sort((a, b) => {
      const ta = new Date(a.date).getTime() || 0;
      const tb = new Date(b.date).getTime() || 0;
      return tb - ta;
    });

    grid.innerHTML = sorted.map(item => {
      const title  = (item.title  && (item.title[lang]  || item.title.ko))  || "";
      const topic  = (item.topic  && (item.topic[lang]  || item.topic.ko))  || "";
      const author = (item.author && (item.author[lang] || item.author.ko)) || "";
      const dateStr = formatNewsDate(item.date, lang);

      const coverHTML = item.image
        ? `<div class="insight-card__cover insight-card__cover--image">
             <img class="insight-card__img" src="${escapeHtml(item.image)}" alt="" loading="lazy" />
           </div>`
        : `<div class="insight-card__cover">
             <span class="insight-card__cover-avatar">JK</span>
             <span class="insight-card__cover-stamp">${escapeHtml(stampText)}</span>
             <span class="insight-card__cover-topic">${escapeHtml(topic)}</span>
           </div>`;

      return `
        <li class="insight-card">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener"
             class="insight-card__link" aria-label="${escapeHtml(title)}">
            ${coverHTML}
            <div class="insight-card__body">
              <div class="insight-card__meta">
                <span class="insight-card__author">${escapeHtml(author)}</span>
                ${dateStr ? `<span class="insight-card__meta-sep" aria-hidden="true"></span>
                             <span class="insight-card__date">${escapeHtml(dateStr)}</span>` : ""}
              </div>
              <h3 class="insight-card__title">${escapeHtml(title)}</h3>
            </div>
          </a>
        </li>`;
    }).join("");
  }

  function initInsights() {
    renderInsights(document.documentElement.lang || "ko");
  }

  // ---- Reveal on scroll ----------------------------------------------------
  // Adds .reveal via JS (not in markup) so content stays visible without JS.
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const singles = document.querySelectorAll(
      '.section__head, .philosophy__quote, .philosophy__body, .apply__card, ' +
      '.about__grid, .faq__list, .benefits__more, .benefits__partner, .process__note'
    );
    const staggered = document.querySelectorAll(
      '.benefits__grid, .process__steps, .news__grid, .insights__grid, .timeline__steps'
    );

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.02 });

    singles.forEach(el => { el.classList.add('reveal'); io.observe(el); });
    staggered.forEach(el => { el.classList.add('reveal', 'reveal--stagger'); io.observe(el); });
  }

  // ---- Year stamp --------------------------------------------------------
  function stampYear() {
    const year = new Date().getFullYear();
    document.querySelectorAll('[data-year]').forEach(el => { el.textContent = year; });
  }

  // ---- Boot --------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initLangToggle();
    initFaq();
    initNav();
    initNotifyForm();
    stampYear();
    initNews();
    initInsights();
    initReveal();
  });
})();
