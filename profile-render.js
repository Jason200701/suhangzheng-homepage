(function () {
  var data = window.profileData;
  if (!data) return;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(selector, value, root) {
    var el = (root || document).querySelector(selector);
    if (el && value != null) el.textContent = value;
  }

  function setHtml(selector, value, root) {
    var el = (root || document).querySelector(selector);
    if (el && value != null) el.innerHTML = value;
  }

  function setAttr(selector, attr, value, root) {
    var el = (root || document).querySelector(selector);
    if (el && value != null) el.setAttribute(attr, value);
  }

  function setMeta(meta) {
    if (!meta) return;
    document.title = meta.title;

    function assign(selector, content) {
      var el = document.querySelector(selector);
      if (el && content != null) el.setAttribute("content", content);
    }

    assign('meta[name="description"]', meta.description);
    assign('meta[property="og:title"]', meta.title);
    assign('meta[property="og:description"]', meta.description);
    assign('meta[property="og:image"]', meta.ogImage);
    assign('meta[name="twitter:title"]', meta.title);
    assign('meta[name="twitter:description"]', meta.description);
    assign('meta[name="twitter:image"]', meta.ogImage);
    assign('meta[name="apple-mobile-web-app-title"]', meta.appleTitle);
  }

  function renderTags(items) {
    return items.map(function (item) {
      return "<span>" + escapeHtml(item) + "</span>";
    }).join("");
  }

  function pageName() {
    var path = window.location.pathname || "";
    var name = path.split("/").pop();
    return name || "index.html";
  }

  function applyHome() {
    var home = data.home;
    setMeta(home.meta);

    setText(".hero .eyebrow", home.hero.eyebrow);
    setText(".hero .hero-name", home.hero.name);
    setText(".hero .hero-alias", home.hero.alias);
    setHtml(".hero .hero-quote", home.hero.quoteHtml);
    setText(".hero .hero-desc", home.hero.desc);
    var heroMeta = document.querySelector(".hero .hero-meta");
    if (heroMeta) {
      heroMeta.innerHTML = home.hero.chips.map(function (item) {
        return "<span class=\"chip\">" + escapeHtml(item) + "</span>";
      }).join("");
    }
    document.querySelectorAll(".hero .hero-actions a").forEach(function (link, index) {
      if (home.hero.actions[index]) link.textContent = home.hero.actions[index];
    });
    setAttr(".portrait-frame img", "src", data.site.portrait);
    setAttr(".portrait-frame img", "alt", home.hero.portraitAlt);
    setText(".portrait-note strong", home.hero.noteTitle);
    setText(".portrait-note p", home.hero.note);
    setText(".hero-mark", home.hero.mark);

    var marquee = document.querySelector(".marquee .track");
    if (marquee) {
      var chunk = home.marquee.map(function (item) {
        return "<span>" + escapeHtml(item) + "</span><b>✦</b>";
      }).join("");
      marquee.innerHTML = chunk + chunk;
    }

    setHtml("#system .reveal .title", home.system.titleHtml);
    setText("#system .reveal .sub", home.system.sub);
    setHtml("#system .system-copy", home.system.statusHtml);
    var systemCards = document.querySelectorAll("#system .system-card");
    if (systemCards[0]) {
      setText("p", home.system.routeIntro, systemCards[0]);
      var routeTrack = systemCards[0].querySelector(".route-track");
      if (routeTrack) {
        routeTrack.innerHTML = home.system.routes.map(function (item) {
          return (
            "<div class=\"route-node\">" +
              "<div class=\"route-icon\">" + escapeHtml(item.index) + "</div>" +
              "<div><strong>" + escapeHtml(item.title) + "</strong><small>" + escapeHtml(item.desc) + "</small></div>" +
              "<div class=\"route-arrow\">" + escapeHtml(item.tag) + "</div>" +
            "</div>"
          );
        }).join("");
      }
    }
    if (systemCards[1]) {
      setText("p", home.system.signalIntro, systemCards[1]);
      var signalGrid = systemCards[1].querySelector(".signal-grid");
      if (signalGrid) {
        signalGrid.innerHTML = home.system.signals.map(function (item) {
          return (
            "<div class=\"signal\">" +
              "<div class=\"num grad\">" + escapeHtml(item.value) + "</div>" +
              "<span>" + escapeHtml(item.label) + "</span>" +
              "<p>" + escapeHtml(item.desc) + "</p>" +
            "</div>"
          );
        }).join("");
      }
    }
    if (systemCards[2]) {
      setText("p", home.system.abilityIntro, systemCards[2]);
      var abilityBoard = systemCards[2].querySelector(".ability-board");
      if (abilityBoard) {
        abilityBoard.innerHTML = home.system.abilities.map(function (item) {
          return (
            "<div class=\"ability-row\">" +
              "<div class=\"ability-meta\"><span>" + escapeHtml(item.label) + "</span><span>" + escapeHtml(item.value) + "</span></div>" +
              "<div class=\"meter\"><div class=\"meter-fill\" style=\"--fill:" + escapeHtml(item.value) + "%\"></div></div>" +
            "</div>"
          );
        }).join("");
      }
    }
    if (systemCards[3]) {
      setText("p", home.system.moduleIntro, systemCards[3]);
      var moduleGrid = systemCards[3].querySelector(".module-grid");
      if (moduleGrid) {
        moduleGrid.innerHTML = home.system.modules.map(function (item) {
          return (
            "<a class=\"module-card\" href=\"" + escapeHtml(item.href) + "\">" +
              "<small>" + escapeHtml(item.id) + "</small>" +
              "<h3>" + escapeHtml(item.title) + "</h3>" +
              "<p>" + escapeHtml(item.desc) + "</p>" +
            "</a>"
          );
        }).join("");
      }
    }

    setHtml("#story .reveal .title", home.story.titleHtml);
    setText("#story .reveal .sub", home.story.sub);
    var storyBoxes = document.querySelectorAll("#story .story-box");
    if (storyBoxes[0]) {
      setText(".story-quote", home.story.quote, storyBoxes[0]);
      var paragraphs = storyBoxes[0].querySelectorAll(".story-p");
      if (paragraphs[0]) paragraphs[0].textContent = home.story.paragraphs[0];
      if (paragraphs[1]) paragraphs[1].textContent = home.story.paragraphs[1];
    }
    if (storyBoxes[1]) {
      setHtml(".title", home.story.wenzhouTitleHtml, storyBoxes[1]);
      var storyPs = storyBoxes[1].querySelectorAll(".story-p");
      if (storyPs[0]) storyPs[0].textContent = home.story.wenzhouParagraphs[0];
      if (storyPs[1]) storyPs[1].textContent = home.story.wenzhouParagraphs[1];
      setText(".card-link", home.story.wenzhouLinkText, storyBoxes[1]);
    }

    setHtml("#track .reveal .title", home.track.titleHtml);
    setText("#track .reveal .sub", home.track.sub);
    var cards = document.querySelector("#track .cards");
    if (cards) {
      cards.innerHTML = home.track.cards.map(function (item) {
        return (
          "<article class=\"card reveal\">" +
            "<div class=\"num grad\">" + escapeHtml(item.value) + "</div>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "<p>" + escapeHtml(item.desc) + "</p>" +
          "</article>"
        );
      }).join("");
    }
    var timeline = document.querySelector("#track .timeline");
    if (timeline) {
      timeline.innerHTML = home.track.timeline.map(function (item) {
        return (
          "<div class=\"tl-item reveal\">" +
            "<div class=\"tl-time\">" + escapeHtml(item.time) + "</div>" +
            "<p>" + escapeHtml(item.desc) + "</p>" +
          "</div>"
        );
      }).join("");
    }

    setHtml("#proof .reveal .title", home.proof.titleHtml);
    setText("#proof .reveal .sub", home.proof.sub);
    var proof = document.querySelector("#proof .evidence");
    if (proof) {
      proof.innerHTML =
        "<article class=\"panel evidence-main reveal\">" +
          "<h3>" + escapeHtml(home.proof.main.title) + "</h3>" +
          "<img src=\"" + escapeHtml(home.proof.main.image) + "\" alt=\"" + escapeHtml(home.proof.main.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
          "<p>" + escapeHtml(home.proof.main.desc) + "</p>" +
          "<a class=\"card-link\" href=\"" + escapeHtml(home.proof.main.linkHref) + "\">" + escapeHtml(home.proof.main.linkText) + "</a>" +
        "</article>" +
        "<div class=\"evidence-side\">" +
          home.proof.side.map(function (item) {
            return (
              "<article class=\"panel mini-proof reveal\">" +
                "<h3>" + escapeHtml(item.title) + "</h3>" +
                "<img src=\"" + escapeHtml(item.image) + "\" alt=\"" + escapeHtml(item.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
                "<p>" + escapeHtml(item.desc) + "</p>" +
                (item.linkHref ? "<a class=\"card-link\" href=\"" + escapeHtml(item.linkHref) + "\">" + escapeHtml(item.linkText) + "</a>" : "") +
              "</article>"
            );
          }).join("") +
        "</div>";
    }

    setHtml("#daily .reveal .title", home.daily.titleHtml);
    setText("#daily .reveal .sub", home.daily.sub);
    var columns = document.querySelector("#daily .two-col");
    if (columns) {
      columns.innerHTML =
        "<div class=\"panel list-box reveal\"><h3>" + escapeHtml(home.daily.currentTitle) + "</h3><ul class=\"bullet-list\">" +
          home.daily.currentList.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
        "</ul></div>" +
        "<div class=\"panel list-box reveal\"><h3>" + escapeHtml(home.daily.selfTitle) + "</h3><ul class=\"bullet-list\">" +
          home.daily.selfList.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
        "</ul></div>";
    }
    var gallery = document.querySelector("#daily .gallery-grid");
    if (gallery) {
      gallery.innerHTML = home.daily.gallery.map(function (item) {
        return (
          "<article class=\"gallery-card reveal\">" +
            "<img src=\"" + escapeHtml(item.image) + "\" alt=\"" + escapeHtml(item.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
            "<div class=\"gallery-body\"><h3>" + escapeHtml(item.title) + "</h3><p>" + escapeHtml(item.desc) + "</p></div>" +
          "</article>"
        );
      }).join("");
    }
    var dailyLinks = document.querySelectorAll("#daily .reveal .card-link");
    if (dailyLinks[0]) dailyLinks[0].textContent = home.daily.moreLinkText;

    setHtml("#goals .reveal .title", home.goals.titleHtml);
    setText("#goals .reveal .sub", home.goals.sub);
    var goalGrid = document.querySelector("#goals .goal-grid");
    if (goalGrid) {
      goalGrid.innerHTML = home.goals.items.map(function (item) {
        return (
          "<article class=\"goal reveal\">" +
            "<small>" + escapeHtml(item.small) + "</small>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "<p>" + escapeHtml(item.desc) + "</p>" +
          "</article>"
        );
      }).join("");
    }
    setHtml("#goals .dada .title", home.praise.titleHtml);
    setText("#goals .dada .sub", home.praise.sub);
    setText("#dadaBtn", home.praise.buttonText);
    setText("#dadaBubble", home.praise.bubble);

    setHtml(".contact .closing .title", home.closing.titleHtml);
    var closingBody = document.querySelector(".contact .closing > p");
    if (closingBody) closingBody.textContent = home.closing.body;
    var contactCard = document.querySelector(".contact-card");
    if (contactCard) {
      contactCard.innerHTML = Object.keys(home.closing.contacts).map(function (key) {
        var item = home.closing.contacts[key];
        return (
          "<div class=\"contact-item\">" +
            "<div class=\"contact-label\">" + escapeHtml(item.label) + "</div>" +
            "<div class=\"contact-value\">" + escapeHtml(item.value) + "</div>" +
            "<div class=\"contact-tip\">" + escapeHtml(item.tip) + "</div>" +
            "<div class=\"contact-qr-row\">" +
              "<div class=\"contact-copy\">" +
                "<button class=\"copy-btn\" data-copy=\"" + escapeHtml(item.value) + "\">" + escapeHtml(item.copyButton) + "</button>" +
                "<button class=\"copy-btn\" data-open=\"" + escapeHtml(key) + "\">" + escapeHtml(item.openButton) + "</button>" +
              "</div>" +
              "<button class=\"contact-qr-thumb\" data-open=\"" + escapeHtml(key) + "\" aria-label=\"" + escapeHtml(item.ariaLabel) + "\">" +
                "<img src=\"" + escapeHtml(item.image) + "\" alt=\"" + escapeHtml(item.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
              "</button>" +
            "</div>" +
          "</div>"
        );
      }).join("");
    }
    setText(".contact .foot", home.closing.foot);
  }

  function applyAchievements() {
    var page = data.achievements;
    setMeta(page.meta);
    setText(".back", page.backText);
    setHtml(".hero-card .title", page.hero.titleHtml);
    setText(".hero-card .lead", page.hero.lead);
    var heroTags = document.querySelector(".hero-card .hero-tags");
    if (heroTags) heroTags.innerHTML = renderTags(page.hero.tags);
    var statusCards = document.querySelectorAll(".hero-side .status-card");
    statusCards.forEach(function (card, index) {
      var item = page.statusCards[index];
      if (!item) return;
      setText("small", item.small, card);
      setText("strong", item.strong, card);
      setText("p", item.desc, card);
    });
    setText(".summary-shell .section-title", page.overview.title);
    setText(".summary-shell .section-copy", page.overview.copy);
    var summaryGrid = document.querySelector(".summary-shell .summary-grid");
    if (summaryGrid) {
      summaryGrid.innerHTML = page.overview.items.map(function (item, index) {
        return (
          "<article class=\"summary-card" + (index === 0 ? "\" id=\"study" : "") + "\">" +
            "<div class=\"num grad\">" + escapeHtml(item.value) + "</div>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "<p>" + escapeHtml(item.desc) + "</p>" +
          "</article>"
        );
      }).join("");
    }
    setText(".archive-shell .section-title", page.timeline.title);
    setText(".archive-shell .section-copy", page.timeline.copy);
    var archiveList = document.querySelector(".archive-shell .archive-list");
    if (archiveList) {
      archiveList.innerHTML = page.timeline.items.map(function (item) {
        return (
          "<article class=\"archive-item\">" +
            "<div class=\"archive-index\">" + escapeHtml(item.index) + "</div>" +
            "<div><h3>" + escapeHtml(item.title) + "</h3><p>" + escapeHtml(item.desc) + "</p>" +
            "<div class=\"archive-meta\">" + item.tags.map(function (tag) { return "<span>" + escapeHtml(tag) + "</span>"; }).join("") + "</div></div>" +
          "</article>"
        );
      }).join("");
    }
    setText(".gallery-shell .section-title", page.evidence.title);
    setText(".gallery-shell .section-copy", page.evidence.copy);
    var galleryRows = document.querySelectorAll(".gallery-shell .gallery-grid");
    if (galleryRows[0]) {
      galleryRows[0].innerHTML =
        "<article class=\"feature-card\">" +
          "<img src=\"" + escapeHtml(page.evidence.rows[0][0].image) + "\" alt=\"" + escapeHtml(page.evidence.rows[0][0].alt) + "\" loading=\"lazy\" decoding=\"async\">" +
          "<div class=\"feature-body\"><h3>" + escapeHtml(page.evidence.rows[0][0].title) + "</h3><p>" + escapeHtml(page.evidence.rows[0][0].desc) + "</p></div>" +
        "</article>" +
        "<div class=\"mini-grid\">" +
          page.evidence.rows[0].slice(1).map(function (item) {
            return (
              "<article class=\"mini-gallery\">" +
                "<img src=\"" + escapeHtml(item.image) + "\" alt=\"" + escapeHtml(item.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
                "<div class=\"mini-body\"><h3>" + escapeHtml(item.title) + "</h3><p>" + escapeHtml(item.desc) + "</p></div>" +
              "</article>"
            );
          }).join("") +
        "</div>";
    }
    if (galleryRows[1]) {
      galleryRows[1].innerHTML = page.evidence.rows[1].map(function (item) {
        return (
          "<article class=\"feature-card\">" +
            "<img src=\"" + escapeHtml(item.image) + "\" alt=\"" + escapeHtml(item.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
            "<div class=\"feature-body\"><h3>" + escapeHtml(item.title) + "</h3><p>" + escapeHtml(item.desc) + "</p></div>" +
          "</article>"
        );
      }).join("");
    }
    setText(".closing .section-title", page.closing.title);
    var closingText = document.querySelector(".closing > p");
    if (closingText) closingText.textContent = page.closing.body;
    document.querySelectorAll(".closing-links a").forEach(function (link, index) {
      if (page.closing.links[index]) link.textContent = page.closing.links[index];
    });
    setText(".foot", page.closing.foot);
  }

  function applyPlayground() {
    var page = data.playground;
    setMeta(page.meta);
    setText(".back", page.backText);
    setHtml(".hero-card .title", page.hero.titleHtml);
    setText(".hero-card .lead", page.hero.lead);
    var heroTags = document.querySelector(".hero-card .hero-tags");
    if (heroTags) heroTags.innerHTML = renderTags(page.hero.tags);
    var sideCards = document.querySelectorAll(".hero-side .side-card");
    sideCards.forEach(function (card, index) {
      var item = page.sideCards[index];
      if (!item) return;
      setText("small", item.small, card);
      setText("strong", item.strong, card);
      setText("p", item.desc, card);
    });
    setText(".module-top .module-copy", page.module.copy);
    var moduleCards = document.querySelectorAll(".module-grid .module-card");
    if (moduleCards[0]) {
      setText("h3", page.module.cardTitle, moduleCards[0]);
      setText("p", page.module.cardDesc, moduleCards[0]);
      var modeList = moduleCards[0].querySelector(".mode-list");
      if (modeList) {
        modeList.innerHTML = page.module.modes.map(function (item) {
          return (
            "<div class=\"mode-item\">" +
              "<div class=\"mode-icon\">" + escapeHtml(item.index) + "</div>" +
              "<div><strong>" + escapeHtml(item.title) + "</strong><span>" + escapeHtml(item.desc) + "</span></div>" +
              "<em>" + escapeHtml(item.tag) + "</em>" +
            "</div>"
          );
        }).join("");
      }
    }
    if (moduleCards[1]) {
      setText("h3", page.module.traitTitle, moduleCards[1]);
      setText("p", page.module.traitDesc, moduleCards[1]);
      var traitGrid = moduleCards[1].querySelector(".trait-grid");
      if (traitGrid) {
        traitGrid.innerHTML = page.module.traits.map(function (item) {
          return (
            "<div class=\"trait-card\"><strong>" + escapeHtml(item.title) + "</strong><p>" + escapeHtml(item.desc) + "</p></div>"
          );
        }).join("");
      }
    }
    setText(".stats-shell .section-title", page.stats.title);
    setText(".stats-shell .section-copy", page.stats.copy);
    var statsGrid = document.querySelector(".stats-shell .stats-grid");
    if (statsGrid) {
      statsGrid.innerHTML = page.stats.items.map(function (item) {
        return (
          "<article class=\"stat-card\">" +
            "<div class=\"num grad\">" + escapeHtml(item.value) + "</div>" +
            "<h3>" + escapeHtml(item.title) + "</h3>" +
            "<p>" + escapeHtml(item.desc) + "</p>" +
          "</article>"
        );
      }).join("");
    }
    setText(".grid-shell .section-title", page.records.title);
    setText(".grid-shell .section-copy", page.records.copy);
    var grid = document.querySelector(".grid-shell .grid");
    if (grid) {
      grid.innerHTML = page.records.cards.map(function (item) {
        return (
          "<section class=\"card\">" +
            "<img src=\"" + escapeHtml(item.image) + "\" alt=\"" + escapeHtml(item.alt) + "\" loading=\"lazy\" decoding=\"async\">" +
            "<div class=\"body\"><h2>" + escapeHtml(item.title) + "</h2><p>" + escapeHtml(item.desc) + "</p></div>" +
          "</section>"
        );
      }).join("");
    }
    setText(".closing .section-title", page.closing.title);
    var closingText = document.querySelector(".closing > p");
    if (closingText) closingText.textContent = page.closing.body;
    document.querySelectorAll(".closing-links a").forEach(function (link, index) {
      if (page.closing.links[index]) link.textContent = page.closing.links[index];
    });
    setText(".foot", page.closing.foot);
  }

  function applyWenzhou() {
    var page = data.wenzhou;
    setMeta(page.meta);
    setText(".back", page.backText);
    setHtml(".hero-card .title", page.hero.titleHtml);
    var heroLeads = document.querySelectorAll(".hero-card .lead");
    if (heroLeads[0]) heroLeads[0].textContent = page.hero.lead1;
    if (heroLeads[1]) heroLeads[1].textContent = page.hero.lead2;
    var heroTags = document.querySelector(".hero-card .hero-tags");
    if (heroTags) heroTags.innerHTML = renderTags(page.hero.tags);
    setAttr(".city-card img", "src", page.city.image);
    setAttr(".city-card img", "alt", page.city.alt);
    setText(".city-overlay h2", page.city.title);
    setText(".city-overlay p", page.city.desc);
    setText(".memory-copy", page.memory.copy);
    var memoryCards = document.querySelectorAll(".memory-grid .memory-card");
    if (memoryCards[0]) {
      setText("h3", page.memory.cards[0].title, memoryCards[0]);
      setText("p", page.memory.cards[0].desc, memoryCards[0]);
      var route = memoryCards[0].querySelector(".memory-route");
      if (route) {
        route.innerHTML = page.memory.cards[0].routes.map(function (item) {
          return (
            "<div class=\"memory-node\">" +
              "<div class=\"memory-icon\">" + escapeHtml(item.index) + "</div>" +
              "<div><strong>" + escapeHtml(item.title) + "</strong><span>" + escapeHtml(item.desc) + "</span></div>" +
              "<em>" + escapeHtml(item.tag) + "</em>" +
            "</div>"
          );
        }).join("");
      }
    }
    if (memoryCards[1]) {
      setText("h3", page.memory.cards[1].title, memoryCards[1]);
      setText("p", page.memory.cards[1].desc, memoryCards[1]);
      var memoryTags = memoryCards[1].querySelector(".memory-tags");
      if (memoryTags) {
        memoryTags.innerHTML = page.memory.cards[1].tags.map(function (item) {
          return (
            "<div class=\"memory-tag\"><strong>" + escapeHtml(item.title) + "</strong><p>" + escapeHtml(item.desc) + "</p></div>"
          );
        }).join("");
      }
    }
    setHtml(".film-top .title", page.film.titleHtml);
    setText(".film-copy", page.film.copy);
    setAttr(".film-frame iframe", "title", page.film.iframeTitle);
    var filmLinks = document.querySelectorAll(".film-actions a");
    if (filmLinks[0]) filmLinks[0].textContent = page.film.primaryLinkText;
    if (filmLinks[1]) filmLinks[1].textContent = page.film.secondaryLinkText;
    document.querySelectorAll(".film-note span").forEach(function (item, index) {
      if (page.film.notes[index]) item.textContent = page.film.notes[index];
    });
    setHtml(".machine-top .title", page.machine.titleHtml);
    setText(".machine-top p", page.machine.copy);
    var slotHeads = document.querySelectorAll(".slot-head h3");
    if (slotHeads[0]) slotHeads[0].textContent = page.machine.sceneryTitle;
    if (slotHeads[1]) slotHeads[1].textContent = page.machine.foodTitle;
    setText("#drawScenery", page.machine.sceneryButton);
    setText("#drawFood", page.machine.foodButton);
    document.querySelectorAll(".slot-actions .link-btn").forEach(function (link) {
      link.textContent = page.machine.sourceButton;
    });
    var sectionCards = document.querySelectorAll(".section-card");
    if (sectionCards[0]) {
      setText("h2", page.sections.sceneryTitle, sectionCards[0]);
      var scenicP = sectionCards[0].querySelector(".kicker + h2 + p");
      if (scenicP) scenicP.textContent = page.sections.sceneryCopy;
      setText(".spotlight-tip", page.sections.sceneryTip, sectionCards[0]);
    }
    if (sectionCards[1]) {
      setText("h2", page.sections.foodTitle, sectionCards[1]);
      var foodP = sectionCards[1].querySelector(".kicker + h2 + p");
      if (foodP) foodP.textContent = page.sections.foodCopy;
      setText(".spotlight-tip", page.sections.foodTip, sectionCards[1]);
    }
    setText(".foot", page.foot);
  }

  switch (pageName()) {
    case "index.html":
      applyHome();
      break;
    case "achievements.html":
      applyAchievements();
      break;
    case "playground.html":
      applyPlayground();
      break;
    case "wenzhou.html":
      applyWenzhou();
      break;
    default:
      break;
  }
})();
