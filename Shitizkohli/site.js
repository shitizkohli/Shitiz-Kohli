(function () {
  "use strict";

  function hideIfBroken(img) {
    var hide = function () {
      img.style.display = "none";
      if (img.parentNode && img.parentNode.id === "dpic") img.parentNode.style.display = "none";
    };
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  }
  Array.prototype.forEach.call(document.querySelectorAll("img.opt"), hideIfBroken);

  var tl = document.getElementById("timeline-list");
  if (tl && typeof TIMELINE !== "undefined" && TIMELINE.length) {
    var tips = { done: "done", active: "in progress", next: "up next" };
    TIMELINE.forEach(function (s) {
      var status = s.status === "done" || s.status === "active" ? s.status : "next";
      var li = document.createElement("li");
      li.className = "tl-item " + status;
      li.title = tips[status];

      var head = document.createElement("div");
      head.className = "tl-head";

      var name = document.createElement("span");
      name.className = "tl-name";
      name.textContent = s.title;
      head.appendChild(name);

      if (s.date) {
        var d = document.createElement("span");
        d.className = "tl-date";
        d.textContent = s.date;
        head.appendChild(d);
      }
      li.appendChild(head);

      if (s.summary) {
        var sum = document.createElement("div");
        sum.className = "tl-sum";
        sum.textContent = s.summary;
        li.appendChild(sum);
      }

      if (s.tags && s.tags.length) {
        var t = document.createElement("div");
        t.className = "tl-tags";
        t.textContent = s.tags.join(" · ");
        li.appendChild(t);
      }
      tl.appendChild(li);
    });
  }
  var vlist = document.getElementById("videos-list");
  if (typeof VIDEOS !== "undefined" && VIDEOS.length) {
    var vempty = document.getElementById("videos-empty");
    if (vempty) vempty.remove();
    VIDEOS.forEach(function (v) {
      var card = document.createElement("div");
      card.className = "card";

      var a = document.createElement("a");
      a.href = v.url || "https://www.youtube.com/watch?v=" + v.id;

      var box = document.createElement("div");
      box.className = "ccimg";
      var img = document.createElement("img");
      img.src = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";
      img.alt = v.title;
      img.loading = "lazy";
      box.appendChild(img);
      a.appendChild(box);

      var cap = document.createElement("div");
      cap.className = "cdesc";
      cap.textContent = v.title + (v.date ? " " + v.date : "");

      card.appendChild(a);
      card.appendChild(cap);
      vlist.appendChild(card);
    });
  } else if (vlist) {
    vlist.style.display = "none";
  }

  var wlist = document.getElementById("writing-list");
  if (typeof POSTS !== "undefined" && POSTS.length) {
    var wempty = document.getElementById("writing-empty");
    if (wempty) wempty.remove();
    POSTS.forEach(function (p) {
      var li = document.createElement("li");
      var d = document.createElement("span");
      d.className = "pdate";
      d.textContent = p.date;
      var a = document.createElement("a");
      a.href = p.url;
      a.textContent = p.title;
      li.appendChild(d);
      li.appendChild(a);
      if (p.summary) {
        var s = document.createElement("div");
        s.className = "psum";
        s.textContent = p.summary;
        li.appendChild(s);
      }
      wlist.appendChild(li);
    });
  } else if (wlist) {
    wlist.style.display = "none";
  }

  var ico = document.getElementById("iemail");
  var out = document.getElementById("demail");
  var shown = false;
  if (ico && out) {
    ico.addEventListener("click", function (e) {
      e.preventDefault();
      shown = !shown;
      out.textContent = "";
      if (shown) {
        var addr = ["kohlishitiz", "gmail.com"].join("@");
        var a = document.createElement("a");
        a.href = "mailto:" + addr;
        a.textContent = addr;
        out.appendChild(a);
      }
    });
  }

  var mpList = document.getElementById("main-projects-list");
  if (mpList && typeof MAIN_PROJECTS !== "undefined" && MAIN_PROJECTS.length) {
    MAIN_PROJECTS.forEach(function (p) {
      var card = document.createElement("div");
      card.className = "mp-card";

      var head = document.createElement("div");
      head.className = "mp-head";

      var name = document.createElement("span");
      name.className = "mp-name";
      name.textContent = p.title;
      head.appendChild(name);

      if (p.status) {
        var st = document.createElement("span");
        st.className = "mp-status";
        st.textContent = p.status;
        head.appendChild(st);
      }
      card.appendChild(head);

      if (p.tags && p.tags.length) {
        var tags = document.createElement("div");
        tags.className = "mp-tags";
        tags.textContent = p.tags.join(" · ");
        card.appendChild(tags);
      }

      if (p.summary) {
        var sum = document.createElement("p");
        sum.className = "mp-sum";
        sum.textContent = p.summary;
        card.appendChild(sum);
      }

      if (p.links && p.links.length) {
        var links = document.createElement("div");
        links.className = "mp-links";
        p.links.forEach(function (lk) {
          var a = document.createElement("a");
          a.href = lk.url;
          a.textContent = lk.label;
          links.appendChild(a);
        });
        card.appendChild(links);
      }

      mpList.appendChild(card);
    });
  }

  var themeBtn = document.getElementById("itheme");
  if (themeBtn) {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark" ||
      (!document.documentElement.getAttribute("data-theme") &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (isDark) themeBtn.classList.add("is-dark");
    themeBtn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { }
      themeBtn.classList.toggle("is-dark", next === "dark");
    });
  }
})();
