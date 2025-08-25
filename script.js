    const body = document.body;
    body.style.margin = "0";
    body.style.height = "100vh";
    body.style.display = "grid";
    body.style.placeItems = "center";
    body.style.fontFamily = "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif";
    body.style.background = "linear-gradient(135deg,#d5a52f,#d96a32,#c2a12a)";

    const panel = document.getElementById("panel");
    panel.style.display = "flex";
    panel.style.gap = "40px";
    panel.style.padding = "40px 48px";
    panel.style.borderRadius = "16px";
    panel.style.background = "linear-gradient(135deg,#ffb02e,#f59e0b)";
    panel.style.boxShadow = "0 14px 30px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.12)";

    const cards = document.querySelectorAll(".card");
    cards.forEach(c => {
      c.style.width = "220px";
      c.style.height = "240px";
      c.style.borderRadius = "14px";
      c.style.background = "black";
      c.style.display = "flex";
      c.style.flexDirection = "column";
      c.style.alignItems = "center";
      c.style.justifyContent = "center";
      c.style.boxShadow = "0 16px 24px rgba(0,0,0,0.4)";
    });

    
    const nums = document.querySelectorAll(".num");
    nums.forEach(n => {
      n.style.fontSize = "88px";
      n.style.lineHeight = "1";
      n.style.color = "white";
      n.style.fontWeight = "700";
      n.style.letterSpacing = "2px";
      n.style.marginBottom = "18px";
    });

    const labels = document.querySelectorAll(".label");
    labels.forEach(l => {
      l.style.color = "rgba(255,255,255,0.8)";
      l.style.fontSize = "20px";
    });

    
    const hEl = document.getElementById("hours");
    const mEl = document.getElementById("minutes");
    const sEl = document.getElementById("seconds");

    function pad(n) { return String(n).padStart(2, "0"); }

    function tick() {
      const now = new Date();
      hEl.textContent = pad(now.getHours());
      mEl.textContent = pad(now.getMinutes());
      sEl.textContent = pad(now.getSeconds());
    }

    tick();               
    setInterval(tick, 1000);