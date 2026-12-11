(function () {
  'use strict';

  var STORAGE_KEY = 'slideshow_guide_v1';
  var CURRICULUM = window.CURRICULUM || [];
  var SlideVisuals = window.SlideVisuals;

  var LEVEL_META = {
    starter: '🌱 Very Easy',
    growing: '⭐ Next Step',
    pro: '🚀 Level Up'
  };

  var speechSupported = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance !== 'undefined';
  var activeUtterance = null;
  var activeSpeakMode = null; // 'lesson' | 'step-X' | null

  var state = loadState();

  // DOM References
  var dom = {
    html: document.documentElement,
    categoryTabs: document.getElementById('category-tabs'),
    categoryBannerIcon: document.getElementById('category-banner-icon'),
    categoryBannerTitle: document.getElementById('category-banner-title'),
    categoryBannerDesc: document.getElementById('category-banner-desc'),
    categoryProgressFill: document.getElementById('category-progress-fill'),
    categoryProgressText: document.getElementById('category-progress-text'),
    lessonList: document.getElementById('lesson-list'),
    lessonPanel: document.getElementById('lesson-panel'),
    celebrationBanner: document.getElementById('celebration-banner'),
    celebrationText: document.getElementById('celebration-text'),
    lessonCategoryBadge: document.getElementById('lesson-category-badge'),
    lessonNumberBadge: document.getElementById('lesson-number-badge'),
    lessonLevelBadge: document.getElementById('lesson-level-badge'),
    lessonTitle: document.getElementById('lesson-title'),
    readLessonBtn: document.getElementById('read-lesson-btn'),
    speechSpeedGroup: document.getElementById('speech-speed-group'),
    lessonGoal: document.getElementById('lesson-goal'),
    lessonVisual: document.getElementById('lesson-visual'),
    lessonVisualCaption: document.getElementById('lesson-visual-caption'),
    lessonSteps: document.getElementById('lesson-steps'),
    stepsDoneHint: document.getElementById('steps-done-hint'),
    lessonPractice: document.getElementById('lesson-practice'),
    qcQuestion: document.getElementById('quick-check-question'),
    qcOptions: document.getElementById('quick-check-options'),
    qcFeedback: document.getElementById('quick-check-feedback'),
    helperTipDetails: document.getElementById('helper-tip-details'),
    lessonHelperTip: document.getElementById('lesson-helper-tip'),
    completeLessonBtn: document.getElementById('complete-lesson-btn'),
    prevLessonBtn: document.getElementById('prev-lesson-btn'),
    nextLessonBtn: document.getElementById('next-lesson-btn'),
    overallProgressText: document.getElementById('overall-progress-text'),
    overallProgressFill: document.getElementById('overall-progress-fill'),
    overallProgressBarWrap: document.getElementById('overall-progress-bar-wrap'),
    resetBtn: document.getElementById('reset-progress-btn'),
    resetConfirmBox: document.getElementById('reset-confirm-box'),
    resetConfirmYes: document.getElementById('reset-confirm-yes'),
    resetConfirmNo: document.getElementById('reset-confirm-no')
  };

  function defaultState() {
    var firstTab = CURRICULUM[0];
    return {
      completedLessons: [],
      checkedSteps: {},
      textSize: 'normal',
      speechRate: 'normal',
      activeTabId: firstTab ? firstTab.id : '',
      activeLessonId: firstTab && firstTab.lessons[0] ? firstTab.lessons[0].id : ''
    };
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          base.completedLessons = Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [];
          base.checkedSteps = parsed.checkedSteps && typeof parsed.checkedSteps === 'object' ? parsed.checkedSteps : {};
          if (['normal', 'large', 'xlarge'].indexOf(parsed.textSize) !== -1) {
            base.textSize = parsed.textSize;
          }
          if (['slow', 'normal'].indexOf(parsed.speechRate) !== -1) {
            base.speechRate = parsed.speechRate;
          }
          if (parsed.activeTabId) base.activeTabId = parsed.activeTabId;
          if (parsed.activeLessonId) base.activeLessonId = parsed.activeLessonId;
        }
      }
    } catch (e) {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    return base;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function getCategory(tabId) {
    for (var i = 0; i < CURRICULUM.length; i++) {
      if (CURRICULUM[i].id === tabId) return CURRICULUM[i];
    }
    return CURRICULUM[0];
  }

  function findLessonLocation(lessonId) {
    for (var c = 0; c < CURRICULUM.length; c++) {
      var cat = CURRICULUM[c];
      for (var l = 0; l < cat.lessons.length; l++) {
        if (cat.lessons[l].id === lessonId) {
          return { catIndex: c, lessonIndex: l, category: cat, lesson: cat.lessons[l] };
        }
      }
    }
    return null;
  }

  function getFlatLessons() {
    var list = [];
    CURRICULUM.forEach(function (cat) {
      cat.lessons.forEach(function (lesson) {
        list.push({ category: cat, lesson: lesson });
      });
    });
    return list;
  }

  function applyHashToState() {
    var hash = window.location.hash || '';
    if (!hash || hash.length < 2) return;
    var params = new URLSearchParams(hash.slice(1));
    var tabId = params.get('tab');
    var lessonId = params.get('lesson');

    if (lessonId) {
      var loc = findLessonLocation(lessonId);
      if (loc) {
        state.activeTabId = loc.category.id;
        state.activeLessonId = loc.lesson.id;
        return;
      }
    }
    if (tabId) {
      var cat = getCategory(tabId);
      if (cat && cat.id === tabId) {
        state.activeTabId = cat.id;
        state.activeLessonId = cat.lessons[0] ? cat.lessons[0].id : '';
      }
    }
  }

  function updateHash() {
    var targetHash = '#tab=' + encodeURIComponent(state.activeTabId) + '&lesson=' + encodeURIComponent(state.activeLessonId);
    if (window.location.hash !== targetHash) {
      try {
        history.replaceState(null, '', targetHash);
      } catch (e) {
        window.location.hash = targetHash;
      }
    }
  }

  function ensureValidSelection() {
    var cat = getCategory(state.activeTabId);
    if (!cat) return;
    state.activeTabId = cat.id;
    var found = cat.lessons.some(function (l) {
      return l.id === state.activeLessonId;
    });
    if (!found && cat.lessons[0]) {
      state.activeLessonId = cat.lessons[0].id;
    }
  }

  function stopSpeech() {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    activeUtterance = null;
    activeSpeakMode = null;
    updateReadButtonUI();
  }

  function updateReadButtonUI() {
    if (!speechSupported) {
      dom.readLessonBtn.classList.add('hidden');
      dom.speechSpeedGroup.classList.add('hidden');
      return;
    }
    var isReadingLesson = activeSpeakMode === 'lesson';
    dom.readLessonBtn.setAttribute('aria-pressed', isReadingLesson ? 'true' : 'false');
    dom.readLessonBtn.querySelector('.read-icon').textContent = isReadingLesson ? '⏹' : '🔊';
    dom.readLessonBtn.querySelector('.read-label').textContent = isReadingLesson ? 'Stop Reading' : 'Read Aloud';

    var stepBtns = dom.lessonSteps.querySelectorAll('.step-speak-btn');
    stepBtns.forEach(function (btn) {
      var mode = 'step-' + btn.getAttribute('data-step-index');
      var active = activeSpeakMode === mode;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.textContent = active ? '⏹' : '🔊';
    });
  }

  function speakText(text, mode) {
    if (!speechSupported) return;
    if (activeSpeakMode === mode) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    var utter = new window.SpeechSynthesisUtterance(text);
    utter.rate = state.speechRate === 'slow' ? 0.78 : 0.95;
    utter.pitch = 1.0;
    utter.lang = 'en-US';
    activeUtterance = utter;
    activeSpeakMode = mode;

    utter.onend = function () {
      if (activeUtterance === utter) {
        activeUtterance = null;
        activeSpeakMode = null;
        updateReadButtonUI();
      }
    };
    utter.onerror = function () {
      if (activeUtterance === utter) {
        activeUtterance = null;
        activeSpeakMode = null;
        updateReadButtonUI();
      }
    };

    updateReadButtonUI();
    window.speechSynthesis.speak(utter);
  }

  function applySettingsUI() {
    dom.html.classList.remove('text-normal', 'text-large', 'text-xlarge');
    dom.html.classList.add('text-' + state.textSize);

    document.querySelectorAll('[data-text-size]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-text-size') === state.textSize ? 'true' : 'false');
    });

    document.querySelectorAll('[data-speech-rate]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-speech-rate') === state.speechRate ? 'true' : 'false');
    });
  }

  function countDoneInCategory(cat) {
    var done = 0;
    cat.lessons.forEach(function (l) {
      if (state.completedLessons.indexOf(l.id) !== -1) done++;
    });
    return done;
  }

  function renderTabs() {
    dom.categoryTabs.innerHTML = '';
    CURRICULUM.forEach(function (cat, idx) {
      var isSelected = cat.id === state.activeTabId;
      var doneCount = countDoneInCategory(cat);
      var totalCount = cat.lessons.length;
      var allDone = doneCount === totalCount && totalCount > 0;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-tab';
      btn.setAttribute('role', 'tab');
      btn.id = 'tab-' + cat.id;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      btn.setAttribute('aria-controls', 'lesson-panel');
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
      btn.style.setProperty('--tab-color', cat.color);
      btn.style.setProperty('--tab-soft', cat.softColor);

      var countLabel = allDone ? '⭐ ' + doneCount + '/' + totalCount : doneCount + '/' + totalCount;
      btn.innerHTML =
        '<div class="tab-top-row">' +
          '<span class="tab-icon" aria-hidden="true">' + cat.icon + '</span>' +
          '<span class="tab-count' + (allDone ? ' is-done' : '') + '">' + countLabel + '</span>' +
        '</div>' +
        '<span class="tab-title">' + cat.title + '</span>';

      btn.addEventListener('click', function () {
        selectCategory(cat.id);
      });

      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var dir = e.key === 'ArrowRight' ? 1 : -1;
          var nextIdx = (idx + dir + CURRICULUM.length) % CURRICULUM.length;
          var nextCat = CURRICULUM[nextIdx];
          selectCategory(nextCat.id);
          var nextEl = document.getElementById('tab-' + nextCat.id);
          if (nextEl) nextEl.focus();
        }
      });

      dom.categoryTabs.appendChild(btn);
    });
  }

  function renderOverallProgress() {
    var flat = getFlatLessons();
    var total = flat.length;
    var done = 0;
    flat.forEach(function (item) {
      if (state.completedLessons.indexOf(item.lesson.id) !== -1) done++;
    });
    var pct = total > 0 ? Math.round((done / total) * 100) : 0;
    dom.overallProgressText.textContent = done + ' of ' + total + ' done';
    dom.overallProgressFill.style.width = pct + '%';
    dom.overallProgressBarWrap.setAttribute('aria-valuemax', String(total));
    dom.overallProgressBarWrap.setAttribute('aria-valuenow', String(done));
  }

  function renderSidebar() {
    var cat = getCategory(state.activeTabId);
    dom.html.style.setProperty('--cat-color', cat.color);
    dom.html.style.setProperty('--cat-soft', cat.softColor);
    dom.html.style.setProperty('--cat-border', cat.borderColor);

    dom.categoryBannerIcon.textContent = cat.icon;
    dom.categoryBannerTitle.textContent = cat.title;
    dom.categoryBannerDesc.textContent = cat.description;

    var doneCount = countDoneInCategory(cat);
    var total = cat.lessons.length;
    var pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    dom.categoryProgressFill.style.width = pct + '%';
    dom.categoryProgressText.textContent = doneCount + '/' + total;

    dom.lessonList.innerHTML = '';
    cat.lessons.forEach(function (lesson, idx) {
      var isActive = lesson.id === state.activeLessonId;
      var isDone = state.completedLessons.indexOf(lesson.id) !== -1;

      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lesson-item-btn' + (isActive ? ' is-active' : '') + (isDone ? ' is-done' : '');
      if (isActive) btn.setAttribute('aria-current', 'step');

      btn.innerHTML =
        '<span class="lesson-item-num" aria-hidden="true">' + (isDone ? '✓' : idx + 1) + '</span>' +
        '<span class="lesson-item-info">' +
          '<span class="lesson-item-title">' + lesson.title + '</span>' +
          '<span class="lesson-item-level">' + (LEVEL_META[lesson.level] || LEVEL_META.starter) + '</span>' +
        '</span>';

      btn.addEventListener('click', function () {
        selectLesson(cat.id, lesson.id);
      });

      li.appendChild(btn);
      dom.lessonList.appendChild(li);
    });
  }

  function renderLesson() {
    var loc = findLessonLocation(state.activeLessonId);
    if (!loc) return;
    var cat = loc.category;
    var lesson = loc.lesson;
    var lessonIdx = loc.lessonIndex;

    dom.lessonPanel.setAttribute('aria-labelledby', 'tab-' + cat.id);
    dom.lessonCategoryBadge.textContent = cat.icon + ' ' + cat.title;
    dom.lessonNumberBadge.textContent = 'Lesson ' + (lessonIdx + 1) + ' of ' + cat.lessons.length;
    dom.lessonLevelBadge.textContent = LEVEL_META[lesson.level] || LEVEL_META.starter;
    dom.lessonTitle.textContent = lesson.title;
    dom.lessonGoal.textContent = lesson.goal;

    // Visual guide
    dom.lessonVisual.innerHTML = SlideVisuals.render(lesson.visual);
    dom.lessonVisualCaption.textContent = lesson.visualCaption || '';

    // Steps checklist
    var checkedArr = Array.isArray(state.checkedSteps[lesson.id]) ? state.checkedSteps[lesson.id] : [];
    dom.lessonSteps.innerHTML = '';

    lesson.steps.forEach(function (step, idx) {
      var isChecked = checkedArr.indexOf(idx) !== -1;
      var li = document.createElement('li');
      li.className = 'step-card' + (isChecked ? ' is-checked' : '');

      var checkBtn = document.createElement('button');
      checkBtn.type = 'button';
      checkBtn.className = 'step-check-btn';
      checkBtn.setAttribute('aria-pressed', isChecked ? 'true' : 'false');
      checkBtn.setAttribute('aria-label', 'Mark step ' + (idx + 1) + ' as done');
      checkBtn.textContent = isChecked ? '✓' : '';
      checkBtn.addEventListener('click', function () {
        toggleStep(lesson.id, idx, lesson.steps.length);
      });

      var body = document.createElement('div');
      body.className = 'step-body';
      body.innerHTML =
        '<span class="step-num">' + (idx + 1) + '.</span>' +
        '<p class="step-text">' + step.text + '</p>';

      li.appendChild(checkBtn);
      li.appendChild(body);

      if (speechSupported) {
        var speakBtn = document.createElement('button');
        speakBtn.type = 'button';
        speakBtn.className = 'step-speak-btn';
        speakBtn.setAttribute('data-step-index', String(idx));
        speakBtn.setAttribute('aria-pressed', 'false');
        speakBtn.setAttribute('aria-label', 'Read step ' + (idx + 1) + ' aloud');
        speakBtn.textContent = '🔊';
        speakBtn.addEventListener('click', function () {
          speakText(step.spoken, 'step-' + idx);
        });
        li.appendChild(speakBtn);
      }

      dom.lessonSteps.appendChild(li);
    });

    updateStepsDoneHint(lesson);

    // Practice & Helper Tip
    dom.lessonPractice.textContent = lesson.practice;
    dom.lessonHelperTip.textContent = lesson.helperTip;
    dom.helperTipDetails.open = false;

    // Quick Check
    renderQuickCheck(lesson);

    // Complete button state
    updateCompleteButtonUI(lesson);

    // Hide celebration banner on fresh render unless triggered explicitly
    dom.celebrationBanner.classList.add('hidden');

    // Previous / Next buttons
    var flat = getFlatLessons();
    var flatIdx = -1;
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].lesson.id === lesson.id) {
        flatIdx = i;
        break;
      }
    }

    dom.prevLessonBtn.disabled = flatIdx <= 0;
    if (flatIdx > 0) {
      var prevItem = flat[flatIdx - 1];
      dom.prevLessonBtn.textContent = prevItem.category.id !== cat.id
        ? '← Back: ' + prevItem.category.title
        : '← Previous Lesson';
    } else {
      dom.prevLessonBtn.textContent = '← Previous Lesson';
    }

    dom.nextLessonBtn.disabled = flatIdx === -1 || flatIdx >= flat.length - 1;
    if (flatIdx !== -1 && flatIdx < flat.length - 1) {
      var nextItem = flat[flatIdx + 1];
      dom.nextLessonBtn.textContent = nextItem.category.id !== cat.id
        ? 'Next Tab: ' + nextItem.category.title + ' →'
        : 'Next Lesson →';
    } else {
      dom.nextLessonBtn.textContent = '🎉 You Reached the End!';
    }

    updateReadButtonUI();
  }

  function updateCompleteButtonUI(lesson) {
    var isCompleted = state.completedLessons.indexOf(lesson.id) !== -1;
    dom.completeLessonBtn.classList.toggle('is-completed', isCompleted);
    dom.completeLessonBtn.setAttribute('aria-pressed', isCompleted ? 'true' : 'false');
    dom.completeLessonBtn.querySelector('.complete-btn-icon').textContent = isCompleted ? '✅' : '⭐';
    dom.completeLessonBtn.querySelector('.complete-btn-label').textContent = isCompleted
      ? 'Lesson Done! (Click to undo)'
      : 'I Finished This Lesson!';
  }

  function updateStepsDoneHint(lesson) {
    var checkedArr = Array.isArray(state.checkedSteps[lesson.id]) ? state.checkedSteps[lesson.id] : [];
    var isCompleted = state.completedLessons.indexOf(lesson.id) !== -1;
    if (checkedArr.length === lesson.steps.length && !isCompleted) {
      dom.stepsDoneHint.textContent = 'All steps checked! Click "I Finished This Lesson!" below.';
    } else if (checkedArr.length > 0) {
      dom.stepsDoneHint.textContent = checkedArr.length + ' of ' + lesson.steps.length + ' steps checked';
    } else {
      dom.stepsDoneHint.textContent = '';
    }
  }

  function renderQuickCheck(lesson) {
    var qc = lesson.quickCheck;
    dom.qcQuestion.textContent = qc.question;
    dom.qcOptions.innerHTML = '';
    dom.qcFeedback.className = 'quick-check-feedback hidden';
    dom.qcFeedback.textContent = '';

    qc.options.forEach(function (optText, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qc-option-btn';
      btn.textContent = optText;
      btn.addEventListener('click', function () {
        var allBtns = dom.qcOptions.querySelectorAll('.qc-option-btn');
        allBtns.forEach(function (b) {
          b.classList.remove('is-correct', 'is-hint');
        });
        if (idx === qc.correctIndex) {
          btn.classList.add('is-correct');
          dom.qcFeedback.className = 'quick-check-feedback is-correct';
          dom.qcFeedback.textContent = '🌟 ' + qc.correctFeedback;
        } else {
          btn.classList.add('is-hint');
          dom.qcFeedback.className = 'quick-check-feedback is-hint';
          dom.qcFeedback.textContent = '💡 ' + qc.hintFeedback;
        }
      });
      dom.qcOptions.appendChild(btn);
    });
  }

  function toggleStep(lessonId, stepIdx, totalSteps) {
    var list = Array.isArray(state.checkedSteps[lessonId]) ? state.checkedSteps[lessonId].slice() : [];
    var pos = list.indexOf(stepIdx);
    if (pos === -1) {
      list.push(stepIdx);
    } else {
      list.splice(pos, 1);
    }
    state.checkedSteps[lessonId] = list;
    saveState();

    var stepCards = dom.lessonSteps.querySelectorAll('.step-card');
    if (stepCards[stepIdx]) {
      var checkedNow = list.indexOf(stepIdx) !== -1;
      stepCards[stepIdx].classList.toggle('is-checked', checkedNow);
      var btn = stepCards[stepIdx].querySelector('.step-check-btn');
      btn.setAttribute('aria-pressed', checkedNow ? 'true' : 'false');
      btn.textContent = checkedNow ? '✓' : '';
    }

    var loc = findLessonLocation(lessonId);
    if (loc) updateStepsDoneHint(loc.lesson);
  }

  function toggleLessonComplete() {
    var lessonId = state.activeLessonId;
    var loc = findLessonLocation(lessonId);
    if (!loc) return;

    var idx = state.completedLessons.indexOf(lessonId);
    var newlyDone = false;
    if (idx === -1) {
      state.completedLessons.push(lessonId);
      newlyDone = true;
    } else {
      state.completedLessons.splice(idx, 1);
    }
    saveState();

    renderTabs();
    renderOverallProgress();
    renderSidebar();
    updateCompleteButtonUI(loc.lesson);
    updateStepsDoneHint(loc.lesson);

    if (newlyDone) {
      var catDone = countDoneInCategory(loc.category);
      var catTotal = loc.category.lessons.length;
      var flatTotal = getFlatLessons().length;
      if (state.completedLessons.length === flatTotal) {
        dom.celebrationText.textContent = 'Amazing! You finished ALL ' + flatTotal + ' lessons! You are a Google Slides Superstar!';
      } else if (catDone === catTotal) {
        dom.celebrationText.textContent = 'Way to go! You earned a gold star for finishing all of "' + loc.category.title + '"!';
      } else {
        dom.celebrationText.textContent = 'Awesome job finishing "' + loc.lesson.title + '"! Click Next Lesson whenever you are ready.';
      }
      dom.celebrationBanner.classList.remove('hidden');
    } else {
      dom.celebrationBanner.classList.add('hidden');
    }
  }

  function selectCategory(tabId) {
    stopSpeech();
    var cat = getCategory(tabId);
    if (!cat) return;
    state.activeTabId = cat.id;
    state.activeLessonId = cat.lessons[0] ? cat.lessons[0].id : '';
    saveState();
    updateHash();
    renderAll();
  }

  function selectLesson(tabId, lessonId) {
    stopSpeech();
    state.activeTabId = tabId;
    state.activeLessonId = lessonId;
    saveState();
    updateHash();
    renderAll();
    dom.lessonPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function moveRelative(delta) {
    var flat = getFlatLessons();
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].lesson.id === state.activeLessonId) {
        var next = flat[i + delta];
        if (next) {
          selectLesson(next.category.id, next.lesson.id);
        }
        return;
      }
    }
  }

  function renderAll() {
    ensureValidSelection();
    applySettingsUI();
    renderTabs();
    renderOverallProgress();
    renderSidebar();
    renderLesson();
  }

  function bindGlobalEvents() {
    // Text size buttons
    document.querySelectorAll('[data-text-size]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.textSize = btn.getAttribute('data-text-size');
        saveState();
        applySettingsUI();
      });
    });

    // Speech rate buttons
    document.querySelectorAll('[data-speech-rate]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.speechRate = btn.getAttribute('data-speech-rate');
        saveState();
        applySettingsUI();
      });
    });

    // Read full lesson button
    dom.readLessonBtn.addEventListener('click', function () {
      var loc = findLessonLocation(state.activeLessonId);
      if (!loc) return;
      var l = loc.lesson;
      var fullText =
        l.title + '. Your goal: ' + l.goal + ' ' +
        l.steps
          .map(function (s) {
            return s.spoken;
          })
          .join(' ');
      speakText(fullText, 'lesson');
    });

    dom.completeLessonBtn.addEventListener('click', toggleLessonComplete);
    dom.prevLessonBtn.addEventListener('click', function () {
      moveRelative(-1);
    });
    dom.nextLessonBtn.addEventListener('click', function () {
      moveRelative(1);
    });

    // Reset progress flow
    dom.resetBtn.addEventListener('click', function () {
      dom.resetConfirmBox.classList.remove('hidden');
      dom.resetBtn.classList.add('hidden');
    });

    dom.resetConfirmNo.addEventListener('click', function () {
      dom.resetConfirmBox.classList.add('hidden');
      dom.resetBtn.classList.remove('hidden');
    });

    dom.resetConfirmYes.addEventListener('click', function () {
      stopSpeech();
      var fresh = defaultState();
      fresh.textSize = state.textSize;
      fresh.speechRate = state.speechRate;
      state = fresh;
      saveState();
      updateHash();
      dom.resetConfirmBox.classList.add('hidden');
      dom.resetBtn.classList.remove('hidden');
      renderAll();
    });

    window.addEventListener('hashchange', function () {
      stopSpeech();
      applyHashToState();
      renderAll();
    });
  }

  // Initialize
  applyHashToState();
  ensureValidSelection();
  updateHash();
  bindGlobalEvents();
  renderAll();
})();
