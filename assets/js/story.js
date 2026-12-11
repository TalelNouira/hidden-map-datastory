/* Page helpers: reading progress, table of contents, and the opening bet. */
(function () {
  "use strict";

  function progress() {
    var bar = document.querySelector(".progress__bar");
    if (!bar) { return; }
    var update = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? Math.min(100, 100 * window.scrollY / max) : 0) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  function tableOfContents() {
    var headings = document.querySelectorAll(".page > h2[id]");
    if (headings.length < 3) { return; }
    var nav = document.createElement("nav");
    nav.className = "toc";
    nav.setAttribute("aria-label", "On this page");
    var title = document.createElement("p");
    title.textContent = "On this page";
    var list = document.createElement("ol");
    var links = [];
    headings.forEach(function (h) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = "#" + h.id;
      var short = h.getAttribute("data-toc");
      link.textContent = short || h.textContent;
      item.appendChild(link);
      list.appendChild(item);
      links.push([h, link]);
    });
    nav.appendChild(title);
    nav.appendChild(list);
    document.body.appendChild(nav);

    var hero = document.querySelector(".hero");
    var update = function () {
      var y = window.scrollY + 140;
      var active = null;
      links.forEach(function (pair) { if (pair[0].offsetTop <= y) { active = pair[1]; } });
      links.forEach(function (pair) { pair[1].classList.toggle("is-active", pair[1] === active); });
      if (hero) { nav.classList.toggle("is-visible", window.scrollY > hero.offsetHeight * 0.6); }
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  var LABELS = {
    map: "Maya, who used the map",
    random: "Leo, who picked at random",
    same: "no real difference"
  };

  function readBet() {
    try { return window.localStorage.getItem("hidden-map-bet"); } catch (e) { return null; }
  }

  function saveBet(choice) {
    try { window.localStorage.setItem("hidden-map-bet", choice); } catch (e) { /* private mode */ }
  }

  function quiz() {
    var box = document.querySelector("[data-quiz]");
    var reveal = document.querySelector("[data-quiz-reveal]");
    if (box) {
      var buttons = box.querySelectorAll("button[data-choice]");
      var feedback = box.querySelector(".quiz__feedback");
      var mark = function (choice) {
        buttons.forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-choice") === choice ? "true" : "false");
        });
        if (feedback && choice) {
          feedback.textContent = "Bet placed on " + LABELS[choice] + ". The answer is waiting for you at the end of the story.";
          feedback.hidden = false;
        }
      };
      buttons.forEach(function (b) {
        b.addEventListener("click", function () {
          var choice = b.getAttribute("data-choice");
          saveBet(choice);
          mark(choice);
          updateReveal();
        });
      });
      mark(readBet());
    }

    function updateReveal() {
      if (!reveal) { return; }
      var slot = reveal.querySelector("[data-quiz-verdict]");
      if (!slot) { return; }
      var bet = readBet();
      var answer = reveal.getAttribute("data-answer");
      if (!bet) {
        slot.textContent = "You did not place a bet at the start, so here is the answer straight away.";
      } else if (bet === answer) {
        slot.textContent = "You bet on " + LABELS[bet] + ". Well done: you saw it coming.";
      } else {
        slot.textContent = "You bet on " + LABELS[bet] + ". You are in good company: diversifying across groups sounds like the safe choice.";
      }
    }
    updateReveal();
  }

  function start() {
    progress();
    tableOfContents();
    quiz();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
