
(function () {
  function startIntro() {
    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) return;

    try {
      if (sessionStorage.getItem("sadoIntro")) return;
    } catch (e) {}

    const logo = document.querySelector(".logo");
    const symbol = document.querySelector(".symbol");
    const brand = document.querySelector(".brand");

    if (!logo || !symbol || !brand) return;

    const style = document.createElement("style");

    style.textContent = `
      #sado-intro {
        position: fixed;
        inset: 0;
        z-index: 99999;
        overflow: hidden;
        background: #061321;
        color: white;
        font-family: Arial, sans-serif;
      }

      .sado-curtain {
        position: absolute;
        inset: 0;
        background: radial-gradient(
          ellipse at center,
          #123d62,
          #061321 70%
        );
        transition: transform 1.2s
          cubic-bezier(.65,0,.2,1);
      }

      .sado-intro-logo {
        position: absolute;
        left: 50%;
        top: 40%;
        display: flex;
        align-items: center;
        gap: 20px;
        transform: translate(-50%,-50%);
      }

      .sado-big-s {
        font-size: clamp(100px,30vw,210px);
        font-weight: 900;
        font-style: italic;
        line-height: 1.1;
        padding-right: 12px;
        background: linear-gradient(
          145deg,
          #e0f7ff,
          #65d5ff 20%,
          #168ddf 45%,
          #064578 75%,
          #39bfff
        );
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-stroke: .6px #75d5ff;
        filter:
          drop-shadow(3px 3px 0 #126cb0)
          drop-shadow(5px 5px 0 #093c69)
          drop-shadow(0 0 22px #168dff88);
        animation: sadoAppear 1.4s both;
      }

      .sado-intro-brand {
        font-size: clamp(30px,9vw,70px);
        font-weight: 900;
        letter-spacing: 2px;
        animation: sadoBrand 1s .8s both;
      }

      .sado-intro-brand small {
        display: block;
        font-size: .28em;
        letter-spacing: .35em;
        color: #8ed9ff;
        margin-top: 8px;
      }

      .sado-welcome {
        position: absolute;
        top: 61%;
        left: 5%;
        width: 90%;
        text-align: center;
        animation: sadoWelcome 1s 1.5s both;
        transition: opacity .4s;
      }

      .sado-welcome h2 {
        font-size: clamp(22px,5vw,38px);
        margin: 0 0 18px;
      }

      .sado-welcome p {
        color: #a0b8ce;
        font-size: 15px;
        line-height: 1.8;
      }

      .sado-values {
        margin-top: 25px;
        color: #8ed9ff;
        font-size: 11px;
        letter-spacing: 3px;
      }

      .sado-loading {
        width: 160px;
        height: 3px;
        background: #193c55;
        margin: 30px auto;
        border-radius: 5px;
        overflow: hidden;
      }

      .sado-loading::after {
        content: "";
        display: block;
        height: 100%;
        background: #38bdf8;
        box-shadow: 0 0 12px #38bdf8;
        animation: sadoLoad 3.6s linear both;
      }

      #sado-skip {
        position: absolute;
        right: 20px;
        bottom: 25px;
        background: transparent;
        border: 1px solid #24516e;
        color: #a0b8ce;
        padding: 10px 16px;
        border-radius: 20px;
        cursor: pointer;
      }

      @keyframes sadoAppear {
        from {
          opacity: 0;
          transform: scale(.3) rotateY(100deg);
        }
        to {
          opacity: 1;
          transform: scale(1) rotateY(0deg);
        }
      }

      @keyframes sadoBrand {
        from {
          opacity: 0;
          transform: translateX(-45px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes sadoWelcome {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes sadoLoad {
        from { width: 0; }
        to { width: 100%; }
      }
    `;

    document.head.appendChild(style);

    const intro = document.createElement("div");

    intro.id = "sado-intro";

    intro.innerHTML = `
      <div class="sado-curtain"></div>

      <div class="sado-intro-logo">
        <div class="sado-big-s">S</div>

        <div class="sado-intro-brand">
          SADO
          <small>LOJİSTİK</small>
        </div>
      </div>

      <div class="sado-welcome">
        <h2>Geleceği Birlikte Taşıyoruz.</h2>

        <p>
          Mesafeleri kısaltan teknoloji,<br>
          güvenle ulaşan her gönderi.
        </p>

        <div class="sado-values">
          GÜVEN • HIZ • TEKNOLOJİ
        </div>

        <div class="sado-loading"></div>
      </div>

      <button id="sado-skip">
        Geç
      </button>
    `;

    document.body.appendChild(intro);

    const previousOverflow =
      document.body.style.overflow;

    const previousVisibility =
      logo.style.visibility;

    document.body.style.overflow = "hidden";
    logo.style.visibility = "hidden";

    let finished = false;
    let timer;

    function finish() {
      if (finished) return;
      finished = true;

      clearTimeout(timer);

      intro.remove();
      style.remove();

      logo.style.visibility =
        previousVisibility;

      document.body.style.overflow =
        previousOverflow;

      try {
        sessionStorage.setItem("sadoIntro","1");
      } catch (e) {}
    }

    function moveToHeader() {
      if (finished) return;

      const movingS =
        intro.querySelector(".sado-big-s");

      const movingBrand =
        intro.querySelector(".sado-intro-brand");

      const curtain =
        intro.querySelector(".sado-curtain");

      const welcome =
        intro.querySelector(".sado-welcome");

      function move(element, target) {
        const from =
          element.getBoundingClientRect();

        const to =
          target.getBoundingClientRect();

        element.style.animation = "none";
        element.style.position = "fixed";
        element.style.left = from.left + "px";
        element.style.top = from.top + "px";
        element.style.margin = "0";
        element.style.transformOrigin = "top left";

        intro.appendChild(element);

        element.animate([
          {
            transform: "translate(0,0) scale(1)"
          },
          {
            transform:
              "translate(" +
              (to.left - from.left) + "px," +
              (to.top - from.top) + "px) scale(" +
              (to.width / from.width) + "," +
              (to.height / from.height) + ")"
          }
        ], {
          duration: 1200,
          easing: "cubic-bezier(.65,0,.2,1)",
          fill: "forwards"
        });
      }

      welcome.style.opacity = "0";

      intro.style.background = "transparent";

      curtain.style.transform =
        "translateY(-100%)";

      move(movingS, symbol);
      move(movingBrand, brand);

      timer = setTimeout(finish, 1200);
    }

    document.getElementById("sado-skip")
      .addEventListener("click", finish);

    timer = setTimeout(moveToHeader, 3600);
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      startIntro
    );
  } else {
    startIntro();
  }
})();
