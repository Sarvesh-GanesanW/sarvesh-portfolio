const REORDER_MS = 260;
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
const COPY_RESET_MS = 2000;

const RESUME_BY_LENS = {
    all: 'Sarvesh_Resume.pdf',
    ai: 'Sarvesh_Resume_AI.pdf',
    data: 'Sarvesh_Resume_Data.pdf',
    infra: 'Sarvesh_Resume_Infra.pdf'
};

const RESUME_NOTE_BY_LENS = {
    all: 'PDF',
    ai: 'AI PDF',
    data: 'Data PDF',
    infra: 'Infra PDF'
};

const SYSTEM_INSPECTOR = {
    'd-analyst': {
        layer: 'AI & Agents',
        title: 'Agentic AI Analyst',
        description:
            'Queries databases, builds charts and dashboards, runs notebook and ETL code, diagnoses failed jobs from logs, and generates PDF, DOCX, and XLSX deliverables. Risky writes pause at a human approval gate, and active runs can be steered mid-flight.',
        specs: [
            '100 tools across query, visualization, ETL, and debugging',
            '14 models across Anthropic, OpenAI, xAI, and Moonshot',
            'MCP server with OAuth and 1,200+ automated tests'
        ],
        href: '#d-analyst',
        linkText: 'Jump to AI Analyst details'
    },
    'd-lineage': {
        layer: 'Governance & Semantics',
        title: 'Ontology Studio, Lineage, and Agent Builder',
        description:
            'Keeps a steward-reviewed semantic layer of entities, metrics, and rules that grounds chat and agent answers with citations and drift detection. Column-level lineage traces metrics through Spark, DuckDB, Iceberg SQL, and 75+ connectors, paired with a no-code Agent Builder.',
        specs: [
            'Runtime capture, static code compiler, and OpenLineage events',
            'Presidio PII redaction and ONNX content guardrails',
            'AI-judge quality scoring, governance evidence, and quotas'
        ],
        href: '#d-lineage',
        linkText: 'Jump to Ontology & Lineage details'
    },
    'd-retrieval': {
        layer: 'Retrieval & RAG',
        title: 'Hybrid Retrieval Pipeline',
        description:
            'Runs dense vector search and lexical full-text search together in one Postgres/pgvector query, fuses ranks, and applies a neural reranker under a strict timeout. Scanned PDFs go through an isolated OCR worker, with keyword-only and unranked fallbacks under load.',
        specs: [
            'Cut document answer latency 90%, from ~10 s to under 1 s',
            'Single-query pgvector + full-text rank fusion',
            'Graceful degradation when reranking or embeddings slow down'
        ],
        href: '#d-retrieval',
        linkText: 'Jump to Hybrid Retrieval details'
    },
    'd-ledger': {
        layer: 'Cost & Routing',
        title: 'LLM Cost Ledger and Complexity Router',
        description:
            'Reserves budget before every model call and settles exact spend afterward, releasing the remainder. Requests are sorted by complexity to assign token budgets and route background tasks like log analysis to lighter models alongside four-layer prompt caching.',
        specs: [
            'Atomic reserve-before-call, settle-after-call accounting',
            '~11x cost cut on background log analysis in live evaluations',
            'Four-layer prompt caching and complexity-based routing'
        ],
        href: '#d-ledger',
        linkText: 'Jump to Cost Ledger details'
    },
    'd-lakehouse': {
        layer: 'Lakehouse & Compute',
        title: 'Terabyte-Scale Apache Iceberg Lakehouse',
        description:
            'Runs Spark 4, Iceberg 1.11, and DuckDB behind a REST catalog. Every SQL statement is authorized for the caller, masked by policy, and audited. External engines receive scoped credentials, and async queries stream resumable Arrow-paged results on pooled session pods.',
        specs: [
            '100M+ rows queried in under 10 s at TB scale',
            'Per-statement authorization, policy masking, and audit trail',
            'Policy-aware Redis result caching and sandboxed execution'
        ],
        href: '#d-lakehouse',
        linkText: 'Jump to Lakehouse details'
    },
    'd-headroom': {
        layer: 'Infrastructure & MLOps',
        title: 'headroom-scaler and Kubernetes MLOps',
        description:
            'A Kubernetes node autoscaler written from scratch in Python that provisions capacity ahead of scheduled demand with bin-packed spare room per PriorityClass, without ever evicting or binding a pod. Runs alongside MLflow, Jupyter on EKS, and GPU runtimes.',
        specs: [
            'Plans 5,000 pods across 100 nodes in ~15 ms',
            'Lease-based leader election, AWS & KWOK providers, Helm chart',
            '130+ tests and 99.9% uptime across multi-tenant clusters'
        ],
        href: '#d-headroom',
        linkText: 'Jump to headroom-scaler details'
    }
};

function motionAllowed() {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function initializeHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    function syncHeader() {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
}

function initializeMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    function setOpen(open) {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        drawer.hidden = !open;
    }

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });

    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });
}

function initializeActiveNav() {
    const links = Array.from(document.querySelectorAll('.site-nav .nav-link'));
    if (!links.length) return;

    const sectionIds = links
        .map((link) => link.getAttribute('href')?.replace('#', ''))
        .filter(Boolean);
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    function setCurrent(activeId) {
        links.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            if (matches) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setCurrent(entry.target.id);
            });
        },
        { rootMargin: '-32% 0px -56% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
}

function initializeArchitectureExplorer() {
    const nodes = Array.from(document.querySelectorAll('.arch-node'));
    const layerTag = document.getElementById('arch-layer-tag');
    const titleEl = document.getElementById('inspector-title');
    const descEl = document.getElementById('inspector-desc');
    const specsEl = document.getElementById('inspector-specs');
    const linkEl = document.getElementById('inspector-link');

    if (!nodes.length || !titleEl || !descEl || !specsEl || !linkEl) return null;

    function selectSystem(systemId) {
        const spec = SYSTEM_INSPECTOR[systemId];
        if (!spec) return;

        nodes.forEach((node) => {
            const active = node.dataset.system === systemId;
            node.classList.toggle('is-active', active);
            node.setAttribute('aria-selected', String(active));
        });

        if (layerTag) layerTag.textContent = spec.layer;
        titleEl.textContent = spec.title;
        descEl.textContent = spec.description;

        specsEl.textContent = '';
        spec.specs.forEach((line) => {
            const li = document.createElement('li');
            li.textContent = line;
            specsEl.appendChild(li);
        });

        linkEl.setAttribute('href', spec.href);
        linkEl.textContent = spec.linkText;
    }

    nodes.forEach((node) => {
        node.addEventListener('click', () => {
            selectSystem(node.dataset.system);
        });
    });

    function highlightForLens(lens) {
        let firstMatchingId = null;
        nodes.forEach((node) => {
            const lenses = (node.dataset.lenses || '').split(' ');
            const matches = lens === 'all' || lenses.includes(lens);
            node.classList.toggle('is-dimmed', !matches);
            if (matches && !firstMatchingId) firstMatchingId = node.dataset.system;
        });

        const currentActive = nodes.find((node) => node.classList.contains('is-active'));
        if (currentActive && currentActive.classList.contains('is-dimmed') && firstMatchingId) {
            selectSystem(firstMatchingId);
        }
    }

    return { highlightForLens };
}

function lensRank(element, lens) {
    if (lens === 'all') return Number(element.dataset.origIndex);
    const match = (element.dataset.order || '')
        .split(' ')
        .find((part) => part.startsWith(`${lens}:`));
    return match ? Number(match.split(':')[1]) : Number(element.dataset.origIndex);
}

function sortByLens(list, lens) {
    Array.from(list.children)
        .sort((a, b) => lensRank(a, lens) - lensRank(b, lens))
        .forEach((item) => list.appendChild(item));
}

function reorderWithMotion(list, lens) {
    const items = Array.from(list.children);
    const before = new Map(items.map((item) => [item, item.getBoundingClientRect()]));
    sortByLens(list, lens);
    if (!motionAllowed()) return;

    items.forEach((item) => {
        const from = before.get(item);
        const to = item.getBoundingClientRect();
        const dx = from.left - to.left;
        const dy = from.top - to.top;
        if (!dx && !dy) return;
        item.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], {
            duration: REORDER_MS,
            easing: EASE_OUT
        });
    });
}

function initializeLens(explorer) {
    const buttons = document.querySelectorAll('.lens-option');
    if (!buttons.length) return;

    const lists = document.querySelectorAll('.lens-list');
    lists.forEach((list) => {
        Array.from(list.children).forEach((item, index) => {
            item.dataset.origIndex = String(index);
        });
    });

    const resumeLinks = document.querySelectorAll('a[href^="Sarvesh_Resume"]');

    function applyLens(lens, { animate }) {
        buttons.forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.lens === lens));
        });

        lists.forEach((list) => {
            if (animate) reorderWithMotion(list, lens);
            else sortByLens(list, lens);
        });

        resumeLinks.forEach((link) => {
            const file = RESUME_BY_LENS[lens];
            link.setAttribute('href', file);
            link.setAttribute('download', file.replace('Sarvesh_', 'Sarvesh_Ganesan_'));
            const note = link.querySelector('.resume-note');
            if (note) note.textContent = RESUME_NOTE_BY_LENS[lens];
        });

        if (explorer) explorer.highlightForLens(lens);
    }

    function setUrl(lens) {
        const url = new window.URL(window.location.href);
        if (lens === 'all') url.searchParams.delete('for');
        else url.searchParams.set('for', lens);
        window.history.replaceState(null, '', url);
    }

    buttons.forEach((button) => {
        button.addEventListener('click', () => {
            const lens = button.dataset.lens;
            applyLens(lens, { animate: true });
            setUrl(lens);
        });
    });

    const requested = new window.URLSearchParams(window.location.search).get('for');
    if (requested && requested in RESUME_BY_LENS) {
        applyLens(requested, { animate: false });
    }
}

function initializeCopyEmail() {
    const button = document.getElementById('copy-email');
    if (!button) return;

    let resetTimer = null;

    button.addEventListener('click', async () => {
        const email = button.dataset.email;
        if (!email || !window.navigator.clipboard) return;

        try {
            await window.navigator.clipboard.writeText(email);
            button.textContent = 'Copied';
            button.classList.add('is-copied');
            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                button.textContent = 'Copy email';
                button.classList.remove('is-copied');
            }, COPY_RESET_MS);
        } catch {
            button.textContent = 'Copy failed';
        }
    });
}

function bootstrap() {
    initializeHeaderScroll();
    initializeMobileMenu();
    initializeActiveNav();
    const explorer = initializeArchitectureExplorer();
    initializeLens(explorer);
    initializeCopyEmail();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
} else {
    bootstrap();
}
