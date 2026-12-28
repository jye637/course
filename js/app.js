/* ==========================================================================
   蔡文國小資訊教育網｜結構化資料與互動腳本
   對齊知識庫規範：零 Emoji、安全跳脫輸出、原生 Vanilla JS
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- 內聯 SVG 圖示工廠 ---------- */

  const ICONS = {
    palette:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>',
    gamepad:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="2"></rect></svg>',
    map:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>',
    pen:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>',
    code:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    chip:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path></svg>',
    film:
      '<svg class="icon-svg icon-svg--lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>',
    tablet:
      '<svg class="icon-svg icon-svg--xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>',
    link:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
    external:
      '<svg class="icon-svg ext-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
    copy:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
    user:
      '<svg class="icon-svg icon-svg--xl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    mail:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
    video:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>',
    classroom:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
    book:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>',
    puzzle:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"></path></svg>',
    search:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    check:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    info:
      '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
  };

  /* ---------- 集中式結構化資料 ---------- */

  const SITE_DATA = {
    quickWebsites: [
      {
        label: "Gmail",
        category: "Google 工具",
        badgeTone: "navy",
        domain: "mail.google.com",
        href: "https://mail.google.com/",
        icon: "mail",
        description: "校園信箱與師生訊息通知。",
        keywords: "gmail mail 信箱 郵件 google"
      },
      {
        label: "Google Meet",
        category: "視訊教學",
        badgeTone: "jade",
        domain: "meet.google.com",
        href: "https://meet.google.com/",
        icon: "video",
        description: "線上同步課堂與會議入口。",
        keywords: "meet 視訊 會議 線上 google"
      },
      {
        label: "Google Classroom",
        category: "課堂平台",
        badgeTone: "navy",
        domain: "classroom.google.com",
        href: "https://classroom.google.com/",
        icon: "classroom",
        description: "作業繳交、教材發放與公告。",
        keywords: "classroom 教室 作業 課堂 google"
      },
      {
        label: "喜閱網",
        category: "閱讀學習",
        badgeTone: "brass",
        domain: "reading.kh.edu.tw",
        href: "https://reading.kh.edu.tw/",
        icon: "book",
        description: "高雄市閱讀認證與測驗平台。",
        keywords: "喜閱網 閱讀 認證 高雄市 reading"
      },
      {
        label: "E-game",
        category: "闖關學習",
        badgeTone: "plum",
        domain: "www.egame.kh.edu.tw",
        href: "https://www.egame.kh.edu.tw/",
        icon: "puzzle",
        description: "資訊科技與各科數位闖關遊戲。",
        keywords: "egame e-game 遊戲 闖關 資訊"
      },
      {
        label: "Google 搜尋",
        category: "資料檢索",
        badgeTone: "vermilion",
        domain: "www.google.com",
        href: "https://www.google.com/",
        icon: "search",
        description: "關鍵字查詢網頁、圖片與影片。",
        keywords: "google 搜尋 search 關鍵字 查詢"
      }
    ],

    grades: {
      "3": {
        code: "GRADE 03",
        gradeLabel: "三年級",
        tone: "navy",
        modalTitle: "三年級：創意貼圖秀與網路小玩咖",
        toolsSummary: "小畫家、喜閱網、E-game、Google 搜尋",
        semesters: [
          {
            tone: "navy",
            icon: "palette",
            title: "上學期：創意貼圖秀",
            shortNote: "滑鼠操作、正確開關機、小畫家擬人化貼圖製作",
            paragraphs: [
              { label: "重點學習項目：", text: "滑鼠使用、正確開關機、小畫家基本工具操作，進行擬人化雞蛋與番茄貼圖製作。" },
              { label: "適合網路教材：", text: "電腦繪圖教學影片與各類繪圖網站。" }
            ],
            links: []
          },
          {
            tone: "plum",
            icon: "gamepad",
            title: "下學期：網路小玩咖",
            shortNote: "喜閱網、E-game 與 Google 關鍵字搜尋練習",
            paragraphs: [
              { label: "學習資源：", text: "喜閱網、E-game、Google 搜尋引擎，練習關鍵字搜尋網頁、圖片與影片。" }
            ],
            links: [
              { href: "https://mail.google.com/", icon: "mail", label: "Gmail" },
              { href: "https://meet.google.com/", icon: "video", label: "Google Meet" },
              { href: "https://classroom.google.com/", icon: "classroom", label: "Google Classroom" },
              { href: "https://reading.kh.edu.tw/", icon: "book", label: "喜閱網" },
              { href: "https://www.egame.kh.edu.tw/", icon: "puzzle", label: "E-game" },
              { href: "https://www.google.com/", icon: "search", label: "Google 搜尋" }
            ]
          }
        ]
      },
      "4": {
        code: "GRADE 04",
        gradeLabel: "四年級",
        tone: "jade",
        modalTitle: "四年級：i 路竹 e 遊趣與藝起玩科技",
        toolsSummary: "Word、Google Map、Canva、InkScape",
        coursePortal: {
          label: "四年級資訊課程網站",
          href: "https://jye637.synology.me/yu-chieh/it-courses/grade4/",
          domain: "jye637.synology.me/yu-chieh/it-courses/grade4/",
          description: "完整單元教材、課堂操作指引與學習資源。"
        },
        semesters: [
          {
            tone: "jade",
            icon: "map",
            title: "上學期：i 路竹 e 遊趣",
            shortNote: "Word 旅遊行程規畫表、圖片插入與版面編排",
            paragraphs: [
              { label: "應用軟體：", text: "Word，製作旅遊行程規畫表、插入圖片與版面編排。" }
            ],
            links: [
              { href: "https://www.google.com.tw/maps", icon: "map", label: "Google Map" },
              { href: "https://www.google.com/", icon: "search", label: "Google 資料搜尋" }
            ]
          },
          {
            tone: "navy",
            icon: "pen",
            title: "下學期：藝起玩科技",
            shortNote: "InkScape 手稿數位化與 LOGO 設計",
            paragraphs: [
              { label: "進階軟體：", text: "InkScape，進行手稿數位化與 LOGO 設計。" }
            ],
            links: [
              { href: "https://www.canva.com/", icon: "palette", label: "Canva" },
              { href: "https://classroom.google.com/", icon: "classroom", label: "Google Classroom" },
              { href: "https://inkscape.org/zh-hant/", icon: "pen", label: "InkScape" }
            ]
          }
        ]
      },
      "5": {
        code: "GRADE 05",
        gradeLabel: "五年級",
        tone: "brass",
        modalTitle: "五年級：用 Scratch i 路竹與 I 遊戲",
        toolsSummary: "Scratch、動畫腳本、互動遊戲設計",
        semesters: [
          {
            tone: "brass",
            icon: "code",
            title: "上學期：用 Scratch i 路竹",
            shortNote: "積木式程式編輯、序列與平行處理在地特色動畫",
            paragraphs: [
              { label: "編程工具：", text: "Scratch，學習積木式程式編輯、序列與平行處理概念，完成在地特色動畫設計。" }
            ],
            links: [
              { href: "https://www.google.com.tw/imghp", icon: "search", label: "Google 圖片搜尋" },
              { href: "https://www.youtube.com/", icon: "video", label: "YouTube 動畫腳本觀摩" }
            ]
          },
          {
            tone: "vermilion",
            icon: "gamepad",
            title: "下學期：用 Scratch I 遊戲",
            shortNote: "走迷宮、打地鼠與射擊遊戲創作",
            paragraphs: [
              { label: "核心應用：", text: "使用 Scratch 創作走迷宮、打地鼠與射擊遊戲。" },
              { label: "適合網路教材：", text: "網路搜尋路竹四寶媒材。" }
            ],
            links: [
              { href: "https://scratch.mit.edu/", icon: "code", label: "Scratch 官方網站" }
            ]
          }
        ]
      },
      "6": {
        code: "GRADE 06",
        gradeLabel: "六年級",
        tone: "vermilion",
        modalTitle: "六年級：智慧農場與影片魔術師",
        toolsSummary: "MakeCode、micro:bit、威力導演、Canva",
        coursePortal: {
          label: "六年級資訊課程網站",
          href: "https://jye637.synology.me/yu-chieh/it-courses/grade6/",
          domain: "jye637.synology.me/yu-chieh/it-courses/grade6/",
          description: "完整單元教材、課堂操作指引與學習資源。"
        },
        semesters: [
          {
            tone: "vermilion",
            icon: "chip",
            title: "上學期：智慧農場創意應用",
            shortNote: "微控制器與感測器自動灑水或餵食系統",
            paragraphs: [
              { label: "核心技術：", text: "利用微控制器與感測器進行智慧農場自動灑水或餵食系統製作。" },
              { label: "教材：", text: "教學影片與自編教材網站。" }
            ],
            links: [
              { href: "https://makecode.microbit.org/", icon: "code", label: "MakeCode" },
              { href: "https://microbit.org/", icon: "chip", label: "micro:bit 官方網站" }
            ]
          },
          {
            tone: "plum",
            icon: "film",
            title: "下學期：智慧小車與影片魔術師",
            shortNote: "MakeCode 自動循跡小車與影片剪輯創作",
            paragraphs: [
              { label: "應用工具：", text: "MakeCode 智慧小車自動循跡控制程式，以及影片剪輯與創作工具。" }
            ],
            links: [
              {
                href: "https://tw.cyberlink.com/products/powerdirector-video-editing-software/overview_zh_TW.html",
                icon: "film",
                label: "威力導演"
              },
              { href: "https://www.canva.com/", icon: "palette", label: "Canva" },
              { href: "https://www.youtube.com/", icon: "video", label: "YouTube 影片與剪輯技巧" }
            ]
          }
        ]
      }
    },

    teachers: [
      { name: "王昭欽 老師", role: "資訊教育教師" },
      { name: "王鴻原 老師", role: "資訊教育教師" },
      { name: "徐盛旺 老師", role: "資訊教育教師" },
      { name: "鐘晨豪 老師", role: "資訊教育教師" },
      {
        name: "楊煜傑 老師",
        role: "資訊教育教師",
        photo: "https://class.kh.edu.tw/sites/28380/album_file/1/IMG_20251121_083417.JPG_compressed_.JPEG",
        website: "http://120.116.71.1/yu-chieh/index.html"
      }
    ],

    ipad: {
      title: "iPad 使用",
      heading: "iPad 相關教學資源整理中",
      description: "之後可以在這裡放入課堂常用 App、借用規範、操作影片與學生作品連結。"
    }
  };

  /* ---------- 安全跳脫與輔助函式 ---------- */

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toneToBadgeClass(tone) {
    const map = {
      navy: "badge--navy",
      jade: "badge--jade",
      brass: "badge--brass",
      vermilion: "badge--vermilion",
      plum: "badge--plum"
    };
    return map[tone] || "badge--navy";
  }

  function toneToTileClass(tone) {
    const map = {
      navy: "icon-tile--navy",
      jade: "icon-tile--jade",
      brass: "icon-tile--brass",
      vermilion: "icon-tile--vermilion",
      plum: "icon-tile--plum"
    };
    return map[tone] || "icon-tile--navy";
  }

  function toneToSemesterClass(tone) {
    const map = {
      navy: "",
      jade: "semester-card--jade",
      brass: "semester-card--brass",
      vermilion: "semester-card--vermilion",
      plum: "semester-card--plum"
    };
    return map[tone] || "";
  }

  /* ---------- Toast 通知 ---------- */

  const toastStack = document.getElementById("toast-stack");

  function showToast(message, variant) {
    if (!toastStack) return;
    const toast = document.createElement("div");
    let variantClass = "";
    if (variant === "success") variantClass = " toast--success";
    if (variant === "warn") variantClass = " toast--warn";

    toast.className = "toast" + variantClass;
    toast.setAttribute("role", "status");
    const iconSvg = variant === "success" ? ICONS.check : ICONS.info;
    toast.innerHTML = iconSvg + "<span>" + escapeHtml(message) + "</span>";
    toastStack.appendChild(toast);

    window.setTimeout(function () {
      toast.classList.add("is-leaving");
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, 2800);
  }

  /* ---------- 複製網址（含降級相容） ---------- */

  function copyTextToClipboard(text, label) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast("已複製「" + label + "」網址至剪貼簿。", "success");
        })
        .catch(function () {
          legacyCopy(text, label);
        });
      return;
    }
    legacyCopy(text, label);
  }

  function legacyCopy(text, label) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      const ok = document.execCommand("copy");
      if (ok) {
        showToast("已複製「" + label + "」網址至剪貼簿。", "success");
      } else {
        showToast("無法自動複製，請手動複製網址。", "warn");
      }
    } catch (_err) {
      showToast("無法自動複製，請手動複製網址。", "warn");
    } finally {
      document.body.removeChild(textarea);
    }
  }

  /* ---------- 渲染全校課程總表 ---------- */

  function renderCurriculumTable() {
    const tbody = document.getElementById("curriculum-table-body");
    if (!tbody) return;

    const order = ["3", "4", "5", "6"];
    tbody.innerHTML = order
      .map(function (gradeKey) {
        const g = SITE_DATA.grades[gradeKey];
        const first = g.semesters[0];
        const second = g.semesters[1];
        const portal = g.coursePortal;
        const printUrlHtml = portal
          ? '<span class="print-only-url">' + escapeHtml(portal.href) + "</span>"
          : "";
        const portalActionHtml = portal
          ? '<a href="' +
            escapeHtml(portal.href) +
            '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn--sm"><span>課程網站</span>' +
            ICONS.external +
            "</a>"
          : "";
        return (
          "<tr>" +
          '<td class="table-grade-cell">' +
          '<span class="table-grade-name">' + escapeHtml(g.gradeLabel) + "</span>" +
          '<span class="table-grade-code">' + escapeHtml(g.code) + "</span>" +
          printUrlHtml +
          "</td>" +
          "<td>" +
          '<span class="table-topic-title">' + escapeHtml(first.title.replace(/^上學期：/, "")) + "</span>" +
          '<span class="table-topic-note">' + escapeHtml(first.shortNote) + "</span>" +
          "</td>" +
          "<td>" +
          '<span class="table-topic-title">' + escapeHtml(second.title.replace(/^下學期：/, "")) + "</span>" +
          '<span class="table-topic-note">' + escapeHtml(second.shortNote) + "</span>" +
          "</td>" +
          "<td>" + escapeHtml(g.toolsSummary) + "</td>" +
          '<td class="no-print">' +
          '<div class="table-actions">' +
          '<button type="button" class="btn btn-secondary btn--sm" data-modal-key="' + escapeHtml(gradeKey) + '">查看教材</button>' +
          portalActionHtml +
          "</div>" +
          "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  /* ---------- 課堂常用網站快選與即時篩選 ---------- */

  function renderQuickWebsites(query) {
    const grid = document.getElementById("website-quick-grid");
    const countBadge = document.getElementById("website-count-badge");
    if (!grid) return;

    const normalized = String(query || "").trim().toLowerCase();
    const filtered = SITE_DATA.quickWebsites.filter(function (site) {
      if (!normalized) return true;
      const haystack = (
        site.label + " " +
        site.category + " " +
        site.domain + " " +
        site.description + " " +
        site.keywords
      ).toLowerCase();
      return haystack.indexOf(normalized) !== -1;
    });

    if (countBadge) {
      countBadge.textContent = filtered.length + " 項平台";
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">找不到符合「' +
        escapeHtml(query) +
        "」的網站平台，請嘗試其他關鍵字。</div>";
      return;
    }

    grid.innerHTML = filtered
      .map(function (site) {
        const iconMarkup = ICONS[site.icon] || ICONS.link;
        return (
          '<article class="site-card">' +
          '<div class="site-card-top">' +
          '<span class="site-card-name">' + iconMarkup + "<span>" + escapeHtml(site.label) + "</span></span>" +
          '<span class="badge ' + toneToBadgeClass(site.badgeTone) + '">' + escapeHtml(site.category) + "</span>" +
          "</div>" +
          '<span class="site-card-domain">' + escapeHtml(site.domain) + "</span>" +
          '<p class="site-card-desc">' + escapeHtml(site.description) + "</p>" +
          '<div class="site-card-actions no-print">' +
          '<a href="' + escapeHtml(site.href) + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn--sm">' +
          "<span>前往</span>" + ICONS.external +
          "</a>" +
          '<button type="button" class="btn btn-secondary btn--sm" data-copy-url="' + escapeHtml(site.href) + '" data-copy-label="' + escapeHtml(site.label) + '">' +
          ICONS.copy + "<span>複製網址</span>" +
          "</button>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- Modal 內容模板與無障礙管理 ---------- */

  function renderModalLinks(links) {
    if (!links || links.length === 0) return "";
    return (
      '<div class="modal-links-grid">' +
      links
        .map(function (item) {
          const iconMarkup = ICONS[item.icon] || ICONS.link;
          return (
            '<a href="' + escapeHtml(item.href) + '" target="_blank" rel="noopener noreferrer" class="modal-link-card">' +
            iconMarkup +
            "<span>" + escapeHtml(item.label) + "</span>" +
            ICONS.external +
            "</a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function buildModalPayload(key) {
    if (Object.prototype.hasOwnProperty.call(SITE_DATA.grades, key)) {
      const grade = SITE_DATA.grades[key];
      const portal = grade.coursePortal;
      const portalBannerHtml = portal
        ? '<section class="course-portal-banner ' +
          toneToSemesterClass(grade.tone) +
          '">' +
          '<div class="course-portal-info">' +
          '<span class="badge badge--navy">專屬課程網站</span>' +
          '<h4 class="course-portal-title">' + escapeHtml(portal.label) + "</h4>" +
          '<p class="course-portal-desc">' + escapeHtml(portal.description) + "</p>" +
          '<span class="course-portal-domain">' + escapeHtml(portal.domain) + "</span>" +
          "</div>" +
          '<div class="course-portal-actions">' +
          '<a href="' +
          escapeHtml(portal.href) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn--sm">' +
          "<span>前往課程網站</span>" +
          ICONS.external +
          "</a>" +
          '<button type="button" class="btn btn-secondary btn--sm" data-copy-url="' +
          escapeHtml(portal.href) +
          '" data-copy-label="' +
          escapeHtml(portal.label) +
          '">' +
          ICONS.copy +
          "<span>複製網址</span>" +
          "</button>" +
          "</div>" +
          "</section>"
        : "";
      const html =
        '<div class="semester-stack">' +
        portalBannerHtml +
        grade.semesters
          .map(function (sem) {
            const paragraphsHtml = sem.paragraphs
              .map(function (p) {
                return "<p><strong>" + escapeHtml(p.label) + "</strong>" + escapeHtml(p.text) + "</p>";
              })
              .join("");

            return (
              '<section class="semester-card ' + toneToSemesterClass(sem.tone) + '">' +
              '<div class="semester-head">' +
              '<span class="icon-tile ' + toneToTileClass(sem.tone) + '">' + (ICONS[sem.icon] || ICONS.info) + "</span>" +
              '<div style="min-width: 0; flex: 1;">' +
              '<h4 class="semester-title">' + escapeHtml(sem.title) + "</h4>" +
              '<div class="semester-desc">' + paragraphsHtml + "</div>" +
              "</div>" +
              "</div>" +
              renderModalLinks(sem.links) +
              "</section>"
            );
          })
          .join("") +
        "</div>";

      return { title: grade.modalTitle, html: html };
    }

    if (key === "websites") {
      const html =
        '<div class="modal-links-grid" style="margin-top: 0; padding-top: 0; border-top: 0;">' +
        SITE_DATA.quickWebsites
          .map(function (site) {
            return (
              '<a href="' + escapeHtml(site.href) + '" target="_blank" rel="noopener noreferrer" class="modal-link-card">' +
              (ICONS[site.icon] || ICONS.link) +
              "<span>" + escapeHtml(site.label) + "</span>" +
              ICONS.external +
              "</a>"
            );
          })
          .join("") +
        "</div>";
      return { title: "常用網站", html: html };
    }

    if (key === "ipad") {
      const html =
        '<div class="modal-notice-box">' +
        '<span class="icon-tile icon-tile--brass">' + ICONS.tablet + "</span>" +
        "<h4>" + escapeHtml(SITE_DATA.ipad.heading) + "</h4>" +
        "<p>" + escapeHtml(SITE_DATA.ipad.description) + "</p>" +
        "</div>";
      return { title: SITE_DATA.ipad.title, html: html };
    }

    if (key === "teachers") {
      const html =
        '<div class="modal-teachers-grid">' +
        SITE_DATA.teachers
          .map(function (teacher) {
            const avatar = teacher.photo
              ? '<span class="teacher-avatar teacher-avatar--photo"><img src="' +
                escapeHtml(teacher.photo) +
                '" alt="' +
                escapeHtml(teacher.name.replace(/\s+/g, "")) +
                '" /></span>'
              : '<span class="teacher-avatar" aria-hidden="true">' + ICONS.user + "</span>";

            if (teacher.website) {
              return (
                '<a href="' + escapeHtml(teacher.website) + '" target="_blank" rel="noopener noreferrer" class="modal-teacher-card modal-teacher-card--link">' +
                avatar +
                '<h4 class="teacher-name">' + escapeHtml(teacher.name) + "</h4>" +
                '<span class="teacher-role">' + escapeHtml(teacher.role) + "</span>" +
                '<span class="teacher-link-hint"><span>前往個人網站</span>' + ICONS.external + "</span>" +
                "</a>"
              );
            }

            return (
              '<article class="modal-teacher-card">' +
              avatar +
              '<h4 class="teacher-name">' + escapeHtml(teacher.name) + "</h4>" +
              '<span class="teacher-role">' + escapeHtml(teacher.role) + "</span>" +
              "</article>"
            );
          })
          .join("") +
        "</div>";
      return { title: "教師介紹", html: html };
    }

    return null;
  }

  const modal = document.getElementById("resource-modal");
  const modalTitleText = document.getElementById("modal-title-text");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalFooterCloseBtn = document.getElementById("modal-footer-close-btn");
  let lastFocusedElement = null;

  function openModal(key, triggerEl) {
    if (!modal || !modalTitleText || !modalBody) return;
    const payload = buildModalPayload(key);
    if (!payload) return;

    lastFocusedElement = triggerEl || document.activeElement;
    modalTitleText.textContent = payload.title;
    modalBody.innerHTML = payload.html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  /* ---------- 課程視圖切換（年級卡片 / 全校課程總表） ---------- */

  function setupCourseViewSwitcher() {
    const cardsBtn = document.getElementById("view-cards-btn");
    const tableBtn = document.getElementById("view-table-btn");
    const cardsView = document.getElementById("courses-cards-view");
    const tableView = document.getElementById("courses-table-view");
    if (!cardsBtn || !tableBtn || !cardsView || !tableView) return;

    function setView(mode) {
      const showTable = mode === "table";
      cardsView.hidden = showTable;
      tableView.hidden = !showTable;
      cardsBtn.classList.toggle("is-active", !showTable);
      cardsBtn.setAttribute("aria-pressed", String(!showTable));
      tableBtn.classList.toggle("is-active", showTable);
      tableBtn.setAttribute("aria-pressed", String(showTable));
    }

    cardsBtn.addEventListener("click", function () {
      setView("cards");
    });

    tableBtn.addEventListener("click", function () {
      setView("table");
    });
  }

  /* ---------- 行動版選單 ---------- */

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.remove("is-open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  function setupMobileMenu() {
    if (!mobileMenuBtn || !mobileMenu) return;
    mobileMenuBtn.addEventListener("click", function () {
      const willOpen = !mobileMenu.classList.contains("is-open");
      mobileMenu.classList.toggle("is-open", willOpen);
      mobileMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });
  }

  /* ---------- 導覽列捲動定位（ScrollSpy） ---------- */

  function setupScrollSpy() {
    const navTabs = Array.prototype.slice.call(document.querySelectorAll(".nav-tab[data-nav-target]"));
    if (navTabs.length === 0 || !("IntersectionObserver" in window)) return;

    const sectionIds = navTabs.map(function (tab) {
      return tab.getAttribute("data-nav-target");
    });

    const sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    function setActiveTab(activeId) {
      navTabs.forEach(function (tab) {
        const isCurrent = tab.getAttribute("data-nav-target") === activeId;
        tab.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          tab.setAttribute("aria-current", "true");
        } else {
          tab.removeAttribute("aria-current");
        }
      });
    }

    const observer = new IntersectionObserver(
      function (entries) {
        const visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });

        if (visible.length > 0) {
          setActiveTab(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.5]
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------- 全域事件委派與初始化 ---------- */

  function init() {
    renderCurriculumTable();
    renderQuickWebsites("");
    setupCourseViewSwitcher();
    setupMobileMenu();
    setupScrollSpy();

    const searchInput = document.getElementById("website-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function (event) {
        renderQuickWebsites(event.target.value);
      });
    }

    const printBtn = document.getElementById("print-page-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    document.addEventListener("click", function (event) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const copyBtn = target.closest("[data-copy-url]");
      if (copyBtn) {
        const url = copyBtn.getAttribute("data-copy-url");
        const label = copyBtn.getAttribute("data-copy-label") || "網站";
        if (url) copyTextToClipboard(url, label);
        return;
      }

      const printTrigger = target.closest("[data-print-trigger]");
      if (printTrigger) {
        closeMobileMenu();
        window.print();
        return;
      }

      const modalTrigger = target.closest("[data-modal-key]");
      if (modalTrigger) {
        const key = modalTrigger.getAttribute("data-modal-key");
        if (modalTrigger.hasAttribute("data-mobile-close")) {
          closeMobileMenu();
        }
        if (key) openModal(key, modalTrigger);
        return;
      }

      const mobileLink = target.closest("[data-mobile-close]");
      if (mobileLink) {
        closeMobileMenu();
      }
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    if (modalFooterCloseBtn) modalFooterCloseBtn.addEventListener("click", closeModal);

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeModal();
        closeMobileMenu();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
