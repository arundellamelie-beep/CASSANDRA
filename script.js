document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("intro");
    const page = document.getElementById("page");
    const loadingText = document.getElementById("loadingText");
    const bg = document.getElementById("bg");
  
    const wheelLeft = document.getElementById("wheelLeft");
    const wheelRight = document.getElementById("wheelRight");
    const rotatingWord = document.getElementById("rotatingWord");
    const menuToggle = document.getElementById("menuToggle");
    const menuOverlay = document.getElementById("menuOverlay");
    const menuClose = document.getElementById("menuClose");
    const wheelHeading = document.getElementById("wheelHeading");
    const missionSentences = document.querySelectorAll(".mission-sentence");
    const chamberGallery = document.getElementById("chamberGallery");



    document.body.classList.add("loading");

    const loaderImgs = Array.from(document.querySelectorAll(".loader-img"));
    let loaderIndex = 0;
    
    function showNextLoaderImage() {
      const current = loaderImgs[loaderIndex];
      const nextIndex = (loaderIndex + 1) % loaderImgs.length;
      const next = loaderImgs[nextIndex];
    
      current.classList.remove("active");
      next.classList.add("active");
    
      loaderIndex = nextIndex;
    }
    
    setInterval(showNextLoaderImage, 1000);
    
    window.addEventListener("load", () => {
      setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) loader.style.display = "none";
        document.body.classList.remove("loading");
      }, 3800);
    });

















  
    const years = [];
    for (let y = 1970; y <= 2026; y++) years.push(y);
  
    const total = years.length;
    const step = 360 / total;
    const radius = 290;
  
    let leftOffset = 0;
    let rightOffset = 0;
  
    function buildWheel(wheelEl, centerYear) {
      if (!wheelEl) return;
      wheelEl.innerHTML = "";
      const centerLabel = document.createElement("div");
      centerLabel.className = "center-year";
      centerLabel.textContent = centerYear;
      wheelEl.appendChild(centerLabel);
  
      years.forEach((year) => {
        const el = document.createElement("div");
        el.className = "number";
        el.textContent = year;
        wheelEl.appendChild(el);
      });
    }
  
    if (wheelLeft && wheelRight) {
      buildWheel(wheelLeft, 1970);
      buildWheel(wheelRight, 2026);
    }
  
    const leftCenterLabel = wheelLeft?.querySelector(".center-year");
    const rightCenterLabel = wheelRight?.querySelector(".center-year");
    const leftNumbers = wheelLeft ? wheelLeft.querySelectorAll(".number") : [];
    const rightNumbers = wheelRight ? wheelRight.querySelectorAll(".number") : [];
  
    function normalizeAngle(a) {
      return ((a % 360) + 360) % 360;
    }
  
    function shortestAngleDistance(a, b) {
      const diff = Math.abs(normalizeAngle(a) - normalizeAngle(b));
      return Math.min(diff, 360 - diff);
    }
  
    function updateWheel(numbers, centerLabel, offset, centerYear, direction = 1, activeTargetAngle = 0) {
      if (!centerLabel || !numbers.length) return;
  
      let bestIndex = 0;
      let bestDistance = Infinity;
  
      numbers.forEach((el, i) => {
        const year = years[i];
        const baseAngle = (year - centerYear) * step * direction;
        const angle = baseAngle + offset;
        const normalized = normalizeAngle(angle);
        const flip = normalized > 90 && normalized < 270;
  
        el.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translate(${radius}px) rotate(${flip ? 180 : 0}deg)`;
  
        const dist = shortestAngleDistance(normalized, activeTargetAngle);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestIndex = i;
        }
  
        el.classList.remove("active");
      });
  
      numbers[bestIndex].classList.add("active");
      centerLabel.textContent = years[bestIndex];
      centerLabel.classList.add("active");
    }
  

    function renderWheels() {
        let leftYear = years[Math.max(0, Math.min(years.length - 1, Math.round(leftOffset / step) + 1970 - 1970))];
        let rightYear = years[Math.max(0, Math.min(years.length - 1, Math.round(rightOffset / step) + 2026 - 1970))];
      
        if (leftYear > rightYear) {
          leftYear = rightYear;
        }
      
        updateWheel(leftNumbers, leftCenterLabel, leftOffset, leftYear, 1, 0);
        updateWheel(rightNumbers, rightCenterLabel, rightOffset, rightYear, -1, 180);
      }

  
    function onWheelOnLeft(e) {
      e.preventDefault();
      e.stopPropagation();
      leftOffset += e.deltaY * 0.2;
      renderWheels();
    }
  
    function onWheelOnRight(e) {
      e.preventDefault();
      e.stopPropagation();
      rightOffset += e.deltaY * 0.2;
      renderWheels();
    }
  
    if (wheelLeft) wheelLeft.addEventListener("wheel", onWheelOnLeft, { passive: false });
    if (wheelRight) wheelRight.addEventListener("wheel", onWheelOnRight, { passive: false });
  
    const words = ["experience.", "observation.", "narrative.", "atmosphere."];
    let wordIndex = 0;
    let wordBusy = false;
  
    function setWord(nextIndex) {
      if (!rotatingWord || wordBusy || nextIndex === wordIndex) return;
      wordBusy = true;
      rotatingWord.classList.add("fade");
      setTimeout(() => {
        rotatingWord.textContent = words[nextIndex];
        rotatingWord.classList.remove("fade");
        wordIndex = nextIndex;
        wordBusy = false;
      }, 300);
    }
  
    if (rotatingWord) {
      setInterval(() => {
        setWord((wordIndex + 1) % words.length);
      }, 3000);
    }
  
    if (menuToggle && menuOverlay && menuClose) {
      menuToggle.addEventListener("click", () => {
        menuOverlay.classList.add("open");
      });
  
      menuClose.addEventListener("click", () => {
        menuOverlay.classList.remove("open");
      });
  
      menuOverlay.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const target = document.querySelector(link.getAttribute("href"));
          if (target) {
            menuOverlay.classList.remove("open");
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
    }
  
    const colorStops = ["#2062ff", "#ff407a", "#ff6a30", "#d6ed3e"].map((hex) => {
      const c = hex.replace("#", "");
      return {
        r: parseInt(c.slice(0, 2), 16),
        g: parseInt(c.slice(2, 4), 16),
        b: parseInt(c.slice(4, 6), 16)
      };
    });
  
    function rgbToHex(r, g, b) {
      return "#" + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
    }
  
    function mixColors(c1, c2, t) {
      return rgbToHex(
        c1.r + (c2.r - c1.r) * t,
        c1.g + (c2.g - c1.g) * t,
        c1.b + (c2.b - c1.b) * t
      );
    }
  
    function updateBackground() {
      if (!bg) return;
      const scrollY = window.scrollY;
      const totalScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / totalScroll));
      const segment = 1 / (colorStops.length - 1);
      const index = Math.min(colorStops.length - 2, Math.floor(progress / segment));
      const localT = (progress - index * segment) / segment;
      bg.style.backgroundColor = mixColors(colorStops[index], colorStops[index + 1], localT);
    }
  
    function updateMissionSentences() {
      const centerY = window.innerHeight * 0.52;
  
      missionSentences.forEach((sentence) => {
        const rect = sentence.getBoundingClientRect();
        const sentenceCenter = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - sentenceCenter);
        const maxDistance = window.innerHeight * 0.45;
        const t = Math.min(1, distance / maxDistance);
  
        const blur = t * 1.5;
        const opacity = 1 - t * 0.45;
        const scale = 1 + (1 - t) * 0.02;
  
        sentence.style.filter = `blur(${blur}px)`;
        sentence.style.opacity = opacity.toFixed(2);
        sentence.style.transform = `scale(${scale})`;
  
        if (distance < 140) {
          sentence.classList.add("active");
        } else {
          sentence.classList.remove("active");
        }
      });
    }
  
    if (chamberGallery) {
        const items = Array.from(chamberGallery.querySelectorAll(".chamber-item"));
        let snapTimer = null;
        let ticking = false;
      
        function updateCentered() {
          const galleryRect = chamberGallery.getBoundingClientRect();
          const centerX = galleryRect.left + galleryRect.width / 2;
      
          let closestItem = null;
          let closestDistance = Infinity;
      
          items.forEach((item) => {
            const itemRect = item.getBoundingClientRect();
            const itemCenter = itemRect.left + itemRect.width / 2;
            const distance = Math.abs(centerX - itemCenter);
      
            item.classList.remove("centered");
      
            if (distance < closestDistance) {
              closestDistance = distance;
              closestItem = item;
            }
          });
      
          if (closestItem) closestItem.classList.add("centered");
          ticking = false;
        }
      
        function requestUpdate() {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateCentered);
          }
        }
      
        function snapToClosest() {
          const galleryRect = chamberGallery.getBoundingClientRect();
          const centerX = galleryRect.left + galleryRect.width / 2;
      
          let closestItem = null;
          let closestDistance = Infinity;
      
          items.forEach((item) => {
            const itemRect = item.getBoundingClientRect();
            const itemCenter = itemRect.left + itemRect.width / 2;
            const distance = Math.abs(centerX - itemCenter);
      
            if (distance < closestDistance) {
              closestDistance = distance;
              closestItem = item;
            }
          });
      
          if (!closestItem) return;
      
          const itemRect = closestItem.getBoundingClientRect();
          const itemCenter = itemRect.left + itemRect.width / 2;
          const delta = itemCenter - centerX;
      
          chamberGallery.scrollBy({ left: delta, behavior: "smooth" });
          setTimeout(requestUpdate, 220);
        }
      
        chamberGallery.addEventListener("scroll", () => {
          requestUpdate();
          clearTimeout(snapTimer);
          snapTimer = setTimeout(snapToClosest, 120);
        }, { passive: true });
      
        window.addEventListener("resize", requestUpdate);
      
        setTimeout(() => {
          requestUpdate();
          snapToClosest();
        }, 120);
      }









  
    if (wheelHeading) {
      const line1 = "Rotate the timeline to experience";
      const line2 = "environmental change over time.";
      const typeSpeed = 120;
      const holdTime = 4000;
  
      function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
      }
  
      async function typeText(text) {
        for (let i = 0; i < text.length; i++) {
          wheelHeading.innerHTML += text[i] === " " ? "&nbsp;" : text[i];
          await sleep(typeSpeed);
        }
      }
  
      async function loopHeading() {
        while (true) {
          wheelHeading.innerHTML = "";
          await typeText(line1);
          wheelHeading.innerHTML += "<br>";
          await typeText(line2);
          await sleep(holdTime);
        }
      }
  
      loopHeading();
    }
  
    if (missionSentences.length) {
      window.addEventListener("scroll", updateMissionSentences, { passive: true });
      window.addEventListener("resize", updateMissionSentences);
      updateMissionSentences();
    }
  
    window.addEventListener("scroll", updateBackground, { passive: true });
    window.addEventListener("resize", updateBackground);
  
    updateBackground();
    renderWheels();
  
    window.addEventListener("load", () => {
      setTimeout(() => {
        if (intro) intro.style.display = "none";
        if (page) page.classList.add("show");
      }, 2000);
    });
  });










