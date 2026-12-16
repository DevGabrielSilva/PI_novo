(function () {
    const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefereMenosMovimento || !("IntersectionObserver" in window)) {
        return;
    }

    const seletores = [
        ".secao-topo",
        ".lista .caixa",
        ".obras .obra",
        ".chamada",
        ".trajetoria-main",
        ".trajetoria-p",
        ".card-missao-visao",
        ".text-valores",
        ".card-valores",
        ".filtros-obras",
        ".card-obra",
        ".filtros-vagas",
        ".cabecalho-vagas",
        ".explicacao",
        ".form",
        ".painel",
        ".container section"
    ];

    const elementos = document.querySelectorAll(seletores.join(", "));
    if (!elementos.length) {
        return;
    }

    const ehMobile = window.matchMedia("(max-width: 560px)").matches;
    const intervalo = ehMobile ? 45 : 90;
    const duracaoBase = ehMobile ? 450 : 600;

    // Aplica atraso em cascata para cards dentro da mesma grade
    const grupos = ".lista, .obras, .missao-visao, .conatainer-card-valores-1, .grade-obras, .container";
    document.querySelectorAll(grupos).forEach(function (grupo) {
        const itens = grupo.querySelectorAll(".caixa, .obra, .card-missao-visao, .card-valores, .card-obra, section");
        itens.forEach(function (item, indice) {
            item.style.transitionDelay = (indice * intervalo) + "ms";
        });
    });

    elementos.forEach(function (elemento) {
        elemento.classList.add("animar-item");
    });

    document.documentElement.classList.add("js-animar");

    const observador = new IntersectionObserver(function (entradas, obs) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) {
                return;
            }

            const alvo = entrada.target;
            alvo.classList.add("visivel");
            obs.unobserve(alvo);

            const atraso = parseFloat(alvo.style.transitionDelay) || 0;
            setTimeout(function () {
                alvo.style.transitionDelay = "0ms";
                alvo.classList.add("animado");
            }, duracaoBase + atraso);
        });
    }, {
        threshold: ehMobile ? 0.08 : 0.12,
        rootMargin: ehMobile ? "0px 0px -15px 0px" : "0px 0px -30px 0px"
    });

    elementos.forEach(function (elemento) {
        observador.observe(elemento);
    });
})();
