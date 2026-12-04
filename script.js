/* =========================================
   SURPRISE BENEDICTE
   JAVASCRIPT - INTERACTIONS ET ANIMATIONS
   ========================================= */

   document.addEventListener("DOMContentLoaded", () => {

    // Récupération des éléments HTML
    const welcomeScreen = document.getElementById("welcomeScreen");
    const mainContent = document.getElementById("mainContent");
    const openButton = document.getElementById("openSurprise");
    const envelope = document.getElementById("envelope");

    const backgroundMusic = document.getElementById("backgroundMusic");
    const musicButton = document.getElementById("musicButton");

    const memoryVideo = document.getElementById("memoryVideo");


    // =====================================
    // 1. OUVERTURE DE LA SURPRISE
    // =====================================

    openButton.addEventListener("click", () => {

        // Animation de l'enveloppe
        envelope.classList.add("open");

        // Petit délai avant d'afficher le site
        openButton.disabled = true;
        openButton.textContent = "Une surprise pour toi... ♡";

        setTimeout(() => {

            welcomeScreen.style.transition = "opacity 1s ease";
            welcomeScreen.style.opacity = "0";

            setTimeout(() => {

                welcomeScreen.hidden = true;
                mainContent.hidden = false;

                window.scrollTo({
                    top: 0,
                    behavior: "instant"
                });

                musicButton.classList.add("visible");

                // Démarrage de la musique après le clic
                startMusic();

            }, 1000);

        }, 700);

    });


    // =====================================
    // 2. MUSIQUE DE FOND
    // =====================================

    async function startMusic() {

        try {

            await backgroundMusic.play();

            musicButton.classList.add("playing");
            musicButton.textContent = "♫";
            musicButton.setAttribute("aria-label", "Mettre la musique en pause");

        } catch (error) {

            console.log(
                "La musique n'a pas démarré automatiquement. Utilise le bouton musique."
            );

            musicButton.classList.remove("playing");
            musicButton.textContent = "♫";

        }

    }


    // Bouton lecture / pause
    musicButton.addEventListener("click", async () => {

        if (backgroundMusic.paused) {

            await startMusic();

        } else {

            backgroundMusic.pause();

            musicButton.classList.remove("playing");
            musicButton.textContent = "♫";
            musicButton.setAttribute("aria-label", "Activer la musique");

        }

    });


    // Mise à jour si la musique est arrêtée
    backgroundMusic.addEventListener("ended", () => {

        musicButton.classList.remove("playing");

    });


    // =====================================
    // 3. CONTRÔLE VIDÉO
    // =====================================

    // Mettre la musique en pause pendant la lecture vidéo
    memoryVideo.addEventListener("play", () => {

        if (!backgroundMusic.paused) {

            backgroundMusic.pause();

            musicButton.classList.remove("playing");

        }

    });


    // Reprendre la musique après la vidéo
    memoryVideo.addEventListener("pause", () => {

        if (musicButton.classList.contains("visible")) {

            startMusic();

        }

    });


    memoryVideo.addEventListener("ended", () => {

        if (musicButton.classList.contains("visible")) {

            startMusic();

        }

    });


    // =====================================
    // 4. ANIMATION AU DÉFILEMENT
    // =====================================

    const animatedElements = document.querySelectorAll(
        ".gallery-item, .letter-card, .video-container, .section-heading, .final-content"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-element");

                    observerInstance.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15
        });


        animatedElements.forEach(element => {

            element.classList.add("hidden-element");
            observer.observe(element);

        });

    }


    // =====================================
    // 5. NAVIGATION FLUIDE
    // =====================================

    const navigationLinks = document.querySelectorAll(
        '.navigation a, .primary-link'
    );

    navigationLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // 6. MESSAGE DE BIENVENUE
    // =====================================

    console.log("Bienvenue dans la surprise de Bénédicte ♡");

});