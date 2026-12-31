/* ==========================================================================
   Chapman Kuo (郭家勲) — Interactive Bilingual Museum Application
   ========================================================================== */

(function () {
  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const UI_STRINGS = {
    zh: {
      "nav.practice": "創作脈絡",
      "nav.works": "作品系列",
      "nav.cv": "學術與履歷",
      "nav.recognition": "榮譽證明",
      "nav.inquire": "典藏洽詢",
      "hero.eyebrow": "當代藝術家・藝術創作理論博士・校史館館長",
      "hero.subtitle": "在資本異化、生成式AI運用及批判、神聖結構與超驗感知之間—以人類學、影像美學、後殖民與批判理論構築當代視覺寓言。",
      "hero.cred1Label": "國際美術館評審肯定",
      "hero.cred1Val": "東京 Art Olympia Cécile Debray 評審獎（法國龐畢度中心首席策展人評選）",
      "hero.cred2Label": "學術與機構職務",
      "hero.cred2Val": "國立臺南藝術大學藝術創作理論博士・文藻外語大學校史館館長兼藝文中心主管",
      "hero.cred3Label": "學術論文榮譽",
      "hero.cred3Val": "博士論文獲文化部獎勵・世安美學論文獎得主",
      "hero.cred4Label": "典藏與保存專利",
      "hero.cred4Val": "2026 中華民國新型專利「文物穩定保存裝置」（專利字號：M690592）",
      "hero.ctaWorks": "瀏覽六大創作系列",
      "hero.ctaInquire": "國際典藏與畫廊代理洽詢",
      "ui.inspect2k": "2K 細節檢視",
      "sec.practiceIndex": "PRACTICE & LINEAGE",
      "sec.practiceTitle": "創作脈絡與學術定位",
      "practice.portraitName": "郭家勲 Chapman Kuo",
      "practice.portraitSub": "1976 年生於高雄｜工作與生活於台灣｜文藻外語大學助理教授暨校史館館長",
      "practice.leadQuote": "「在高速鐵路駕駛艙的精準工業速度，與畫布、紙箱前孤獨的哲學凝視之間，郭家勲以極為罕見的生命跨度，為台灣當代藝術建立了一條兼具理論深度與物質張力的獨立系譜。」",
      "practice.p1": "郭家勲（生於 1976 年）是一位橫跨視覺藝術、建築都市研究、文化人類學與藝術理論的學者型藝術家。早年曾任高雄「駁二藝術特區」執行長（2004–2005），參與高雄國際鋼雕與貨櫃藝術節並代表南台灣出席柏林 ResArtis 全球藝術村年會；其後選擇進入台灣高鐵擔任長達十五年的列車駕駛（2007–2022），同時於國立臺南藝術大學攻讀並取得藝術創作理論博士學位（2021）。",
      "practice.p2": "這段介於「高強度現代工業體系」與「深度人文批判研究」的雙重實踐，賦予其創作無可替代的真實感與思想密度。從剖析殖民資本與 AI 影像異化的青花水彩與錄像（《煉金術》系列）、拆解回收紙箱上的文藝復興式解剖素描（《資本論》與《祭壇畫》系列）、虛構田野調查與出土文物裝置（《索多瑪民族誌》系列），到直觀超驗與生態寓言繪畫（《超越經驗》與《巴別塔》系列），郭家勲始終圍繞著「資本異化」、「神聖結構」與「超驗感知」三大核心命題展開長期且系統性的創作研究。",
      "practice.p3": "其作品於 2015 年獲法國龐畢度藝術中心現代館首席策展人 Cécile Debray 親自評選頒授東京 Art Olympia 評審獎；學術論述先後榮獲世安美學論文獎及文化部博士論文獎勵，並於 2026 年取得「文物穩定保存裝置」新型專利。學術理論、策展、館長實務與獨特創作語言的多重匯流，使郭家勲成為具備長期收藏價值的亞洲當代藝術家。",
      "pillar.1Title": "理論與創作雙軌並進",
      "pillar.1Desc": "南藝大藝術創作理論博士論文獲文化部獎勵，並獲世安美學論文獎；每一系列創作皆對應嚴謹的人類學、藝術社會學與超驗美學論述，具備高度美術館策展可讀性。",
      "pillar.2Title": "國際頂尖策展人肯定",
      "pillar.2Desc": "獲巴黎龐畢度中心首席策展人 Cécile Debray 於東京 Art Olympia 親選評審獎，並曾於北京中央美術學院、東京、台北華山與高雄駁二等重要場域展出。",
      "pillar.3Title": "無可複製的生命與媒材語彙",
      "pillar.3Desc": "融合都市建築碩士訓練、駁二藝術特區執行長與十五年高鐵駕駛歷練，將工業物流紙箱、碳精筆、陶土與壓克力轉化為深具時代辨識度的當代寓言。",
      "pillar.4Title": "典藏級保存與機構領導力",
      "pillar.4Desc": "現任大學校史館館長暨藝文中心主管，主持多項教育部 AI／VR 策展研究計畫，並持有 2026 年「文物穩定保存裝置」專利（M690592），為藏家提供最高規格典藏保障。",
      "sec.worksIndex": "CATALOGUE RAISONNÉ",
      "sec.worksTitle": "分類作品總覽",
      "sec.worksNote": "點擊任一作品即可進入高解析度美術館檢視室，支援 2× 細節放大與直接洽詢。",
      "sec.cvIndex": "CURRICULUM VITAE & SCHOLARSHIP",
      "sec.cvTitle": "學術地位與完整履歷",
      "cv.printBtn": "列印／另存美術館履歷 PDF",
      "cv.tabOverview": "學經歷與專利",
      "cv.tabExhibitions": "展覽與獲獎",
      "cv.tabScholarship": "論文、期刊與藝評",
      "cv.tabProjects": "計畫、策展與認證",
      "sec.recIndex": "INSTITUTIONAL VALIDATION",
      "sec.recTitle": "國際評審肯定與證明文件",
      "sec.recLead": "可供美術館策展人、國際畫廊與收藏機構查核之得獎與評審紀錄。",
      "sec.inqIndex": "ACQUISITION & REPRESENTATION",
      "sec.inqTitle": "國際典藏、畫廊代理與學術洽詢",
      "inq.intro": "歡迎國際收藏家、美術館典藏委員會、頂級畫廊代理代表及學術策展機構聯繫。工作室提供完整作品清單（Catalogue Raisonné）、高解析度作品細節檔、親簽真跡保證書（Certificate of Authenticity）與國際美術館級防潮裝箱運送服務。",
      "inq.a1Title": "私人與機構購藏",
      "inq.a1Desc": "提供作品現行可購藏狀態、展覽履歷（Provenance）、親簽真跡證書與全球專業藝術物流協調。",
      "inq.a2Title": "畫廊專屬代理與國際博覽會",
      "inq.a2Desc": "開放與海內外具學術視野之畫廊洽談長期專屬代理、個展規劃及 Art Basel / Art Taipei 等博覽會呈現。",
      "inq.a3Title": "美術館展覽、演講與客座策展",
      "inq.a3Desc": "受邀進行當代超驗藝術、人類學創作方法、AI 時代藝術生產與文物保存等主題之學術座談與策展合作。",
      "inq.emailLabel": "電子郵件 Email",
      "inq.phoneLabel": "聯繫電話 Telephone",
      "inq.studioLabel": "工作室與機構 Studio",
      "inq.studioVal": "80793 高雄市三民區民族一路 900 號（台灣）",
      "inq.fType": "洽詢類別",
      "inq.optAcq": "作品典藏與價格洽詢 / Artwork Acquisition",
      "inq.optRep": "畫廊專屬代理與展覽合作 / Gallery Representation",
      "inq.optInst": "美術館展覽、學術演講與策展 / Institutional & Academic",
      "inq.fArtwork": "關注作品或系列（選填）",
      "inq.phArtwork": "例如：CK-AL-01 世界煉金術（可於作品集直接點選帶入）",
      "inq.fName": "您的姓名與稱謂 *",
      "inq.phName": "姓名 / 機構名稱",
      "inq.fEmail": "回覆信箱 *",
      "inq.fMsg": "洽詢內容 *",
      "inq.phMsg": "請簡述您感興趣的作品、展覽檔期或合作構想，我們將於 24–48 小時內回覆。",
      "inq.btnSend": "開啟郵件寄出洽詢",
      "inq.btnCopy": "複製洽詢信內容",
      "footer.sub": "官方藝術家專論與數位作品總錄",
      "footer.top": "返回頂部 ↑",
      "lb.inquire": "洽詢典藏此作",
      "filter.all": "全部作品",
      "work.hover": "高解析檢視",
      "work.hoverVideo": "播放 4K 錄像",
      "work.videoTag": "錄像 VIDEO",
      "pano.cta": "點擊放大全景 →",
      "zoom.in": "2× 放大細節",
      "zoom.out": "還原全圖",
      "copied": "已複製完整洽詢內容，您可直接貼上至 Email、LINE 或通訊軟體傳送至 chapmankuo@gmail.com。",
      "mailOpened": "已為您開啟預設郵件程式；若未自動開啟，請點選「複製洽詢信內容」或直接寄信至 chapmankuo@gmail.com。"
    },
    en: {
      "nav.practice": "Practice",
      "nav.works": "Works",
      "nav.cv": "CV & Scholarship",
      "nav.recognition": "Recognition",
      "nav.inquire": "Inquire",
      "hero.eyebrow": "CONTEMPORARY ARTIST · PH.D. IN ART CREATION & THEORY · UNIVERSITY HISTORY MUSEUM DIRECTOR",
      "hero.subtitle": "Between capitalist alienation, generative AI practice and critique, sacred architecture, and transcendental perception—constructing contemporary visual allegories grounded in anthropology, visual aesthetics, postcolonialism, and critical theory.",
      "hero.cred1Label": "Museum Jury Distinction",
      "hero.cred1Val": "Art Olympia 2015 Cécile Debray Jury Award (Selected by Chief Curator, Centre Pompidou, Paris)",
      "hero.cred2Label": "Academic & Curatorial Roles",
      "hero.cred2Val": "Ph.D. in Art Creation & Theory, TNNUA · Director, Wenzao University History Museum & Arts Center",
      "hero.cred3Label": "Scholarly Distinctions",
      "hero.cred3Val": "Ministry of Culture Doctoral Dissertation Award · S-An Aesthetics Essay Award Laureate",
      "hero.cred4Label": "Conservation Patent",
      "hero.cred4Val": "2026 Taiwan Utility Patent No. M690592 — Artifact Stabilization & Conservation Apparatus",
      "hero.ctaWorks": "Explore Six Curated Series",
      "hero.ctaInquire": "Acquisition & Representation",
      "ui.inspect2k": "Inspect 2K Detail",
      "sec.practiceIndex": "PRACTICE & LINEAGE",
      "sec.practiceTitle": "Artistic Practice & Institutional Standing",
      "practice.portraitName": "Chapman Kuo (郭家勲)",
      "practice.portraitSub": "b. 1976, Kaohsiung · Lives and works in Taiwan · Assistant Professor & University History Museum Director, Wenzao Ursuline University",
      "practice.leadQuote": "“Between the disciplined velocity of a high-speed train cockpit and the solitary contemplation of cardboard, charcoal, and canvas, Chapman Kuo has forged an unmistakable lineage in Taiwanese contemporary art—uniting scholarly rigor with raw material tension.”",
      "practice.p1": "Born in Kaohsiung in 1976, Chapman Kuo is a scholar-artist whose practice bridges visual art, urban architecture, cultural anthropology, and aesthetic theory. Early in his career, he served as Executive Director of The Pier-2 Art Center (2004–2005), organizing major international sculpture and container art festivals and representing southern Taiwan at the ResArtis global residency conference in Berlin. In a remarkable cross-disciplinary turn, he piloted Taiwan High Speed Rail trains for fifteen years (2007–2022) while completing his Ph.D. in Art Creation and Theory at Tainan National University of the Arts (2021).",
      "practice.p2": "This sustained dialogue between high-precision industrial infrastructure and critical humanities infuses his work with rare philosophical gravity. Across six cohesive bodies of work—Delft-blue watercolor and 4K video allegories of colonial capital and algorithmic alienation (Alchemy), monumental charcoal anatomy inscribed onto discarded shipping cartons (Das Kapital, Altarpiece), speculative archaeological field plates and tomb excavations (Ethnography of Sodom), and visceral architectural abstractions (Transcending Experience, Tower of Babel)—Kuo systematically investigates commodity alienation, the archaeology of the sacred, and transcendental perception.",
      "practice.p3": "In 2015, Kuo received the Cécile Debray Jury Award at Art Olympia Tokyo, personally selected by Cécile Debray, Chief Curator at Centre Pompidou, Paris. His critical essays have earned the S-An Aesthetics Essay Award and the Ministry of Culture Doctoral Dissertation Award, while his 2026 Utility Patent (M690592) advances museum-grade artifact conservation. Bringing together academic theory, curatorial and institutional museum practice, and a singular visual language, Kuo's oeuvre establishes enduring collecting value in contemporary Asian art.",
      "pillar.1Title": "Scholarly & Curatorial Rigor",
      "pillar.1Desc": "Ph.D. dissertation honored by Taiwan's Ministry of Culture and recipient of the S-An Aesthetics Award. Every series is anchored in original anthropological, sociological, and aesthetic theory.",
      "pillar.2Title": "International Curatorial Recognition",
      "pillar.2Desc": "Laureate of the Cécile Debray Jury Award (Centre Pompidou curator) at Art Olympia Tokyo, with exhibitions at Central Academy of Fine Arts (Beijing), Tokyo, Taipei, and Kaohsiung.",
      "pillar.3Title": "Singular Material & Biographical Arc",
      "pillar.3Desc": "Synthesizing M.S. architectural training, Pier-2 Art Center leadership, and 15 years piloting 300 km/h high-speed trains into corrugated cardboard, charcoal, clay, and acrylic allegories.",
      "pillar.4Title": "Museum Stewardship & Patent M690592",
      "pillar.4Desc": "Director of Wenzao University History Museum & Arts Center, MOE AI/VR curatorial grant PI, and holder of a 2026 artifact conservation patent—ensuring institutional provenance and care.",
      "sec.worksIndex": "CATALOGUE RAISONNÉ",
      "sec.worksTitle": "Selected Works by Series",
      "sec.worksNote": "Select any work to enter the high-resolution viewing room with 2× surface zoom and direct acquisition inquiry.",
      "sec.cvIndex": "CURRICULUM VITAE & SCHOLARSHIP",
      "sec.cvTitle": "Academic Dossier & Biography",
      "cv.printBtn": "Print / Save Museum CV (PDF)",
      "cv.tabOverview": "Biography & Patent",
      "cv.tabExhibitions": "Exhibitions & Awards",
      "cv.tabScholarship": "Publications & Essays",
      "cv.tabProjects": "Grants & Leadership",
      "sec.recIndex": "INSTITUTIONAL VALIDATION",
      "sec.recTitle": "Honors & Archival Documentation",
      "sec.recLead": "Verifiable award distinctions and international curatorial jury records for museums, galleries, and collectors.",
      "sec.inqIndex": "ACQUISITION & REPRESENTATION",
      "sec.inqTitle": "Collector Inquiries & Gallery Representation",
      "inq.intro": "We welcome inquiries from international private collectors, museum acquisition committees, leading galleries exploring exclusive representation, and academic institutions. Complete high-resolution dossiers, signed Certificates of Authenticity, and museum-grade international fine art crating from Taiwan are available upon request.",
      "inq.a1Title": "Private & Institutional Acquisitions",
      "inq.a1Desc": "Current availability, complete provenance documentation, signed Certificates of Authenticity, and white-glove international fine art logistics.",
      "inq.a2Title": "Exclusive Gallery Representation & Art Fairs",
      "inq.a2Desc": "Open to long-term representation partnerships, solo exhibitions, and international art fair presentations (Art Basel, Frieze, Art Taipei).",
      "inq.a3Title": "Museum Exhibitions, Lectures & Curating",
      "inq.a3Desc": "Available for institutional group/solo shows, guest lectures on contemporary transcendental art, ethnographic methods, and AI-era curation.",
      "inq.emailLabel": "Direct Email",
      "inq.phoneLabel": "Telephone",
      "inq.studioLabel": "Studio & Institution",
      "inq.studioVal": "No. 900, Minzu 1st Rd., Sanmin Dist., Kaohsiung 80793, Taiwan",
      "inq.fType": "Inquiry Category",
      "inq.optAcq": "Artwork Acquisition & Availability",
      "inq.optRep": "Exclusive Gallery Representation & Exhibition",
      "inq.optInst": "Museum Exhibition, Academic Lecture & Curating",
      "inq.fArtwork": "Artwork or Series of Interest (Optional)",
      "inq.phArtwork": "e.g., CK-AL-01 World Alchemy",
      "inq.fName": "Name & Affiliation *",
      "inq.phName": "Name / Gallery / Institution",
      "inq.fEmail": "Email Address *",
      "inq.fMsg": "Message *",
      "inq.phMsg": "Please share the works, exhibition schedule, or collaboration you have in mind. We respond within 24–48 hours.",
      "inq.btnSend": "Open Email Inquiry",
      "inq.btnCopy": "Copy Inquiry Text",
      "footer.sub": "Official Artist Monograph & Digital Catalogue Raisonné",
      "footer.top": "Back to Top ↑",
      "lb.inquire": "Inquire About This Work",
      "filter.all": "All Works",
      "work.hover": "Inspect 2K",
      "work.hoverVideo": "Play Video",
      "work.videoTag": "4K VIDEO",
      "pano.cta": "Expand Panorama →",
      "zoom.in": "2× Zoom",
      "zoom.out": "Fit Screen",
      "copied": "Inquiry text copied to clipboard. You may paste it directly into your email client and send to chapmankuo@gmail.com.",
      "mailOpened": "Opening your default email client. If nothing opens, click 'Copy Inquiry Text' or write directly to chapmankuo@gmail.com."
    }
  };

  let currentLang = localStorage.getItem("ck_lang") || "zh";
  let currentSeriesFilter = "all";
  let currentCvTab = "overview";
  let heroIdx = 0;
  let heroTimer = null;

  // Lightbox state
  let lbItems = [];
  let lbIndex = 0;
  let lbZoomed = false;

  // Flatten all artworks for quick lookup
  const allWorks = [];
  DATA.series.forEach((s) => {
    s.works.forEach((w) => {
      allWorks.push({ ...w, seriesId: s.id, seriesTitle: s.title });
    });
  });

  function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || key;
  }

  function applyStaticTranslations() {
    document.documentElement.setAttribute("data-lang", currentLang);
    document.documentElement.setAttribute("lang", currentLang === "zh" ? "zh-Hant" : "en");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (UI_STRINGS[currentLang][key]) {
        el.textContent = UI_STRINGS[currentLang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (UI_STRINGS[currentLang][key]) {
        el.setAttribute("placeholder", UI_STRINGS[currentLang][key]);
      }
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-set-lang") === currentLang);
    });
  }

  /* ========================================================================
     HERO SHOWCASE
     ======================================================================== */
  function renderHeroControls() {
    const wrap = document.getElementById("heroControls");
    wrap.innerHTML = "";
    DATA.heroSlides.forEach((slide, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "hero-dot" + (idx === heroIdx ? " active" : "");
      b.textContent = String(idx + 1).padStart(2, "0");
      b.setAttribute("aria-label", `Featured work ${idx + 1}`);
      b.addEventListener("click", () => {
        setHeroSlide(idx);
        resetHeroTimer();
      });
      wrap.appendChild(b);
    });
  }

  function setHeroSlide(idx) {
    heroIdx = idx;
    const s = DATA.heroSlides[heroIdx];
    const img = document.getElementById("heroImg");
    img.style.opacity = "0.25";
    setTimeout(() => {
      img.src = s.img;
      img.alt = s.title[currentLang];
      img.style.opacity = "1";
    }, 150);
    document.getElementById("heroCatId").textContent = s.catId;
    document.getElementById("heroWorkTitle").textContent = s.title[currentLang];
    document.getElementById("heroWorkMeta").textContent = s.meta[currentLang];
    document.querySelectorAll(".hero-dot").forEach((d, i) => d.classList.toggle("active", i === heroIdx));
  }

  function resetHeroTimer() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      setHeroSlide((heroIdx + 1) % DATA.heroSlides.length);
    }, 7500);
  }

  document.getElementById("heroFrame").addEventListener("click", () => {
    const slide = DATA.heroSlides[heroIdx];
    const idx = allWorks.findIndex((w) => w.catId === slide.catId);
    openArtworkLightbox(allWorks, idx >= 0 ? idx : 0);
  });

  document.getElementById("heroFrame").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      document.getElementById("heroFrame").click();
    }
  });

  /* ========================================================================
     WORKS SERIES FILTER & CATALOGUE RENDERING
     ======================================================================== */
  function renderSeriesFilterBar() {
    const bar = document.getElementById("seriesFilterBar");
    bar.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-pill" + (currentSeriesFilter === "all" ? " active" : "");
    allBtn.innerHTML = `<span>${t("filter.all")}</span><span class="pill-count">(${allWorks.length})</span>`;
    allBtn.addEventListener("click", () => {
      currentSeriesFilter = "all";
      renderSeriesFilterBar();
      renderWorksCatalog();
    });
    bar.appendChild(allBtn);

    DATA.series.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (currentSeriesFilter === s.id ? " active" : "");
      btn.innerHTML = `<span>${s.roman}. ${s.title[currentLang]}</span><span class="pill-count">(${s.works.length})</span>`;
      btn.addEventListener("click", () => {
        currentSeriesFilter = s.id;
        renderSeriesFilterBar();
        renderWorksCatalog();
      });
      bar.appendChild(btn);
    });
  }

  function renderWorksCatalog() {
    const container = document.getElementById("worksCatalog");
    container.innerHTML = "";

    const seriesToRender =
      currentSeriesFilter === "all"
        ? DATA.series
        : DATA.series.filter((s) => s.id === currentSeriesFilter);

    seriesToRender.forEach((s) => {
      const chapter = document.createElement("article");
      chapter.className = "series-chapter";
      chapter.id = `series-${s.id}`;

      // Series Wall Text Header
      const wall = document.createElement("div");
      wall.className = "series-wall-text";
      wall.innerHTML = `
        <div>
          <span class="series-roman">SERIES ${s.roman} · ${s.years}</span>
          <h3 class="series-heading">${s.title[currentLang]}</h3>
          <p class="series-subtitle">${s.subtitle[currentLang]}</p>
          <span class="series-provenance">${s.provenance[currentLang]}</span>
        </div>
        <p class="series-statement">${s.statement[currentLang]}</p>
      `;
      chapter.appendChild(wall);

      // Optional Panoramic Installation Banner
      if (s.panorama) {
        const pano = document.createElement("div");
        pano.className = "panorama-feature";
        pano.setAttribute("role", "button");
        pano.setAttribute("tabindex", "0");
        pano.innerHTML = `
          <img src="${s.panorama.img}" alt="${s.panorama.caption[currentLang]}" loading="lazy" />
          <div class="panorama-caption">
            <span>${s.panorama.caption[currentLang]}</span>
            <span>${t("pano.cta")}</span>
          </div>
        `;
        const openPano = () => {
          const seriesWorks = s.works.map((w) => ({ ...w, seriesId: s.id, seriesTitle: s.title }));
          const idx = seriesWorks.findIndex((w) => w.catId === s.panorama.catId);
          openArtworkLightbox(seriesWorks, idx >= 0 ? idx : 0);
        };
        pano.addEventListener("click", openPano);
        pano.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPano(); }
        });
        chapter.appendChild(pano);
      }

      // Artwork Cards Grid
      const grid = document.createElement("div");
      grid.className = "works-grid";
      const seriesWorks = s.works.map((w) => ({ ...w, seriesId: s.id, seriesTitle: s.title }));

      seriesWorks.forEach((w, idx) => {
        const card = document.createElement("div");
        card.className = "work-card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        const cmEn = w.sizeCmEn || w.sizeCm;
        const sizeLabel = currentLang === "zh" ? w.sizeCm : (cmEn === w.sizeIn ? cmEn : `${cmEn} (${w.sizeIn})`);
        const hoverLabel = w.isVideo ? t("work.hoverVideo") : t("work.hover");
        const videoBadge = w.isVideo
          ? `<span class="work-video-badge"><svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><polygon points="2,1 11,6 2,11"/></svg>${t("work.videoTag")}${w.duration ? " · " + w.duration : ""}</span>`
          : "";
        card.innerHTML = `
          <div class="work-thumb-wrap">
            <img src="assets/thumbs/${w.img}" alt="${w.title[currentLang]}" loading="lazy" />
            ${videoBadge}
            <span class="work-hover-badge">${hoverLabel}</span>
          </div>
          <div class="work-plaque">
            <div class="work-plaque-top">
              <span class="work-cat-id">${w.catId}</span>
              <span class="work-year">${w.year}</span>
            </div>
            <h4 class="work-title">${w.title[currentLang]}</h4>
            <p class="work-meta">${w.medium[currentLang]}<br/>${sizeLabel}</p>
          </div>
        `;
        const openWork = () => openArtworkLightbox(seriesWorks, idx);
        card.addEventListener("click", openWork);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openWork(); }
        });
        grid.appendChild(card);
      });

      chapter.appendChild(grid);
      container.appendChild(chapter);
    });
  }

  /* ========================================================================
     CURRICULUM VITAE & SCHOLARSHIP TABS
     ======================================================================== */
  function cvBlockHTML(titleZh, titleEn, rows, formatter) {
    const title = currentLang === "zh" ? titleZh : titleEn;
    const items = rows
      .map((r) => {
        const text = formatter ? formatter(r) : r[currentLang];
        return `<li class="cv-row"><span class="cv-row-year">${r.year}</span><span class="cv-row-text">${text}</span></li>`;
      })
      .join("");
    return `<div class="cv-block"><h3 class="cv-block-title">${title}</h3><ul class="cv-list">${items}</ul></div>`;
  }

  function renderCV() {
    const wrap = document.getElementById("cvContent");
    const cv = DATA.cv;
    let html = "";

    if (currentCvTab === "overview") {
      html += cvBlockHTML("學歷 Education", "Education", cv.education);
      html += cvBlockHTML("學界與美術館職務 Academic & Curatorial Appointments", "Academic & Museum Appointments", cv.academicRoles);
      html += cvBlockHTML("業界與文化機構經歷 Cultural Leadership & Industry", "Cultural Leadership & Cross-Disciplinary Experience", cv.culturalAndIndustry);
    } else if (currentCvTab === "exhibitions") {
      html += cvBlockHTML("個展與聯展 Selected Exhibitions", "Selected Solo & Group Exhibitions", cv.exhibitions, (r) => {
        const badgeClass = r.type === "Solo" ? "cv-tag solo" : "cv-tag";
        return `<span class="${badgeClass}">${r.type}</span>${r[currentLang]}`;
      });
      html += cvBlockHTML("重要獎項、榮譽與新型專利 Honors, Awards & Patent", "Honors, Awards & Utility Patent", cv.awardsAndPatents);
    } else if (currentCvTab === "scholarship") {
      html += cvBlockHTML("學位論文與專書期刊論文 Theses & Peer-Reviewed Publications", "Theses & Published Monographs / Papers", cv.thesesAndJournals, (r) => {
        return `<span class="cv-tag">${r.kind}</span>${r[currentLang]}`;
      });
      html += cvBlockHTML("國際與全國學術研討會論文 Conference Papers", "Academic Conference Presentations", cv.conferences);
      html += cvBlockHTML("藝術雜誌與雙月刊專欄 Art Criticism & Magazine Essays", "Selected Art Criticism & Magazine Essays", cv.essays, (r) => {
        return `<span class="cv-tag">${r.pub[currentLang]}</span>${r[currentLang]}`;
      });
    } else if (currentCvTab === "projects") {
      html += cvBlockHTML("教育部主持研究與策展計畫 Ministry of Education Grants (PI)", "Ministry of Education Funded Research & Curatorial Grants (PI)", cv.grants);
      html += cvBlockHTML("專業能力認證 Professional Certifications", "Professional Certifications", cv.certifications);
      const industryProjects = [
        { year: "2004–2005", zh: "高雄市駁二藝術特區：社區總體營運計劃、港岸新視覺營造計劃（文建會）、五金藝術大街計劃、創意工坊與藝術市集計劃（高市文化局）", en: "The Pier-2 Art Center, Kaohsiung: Master Community Operations, Waterfront Visual Revitalization (Council for Cultural Affairs), Hardware Art Street & Creative Market Initiatives" },
        { year: "2004", zh: "高雄國際鋼雕藝術節執行規劃（高雄市政府文化局）", en: "Kaohsiung International Steel & Iron Sculpture Festival — Project Execution (Bureau of Cultural Affairs)" },
        { year: "2003 / 2005", zh: "高雄國際貨櫃藝術節執行與諮詢委員（高雄市立美術館）", en: "Kaohsiung International Container Arts Festival — Curatorial Advisory & Coordination (Kaohsiung Museum of Fine Arts)" }
      ];
      html += cvBlockHTML("重大公部門文化與藝術節執行計畫 Major Public Art & Cultural Projects", "Major Public Art & Cultural Infrastructure Projects", industryProjects);
    }

    wrap.innerHTML = html;
  }

  document.querySelectorAll(".cv-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentCvTab = tab.getAttribute("data-cv-tab");
      document.querySelectorAll(".cv-tab").forEach((tEl) => tEl.classList.toggle("active", tEl === tab));
      renderCV();
    });
  });

  document.getElementById("printDossierBtn").addEventListener("click", () => {
    window.print();
  });

  /* ========================================================================
     CERTIFICATES & ARCHIVAL VALIDATION (TEXT-ONLY ARCHIVAL PLAQUES)
     ======================================================================== */
  function renderCertificates() {
    const grid = document.getElementById("certGrid");
    grid.innerHTML = "";
    DATA.certificates.forEach((c) => {
      const card = document.createElement("article");
      card.className = "cert-card";
      card.innerHTML = `
        <div class="cert-body">
          <span class="cert-year">${c.year}</span>
          <h3 class="cert-title">${c.title[currentLang]}</h3>
          <p class="cert-note">${c.note[currentLang]}</p>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  /* ========================================================================
     HIGH-RESOLUTION MUSEUM VIEWING ROOM LIGHTBOX
     ======================================================================== */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbVideo = document.getElementById("lbVideo");
  const lbStage = document.getElementById("lbStage");
  const lbZoomBtn = document.getElementById("lbZoomBtn");
  const lbZoomLabel = document.getElementById("lbZoomLabel");
  const lbInquireBtn = document.getElementById("lbInquireBtn");

  function openArtworkLightbox(worksList, startIdx) {
    lbItems = worksList.map((w) => {
      const cmEn = w.sizeCmEn || w.sizeCm;
      const dimEn = cmEn === w.sizeIn ? cmEn : `${cmEn} (${w.sizeIn})`;
      return {
        type: "artwork",
        img: `assets/full/${w.img}`,
        video: w.video || null,
        cat: w.catId,
        series: w.seriesTitle,
        title: w.title,
        metaZh: `${w.medium.zh}｜${w.sizeCm}｜${w.year}`,
        metaEn: `${w.medium.en} | ${dimEn} | ${w.year}`
      };
    });
    lbIndex = startIdx;
    showLightboxItem();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openCertLightbox(startIdx) {
    lbItems = DATA.certificates.map((c, i) => ({
      type: "cert",
      img: `assets/full/${c.img}`,
      video: null,
      cat: `ARCHIVE 0${i + 1}`,
      series: { zh: "榮譽證明文件", en: "Archival Certification" },
      title: c.title,
      metaZh: `${c.year}｜${c.note.zh}`,
      metaEn: `${c.year} | ${c.note.en}`
    }));
    lbIndex = startIdx;
    showLightboxItem();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function resetLightboxVideo() {
    if (!lbVideo) return;
    lbVideo.pause();
    lbVideo.removeAttribute("src");
    lbVideo.load();
    lbVideo.hidden = true;
  }

  function showLightboxItem() {
    const item = lbItems[lbIndex];
    if (!item) return;
    setZoom(false);
    resetLightboxVideo();
    if (item.video && lbVideo) {
      lbImg.hidden = true;
      lbZoomBtn.style.display = "none";
      lbStage.classList.add("is-video");
      lbVideo.poster = item.img;
      lbVideo.src = item.video;
      lbVideo.hidden = false;
    } else {
      lbStage.classList.remove("is-video");
      lbImg.hidden = false;
      lbZoomBtn.style.display = "inline-flex";
      lbImg.src = item.img;
      lbImg.alt = item.title[currentLang];
    }
    document.getElementById("lbCounter").textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(lbItems.length).padStart(2, "0")}`;
    document.getElementById("lbCat").textContent = item.cat;
    document.getElementById("lbSeries").textContent = item.series[currentLang];
    document.getElementById("lbTitle").textContent = item.title[currentLang];
    document.getElementById("lbMeta").textContent = currentLang === "zh" ? item.metaZh : item.metaEn;
    lbInquireBtn.style.display = item.type === "artwork" ? "inline-flex" : "none";
  }

  function setZoom(zoomed) {
    lbZoomed = zoomed;
    lbStage.classList.toggle("zoomed", lbZoomed);
    lbZoomLabel.textContent = lbZoomed ? t("zoom.out") : t("zoom.in");
    if (lbZoomed) {
      lbStage.scrollLeft = Math.max(0, (lbImg.naturalWidth - lbStage.clientWidth) / 2);
      lbStage.scrollTop = Math.max(0, (lbImg.naturalHeight - lbStage.clientHeight) / 2);
    }
  }

  function closeLightbox() {
    resetLightboxVideo();
    lb.hidden = true;
    document.body.style.overflow = "";
    setZoom(false);
  }

  lbZoomBtn.addEventListener("click", () => {
    if (!lbStage.classList.contains("is-video")) setZoom(!lbZoomed);
  });
  lbStage.addEventListener("click", (e) => {
    if (lbStage.classList.contains("is-video")) return;
    if (e.target === lbImg || e.target === lbStage) setZoom(!lbZoomed);
  });
  document.getElementById("lbCloseBtn").addEventListener("click", closeLightbox);
  document.getElementById("lbPrevBtn").addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    showLightboxItem();
  });
  document.getElementById("lbNextBtn").addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % lbItems.length;
    showLightboxItem();
  });

  lbInquireBtn.addEventListener("click", () => {
    const item = lbItems[lbIndex];
    if (!item) return;
    const refStr = `${item.cat} — ${item.title[currentLang]} (${currentLang === "zh" ? item.metaZh : item.metaEn})`;
    document.getElementById("inqType").value = "acquisition";
    document.getElementById("inqArtwork").value = refStr;
    closeLightbox();
    document.getElementById("inquire").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("inqName").focus(), 450);
  });

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") document.getElementById("lbPrevBtn").click();
    else if (e.key === "ArrowRight") document.getElementById("lbNextBtn").click();
    else if (e.key.toLowerCase() === "z" && !lbStage.classList.contains("is-video")) setZoom(!lbZoomed);
  });

  /* ========================================================================
     INQUIRY FORM (MAILTO + ONE-CLICK COPY)
     ======================================================================== */
  function buildInquiryEmail() {
    const typeSelect = document.getElementById("inqType");
    const typeText = typeSelect.options[typeSelect.selectedIndex].textContent;
    const artwork = document.getElementById("inqArtwork").value.trim();
    const name = document.getElementById("inqName").value.trim() || "(Not specified)";
    const email = document.getElementById("inqEmail").value.trim() || "(Not specified)";
    const msg = document.getElementById("inqMsg").value.trim() || "(No message)";

    const subject = `[Chapman Kuo Website] ${typeText}${artwork ? " — " + artwork.slice(0, 60) : ""}`;
    const body = [
      `Inquiry Category / 洽詢類別: ${typeText}`,
      artwork ? `Artwork / Series / 關注作品: ${artwork}` : null,
      `Name / Affiliation / 姓名與機構: ${name}`,
      `Reply Email / 回覆信箱: ${email}`,
      ``,
      `Message / 洽詢內容:`,
      msg
    ]
      .filter((x) => x !== null)
      .join("\n");
    return { subject, body };
  }

  document.getElementById("inquireForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const { subject, body } = buildInquiryEmail();
    const mailto = `mailto:${DATA.artist.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    document.getElementById("formStatus").textContent = t("mailOpened");
  });

  document.getElementById("copyInqBtn").addEventListener("click", async () => {
    const { subject, body } = buildInquiryEmail();
    const fullText = `To: ${DATA.artist.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      document.getElementById("formStatus").textContent = t("copied");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = fullText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      document.getElementById("formStatus").textContent = t("copied");
    }
  });

  /* ========================================================================
     LANGUAGE TOGGLE & MOBILE MENU
     ======================================================================== */
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("ck_lang", lang);
    applyStaticTranslations();
    setHeroSlide(heroIdx);
    renderSeriesFilterBar();
    renderWorksCatalog();
    renderCV();
    renderCertificates();
    if (!lb.hidden) showLightboxItem();
  }

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-set-lang")));
  });

  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  menuToggle.addEventListener("click", () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mobileNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ========================================================================
     RESILIENT IMAGE RETRY (for burst lazy-loading)
     ======================================================================== */
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (el && el.tagName === "IMG") {
        const tries = Number(el.dataset.retry || "0");
        if (tries < 2) {
          el.dataset.retry = String(tries + 1);
          const cleanSrc = el.src.split("?")[0];
          setTimeout(() => {
            el.src = `${cleanSrc}?r=${tries + 1}`;
          }, 300 * (tries + 1));
        }
      }
    },
    true
  );

  /* ========================================================================
     INIT
     ======================================================================== */
  document.getElementById("yearNow").textContent = String(new Date().getFullYear());
  applyStaticTranslations();
  renderHeroControls();
  setHeroSlide(0);
  resetHeroTimer();
  renderSeriesFilterBar();
  renderWorksCatalog();
  renderCV();
  renderCertificates();
})();
