document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
  const sections = document.querySelectorAll('main > section[id]');
  const anchorLinks = document.querySelectorAll('.navbar a[href^="#"], .profile-actions a[href^="#"], .quick-nav-item[href^="#"]');

  function getNavbarHeight() {
    return navbar ? navbar.offsetHeight : 0;
  }

  function scrollToSection(targetSelector) {
    if (!targetSelector || targetSelector === '#') return;
    const targetSection = document.querySelector(targetSelector);
    if (!targetSection) return;

    const targetPosition = targetSection.offsetTop - getNavbarHeight();
    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: 'smooth',
    });
  }

  function setActiveLink() {
    if (!sections.length || !navLinks.length) return;

    const currentScroll = window.scrollY + window.innerHeight / 2;
    let currentSection = sections[0].id;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (currentScroll >= sectionTop && currentScroll < sectionBottom) {
        currentSection = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${currentSection}`;
      link.classList.toggle('active', isMatch);
    });
  }

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        event.preventDefault();
        scrollToSection(href);
      }
    });
  });

  let scrollFrame = null;
  window.addEventListener('scroll', () => {
    if (scrollFrame !== null) {
      window.cancelAnimationFrame(scrollFrame);
    }
    scrollFrame = window.requestAnimationFrame(() => {
      setActiveLink();
      scrollFrame = null;
    });
  });

  window.addEventListener('load', () => {
    if (window.location.hash) {
      setTimeout(() => scrollToSection(window.location.hash), 100);
    }
  });

  setActiveLink();

  // Project showcase catalog (logos, snapshots, descriptions, features, tech)
  const PROJECTS_DATA = {
    portfolio: {
      title: 'Portfolio Website',
      tagline: 'Personal Portfolio',
      logo: null, // e.g. 'images/projects/portfolio/logo/logo.png'
      status: 'Live / Open Source',
      statusIcon: 'bx bx-check-circle',
      description:
        'My personal portfolio website showcasing my projects, skills, internship experience, and certifications. Built strictly with vanilla HTML, CSS, and JavaScript featuring smooth navigation and responsive design.',
      features: [
        'Looping marquee photo banner with hover pause & focus highlight',
        'Sticky navigation bar with smooth scrolling and scroll-spy',
        'Expandable certifications grid with 22 verified credentials',
        'Editorial project gallery with fullscreen system showcase',
        'Responsive layout with tablet/mobile quick navigation links',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      sourceUrl: 'https://github.com/edmarcDave/Portfolio',
      snapshots: [
        {
          src: 'images/projects/portfolio/snapshots/portfolio-screenshot.png',
          caption: 'Portfolio Hero, Marquee Banner & Navigation Overview',
        },
      ],
    },
    foodamstra: {
      title: 'Foodamstra',
      tagline: 'Filipino Recipe Hub',
      logo: null, // e.g. 'images/projects/foodamstra/logo/logo.png'
      status: 'Revamp in Progress',
      statusIcon: 'bx bx-revision',
      description:
        'A recipe website celebrating authentic Filipino home cooking that helps users discover, search, and share delicious dishes across structured culinary categories.',
      features: [
        'Instant recipe search bar for quick dish lookup',
        'Browse by Course, Cuisine, Main Ingredient, Dietary Preference & Season',
        'Dedicated Recipes, Gallery, About, and Contact sections',
        'User recipe submission workflow planned in the ongoing revamp',
        'Warm culinary theme built with vanilla HTML, CSS, and JavaScript',
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      sourceUrl: null,
      snapshots: [
        {
          src: 'images/projects/foodamstra/snapshots/foodamstra-screenshot.png',
          caption: 'Foodamstra Home, Recipe Search & Category Browser',
        },
      ],
    },
    finance: {
      title: 'Where My Money Goes?',
      tagline: 'Dynamic Finance Tracker',
      logo: null, // e.g. 'images/projects/finance-tracker/logo/logo.png'
      status: 'Personal Project',
      statusIcon: 'bx bx-lock-alt',
      description:
        'A comprehensive personal finance tracker providing full visibility over cash flow, multi-account balances, debt and loan ledgers, savings goals, and interactive visual analytics.',
      features: [
        'Real-time balance, income, expenses, savings & net worth KPI cards',
        '6-month Cash Flow Trend chart and expense subcategory donut breakdown',
        'Multi-account tracking with Budget vs. Actual spending comparison',
        'Dedicated Debt & Loan Manager for receivables and active payables',
        'Transaction search, savings goal tracking, and online sync status',
      ],
      tech: ['React', 'TypeScript', 'Tailwind'],
      sourceUrl: null,
      snapshots: [
        {
          src: 'images/projects/finance-tracker/snapshots/finance-tracker-screenshot.png',
          caption: 'Dynamic Tracker Dashboard, Cash Flow Trend & Expense Analytics',
        },
      ],
    },
    turotugma: {
      title: 'TuroTugma',
      tagline: 'Faculty Schedule Maker',
      logo: 'images/projects/turotugma/logo/turotugma-logo.png',
      status: 'In Development',
      statusIcon: 'bx bx-time',
      description:
        'An automated scheduling system for teaching faculty subject load management at Diadi National High School, built to support balanced workload distribution and conflict-free class assignments.',
      features: [
        'Conflict-aware timetable generator for JHS and SHS faculty loads',
        'Interactive Schedule Grid with live assignment validation & conflict counter',
        'Configurable period structures, class durations, and school calendar days',
        'Draft saving, schedule status tracking, and one-click publishing',
        'Dedicated JHS Config, SHS Config, and Constraints & Rules panels',
      ],
      tech: ['React', 'Laravel', 'Tailwind'],
      sourceUrl: null,
      snapshots: [
        {
          src: 'images/projects/turotugma/snapshots/TuroTugma-Snapshot.png',
          caption: 'TuroTugma Schedule Maker Grid & Scheduling Configurations',
        },
      ],
    },
  };

  // Fullscreen snapshot zoom helper (nested on top of showcase modal)
  function openSnapshotZoom(src, alt) {
    if (!src) return;

    const zoomOverlay = document.createElement('div');
    zoomOverlay.className = 'snapshot-zoom-overlay';
    zoomOverlay.setAttribute('role', 'dialog');
    zoomOverlay.setAttribute('aria-modal', 'true');
    zoomOverlay.setAttribute('aria-label', alt || 'Full resolution snapshot');

    const closeBtn = document.createElement('button');
    closeBtn.className = 'snapshot-zoom-close';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close full resolution view');
    closeBtn.textContent = '\u00d7';

    const zoomImg = document.createElement('img');
    zoomImg.src = src;
    zoomImg.alt = alt || '';

    zoomOverlay.append(closeBtn, zoomImg);
    document.body.appendChild(zoomOverlay);

    function closeZoom() {
      document.removeEventListener('keydown', handleZoomKey, true);
      zoomOverlay.remove();
    }

    function handleZoomKey(keyEvent) {
      if (keyEvent.key === 'Escape') {
        keyEvent.stopPropagation();
        closeZoom();
      }
    }

    zoomOverlay.addEventListener('click', (event) => {
      if (event.target === zoomOverlay || event.target === closeBtn) {
        closeZoom();
      }
    });
    document.addEventListener('keydown', handleZoomKey, true);
  }

  // Editorial projects gallery controls & fullscreen project showcase modal
  const projectCards = Array.from(document.querySelectorAll('.project-gallery-card'));
  const prevProjectBtn = document.querySelector('.projects-prev');
  const nextProjectBtn = document.querySelector('.projects-next');

  if (projectCards.length) {
    const projectOrder = projectCards
      .map((card) => card.dataset.project)
      .filter((key) => Boolean(key && PROJECTS_DATA[key]));

    let activeProjectIndex = -1;

    function setActiveProject(index) {
      activeProjectIndex = (index + projectCards.length) % projectCards.length;
      projectCards.forEach((card, cardIndex) => {
        card.classList.toggle('is-active', cardIndex === activeProjectIndex);
      });
    }

    function clearActiveProject() {
      activeProjectIndex = -1;
      projectCards.forEach((card) => {
        card.classList.remove('is-active');
      });
    }

    if (prevProjectBtn) {
      prevProjectBtn.addEventListener('click', () => {
        const nextIndex = activeProjectIndex === -1 ? projectCards.length - 1 : activeProjectIndex - 1;
        setActiveProject(nextIndex);
      });
    }

    if (nextProjectBtn) {
      nextProjectBtn.addEventListener('click', () => {
        const nextIndex = activeProjectIndex === -1 ? 0 : activeProjectIndex + 1;
        setActiveProject(nextIndex);
      });
    }

    document.addEventListener('click', (event) => {
      if (
        activeProjectIndex !== -1 &&
        !event.target.closest('.projects-gallery') &&
        !event.target.closest('.projects-header') &&
        !event.target.closest('.project-showcase-modal')
      ) {
        clearActiveProject();
      }
    });

    function openProjectShowcase(projectKey) {
      if (!PROJECTS_DATA[projectKey]) return;

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const modal = document.createElement('div');
      modal.className = 'project-showcase-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');

      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop';

      const shell = document.createElement('div');
      shell.className = 'modal-shell';

      const closeBtn = document.createElement('button');
      closeBtn.className = 'modal-close';
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Close project showcase');
      closeBtn.textContent = '\u00d7';

      const snapshotsPane = document.createElement('div');
      snapshotsPane.className = 'modal-snapshots-pane';

      const infoPane = document.createElement('div');
      infoPane.className = 'modal-info-pane';

      shell.append(closeBtn, snapshotsPane, infoPane);
      modal.append(backdrop, shell);
      document.body.appendChild(modal);

      let currentKey = projectKey;
      let currentSnapshotIndex = 0;

      function renderModal(key) {
        currentKey = key;
        currentSnapshotIndex = 0;
        const data = PROJECTS_DATA[currentKey];
        if (!data) return;

        modal.setAttribute('aria-label', `${data.title} project details`);

        // Rebuild snapshots pane
        snapshotsPane.replaceChildren();
        const stage = document.createElement('div');
        stage.className = 'modal-snapshot-stage';

        const stageImg = document.createElement('img');
        stage.appendChild(stageImg);

        const bar = document.createElement('div');
        bar.className = 'modal-snapshot-bar';

        const captionEl = document.createElement('span');
        captionEl.className = 'modal-snapshot-caption';

        const controls = document.createElement('div');
        controls.className = 'modal-snapshot-controls';

        const counterEl = document.createElement('span');
        counterEl.className = 'modal-snapshot-counter';

        const zoomBtn = document.createElement('button');
        zoomBtn.type = 'button';
        zoomBtn.className = 'modal-zoom-btn';
        const zoomIcon = document.createElement('i');
        zoomIcon.className = 'bx bx-fullscreen';
        zoomIcon.setAttribute('aria-hidden', 'true');
        zoomBtn.append(zoomIcon, document.createTextNode(' Full View'));
        zoomBtn.addEventListener('click', () => {
          openSnapshotZoom(stageImg.src, stageImg.alt);
        });

        stageImg.addEventListener('click', () => {
          openSnapshotZoom(stageImg.src, stageImg.alt);
        });

        controls.append(counterEl, zoomBtn);
        bar.append(captionEl, controls);

        const thumbsWrap = document.createElement('div');
        thumbsWrap.className = 'modal-snapshot-thumbs';

        function setSnapshot(snapIdx) {
          const snaps = data.snapshots;
          currentSnapshotIndex = (snapIdx + snaps.length) % snaps.length;
          const activeSnap = snaps[currentSnapshotIndex];
          stageImg.src = activeSnap.src;
          stageImg.alt = `${data.title} — ${activeSnap.caption}`;
          captionEl.textContent = activeSnap.caption;
          counterEl.textContent = `${currentSnapshotIndex + 1} / ${snaps.length}`;

          const thumbBtns = thumbsWrap.querySelectorAll('.modal-snapshot-thumb');
          thumbBtns.forEach((btn, idx) => {
            btn.classList.toggle('is-active', idx === currentSnapshotIndex);
          });
        }

        if (data.snapshots.length > 1) {
          const prevSnapBtn = document.createElement('button');
          prevSnapBtn.type = 'button';
          prevSnapBtn.className = 'snapshot-nav-btn prev';
          prevSnapBtn.setAttribute('aria-label', 'Previous snapshot');
          const prevIcon = document.createElement('i');
          prevIcon.className = 'bx bx-chevron-left';
          prevIcon.setAttribute('aria-hidden', 'true');
          prevSnapBtn.appendChild(prevIcon);
          prevSnapBtn.addEventListener('click', () => setSnapshot(currentSnapshotIndex - 1));

          const nextSnapBtn = document.createElement('button');
          nextSnapBtn.type = 'button';
          nextSnapBtn.className = 'snapshot-nav-btn next';
          nextSnapBtn.setAttribute('aria-label', 'Next snapshot');
          const nextIcon = document.createElement('i');
          nextIcon.className = 'bx bx-chevron-right';
          nextIcon.setAttribute('aria-hidden', 'true');
          nextSnapBtn.appendChild(nextIcon);
          nextSnapBtn.addEventListener('click', () => setSnapshot(currentSnapshotIndex + 1));

          stage.append(prevSnapBtn, nextSnapBtn);

          data.snapshots.forEach((snap, idx) => {
            const thumbBtn = document.createElement('button');
            thumbBtn.type = 'button';
            thumbBtn.className = 'modal-snapshot-thumb';
            thumbBtn.setAttribute('aria-label', snap.caption || `Snapshot ${idx + 1}`);
            const thumbImg = document.createElement('img');
            thumbImg.src = snap.src;
            thumbImg.alt = snap.caption || '';
            thumbBtn.appendChild(thumbImg);
            thumbBtn.addEventListener('click', () => setSnapshot(idx));
            thumbsWrap.appendChild(thumbBtn);
          });
        }

        snapshotsPane.append(stage, bar);
        if (data.snapshots.length > 1) {
          snapshotsPane.appendChild(thumbsWrap);
        }
        setSnapshot(0);

        // Rebuild info pane
        infoPane.replaceChildren();

        const header = document.createElement('div');
        header.className = 'modal-info-header';

        const sourceCard = projectCards.find((card) => card.dataset.project === currentKey);
        const sourceLogo = sourceCard ? sourceCard.querySelector('.project-logo-mark') : null;
        if (sourceLogo) {
          header.appendChild(sourceLogo.cloneNode(true));
        }

        const titles = document.createElement('div');
        titles.className = 'modal-info-titles';
        const titleEl = document.createElement('h3');
        titleEl.textContent = data.title;
        const taglineEl = document.createElement('span');
        taglineEl.className = 'modal-info-tagline';
        taglineEl.textContent = data.tagline;
        titles.append(titleEl, taglineEl);
        header.appendChild(titles);

        const statusBadge = document.createElement('span');
        statusBadge.className = 'project-status';
        const statusIcon = document.createElement('i');
        statusIcon.className = data.statusIcon;
        statusIcon.setAttribute('aria-hidden', 'true');
        statusBadge.append(statusIcon, document.createTextNode(` ${data.status}`));

        const overviewWrap = document.createElement('div');
        const overviewLabel = document.createElement('div');
        overviewLabel.className = 'modal-section-label';
        overviewLabel.textContent = 'Overview';
        const descEl = document.createElement('p');
        descEl.className = 'modal-description';
        descEl.textContent = data.description;
        overviewWrap.append(overviewLabel, descEl);

        const featuresWrap = document.createElement('div');
        const featuresLabel = document.createElement('div');
        featuresLabel.className = 'modal-section-label';
        featuresLabel.textContent = 'Key Features';
        const featuresList = document.createElement('ul');
        featuresList.className = 'modal-features-list';
        data.features.forEach((feature) => {
          const li = document.createElement('li');
          const checkIcon = document.createElement('i');
          checkIcon.className = 'bx bx-check-circle';
          checkIcon.setAttribute('aria-hidden', 'true');
          const span = document.createElement('span');
          span.textContent = feature;
          li.append(checkIcon, span);
          featuresList.appendChild(li);
        });
        featuresWrap.append(featuresLabel, featuresList);

        const techWrap = document.createElement('div');
        const techLabel = document.createElement('div');
        techLabel.className = 'modal-section-label';
        techLabel.textContent = 'Technologies';
        const techList = document.createElement('div');
        techList.className = 'modal-tech-list';
        data.tech.forEach((techName) => {
          const pill = document.createElement('span');
          pill.textContent = techName;
          techList.appendChild(pill);
        });
        techWrap.append(techLabel, techList);

        const actions = document.createElement('div');
        actions.className = 'modal-actions';

        if (data.sourceUrl) {
          const sourceLink = document.createElement('a');
          sourceLink.className = 'modal-primary-btn';
          sourceLink.href = data.sourceUrl;
          sourceLink.target = '_blank';
          sourceLink.rel = 'noopener noreferrer';
          const ghIcon = document.createElement('i');
          ghIcon.className = 'bx bxl-github';
          ghIcon.setAttribute('aria-hidden', 'true');
          sourceLink.append(ghIcon, document.createTextNode(' Source Code'));
          actions.appendChild(sourceLink);
        }

        const switcher = document.createElement('div');
        switcher.className = 'modal-project-switcher';

        const prevProjBtn = document.createElement('button');
        prevProjBtn.type = 'button';
        prevProjBtn.className = 'modal-switch-btn';
        prevProjBtn.textContent = '\u2190 Prev';
        prevProjBtn.addEventListener('click', () => {
          const idx = projectOrder.indexOf(currentKey);
          const nextIdx = (idx - 1 + projectOrder.length) % projectOrder.length;
          renderModal(projectOrder[nextIdx]);
        });

        const nextProjBtn = document.createElement('button');
        nextProjBtn.type = 'button';
        nextProjBtn.className = 'modal-switch-btn';
        nextProjBtn.textContent = 'Next \u2192';
        nextProjBtn.addEventListener('click', () => {
          const idx = projectOrder.indexOf(currentKey);
          const nextIdx = (idx + 1) % projectOrder.length;
          renderModal(projectOrder[nextIdx]);
        });

        switcher.append(prevProjBtn, nextProjBtn);
        actions.appendChild(switcher);

        infoPane.append(header, statusBadge, overviewWrap, featuresWrap, techWrap, actions);
      }

      function handleKeyDown(keyEvent) {
        if (document.querySelector('.snapshot-zoom-overlay')) return;

        if (keyEvent.key === 'Escape') {
          closeModal();
        } else if (keyEvent.key === 'ArrowLeft') {
          const data = PROJECTS_DATA[currentKey];
          if (data && data.snapshots.length > 1) {
            const prevSnapBtn = snapshotsPane.querySelector('.snapshot-nav-btn.prev');
            if (prevSnapBtn) prevSnapBtn.click();
          } else {
            const idx = projectOrder.indexOf(currentKey);
            const prevIdx = (idx - 1 + projectOrder.length) % projectOrder.length;
            renderModal(projectOrder[prevIdx]);
          }
        } else if (keyEvent.key === 'ArrowRight') {
          const data = PROJECTS_DATA[currentKey];
          if (data && data.snapshots.length > 1) {
            const nextSnapBtn = snapshotsPane.querySelector('.snapshot-nav-btn.next');
            if (nextSnapBtn) nextSnapBtn.click();
          } else {
            const idx = projectOrder.indexOf(currentKey);
            const nextIdx = (idx + 1) % projectOrder.length;
            renderModal(projectOrder[nextIdx]);
          }
        }
      }

      function closeModal() {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = previousOverflow;
        modal.classList.remove('active');
        clearActiveProject();
        setTimeout(() => modal.remove(), 250);
      }

      renderModal(currentKey);
      requestAnimationFrame(() => modal.classList.add('active'));

      backdrop.addEventListener('click', closeModal);
      closeBtn.addEventListener('click', closeModal);
      document.addEventListener('keydown', handleKeyDown);
    }

    projectCards.forEach((card) => {
      const projectKey = card.dataset.project;
      const projectData = projectKey ? PROJECTS_DATA[projectKey] : null;
      const openBtn = card.querySelector('.project-open-btn');
      const logoMark = card.querySelector('.project-logo-mark');

      if (projectData && projectData.logo && logoMark) {
        const logoImg = document.createElement('img');
        logoImg.src = projectData.logo;
        logoImg.alt = `${projectData.title} logo`;
        logoMark.classList.add('has-logo-img');
        logoMark.replaceChildren(logoImg);
      }

      if (openBtn) {
        openBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          card.blur();
          openProjectShowcase(projectKey);
        });
      }

      card.addEventListener('click', (event) => {
        if (event.target.closest('a')) return;
        card.blur();
        openProjectShowcase(projectKey);
      });

      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          if (event.target.closest('a, button')) return;
          event.preventDefault();
          openProjectShowcase(projectKey);
        }
      });
    });
  }

  // Certifications filter tabs & preview toggle
  const certGrid = document.getElementById('certifications-grid');
  const certFilterBtns = Array.from(document.querySelectorAll('.cert-filter-btn'));
  const toggleCertsBtn = document.getElementById('toggle-certifications-btn');
  const showAllContainer = document.querySelector('#certifications .show-all-container');

  if (certGrid && toggleCertsBtn) {
    const certCards = Array.from(certGrid.querySelectorAll('.certification-card'));
    const btnText = toggleCertsBtn.querySelector('.btn-text');
    const btnIcon = toggleCertsBtn.querySelector('.btn-icon');
    const PREVIEW_LIMIT = 3;
    let activeFilter = 'tech';
    let isExpanded = false;

    function matchesFilter(card, filter) {
      if (filter === 'all') return true;
      const categories = (card.dataset.categories || '').split(/\s+/).filter(Boolean);
      return categories.includes(filter);
    }

    // Keep badge counts synced with the DOM
    certFilterBtns.forEach((btn) => {
      const filter = btn.dataset.filter || 'all';
      const countEl = btn.querySelector('.filter-count');
      if (countEl) {
        countEl.textContent = String(certCards.filter((card) => matchesFilter(card, filter)).length);
      }
    });

    function renderCertifications() {
      const matchingCards = certCards.filter((card) => matchesFilter(card, activeFilter));

      certCards.forEach((card) => {
        const matchIndex = matchingCards.indexOf(card);
        const shouldShow = matchIndex !== -1 && (isExpanded || matchIndex < PREVIEW_LIMIT);
        card.classList.toggle('is-hidden', !shouldShow);
      });

      const hasOverflow = matchingCards.length > PREVIEW_LIMIT;
      if (showAllContainer) {
        showAllContainer.hidden = !hasOverflow;
      }

      toggleCertsBtn.setAttribute('aria-expanded', String(isExpanded));
      toggleCertsBtn.classList.toggle('expanded', isExpanded);

      if (btnText) {
        btnText.textContent = isExpanded ? 'Show less' : `Show all ${matchingCards.length} certifications`;
      }
      if (btnIcon) {
        btnIcon.className = isExpanded ? 'bx bx-chevron-up btn-icon' : 'bx bx-chevron-down btn-icon';
      }
    }

    certFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'tech';
        isExpanded = false;

        certFilterBtns.forEach((tab) => {
          const isSelected = tab === btn;
          tab.classList.toggle('is-active', isSelected);
          tab.setAttribute('aria-selected', String(isSelected));
        });

        renderCertifications();
      });
    });

    toggleCertsBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      renderCertifications();
    });

    renderCertifications();
  }
});
