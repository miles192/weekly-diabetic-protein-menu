(function () {
  'use strict';

  /* ========================================================================
     Storage Keys & State
     ======================================================================== */
  const STORAGE_KEYS = {
    shopChecked: 'hpm_tesco_checked_v1',
    customItems: 'hpm_tesco_custom_v1',
    eatenMeals: 'hpm_eaten_meals_v1',
    recipeIngredients: 'hpm_recipe_ing_v1',
    bannerDismissed: 'hpm_thaw_dismissed_v1'
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getTodayDayId() {
    const jsDay = new Date().getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const match = WEEKLY_MENU.find((d) => d.jsDay === jsDay);
    return match ? match.id : 'monday';
  }

  function getCurrentMealSlotId(date = new Date()) {
    const mins = date.getHours() * 60 + date.getMinutes();
    if (mins >= 5 * 60 && mins <= 11 * 60 + 29) return 'breakfast';
    if (mins >= 11 * 60 + 30 && mins <= 14 * 60 + 59) return 'lunch';
    if (mins >= 15 * 60 && mins <= 17 * 60 + 59) return 'snack';
    return 'dinner';
  }

  function formatTime24(date = new Date()) {
    try {
      return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    } catch {
      const h = String(date.getHours()).padStart(2, '0');
      const m = String(date.getMinutes()).padStart(2, '0');
      return `${h}:${m}`;
    }
  }

  function getWeekStamp(now = new Date()) {
    const start = new Date(now.getFullYear(), 0, 1);
    const startMondayOffset = (start.getDay() + 6) % 7; // Mon=0 ... Sun=6
    const diffDays = Math.floor((now - start) / 86400000);
    const week = Math.floor((diffDays + startMondayOffset) / 7) + 1;
    return `${now.getFullYear()}-W${week}`;
  }

  // Load persisted eaten meals, resetting automatically on a new week
  function loadEatenMeals() {
    const saved = loadJSON(STORAGE_KEYS.eatenMeals, null);
    const stamp = getWeekStamp();
    if (saved && saved.week === stamp && saved.items) {
      return saved.items;
    }
    return {};
  }

  function loadDismissedDefrost() {
    const saved = loadJSON(STORAGE_KEYS.bannerDismissed, null);
    const stamp = getWeekStamp();
    if (saved && saved.week === stamp && saved.days) {
      return saved.days;
    }
    return {};
  }

  const state = {
    activeView: 'menu', // 'menu' | 'shop'
    selectedDayId: getTodayDayId(),
    activeRecipe: null, // { dayId, slotId } | null
    shopFilter: 'all', // 'all' | 'remaining' | 'essentials'
    shopChecked: loadJSON(STORAGE_KEYS.shopChecked, {}),
    customItems: loadJSON(STORAGE_KEYS.customItems, []),
    eatenMeals: loadEatenMeals(),
    recipeIngredients: loadJSON(STORAGE_KEYS.recipeIngredients, {}),
    collapsedAisles: {},
    dismissedDefrost: loadDismissedDefrost()
  };

  /* ========================================================================
     DOM References
     ======================================================================== */
  const els = {
    viewMenu: document.getElementById('view-menu'),
    viewShop: document.getElementById('view-shop'),
    viewRecipe: document.getElementById('view-recipe'),
    bottomNav: document.getElementById('bottom-nav'),
    navMenu: document.getElementById('nav-menu'),
    navShop: document.getElementById('nav-shop'),
    navShopBadge: document.getElementById('nav-shop-badge'),

    // Menu View
    clockLabel: document.getElementById('current-clock-label'),
    dayProteinSummary: document.getElementById('day-protein-summary'),
    dayStrip: document.getElementById('day-strip'),
    storageBanner: document.getElementById('storage-banner'),
    storageBannerTitle: document.getElementById('storage-banner-title'),
    storageBannerText: document.getElementById('storage-banner-text'),
    dismissStorageBanner: document.getElementById('dismiss-storage-banner'),
    spotlightSection: document.getElementById('now-spotlight-section'),
    spotlightHeading: document.getElementById('spotlight-heading'),
    spotlightTimeRange: document.getElementById('spotlight-time-range'),
    spotlightContainer: document.getElementById('spotlight-card-container'),
    timelineHeading: document.getElementById('timeline-heading'),
    mealsEatenMeta: document.getElementById('meals-eaten-meta'),
    mealTimeline: document.getElementById('meal-timeline'),

    // Recipe Page
    recipeBackBtn: document.getElementById('recipe-back-btn'),
    recipeTopbarMeta: document.getElementById('recipe-topbar-meta'),
    recipeEatenBtn: document.getElementById('recipe-eaten-btn'),
    recipeEatenLabel: document.getElementById('recipe-eaten-label'),
    recipeScrollBody: document.getElementById('recipe-scroll-body'),

    // Shop View
    resetShopBtn: document.getElementById('reset-shop-btn'),
    shopProgressText: document.getElementById('shop-progress-text'),
    shopProgressPct: document.getElementById('shop-progress-pct'),
    shopProgressBar: document.getElementById('shop-progress-bar'),
    shopProgressFill: document.getElementById('shop-progress-fill'),
    filterPills: document.querySelectorAll('.filter-pill'),
    customItemForm: document.getElementById('custom-item-form'),
    customItemInput: document.getElementById('custom-item-input'),
    shopAislesContainer: document.getElementById('shop-aisles-container')
  };

  /* ========================================================================
     Helpers
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getDayById(dayId) {
    return WEEKLY_MENU.find((d) => d.id === dayId) || WEEKLY_MENU[0];
  }

  function getSlotById(slotId) {
    return MEAL_SLOTS.find((s) => s.id === slotId) || MEAL_SLOTS[0];
  }

  function getMealKey(dayId, slotId) {
    return `${dayId}:${slotId}`;
  }

  function saveEatenMeals() {
    saveJSON(STORAGE_KEYS.eatenMeals, {
      week: getWeekStamp(),
      items: state.eatenMeals
    });
  }

  function toggleMealEaten(dayId, slotId) {
    const key = getMealKey(dayId, slotId);
    if (state.eatenMeals[key]) {
      delete state.eatenMeals[key];
    } else {
      state.eatenMeals[key] = true;
    }
    saveEatenMeals();
    renderMenuView();
    if (state.activeRecipe && state.activeRecipe.dayId === dayId && state.activeRecipe.slotId === slotId) {
      updateRecipeEatenButton(dayId, slotId);
    }
  }

  /* ========================================================================
     View Switching
     ======================================================================== */
  function setActiveView(viewName) {
    state.activeView = viewName;
    const isMenu = viewName === 'menu';

    els.viewMenu.hidden = !isMenu;
    els.viewShop.hidden = isMenu;
    els.viewMenu.classList.toggle('view-active', isMenu);
    els.viewShop.classList.toggle('view-active', !isMenu);

    els.navMenu.classList.toggle('active', isMenu);
    els.navShop.classList.toggle('active', !isMenu);

    if (isMenu) {
      els.navMenu.setAttribute('aria-current', 'page');
      els.navShop.removeAttribute('aria-current');
      renderMenuView();
    } else {
      els.navShop.setAttribute('aria-current', 'page');
      els.navMenu.removeAttribute('aria-current');
      renderShopView();
    }

    window.scrollTo(0, 0);
  }

  /* ========================================================================
     Render: Daily Menu View
     ======================================================================== */
  function renderDayStrip() {
    const todayId = getTodayDayId();
    els.dayStrip.innerHTML = WEEKLY_MENU.map((day) => {
      const isSelected = day.id === state.selectedDayId;
      const isToday = day.id === todayId;
      return `
        <button
          type="button"
          class="day-pill${isSelected ? ' active' : ''}"
          role="tab"
          aria-selected="${isSelected}"
          aria-label="${day.name}${isToday ? ' (Today)' : ''}"
          data-day-id="${day.id}"
        >
          <span>${day.short}</span>
          ${isToday ? '<span class="day-pill-today-dot" aria-hidden="true"></span>' : ''}
        </button>
      `;
    }).join('');
  }

  function renderMenuView() {
    const now = new Date();
    const todayId = getTodayDayId();
    const currentSlotId = getCurrentMealSlotId(now);
    const currentSlot = getSlotById(currentSlotId);
    const day = getDayById(state.selectedDayId);
    const isViewingToday = day.id === todayId;

    // Header clock & protein summary
    if (isViewingToday) {
      els.clockLabel.textContent = `Today · ${formatTime24(now)} · ${currentSlot.label} Time`;
    } else {
      els.clockLabel.textContent = `Weekly Plan · ${day.name}`;
    }

    const totalProtein = MEAL_SLOTS.reduce((sum, slot) => sum + day.meals[slot.id].protein, 0);
    els.dayProteinSummary.innerHTML = `
      <span class="protein-pill-value">~${totalProtein}g</span>
      <span class="protein-pill-label">protein</span>
    `;

    renderDayStrip();

    // Per-day defrost reminder at the top of the menu page
    const reminder = day.defrostReminder;
    const showBanner = Boolean(reminder) && !state.dismissedDefrost[day.id];
    if (showBanner) {
      els.storageBannerTitle.textContent = reminder.title;
      els.storageBannerText.textContent = reminder.text;
    }
    els.storageBanner.classList.toggle('hidden', !showBanner);

    // Current Meal Spotlight (shown on Today)
    if (isViewingToday) {
      const activeMeal = day.meals[currentSlotId];
      els.spotlightSection.classList.remove('hidden');
      els.spotlightHeading.textContent = `Right Now · ${currentSlot.label}`;
      els.spotlightTimeRange.textContent = currentSlot.defaultTime;

      els.spotlightContainer.innerHTML = `
        <div class="spotlight-card" role="button" tabindex="0" data-open-recipe="${day.id}:${currentSlotId}">
          <div class="spotlight-top-row">
            <span class="spotlight-slot-tag">${escapeHtml(day.name)} · ${escapeHtml(currentSlot.label)}</span>
            <span class="spotlight-protein">~${activeMeal.protein}g protein</span>
          </div>
          <h3 class="spotlight-title">${escapeHtml(activeMeal.title)}</h3>
          <p class="spotlight-desc">${escapeHtml(activeMeal.summary)}</p>
          <div class="spotlight-footer">
            <span class="spotlight-time-meta">Prep: ${escapeHtml(activeMeal.prepTime)}</span>
            <span class="spotlight-cta">Recipe &amp; Prep →</span>
          </div>
        </div>
      `;
    } else {
      els.spotlightSection.classList.add('hidden');
      els.spotlightContainer.innerHTML = '';
    }

    // Full Day Timeline
    const eatenCount = MEAL_SLOTS.filter((slot) => state.eatenMeals[getMealKey(day.id, slot.id)]).length;
    els.timelineHeading.textContent = isViewingToday ? "Today's Full Schedule" : `${day.name}'s Schedule`;
    els.mealsEatenMeta.textContent = `${eatenCount} of 4 eaten`;

    els.mealTimeline.innerHTML = MEAL_SLOTS.map((slot) => {
      const meal = day.meals[slot.id];
      const isCurrent = isViewingToday && slot.id === currentSlotId;
      const isEaten = Boolean(state.eatenMeals[getMealKey(day.id, slot.id)]);

      return `
        <article class="meal-card${isCurrent ? ' is-current' : ''}${isEaten ? ' is-eaten' : ''}">
          <div class="meal-card-header">
            <div class="meal-slot-info">
              <span class="meal-time-label">${slot.defaultTime}</span>
              <span>·</span>
              <span>${escapeHtml(slot.label)}</span>
              ${isCurrent ? '<span class="meal-now-tag">Now</span>' : ''}
            </div>
            <div class="meal-card-actions">
              <span class="meal-protein-tag">~${meal.protein}g</span>
              <button
                type="button"
                class="meal-eaten-btn${isEaten ? ' checked' : ''}"
                data-toggle-eaten="${day.id}:${slot.id}"
                aria-label="Mark ${escapeHtml(meal.title)} as ${isEaten ? 'not eaten' : 'eaten'}"
                aria-pressed="${isEaten}"
              >✓</button>
            </div>
          </div>
          <div class="meal-card-body" role="button" tabindex="0" data-open-recipe="${day.id}:${slot.id}">
            <h3 class="meal-card-title">${escapeHtml(meal.title)}</h3>
            <p class="meal-card-summary">${escapeHtml(meal.summary)}</p>
            <div class="meal-card-footer">
              <span>${escapeHtml(meal.prepTime)} · ${meal.ingredients.length} ingredients</span>
              <span class="meal-card-link">View recipe →</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ========================================================================
     Render: Scrolling Recipe Detail Page
     ======================================================================== */
  function updateRecipeEatenButton(dayId, slotId) {
    const isEaten = Boolean(state.eatenMeals[getMealKey(dayId, slotId)]);
    els.recipeEatenBtn.classList.toggle('checked', isEaten);
    els.recipeEatenBtn.setAttribute('aria-pressed', String(isEaten));
    els.recipeEatenLabel.textContent = isEaten ? 'Eaten' : 'Mark Done';
  }

  function openRecipe(dayId, slotId, pushHistory = true) {
    const day = getDayById(dayId);
    const slot = getSlotById(slotId);
    const meal = day.meals[slot.id];

    state.activeRecipe = { dayId: day.id, slotId: slot.id };

    els.recipeTopbarMeta.textContent = `${day.name} · ${slot.label}`;
    updateRecipeEatenButton(day.id, slot.id);

    const slotIndex = MEAL_SLOTS.findIndex((s) => s.id === slot.id);
    const prevSlot = slotIndex > 0 ? MEAL_SLOTS[slotIndex - 1] : null;
    const nextSlot = slotIndex < MEAL_SLOTS.length - 1 ? MEAL_SLOTS[slotIndex + 1] : null;
    const recipeKey = getMealKey(day.id, slot.id);
    const checkedMap = state.recipeIngredients[recipeKey] || {};

    els.recipeScrollBody.innerHTML = `
      <header class="recipe-hero">
        <div class="recipe-slot-badge">${escapeHtml(day.name)} · ${slot.defaultTime} · ${escapeHtml(slot.label)}</div>
        <h1 class="recipe-title">${escapeHtml(meal.title)}</h1>
        <p class="recipe-overview">${escapeHtml(meal.summary)}</p>
        <div class="recipe-meta-grid">
          <div class="recipe-meta-box">
            <span class="recipe-meta-val">~${meal.protein}g</span>
            <span class="recipe-meta-lbl">Protein</span>
          </div>
          <div class="recipe-meta-box">
            <span class="recipe-meta-val">${escapeHtml(meal.prepTime)}</span>
            <span class="recipe-meta-lbl">Prep &amp; Cook</span>
          </div>
          <div class="recipe-meta-box">
            <span class="recipe-meta-val">${escapeHtml(meal.servings)}</span>
            <span class="recipe-meta-lbl">Portion</span>
          </div>
        </div>
      </header>

      <section class="recipe-section" aria-label="Ingredients">
        <div class="recipe-section-header">
          <h2 class="recipe-section-title">Ingredients</h2>
          <span class="recipe-section-sub">Tap to tick off</span>
        </div>
        <ul class="ingredient-list">
          ${meal.ingredients
            .map((ing, idx) => {
              const isChecked = Boolean(checkedMap[idx]);
              return `
                <li class="ingredient-item${isChecked ? ' checked' : ''}" data-ing-index="${idx}" role="checkbox" aria-checked="${isChecked}" tabindex="0">
                  <span class="ingredient-checkbox" aria-hidden="true">✓</span>
                  <span class="ingredient-text">${escapeHtml(ing)}</span>
                </li>
              `;
            })
            .join('')}
        </ul>
      </section>

      <section class="recipe-section" aria-label="Preparation method">
        <div class="recipe-section-header">
          <h2 class="recipe-section-title">Preparation</h2>
          <span class="recipe-section-sub">${meal.steps.length} steps</span>
        </div>
        <ol class="steps-list">
          ${meal.steps
            .map(
              (step, idx) => `
              <li class="step-item">
                <span class="step-num" aria-hidden="true">${idx + 1}</span>
                <div class="step-body">${escapeHtml(step)}</div>
              </li>
            `
            )
            .join('')}
        </ol>
      </section>

      ${
        meal.tip
          ? `
        <aside class="recipe-tip-box" aria-label="Prep tip">
          <span class="recipe-tip-label">Prep Tip</span>
          <p>${escapeHtml(meal.tip)}</p>
        </aside>
      `
          : ''
      }

      <nav class="recipe-pager" aria-label="Navigate meals for ${escapeHtml(day.name)}">
        <button
          type="button"
          class="pager-btn prev"
          ${prevSlot ? `data-open-recipe="${day.id}:${prevSlot.id}"` : 'disabled'}
        >
          <span class="pager-dir">← Previous</span>
          <span class="pager-meal">${prevSlot ? escapeHtml(prevSlot.label) : 'Start of day'}</span>
        </button>
        <button
          type="button"
          class="pager-btn next"
          ${nextSlot ? `data-open-recipe="${day.id}:${nextSlot.id}"` : 'disabled'}
        >
          <span class="pager-dir">Next →</span>
          <span class="pager-meal">${nextSlot ? escapeHtml(nextSlot.label) : 'End of day'}</span>
        </button>
      </nav>
    `;

    els.viewRecipe.hidden = false;
    els.viewRecipe.classList.remove('hidden');
    els.viewRecipe.classList.add('is-open');
    els.recipeScrollBody.scrollTop = 0;
    document.body.style.overflow = 'hidden';

    if (pushHistory) {
      history.pushState({ recipe: true, dayId: day.id, slotId: slot.id }, '');
    }
  }

  function closeRecipe(fromPopState = false) {
    const wasOpen = Boolean(state.activeRecipe);
    state.activeRecipe = null;
    els.viewRecipe.classList.remove('is-open');
    els.viewRecipe.classList.add('hidden');
    els.viewRecipe.hidden = true;
    document.body.style.overflow = '';

    if (wasOpen && !fromPopState && history.state && history.state.recipe) {
      history.back();
    }
  }

  /* ========================================================================
     Render: Tesco Weekend Shopping List View
     ======================================================================== */
  function getAllShopAisles() {
    const aisles = TESCO_SHOPPING_AISLES.map((a) => ({ ...a, items: [...a.items] }));
    if (state.customItems.length > 0) {
      aisles.unshift({
        id: 'custom-extras',
        aisleNum: 'Extras',
        name: 'My Added Items',
        items: state.customItems
      });
    }
    return aisles;
  }

  function updateShopCounts() {
    const aisles = getAllShopAisles();
    const allItems = aisles.flatMap((a) => a.items);
    const total = allItems.length;
    const checked = allItems.filter((item) => state.shopChecked[item.id]).length;
    const remaining = total - checked;
    const pct = total === 0 ? 0 : Math.round((checked / total) * 100);

    els.shopProgressText.textContent = `${checked} of ${total} items in trolley`;
    els.shopProgressPct.textContent = `${pct}%`;
    els.shopProgressFill.style.width = `${pct}%`;
    els.shopProgressBar.setAttribute('aria-valuenow', String(pct));

    els.navShopBadge.textContent = remaining > 0 ? String(remaining) : '✓';
    els.navShopBadge.classList.toggle('done', remaining === 0);
  }

  function renderShopView() {
    updateShopCounts();

    els.filterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === state.shopFilter);
    });

    const aisles = getAllShopAisles();
    let visibleCount = 0;

    const html = aisles
      .map((aisle) => {
        const filteredItems = aisle.items.filter((item) => {
          const isChecked = Boolean(state.shopChecked[item.id]);
          if (state.shopFilter === 'remaining' && isChecked) return false;
          if (state.shopFilter === 'essentials' && item.optional) return false;
          return true;
        });

        if (filteredItems.length === 0) return '';
        visibleCount += filteredItems.length;

        const aisleChecked = aisle.items.filter((i) => state.shopChecked[i.id]).length;
        const isCollapsed = Boolean(state.collapsedAisles[aisle.id]);

        return `
          <section class="aisle-card" aria-label="${escapeHtml(aisle.name)}">
            <button
              type="button"
              class="aisle-header"
              data-toggle-aisle="${aisle.id}"
              aria-expanded="${!isCollapsed}"
            >
              <span class="aisle-title-wrap">
                <span class="aisle-num">${escapeHtml(aisle.aisleNum)}</span>
                <span class="aisle-name">${escapeHtml(aisle.name)}</span>
              </span>
              <span class="aisle-count">${aisleChecked}/${aisle.items.length} ${isCollapsed ? '▸' : '▾'}</span>
            </button>
            ${
              isCollapsed
                ? ''
                : `
              <ul class="aisle-items">
                ${filteredItems
                  .map((item) => {
                    const isChecked = Boolean(state.shopChecked[item.id]);
                    return `
                      <li class="shop-item${isChecked ? ' checked' : ''}" data-shop-item-id="${escapeHtml(item.id)}" role="checkbox" aria-checked="${isChecked}" tabindex="0">
                        <span class="shop-checkbox" aria-hidden="true">✓</span>
                        <div class="shop-item-body">
                          <div class="shop-item-top">
                            <span class="shop-item-name">${escapeHtml(item.name)}</span>
                            ${item.qty ? `<span class="shop-item-qty">${escapeHtml(item.qty)}</span>` : ''}
                          </div>
                          <div class="shop-item-meta">
                            ${item.freezeNote ? `<span class="freeze-tag">❄️ (${escapeHtml(item.freezeNote)})</span>` : ''}
                            ${item.optional ? '<span class="optional-tag">Optional</span>' : ''}
                            ${item.meals ? `<span>${escapeHtml(item.meals)}</span>` : ''}
                          </div>
                        </div>
                        ${
                          item.isCustom
                            ? `<button type="button" class="delete-custom-btn" data-delete-custom="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)}">✕</button>`
                            : ''
                        }
                      </li>
                    `;
                  })
                  .join('')}
              </ul>
            `
            }
          </section>
        `;
      })
      .join('');

    if (visibleCount === 0) {
      els.shopAislesContainer.innerHTML = `
        <div class="shop-empty-state">
          <h3>Trolley Complete!</h3>
          <p>Everything on your weekend Tesco list is ticked off. Tap <strong>All</strong> to review or <strong>Reset</strong> for next week.</p>
        </div>
      `;
    } else {
      els.shopAislesContainer.innerHTML = html;
    }
  }

  function toggleShopItem(itemId) {
    if (state.shopChecked[itemId]) {
      delete state.shopChecked[itemId];
    } else {
      state.shopChecked[itemId] = true;
    }
    saveJSON(STORAGE_KEYS.shopChecked, state.shopChecked);
    renderShopView();
  }

  /* ========================================================================
     Event Listeners
     ======================================================================== */
  // Bottom Nav
  els.navMenu.addEventListener('click', () => setActiveView('menu'));
  els.navShop.addEventListener('click', () => setActiveView('shop'));

  // Day Selector
  els.dayStrip.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day-id]');
    if (!btn) return;
    state.selectedDayId = btn.dataset.dayId;
    renderMenuView();
  });

  // Dismiss Defrost Banner (per day, resets weekly)
  els.dismissStorageBanner.addEventListener('click', () => {
    state.dismissedDefrost[state.selectedDayId] = true;
    saveJSON(STORAGE_KEYS.bannerDismissed, {
      week: getWeekStamp(),
      days: state.dismissedDefrost
    });
    els.storageBanner.classList.add('hidden');
  });

  // Menu View Delegation (Open Recipe & Mark Meal Eaten)
  els.viewMenu.addEventListener('click', (e) => {
    const eatenBtn = e.target.closest('[data-toggle-eaten]');
    if (eatenBtn) {
      e.stopPropagation();
      const [dayId, slotId] = eatenBtn.dataset.toggleEaten.split(':');
      toggleMealEaten(dayId, slotId);
      return;
    }

    const recipeTrigger = e.target.closest('[data-open-recipe]');
    if (recipeTrigger) {
      const [dayId, slotId] = recipeTrigger.dataset.openRecipe.split(':');
      openRecipe(dayId, slotId);
    }
  });

  // Recipe Detail Page Controls
  els.recipeBackBtn.addEventListener('click', () => closeRecipe(false));

  els.recipeEatenBtn.addEventListener('click', () => {
    if (!state.activeRecipe) return;
    toggleMealEaten(state.activeRecipe.dayId, state.activeRecipe.slotId);
  });

  els.recipeScrollBody.addEventListener('click', (e) => {
    // Ingredient checklist toggle
    const ingItem = e.target.closest('[data-ing-index]');
    if (ingItem && state.activeRecipe) {
      const idx = ingItem.dataset.ingIndex;
      const key = getMealKey(state.activeRecipe.dayId, state.activeRecipe.slotId);
      if (!state.recipeIngredients[key]) state.recipeIngredients[key] = {};
      state.recipeIngredients[key][idx] = !state.recipeIngredients[key][idx];
      saveJSON(STORAGE_KEYS.recipeIngredients, state.recipeIngredients);

      const checked = Boolean(state.recipeIngredients[key][idx]);
      ingItem.classList.toggle('checked', checked);
      ingItem.setAttribute('aria-checked', String(checked));
      return;
    }

    // Prev / Next Meal pager inside recipe page
    const pagerTrigger = e.target.closest('[data-open-recipe]');
    if (pagerTrigger && !pagerTrigger.disabled) {
      const [dayId, slotId] = pagerTrigger.dataset.openRecipe.split(':');
      openRecipe(dayId, slotId, false);
    }
  });

  // Browser back button closes recipe view smoothly
  window.addEventListener('popstate', () => {
    if (state.activeRecipe) {
      closeRecipe(true);
    }
  });

  // Tesco Shop Filter Pills
  els.filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      state.shopFilter = pill.dataset.filter;
      renderShopView();
    });
  });

  // Tesco Shop Item Check / Collapse / Delete Custom
  els.shopAislesContainer.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('[data-delete-custom]');
    if (deleteBtn) {
      e.stopPropagation();
      const id = deleteBtn.dataset.deleteCustom;
      state.customItems = state.customItems.filter((item) => item.id !== id);
      delete state.shopChecked[id];
      saveJSON(STORAGE_KEYS.customItems, state.customItems);
      saveJSON(STORAGE_KEYS.shopChecked, state.shopChecked);
      renderShopView();
      return;
    }

    const aisleBtn = e.target.closest('[data-toggle-aisle]');
    if (aisleBtn) {
      const aisleId = aisleBtn.dataset.toggleAisle;
      state.collapsedAisles[aisleId] = !state.collapsedAisles[aisleId];
      renderShopView();
      return;
    }

    const itemEl = e.target.closest('[data-shop-item-id]');
    if (itemEl) {
      toggleShopItem(itemEl.dataset.shopItemId);
    }
  });

  // Add Custom Tesco Item
  els.customItemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = els.customItemInput.value.trim();
    if (!text) return;

    state.customItems.unshift({
      id: `custom-${Date.now()}`,
      name: text,
      qty: '',
      meals: 'Added by you',
      isCustom: true
    });
    saveJSON(STORAGE_KEYS.customItems, state.customItems);
    els.customItemInput.value = '';
    renderShopView();
  });

  // Reset Tesco List
  els.resetShopBtn.addEventListener('click', () => {
    const checkedCount = Object.keys(state.shopChecked).length;
    if (checkedCount === 0) return;
    if (window.confirm('Clear all ticked items ready for your next weekend Tesco shop?')) {
      state.shopChecked = {};
      saveJSON(STORAGE_KEYS.shopChecked, state.shopChecked);
      renderShopView();
    }
  });

  // Keyboard accessibility for custom interactive elements and Escape to close recipe
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.activeRecipe) {
      closeRecipe(false);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.tagName === 'A') {
        return;
      }
      const target = e.target.closest('[role="button"], [role="checkbox"]');
      if (target) {
        e.preventDefault();
        target.click();
      }
    }
  });

  /* ========================================================================
     Initialization, Midnight Rollover & Live Clock Refresh
     ======================================================================== */
  let lastTodayId = getTodayDayId();

  function refreshClockState() {
    const currentTodayId = getTodayDayId();
    if (currentTodayId !== lastTodayId) {
      if (state.selectedDayId === lastTodayId) {
        state.selectedDayId = currentTodayId;
      }
      lastTodayId = currentTodayId;
      state.eatenMeals = loadEatenMeals();
      state.dismissedDefrost = loadDismissedDefrost();
    }
    if (state.activeView === 'menu' && !state.activeRecipe) {
      renderMenuView();
    }
  }

  closeRecipe(true);
  renderMenuView();
  updateShopCounts();

  // Refresh time-aware meal highlight every 60 seconds and immediately when returning to the app
  setInterval(refreshClockState, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      refreshClockState();
    }
  });
})();
