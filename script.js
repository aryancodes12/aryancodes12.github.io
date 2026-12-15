lucide.createIcons();

    // Verified Resume Case-Study Data Map
    const PROJECT_DATA = {
      salary: {
        category: 'Machine Learning',
        title: 'Salary Prediction Model',
        subtitle: 'End-to-End Regression Pipeline & Interactive Web App',
        overview: 'An end-to-end supervised machine learning regression pipeline engineered to estimate salaries from structured tabular features and deployed for interactive real-time predictions.',
        outcomes: [
          'Built an end-to-end salary prediction pipeline covering exploratory data analysis (EDA), data cleaning, and feature engineering using XGBoost for regression.',
          'Deployed the trained regression model as an interactive Streamlit web application enabling real-time salary estimation.'
        ],
        stack: ['Python', 'Pandas', 'XGBoost', 'Streamlit']
      },
      gearbox: {
        category: 'Machine Learning',
        title: 'Gearbox Failure Prediction',
        subtitle: 'Predictive Maintenance Classification System',
        overview: 'A machine learning classification system designed to detect potential gearbox failures from operational sensor parameters and provide real-time diagnostic outputs.',
        outcomes: [
          'Developed a classification model to predict gearbox failures from load, temperature, vibration, and oil level parameters.',
          'Serialized the model with Joblib and deployed it as an interactive Streamlit web app for real-time failure prediction.'
        ],
        stack: ['Python', 'Pandas', 'Scikit-learn', 'Joblib', 'Streamlit']
      },
      wine: {
        category: 'Machine Learning',
        title: 'Wine Type Classification',
        subtitle: 'Physicochemical Feature Classification & Live App',
        overview: 'A binary classification model trained on chemical laboratory measurements to distinguish between red and white wine variants.',
        outcomes: [
          'Developed a classification model to predict red or white wine from 12 physicochemical features (acidity, sugar, pH, alcohol, etc.).',
          'Built and deployed an interactive Streamlit app that accepts wine characteristics and generates live predictions.'
        ],
        stack: ['Python', 'Pandas', 'Scikit-learn', 'Joblib', 'Streamlit']
      },
      synthalytics: {
        category: 'Backend & CLI',
        title: 'Synthalytics',
        subtitle: 'AI-Assisted Terminal Data Analysis Tool',
        overview: 'A terminal-first command-line application built to streamline exploratory data analysis and generate structured AI-assisted insights for tabular CSV datasets.',
        outcomes: [
          'Engineering a terminal-first CLI automating data ingestion, EDA, and AI-assisted insight generation for CSV/tabular datasets.',
          'Designing a phased architecture (data loading, EDA, AI insights, reporting) for incremental, testable feature delivery.'
        ],
        stack: ['Python', 'Pandas', 'Anthropic SDK']
      },
      authcli: {
        category: 'Backend & CLI',
        title: 'Authentication System Modular CLI with MySQL Backend',
        subtitle: '17-Module OOP Security & Database Architecture',
        overview: 'A modular, object-oriented command-line authentication and user management platform featuring cryptographic password security, persistent relational storage, and a themed terminal interface.',
        outcomes: [
          'Built a 17-module, 1,300+ line OOP system with a Rich terminal UI (25+ components, 15 themes), bcrypt hashing, and session management.',
          'Migrated persistence from JSON to MySQL via PyMySQL and built an admin dashboard for user search, listing, and deletion.'
        ],
        stack: ['Python', 'MySQL', 'PyMySQL', 'bcrypt', 'Rich']
      },
      meme: {
        category: 'Data Viz & R',
        title: 'Meme Hackathon Dataset Analysis',
        subtitle: 'Statistical Regression Modelling & Multi-Dimensional Visualization',
        overview: 'A statistical modeling and visual analytics study in R investigating key predictors of final competition scores across a multi-variable hackathon dataset.',
        outcomes: [
          'Cleaned a 12+ variable dataset and built 5 simple + 2 multiple linear regression models predicting final score (~97% R²).',
          'Visualized relationships via boxplots, heatmaps, and 2D/3D scatter plots to surface key score drivers.'
        ],
        stack: ['R', 'Linear Regression (~97% R²)', 'Boxplots & Heatmaps', '2D/3D Scatter Plots']
      }
    };

    // 1. Reading Progress Bar
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;
    }, { passive: true });

    // 2. Mobile Drawer Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const menuIconOpen = document.getElementById('menu-icon-open');
    const menuIconClose = document.getElementById('menu-icon-close');

    function closeMobileMenu() {
      mobileDrawer.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
    }

    mobileMenuBtn.addEventListener('click', () => {
      const isClosed = mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden', !isClosed);
      menuIconOpen.classList.toggle('hidden', isClosed);
      menuIconClose.classList.toggle('hidden', !isClosed);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // 3. Staggered Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 4. Active Section Highlighting in Navbar (Scroll Spy)
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active-nav', link.dataset.section === id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });

    sections.forEach(section => spyObserver.observe(section));

    // 5. Smooth Category Filter Tabs for Projects
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectItems = document.querySelectorAll('.project-item');

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        clearSkillHighlight();
        filterTabs.forEach(t => {
          t.classList.remove('bg-[#12141A]', 'text-[#F8F5EE]');
          t.classList.add('bg-[#FFFFFF]', 'text-[#12141A]');
        });
        tab.classList.remove('bg-[#FFFFFF]', 'text-[#12141A]');
        tab.classList.add('bg-[#12141A]', 'text-[#F8F5EE]');

        const category = tab.dataset.filter;

        projectItems.forEach(item => {
          const matches = category === 'all' || item.dataset.category === category;
          if (matches) {
            item.classList.remove('is-hidden');
            requestAnimationFrame(() => {
              item.classList.remove('filtering-out');
            });
          } else {
            item.classList.add('filtering-out');
            setTimeout(() => {
              if (item.classList.contains('filtering-out')) {
                item.classList.add('is-hidden');
              }
            }, 220);
          }
        });
      });
    });

    // 6. Interactive Skill Cross-Highlighting
    let activeSkill = null;
    const skillPills = document.querySelectorAll('.skill-pill');
    const skillBanner = document.getElementById('skill-filter-banner');
    const activeSkillLabel = document.getElementById('active-skill-label');

    skillPills.forEach(pill => {
      pill.addEventListener('click', () => {
        const skill = pill.dataset.skill;
        if (activeSkill === skill) {
          clearSkillHighlight();
          return;
        }

        activeSkill = skill;
        skillPills.forEach(p => p.classList.toggle('active-skill', p.dataset.skill === skill));

        // Reset category tabs to "All" so highlighted projects are visible
        filterTabs.forEach(t => {
          const isAll = t.dataset.filter === 'all';
          t.classList.toggle('bg-[#12141A]', isAll);
          t.classList.toggle('text-[#F8F5EE]', isAll);
          t.classList.toggle('bg-[#FFFFFF]', !isAll);
          t.classList.toggle('text-[#12141A]', !isAll);
        });

        let matchCount = 0;
        projectItems.forEach(item => {
          item.classList.remove('is-hidden', 'filtering-out');
          const itemSkills = (item.dataset.skills || '').split(',').map(s => s.trim());
          const isMatch = itemSkills.includes(skill);
          if (isMatch) matchCount++;
          item.classList.toggle('skill-highlighted', isMatch);
          item.classList.toggle('skill-dimmed', !isMatch);
        });

        activeSkillLabel.textContent = `${skill} (${matchCount})`;
        skillBanner.classList.remove('hidden');
        skillBanner.classList.add('flex');

        document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    function clearSkillHighlight() {
      activeSkill = null;
      skillPills.forEach(p => p.classList.remove('active-skill'));
      projectItems.forEach(item => {
        item.classList.remove('skill-highlighted', 'skill-dimmed');
      });
      skillBanner.classList.add('hidden');
      skillBanner.classList.remove('flex');
    }

    // 7. Resume View Window Modal Controls
    const resumeModal = document.getElementById('resume-modal');

    function openResumeModal() {
      resumeModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeResumeModal() {
      resumeModal.classList.remove('open');
      document.body.style.overflow = '';
    }

    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        closeResumeModal();
      }
    });

    // 8. Project Case-Study Modal Controls
    const projectModal = document.getElementById('project-modal');

    function openProjectModal(projectId) {
      const data = PROJECT_DATA[projectId];
      if (!data) return;

      document.getElementById('pm-category').textContent = data.category;
      document.getElementById('pm-title').textContent = data.title;
      document.getElementById('pm-subtitle').textContent = data.subtitle;
      document.getElementById('pm-overview').textContent = data.overview;

      const outcomesEl = document.getElementById('pm-outcomes');
      outcomesEl.innerHTML = data.outcomes.map(point => `
        <li class="flex items-start gap-2.5">
          <span class="mt-2 w-1.5 h-1.5 rounded-full bg-[#E05A47] shrink-0"></span>
          <span>${point}</span>
        </li>
      `).join('');

      const stackEl = document.getElementById('pm-stack');
      stackEl.innerHTML = data.stack.map(tech => `
        <span class="px-3 py-1.5 rounded-md bg-[#F2EDE2] border border-[#12141A]/20 text-[#12141A] font-medium">${tech}</span>
      `).join('');

      projectModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeProjectModal() {
      projectModal.classList.remove('open');
      document.body.style.overflow = '';
    }

    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });

    // Global Escape Key Handler for Modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (resumeModal.classList.contains('open')) closeResumeModal();
        if (projectModal.classList.contains('open')) closeProjectModal();
      }
    });

    // 9. One-Click Clipboard Copy with Toast
    let toastTimeout;
    function copyText(text, message) {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      tempInput.style.position = 'fixed';
      tempInput.style.opacity = '0';
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand('copy');
        triggerToast(message);
      } catch (err) {
        triggerToast('Unable to copy');
      }
      document.body.removeChild(tempInput);
    }

    function triggerToast(message) {
      const toast = document.getElementById('toast');
      const toastMessage = document.getElementById('toast-message');
      toastMessage.textContent = message;
      toast.classList.remove('translate-y-20', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');

      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
      }, 2400);
    }
