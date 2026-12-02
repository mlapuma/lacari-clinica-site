window.LACARI_TRACKING_CONFIG = {
    googleTagManagerId: 'GTM-KDSGXGST',
    googleAdsId: '',
    googleAdsConversionLabel: '',
    metaPixelId: ''
};

(function () {
    // Prevent duplicate initialization if the tracking script is included twice.
    if (window.__lacariTrackingInitialized) return;
    window.__lacariTrackingInitialized = true;

    const config = window.LACARI_TRACKING_CONFIG || {};
    const hasValue = value => typeof value === 'string' && value.trim() && !value.includes('XXXX');

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = window.gtag || gtag;

    const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid'];

    function getCampaignAttribution() {
        const query = new URLSearchParams(window.location.search);
        const current = Object.fromEntries(
            campaignKeys
                .map(key => [key, query.get(key)])
                .filter(([, value]) => value)
        );

        try {
            const stored = JSON.parse(sessionStorage.getItem('lacari_campaign') || '{}');
            const attribution = Object.keys(current).length ? current : stored;
            if (Object.keys(current).length) sessionStorage.setItem('lacari_campaign', JSON.stringify(current));
            return attribution;
        } catch (_error) {
            return current;
        }
    }

    function loadScript(src, id) {
        if (id && document.getElementById(id)) return;
        const script = document.createElement('script');
        script.async = true;
        script.src = src;
        if (id) script.id = id;
        document.head.appendChild(script);
    }

    function addClinicalReviewNotice() {
        if (document.querySelector('[data-clinical-review]')) return;
        const path = window.location.pathname;
        const isEducationalPage = path.includes('/blog/') || /-itaquera\.html$/.test(path) || path.includes('tratamento-de-canal-sem-dor');
        if (!isEducationalPage) return;

        const main = document.querySelector('main');
        if (!main) return;

        const intentOptions = [
            { pattern: /aparelho|ortodont/, intent: 'avaliacao_ortodontica', label: 'Quero avaliar meu alinhamento' },
            { pattern: /implante|protese|coroa/, intent: 'reabilitacao_oral', label: 'Quero recuperar um dente' },
            { pattern: /clareamento|faceta|lente/, intent: 'estetica_do_sorriso', label: 'Quero melhorar meu sorriso' },
            { pattern: /siso/, intent: 'avaliacao_de_siso', label: 'Quero avaliar meu siso' },
            { pattern: /infantil|crianca/, intent: 'odontopediatria', label: 'Quero agendar para uma criança' },
            { pattern: /canal|dor-de-dente|dente-quebrado/, intent: 'dor_ou_desconforto', label: 'Quero avaliar minha dor' },
            { pattern: /limpeza|profilaxia|gengiva|mau-halito/, intent: 'prevencao', label: 'Quero cuidar da prevenção' }
        ];
        const selectedIntent = intentOptions.find(option => option.pattern.test(path)) || {
            intent: 'avaliacao',
            label: 'Quero agendar uma avaliação'
        };
        const whatsappText = encodeURIComponent(`Olá, vim pelo site da LaCari e ${selectedIntent.label.toLowerCase()}.`);

        const section = document.createElement('section');
        section.className = 'section section-soft';
        section.setAttribute('data-clinical-review', 'true');
        section.innerHTML = `
            <div class="container">
                <div class="landing-card">
                    <h2>Orientações de saúde bucal</h2>
                    <p>Informações educativas da LaCari Odontologia. Consulte a equipe para avaliação individual e esclarecimento de dúvidas.</p>
                    <p>As informações não substituem consulta, exame clínico ou diagnóstico individual. Resultados e indicações variam conforme cada paciente.</p>
                    <p><a href="/sobre.html">Conheça a clínica</a> · <a href="/politica-editorial.html">Política editorial</a></p>
                    <div class="hero-actions">
                        <a class="btn btn-primary" data-intent="${selectedIntent.intent}" href="https://wa.me/5511910435529?text=${whatsappText}" target="_blank" rel="noopener noreferrer">${selectedIntent.label}</a>
                        <a class="btn btn-light" href="/tratamentos.html">Ver tratamentos</a>
                    </div>
                </div>
            </div>`;
        main.appendChild(section);
    }

    function addLocalAreaNavigation() {
        if (document.querySelector('[data-local-navigation]')) return;
        const filename = window.location.pathname.split('/').pop() || '';
        const isLocalPage = filename === 'dentista-avenida-pires-do-rio.html';
        if (!isLocalPage) return;

        const main = document.querySelector('main');
        if (!main) return;

        const section = document.createElement('section');
        section.className = 'section section-soft';
        section.setAttribute('data-local-navigation', 'true');
        section.innerHTML = `
          <div class="container">
            <div class="content-link-strip">
              <div>
                <strong>Atendimento na Avenida Pires do Rio, em Itaquera</strong>
                <span>A LaCari possui um único endereço no Jardim Norma. Consulte outras regiões atendidas e confirme a rota antes de sair.</span>
              </div>
              <div class="inline-actions">
                <a href="/areas-atendidas.html" class="btn btn-light">Ver bairros atendidos</a>
                <a href="/" class="btn btn-primary">Conhecer a clínica</a>
              </div>
            </div>
          </div>`;
        main.appendChild(section);
    }

    function addFooterCompliance() {
        const footer = document.querySelector('.footer');
        const footerContainer = footer?.querySelector('.container');
        if (!footerContainer) return;

        footer.querySelectorAll('span').forEach(span => {
            if (span.textContent.trim() === 'Avenida Pires do Rio, 3369 - Jardim Norma - São Paulo/SP') {
                span.textContent = 'Avenida Pires do Rio, 3369, salas 4 e 5 - Jardim Norma - São Paulo/SP';
            }
        });

        const items = [];
        if (!footer.textContent.includes('52.493.782/0001-41')) {
            items.push('<span>CNPJ 52.493.782/0001-41</span>');
        }
        if (!footer.querySelector('a[href*="politica-de-privacidade"]')) {
            items.push('<a href="/politica-de-privacidade.html">Política de Privacidade</a>');
        }
        if (!items.length) return;

        const compliance = document.createElement('div');
        compliance.className = 'footer-compliance';
        compliance.setAttribute('data-footer-compliance', 'true');
        compliance.innerHTML = items.join('');
        footerContainer.appendChild(compliance);
    }

    function addResponsiveNavigation() {
        const headerInner = document.querySelector('.header-inner');
        const nav = headerInner?.querySelector('.nav');
        if (!headerInner || !nav || headerInner.querySelector('.nav-toggle')) return;

        if (!nav.id) nav.id = 'internal-nav';
        const toggle = document.createElement('button');
        toggle.className = 'nav-toggle';
        toggle.type = 'button';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', nav.id);
        toggle.setAttribute('aria-label', 'Abrir menu');
        toggle.innerHTML = '<span></span><span></span><span></span>';
        headerInner.insertBefore(toggle, nav);

        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('is-open');
            toggle.classList.toggle('is-open', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
        });

        function closeMenu() {
            nav.classList.remove('is-open');
            toggle.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Abrir menu');
        }

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && nav.classList.contains('is-open')) {
                closeMenu();
                toggle.focus();
            }
        });
    }

    function applyTechnicalEnhancements() {
        document.documentElement.classList.add('js');
        document.querySelectorAll('a[target="_blank"]').forEach(link => {
            const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
            rel.add('noopener');
            rel.add('noreferrer');
            link.setAttribute('rel', Array.from(rel).join(' '));
        });
        document.querySelectorAll('img').forEach((image, index) => {
            if (!image.hasAttribute('decoding')) image.setAttribute('decoding', 'async');
            if (!image.hasAttribute('loading') && index > 0 && !image.closest('.landing-hero, .hero')) image.setAttribute('loading', 'lazy');
        });
        const canonical = document.querySelector('link[rel="canonical"]');
        if (canonical) {
            const canonicalUrl = new URL(canonical.href, window.location.origin);
            canonicalUrl.hostname = 'clinicalacari.com.br';
            canonicalUrl.protocol = 'https:';
            canonical.href = canonicalUrl.href;
        }
        addLocalAreaNavigation();
        addClinicalReviewNotice();
        addFooterCompliance();
        addResponsiveNavigation();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyTechnicalEnhancements, { once: true });
    else applyTechnicalEnhancements();

    if (hasValue(config.googleTagManagerId) && !document.getElementById('lacari-gtm')) {
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(config.googleTagManagerId)}`, 'lacari-gtm');
    }
    if (hasValue(config.googleAdsId)) {
        loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.googleAdsId)}`, 'lacari-google-ads');
        window.gtag('js', new Date());
        window.gtag('config', config.googleAdsId);
    }
    if (hasValue(config.metaPixelId)) {
        window.fbq = window.fbq || function () { window.fbq.callMethod ? window.fbq.callMethod.apply(window.fbq, arguments) : window.fbq.queue.push(arguments); };
        if (!window._fbq) window._fbq = window.fbq;
        window.fbq.push = window.fbq;
        window.fbq.loaded = true;
        window.fbq.version = '2.0';
        window.fbq.queue = [];
        loadScript('https://connect.facebook.net/en_US/fbevents.js', 'lacari-meta-pixel');
        window.fbq('init', config.metaPixelId);
        window.fbq('track', 'PageView');
    }

    window.lacariTrack = function (eventName, params = {}) {
        const payload = {
            event: eventName,
            page_path: window.location.pathname,
            page_title: document.title,
            ...getCampaignAttribution(),
            ...params
        };
        window.dataLayer.push(payload);

        // These events measure an attempted contact, not a confirmed conversation or booking.
        // GTM consumes the dataLayer event once; do not also send the same event through gtag.
        if (typeof window.fbq === 'function') {
            window.fbq('trackCustom', eventName, payload);
        }
    };

    document.addEventListener('click', event => {
        // Click targets may be text nodes or SVG children; resolve the nearest link safely.
        const target = event.target instanceof Element ? event.target : event.target?.parentElement;
        const link = target?.closest('a[href]');
        if (!link) return;

        const isWhatsApp = ['wa.me', 'api.whatsapp.com'].includes(link.hostname.toLowerCase());
        const isPhone = link.protocol === 'tel:';
        const isRoute = /(^|\.)google\.(?:com|com\.br|co\.uk|[a-z]{2})$/i.test(link.hostname) && /maps|dir/.test(link.href);
        if (!isWhatsApp && !isPhone && !isRoute) return;

        const section = link.closest('section');
        const sourceSection = section?.id || section?.classList?.[0] || 'global';
        const common = {
            link_url: link.protocol === 'tel:' ? 'tel:' : `${link.origin}${link.pathname}`,
            link_text: link.protocol === 'tel:' ? 'Telefone' : 'Rota',
            source_section: sourceSection,
            interaction_type: 'outbound_click'
        };

        if (isWhatsApp) {
            // WhatsApp paths may contain a patient's or clinic's phone number.
            // Keep only the verified origin in analytics.
            window.lacariTrack('whatsapp_click', { ...common, link_url: link.origin, link_text: 'WhatsApp', contact_channel: 'whatsapp', contact_status: 'initiated', intent: /^[a-z0-9_]{1,64}$/.test(link.dataset.intent || '') ? link.dataset.intent : 'unspecified' });
        } else if (isPhone) {
            window.lacariTrack('phone_click', common);
        } else if (isRoute) {
            window.lacariTrack('route_click', common);
        }
    });
    window.addEventListener('lacari:form_submit', event => {
        // Only approved, non-personal metadata may reach analytics.
        const detail = event.detail || {};
        const allowed = ['formName', 'sourcePath', 'source_section', 'contact_channel', 'interaction_type', 'intent'];
        const safe = Object.fromEntries(allowed
            .filter(key => typeof detail[key] === 'string' && (key === 'sourcePath' ? /^\/[a-zA-Z0-9_./-]{0,79}$/.test(detail[key]) && !detail[key].includes('..') : /^[a-zA-Z0-9_/-]{1,80}$/.test(detail[key])))
            .map(key => [key, detail[key]]));
        window.lacariTrack('form_submit', { ...safe, contact_status: 'initiated' });
    });
})();
