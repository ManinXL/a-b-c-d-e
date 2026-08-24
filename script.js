/* =========================================================
   ELEMENTOS
========================================================= */

const opening =
  document.getElementById("opening");

const page =
  document.getElementById("page");

const openBtn =
  document.getElementById("open-btn");

const audio =
  document.getElementById("audio");

const musicBtn =
  document.getElementById("music-btn");

const miniMusic =
  document.getElementById("music-mini");

const vinyl =
  document.getElementById("vinyl");

const equalizer =
  document.getElementById("equalizer");

const progress =
  document.getElementById("progress");

const progressBar =
  document.querySelector(".progress-bar");

const currentTime =
  document.getElementById("current-time");

const duration =
  document.getElementById("duration");

const volumeBtn =
  document.getElementById("volume-btn");

const lightbox =
  document.getElementById("lightbox");

const lightboxImage =
  document.getElementById("lightbox-image");

const closeLightbox =
  document.getElementById("close-lightbox");

const heartBtn =
  document.getElementById("heart-btn");

const heartsLayer =
  document.getElementById("hearts");

const toast =
  document.getElementById("toast");


let toastTimer;


/* =========================================================
   FORMATAR TEMPO
========================================================= */

function formatTime(seconds) {

  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const mins =
    Math.floor(seconds / 60);

  const secs =
    Math
      .floor(seconds % 60)
      .toString()
      .padStart(2, "0");

  return `${mins}:${secs}`;
}


/* =========================================================
   ESTADO DA MÚSICA
========================================================= */

function setPlayingState(isPlaying) {

  musicBtn.textContent =
    isPlaying
      ? "⏸"
      : "▶";

  miniMusic.textContent =
    isPlaying
      ? "Ⅱ"
      : "♫";

  equalizer.classList.toggle(
    "playing",
    isPlaying
  );

  vinyl.style.animationPlayState =
    isPlaying
      ? "running"
      : "paused";
}


/* =========================================================
   TOCAR / PAUSAR
========================================================= */

async function toggleMusic() {

  try {

    if (audio.paused) {

      await audio.play();

    } else {

      audio.pause();

    }

  } catch (error) {

    showToast(
      "Clique novamente para iniciar a música ♥"
    );

    console.error(
      "Não foi possível iniciar o áudio:",
      error
    );

  }

}


/* =========================================================
   ABRIR EXPERIÊNCIA
========================================================= */

openBtn.addEventListener(
  "click",
  () => {

    opening.classList.add(
      "closed"
    );

    setTimeout(
      () => {

        page.classList.remove(
          "is-hidden"
        );

        page.classList.add(
          "visible"
        );

        document.body.classList.remove(
          "modal-open"
        );

        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });

      },
      450
    );

    setTimeout(
      createAmbientHeart,
      650
    );

  }
);


/* =========================================================
   BOTÕES DA MÚSICA
========================================================= */

musicBtn.addEventListener(
  "click",
  toggleMusic
);

miniMusic.addEventListener(
  "click",
  toggleMusic
);


/* =========================================================
   EVENTOS DO ÁUDIO
========================================================= */

audio.addEventListener(
  "play",
  () => {

    setPlayingState(true);

  }
);


audio.addEventListener(
  "pause",
  () => {

    setPlayingState(false);

  }
);


audio.addEventListener(
  "loadedmetadata",
  () => {

    duration.textContent =
      formatTime(
        audio.duration
      );

  }
);


audio.addEventListener(
  "timeupdate",
  () => {

    if (!audio.duration) {
      return;
    }

    const percentage =
      (
        audio.currentTime /
        audio.duration
      ) * 100;

    progress.style.width =
      `${percentage}%`;

    currentTime.textContent =
      formatTime(
        audio.currentTime
      );

  }
);


audio.addEventListener(
  "ended",
  () => {

    setPlayingState(false);

    progress.style.width =
      "0%";

    currentTime.textContent =
      "0:00";

  }
);


/* =========================================================
   BARRA DE PROGRESSO
========================================================= */

progressBar.addEventListener(
  "click",
  (event) => {

    if (!audio.duration) {
      return;
    }

    const rect =
      progressBar.getBoundingClientRect();

    const ratio =
      (
        event.clientX -
        rect.left
      ) / rect.width;

    audio.currentTime =
      Math.max(
        0,
        Math.min(
          1,
          ratio
        )
      ) * audio.duration;

  }
);


/* =========================================================
   VOLUME
========================================================= */

volumeBtn.addEventListener(
  "click",
  () => {

    audio.muted =
      !audio.muted;

    volumeBtn.textContent =
      audio.muted
        ? "◉"
        : "◖";

  }
);


/* =========================================================
   REVEAL AO ROLAR
========================================================= */

const observer =
  new IntersectionObserver(
    (entries) => {

      entries.forEach(
        (entry) => {

          if (
            entry.isIntersecting
          ) {

            entry.target.classList.add(
              "visible"
            );

          }

        }
      );

    },
    {
      threshold: 0.12
    }
  );


document
  .querySelectorAll(".reveal")
  .forEach(
    (el) => {

      observer.observe(el);

    }
  );


/* =========================================================
   GALERIA / LIGHTBOX
========================================================= */

document
  .querySelectorAll(".photo-card")
  .forEach(
    (card) => {

      card.addEventListener(
        "click",
        () => {

          const src =
            card.dataset.image;

          lightboxImage.src =
            src;

          lightbox.classList.add(
            "open"
          );

          lightbox.setAttribute(
            "aria-hidden",
            "false"
          );

          document.body.classList.add(
            "modal-open"
          );

        }
      );

    }
  );


/* =========================================================
   FECHAR LIGHTBOX
========================================================= */

function closeModal() {

  lightbox.classList.remove(
    "open"
  );

  lightbox.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.classList.remove(
    "modal-open"
  );

}


closeLightbox.addEventListener(
  "click",
  closeModal
);


lightbox.addEventListener(
  "click",
  (event) => {

    if (
      event.target === lightbox
    ) {

      closeModal();

    }

  }
);


/* =========================================================
   ESC PARA FECHAR
========================================================= */

document.addEventListener(
  "keydown",
  (event) => {

    if (
      event.key === "Escape"
    ) {

      closeModal();

    }

  }
);


/* =========================================================
   CRIAR CORAÇÃO
========================================================= */

function createHeart(
  x = Math.random() * 100,
  size = 12 + Math.random() * 14
) {

  const heart =
    document.createElement(
      "span"
    );

  heart.className =
    "floating-heart";

  heart.textContent =
    Math.random() > .35
      ? "♥"
      : "✦";

  heart.style.left =
    `${x}%`;

  heart.style.fontSize =
    `${size}px`;

  heart.style.animationDuration =
    `${5 + Math.random() * 5}s`;

  heartsLayer.appendChild(
    heart
  );


  setTimeout(
    () => {

      heart.remove();

    },
    10500
  );

}


/* =========================================================
   CORAÇÕES AUTOMÁTICOS
========================================================= */

function createAmbientHeart() {

  createHeart();

  setTimeout(
    createAmbientHeart,
    2600 +
      Math.random() * 2400
  );

}


/* =========================================================
   CORAÇÕES DO BOTÃO
========================================================= */

heartBtn.addEventListener(
  "click",
  () => {

    for (
      let i = 0;
      i < 18;
      i++
    ) {

      setTimeout(
        () => {

          createHeart(
            40 +
              Math.random() * 20,
            10 +
              Math.random() * 18
          );

        },
        i * 55
      );

    }

    showToast(
      "Eu te amo, Yasmim ♥"
    );

  }
);


/* =========================================================
   TOAST
========================================================= */

function showToast(message) {

  clearTimeout(
    toastTimer
  );

  toast.textContent =
    message;

  toast.classList.add(
    "show"
  );

  toastTimer =
    setTimeout(
      () => {

        toast.classList.remove(
          "show"
        );

      },
      2600
    );

}


/* =========================================================
   EFEITO 3D NAS FOTOS
========================================================= */

document.addEventListener(
  "pointermove",
  (event) => {

    const cards =
      document.querySelectorAll(
        ".photo-card"
      );


    cards.forEach(
      (card) => {

        if (
          window.innerWidth < 900
        ) {
          return;
        }


        const rect =
          card.getBoundingClientRect();


        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;


        if (inside) {

          const x =
            (
              event.clientX -
              rect.left
            ) /
            rect.width -
            0.5;


          const y =
            (
              event.clientY -
              rect.top
            ) /
            rect.height -
            0.5;


          card.style.transform =
            `
              perspective(800px)
              rotateY(${x * 5}deg)
              rotateX(${y * -5}deg)
              translateY(-8px)
            `;

        } else {

          card.style.transform =
            "";

        }

      }
    );

  }
);


/* =========================================================
   ESTADO INICIAL
========================================================= */

equalizer.classList.remove(
  "playing"
);

setPlayingState(false);