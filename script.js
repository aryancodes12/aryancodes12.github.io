document.addEventListener('DOMContentLoaded', () => {
  // Project Case-Study Data (Verified from Resume)
  const projectDetails = {
    salary: {
      tag: 'Regression • Machine Learning',
      title: 'Salary Prediction Model',
      desc: 'An end-to-end regression pipeline designed to estimate salaries based on cleaned and engineered tabular features, deployed as an interactive web application.',
      bullets: [
        'Conducted exploratory data analysis (EDA), data cleaning, and feature engineering using Pandas.',
        'Trained and evaluated an XGBoost regression model for accurate salary estimation.',
        'Deployed the trained model as an interactive Streamlit web app for real-time predictions.'
      ],
      stack: ['Python', 'Pandas', 'XGBoost', 'Streamlit']
    },
    gearbox: {
      tag: 'Classification • Predictive Maintenance',
      title: 'Gearbox Failure Prediction',
      desc: 'A predictive maintenance classification pipeline detecting potential gearbox failures from operational telemetry metrics.',
      bullets: [
        'Modeled failure states using load, temperature, vibration, and oil level parameters.',
        'Trained a Scikit-learn classification pipeline and serialized artifacts with Joblib.',
        'Built and deployed a live Streamlit dashboard for real-time failure risk inference.'
      ],
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Joblib', 'Streamlit']
    },
    wine: {
      tag: 'Classification • Machine Learning',
      title: 'Wine Type Classification',
      desc: 'A supervised classification model distinguishing red and white wines from chemical composition measurements.',
      bullets: [
        'Processed 12 physicochemical features including acidity, residual sugar, pH, and alcohol content.',
        'Trained a Scikit-learn classifier and packaged the pipeline using Joblib.',
        'Created an interactive Streamlit interface accepting wine properties for instant classification.'
      ],
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Joblib', 'Streamlit']
    },
    synthalytics: {
      tag: 'AI CLI • Exploratory Data Analysis',
      title: 'Synthalytics — AI-Assisted Terminal Data Analysis Tool',
      desc: 'A terminal-first command-line tool automating tabular data ingestion, statistical summaries, and AI-assisted analytical insights.',
      bullets: [
        'Engineered automated CSV and tabular dataset ingestion and EDA workflows in Python.',
        'Integrated Anthropic SDK to generate structured, context-aware analytical insights.',
        'Designed a phased architecture (data loading, EDA, AI insights, reporting) for incremental, testable delivery.'
      ],
      stack: ['Python', 'Pandas', 'Anthropic SDK']
    },
    auth: {
      tag: 'Security • Modular Backend Systems',
      title: 'Authentication System Modular CLI with MySQL Backend',
      desc: 'A production-style, object-oriented command-line authentication and user administration engine backed by MySQL.',
      bullets: [
        'Architected a 17-module, 1,300+ line OOP codebase with a Rich terminal UI (25+ components, 15 themes).',
        'Implemented secure password hashing with bcrypt and stateful session management.',
        'Migrated persistence from JSON to MySQL via PyMySQL and built an admin dashboard for user search, listing, and deletion.'
      ],
      stack: ['Python', 'MySQL', 'PyMySQL', 'bcrypt', 'Rich']
    },
    meme: {
      tag: 'Statistical Modelling • R',
      title: 'Meme Hackathon Dataset Analysis',
      desc: 'Comprehensive statistical analysis and regression modeling in R on a multi-variable hackathon performance dataset.',
      bullets: [
        'Cleaned and validated a 12+ variable dataset to prepare features for statistical modeling.',
        'Built 5 simple and 2 multiple linear regression models achieving ~97% R² predicting final scores.',
        'Visualized key score drivers using boxplots, correlation heatmaps, and 2D/3D scatter plots.'
      ],
      stack: ['R', 'Statistical Modelling', 'EDA', '2D/3D Visualization']
    }
  };

  // 1. Scroll Progress Bar & Active Section Highlighting
  const progressBar = document.getElementById('scroll-progress');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;

    let currentSection = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (scrollTop >= top) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
    });
  }, { passive: true });

  // 2. Smooth Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });

  // 4. Project Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      clearSkillHighlight();
      filterBtns.forEach(b => {
        b.classList.remove('active', 'bg-[#12141A]', 'text-[#F8F5EE]');
        b.classList.add('bg-[#FFFDF8]', 'text-[#12141A]');
      });
      btn.classList.add('active', 'bg-[#12141A]', 'text-[#F8F5EE]');
      btn.classList.remove('bg-[#FFFDF8]', 'text-[#12141A]');

      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const categories = card.dataset.category.split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.style.display = show ? 'flex' : 'none';
      });
    });
  });

  // 5. Interactive Skill-to-Project Cross Highlighting
  const skillPills = document.querySelectorAll('.skill-pill');
  const skillBanner = document.getElementById('skill-filter-banner');
  const activeSkillName = document.getElementById('active-skill-name');
  const clearSkillBtn = document.getElementById('clear-skill-highlight');

  function clearSkillHighlight() {
    skillPills.forEach(p => p.classList.remove('active-skill'));
    projectCards.forEach(card => {
      card.classList.remove('skill-match', 'dimmed');
      card.style.display = 'flex';
    });
    skillBanner.classList.add('hidden');
    skillBanner.classList.remove('flex');
  }

  skillPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const skill = pill.dataset.skill;
      const isAlreadyActive = pill.classList.contains('active-skill');
      clearSkillHighlight();

      if (!isAlreadyActive) {
        pill.classList.add('active-skill');
        activeSkillName.textContent = skill;
        skillBanner.classList.remove('hidden');
        skillBanner.classList.add('flex');

        projectCards.forEach(card => {
          const cardSkills = (card.dataset.skills || '').split(',');
          if (cardSkills.includes(skill)) {
            card.classList.add('skill-match');
          } else {
            card.classList.add('dimmed');
          }
        });

        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  clearSkillBtn?.addEventListener('click', clearSkillHighlight);

  // 6. Resume View Window Modal
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtns = [
    document.getElementById('open-resume-nav'),
    document.getElementById('open-resume-hero')
  ];
  const closeResumeBtn = document.getElementById('close-resume-modal');
  const printResumeBtn = document.getElementById('print-resume-btn');

  function openModal(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  openResumeBtns.forEach(btn => btn?.addEventListener('click', () => openModal(resumeModal)));
  closeResumeBtn?.addEventListener('click', () => closeModal(resumeModal));
  printResumeBtn?.addEventListener('click', () => window.print());
  resumeModal?.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeModal(resumeModal);
  });

  // 7. Project Case-Study Modal
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const data = projectDetails[card.dataset.projectId];
      if (!data) return;

      document.getElementById('project-modal-tag').textContent = data.tag;
      document.getElementById('project-modal-title').textContent = data.title;
      document.getElementById('project-modal-desc').textContent = data.desc;

      const bulletsEl = document.getElementById('project-modal-bullets');
      bulletsEl.innerHTML = data.bullets.map(b => `<li>${b}</li>`).join('');

      const stackEl = document.getElementById('project-modal-stack');
      stackEl.innerHTML = data.stack
        .map(s => `<span class="font-mono text-xs px-2.5 py-1 bg-[#F8F5EE] border border-[#12141A]">${s}</span>`)
        .join('');

      openModal(projectModal);
    });
  });

  closeProjectBtn?.addEventListener('click', () => closeModal(projectModal));
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  // Close Modals on Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(resumeModal);
      closeModal(projectModal);
    }
  });

  // 8. Copy Email to Clipboard
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const toast = document.getElementById('toast');

  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('aryansynthh@gmail.com');
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 2400);
    } catch {
      window.location.href = 'mailto:aryansynthh@gmail.com';
    }
  });
});
