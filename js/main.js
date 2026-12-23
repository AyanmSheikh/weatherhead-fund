document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', String(isOpen));

            const spans = navToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }

    // On the homepage, the navbar starts transparent over the dark hero image.
    // It becomes solid white once the user has scrolled past ~80% of the hero height,
    // so it's always solid before the showcase section becomes visible.
    const navbar = document.querySelector('.navbar');
    const isLandingPage = !!document.querySelector('.landing-page');
    if (navbar && isLandingPage) {
        const threshold = window.innerHeight * 0.8;
        const updateNav = () => {
            if (window.scrollY > threshold) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', updateNav, { passive: true });
    }

    // Past leadership: one tab per term, shown once there are two or more terms.
    const terms = document.querySelectorAll('.previous-term-block');
    if (terms.length > 1) {
        const tabList = document.createElement('div');
        tabList.className = 'term-tabs';
        tabList.setAttribute('role', 'tablist');
        tabList.setAttribute('aria-label', 'Past terms');

        const tabs = [...terms].map((term, i) => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = 'term-tab';
            tab.id = `term-tab-${i}`;
            tab.textContent = term.dataset.term;
            tab.setAttribute('role', 'tab');
            tab.setAttribute('aria-controls', `term-panel-${i}`);
            term.id = `term-panel-${i}`;
            term.setAttribute('role', 'tabpanel');
            term.setAttribute('aria-labelledby', tab.id);
            const heading = term.querySelector('.previous-term');
            if (heading) heading.hidden = true;
            tab.addEventListener('click', () => select(i));
            tabList.append(tab);
            return tab;
        });

        const select = (active) => {
            tabs.forEach((tab, i) => {
                tab.setAttribute('aria-selected', String(i === active));
                tab.tabIndex = i === active ? 0 : -1;
                terms[i].hidden = i !== active;
            });
        };

        tabList.addEventListener('keydown', (e) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!step) return;
            const next = (tabs.indexOf(document.activeElement) + step + tabs.length) % tabs.length;
            select(next);
            tabs[next].focus();
        });

        terms[0].before(tabList);
        select(0);
    }
});
