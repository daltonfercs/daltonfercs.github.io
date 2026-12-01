(function () {
    // Navegación entre secciones
    [...document.querySelectorAll(".control")].forEach(button => {
        button.addEventListener("click", function () {
            document.querySelector(".active-btn").classList.remove("active-btn");
            this.classList.add("active-btn");
            document.querySelector(".active").classList.remove("active");
            document.getElementById(button.dataset.id).classList.add("active");
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // Cambio de tema claro / oscuro
    document.querySelector(".theme-btn").addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });

    // Filtros de proyectos (Todos / Código Disponible / Privado)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active-filter"));
            btn.classList.add("active-filter");

            const filter = btn.dataset.filter;
            projectCards.forEach(card => {
                const visibility = card.dataset.visibility;
                if (filter === "all" || visibility === filter) {
                    card.classList.remove("hidden-card");
                } else {
                    card.classList.add("hidden-card");
                }
            });
        });
    });

    // Modal de detalles de proyecto (soporta GitHub, APK o ambos botones a la vez)
    const modal = document.getElementById("projectModal");
    const modalClose = document.getElementById("modalClose");
    const modalTitle = document.getElementById("modalTitle");
    const modalType = document.getElementById("modalType");
    const modalSummary = document.getElementById("modalSummary");
    const modalHighlights = document.getElementById("modalHighlights");
    const modalStack = document.getElementById("modalStack");
    const modalFooter = document.getElementById("modalFooter");

    document.querySelectorAll(".open-modal-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            modalTitle.textContent = btn.dataset.title;
            modalType.textContent = btn.dataset.type;
            modalSummary.textContent = btn.dataset.summary;

            modalHighlights.innerHTML = "";
            (btn.dataset.highlights || "").split("|").forEach(item => {
                if (item.trim()) {
                    const li = document.createElement("li");
                    li.textContent = item.trim();
                    modalHighlights.appendChild(li);
                }
            });

            modalStack.innerHTML = "";
            (btn.dataset.stack || "").split(",").forEach(tech => {
                if (tech.trim()) {
                    const span = document.createElement("span");
                    span.textContent = tech.trim();
                    modalStack.appendChild(span);
                }
            });

            modalFooter.innerHTML = "";
            const hasRepo = Boolean(btn.dataset.repo && btn.dataset.repo.trim());
            const hasApk = Boolean(btn.dataset.apk && btn.dataset.apk.trim());

            // Si no tiene repositorio público, mostrar nota de confidencialidad
            if (!hasRepo) {
                const note = document.createElement("span");
                note.className = "proj-private-note";
                note.innerHTML = '<i class="fas fa-lock"></i> Código fuente privado por acuerdo comercial o confidencialidad.';
                modalFooter.appendChild(note);
            }

            // Contenedor de botones de acción (permite mostrar Descargar APK y Ver GitHub juntos)
            if (hasApk || hasRepo) {
                const actionsWrap = document.createElement("div");
                actionsWrap.className = "modal-footer-actions";

                if (hasApk) {
                    const apkLink = document.createElement("a");
                    apkLink.href = btn.dataset.apk;
                    apkLink.target = "_blank";
                    apkLink.setAttribute("download", "");
                    apkLink.className = "proj-btn proj-btn-primary";
                    apkLink.innerHTML = '<i class="fab fa-android"></i> Descargar APK';
                    actionsWrap.appendChild(apkLink);
                }

                if (hasRepo) {
                    const repoLink = document.createElement("a");
                    repoLink.href = btn.dataset.repo;
                    repoLink.target = "_blank";
                    repoLink.className = hasApk ? "proj-btn proj-btn-outline" : "proj-btn proj-btn-primary";
                    repoLink.innerHTML = '<i class="fab fa-github"></i> Ver en GitHub';
                    actionsWrap.appendChild(repoLink);
                }

                modalFooter.appendChild(actionsWrap);
            }

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    const closeModal = () => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    };

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", e => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
})();
