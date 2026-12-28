// GiftHub Main Application Controller

import {
  COUNTRIES,
  HERITAGES,
  TRADITIONS,
  RELATIONSHIP_STATUSES,
  LIFE_ROLES,
  CENTERPIECE_STYLES,
  BACKDROPS,
  LIGHT_PALETTES,
  TOPPERS,
  WEATHERS,
  GIFT_WRAPPERS,
  RIBBON_COLORS,
  GIFT_CHARMS,
  MUSIC_MELODIES,
  HOLIDAY_CATALOG,
  evaluateUserHolidays,
  formatCountdownParts
} from './data/holidays.js';

import {
  getCurrentUser,
  signUpAccount,
  signInAccount,
  signOutAccount,
  listSavedAccounts,
  saveUserProfile,
  createEmptyProfile,
  toggleExtraHoliday,
  addCustomHoliday,
  getUserHubs,
  getHubById,
  getUserHubForHoliday,
  upsertGiftHub,
  deleteGiftHub,
  addGiftToLocalHub,
  addSimulatedFriendGift,
  markGiftUnwrapped,
  buildPublicShareUrl,
  decodeSharedHubSnapshot,
  buildSealedGiftDropLink,
  decodeSealedGiftDrop,
  loginOrCreateInstantDemo,
  exportAccountBackupJSON,
  importAccountBackupJSON
} from './state/store.js';

import { HolidaySceneRenderer } from './engine/sceneRenderer.js';
import { chimes } from './audio/chimes.js';

const AVATAR_EMOJIS = ['🎁', '✨', '🌙', '🎄', '🪔', '🎂', '🧧', '🕎', '🌸', '👑'];

const CENTERPIECE_OPTIONS = [
  { id: 'fir_tree', label: 'Evergreen Fir Tree', icon: '🎄' },
  { id: 'fanous_courtyard', label: 'Fanous Lantern Arch', icon: '🏮' },
  { id: 'menorah_window', label: 'Menorah / Kinara Window', icon: '🕎' },
  { id: 'diwali_mandala', label: 'Diya & Rangoli Arch', icon: '🪔' },
  { id: 'cake', label: '3-Tier Celebration Cake', icon: '🎂' },
  { id: 'lunar_blossom', label: 'Blossom & Lantern Tree', icon: '🧧' },
  { id: 'fireworks_tower', label: 'Midnight Clock Spire', icon: '🥂' },
  { id: 'rose_arch', label: 'Blooming Rose Arch', icon: '💝' },
  { id: 'pumpkin_oak', label: 'Enchanted Pumpkin Oak', icon: '🎃' },
  { id: 'blossom_egg', label: 'Spring Blossom Egg', icon: '🐣' },
  { id: 'bouquet_arch', label: 'Floral Conservatory', icon: '💐' },
  { id: 'gratitude_maple', label: 'Golden Autumn Maple', icon: '🍂' },
  { id: 'pedestal', label: 'Laurel Milestone Stage', icon: '🎓' },
  { id: 'hearth_door', label: 'Cozy Fireplace Hearth', icon: '🏡' },
  { id: 'cloud_tree', label: 'Starlight Cloud Mobile', icon: '🍼' }
];

const HERO_SHOWCASE_PRESETS = [
  { id: 'christmas', label: '🎄 Christmas', title: '🎄 Christmas Evergreen Hub', centerpiece: 'fir_tree', design: { style: 'classic', backdrop: 'snowy', lights: 'emerald_ruby', topper: 'star', weather: 'snow' } },
  { id: 'eid', label: '🌙 Eid al-Fitr', title: '🌙 Eid Fanous Courtyard Hub', centerpiece: 'fanous_courtyard', design: { style: 'royal_gold', backdrop: 'courtyard', lights: 'warm_gold', topper: 'crescent', weather: 'sparkles' } },
  { id: 'birthday', label: '🎂 Birthday', title: '🎂 Birthday Celebration Cake Hub', centerpiece: 'cake', design: { style: 'cozy_pastel', backdrop: 'festival', lights: 'festive_multi', topper: 'sparkler', weather: 'confetti' } },
  { id: 'diwali', label: '🪔 Diwali', title: '🪔 Diwali Rangoli & Diya Hub', centerpiece: 'diwali_mandala', design: { style: 'royal_gold', backdrop: 'courtyard', lights: 'saffron_magenta', topper: 'lotus', weather: 'lanterns' } },
  { id: 'hanukkah', label: '🕎 Hanukkah', title: '🕎 Hanukkah Menorah Window Hub', centerpiece: 'menorah_window', design: { style: 'frost_crystal', backdrop: 'snowy', lights: 'sapphire_silver', topper: 'flame', weather: 'snow' } },
  { id: 'lunar', label: '🧧 Lunar New Year', title: '🧧 Lunar Blossom Hongbao Tree', centerpiece: 'lunar_blossom', design: { style: 'royal_gold', backdrop: 'festival', lights: 'warm_gold', topper: 'sparkler', weather: 'petals' } },
  { id: 'halloween', label: '🎃 Halloween', title: '🎃 Enchanted Pumpkin Porch Hub', centerpiece: 'pumpkin_oak', design: { style: 'midnight_neon', backdrop: 'starlit', lights: 'saffron_magenta', topper: 'flame', weather: 'lanterns' } },
  { id: 'newyear', label: '🥂 New Year', title: '🥂 Midnight Clock & Fireworks Hub', centerpiece: 'fireworks_tower', design: { style: 'midnight_neon', backdrop: 'starlit', lights: 'warm_gold', topper: 'sparkler', weather: 'confetti' } }
];

const DEMO_PREVIEW_GIFTS = [
  { id: 'p1', senderName: 'Maya', wrapperId: 'crimson_velvet', ribbonId: 'gold', charm: '🌟' },
  { id: 'p2', senderName: 'Omar', wrapperId: 'eidiya_chest', ribbonId: 'ivory', charm: '🌙' },
  { id: 'p3', senderName: 'Sofia', wrapperId: 'royal_sapphire', ribbonId: 'silver', charm: '💌' },
  { id: 'p4', senderName: 'Kenji', wrapperId: 'hongbao_envelope', ribbonId: 'gold', charm: '🧧' },
  { id: 'p5', senderName: 'Liam', wrapperId: 'pastel_cakebox', ribbonId: 'mint', charm: '🎈' }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

class GiftHubApp {
  constructor() {
    this.user = getCurrentUser();
    this.currentView = 'landing';
    this.signupAvatar = '🎁';

    // Wizard state
    this.wizardStep = 1;
    this.wizardDraft = createEmptyProfile();

    // Dashboard state
    this.dashTab = 'matched'; // 'matched' | 'hubs' | 'explore'

    // Studio state
    this.studioDraft = null;

    // Live Hub state
    this.activeHub = null;
    this.guestPreviewMode = false;
    this.demoEarlyUnlock = false;
    this.demoPeekOpenedIds = new Set();
    this.pendingGiftDropToken = null;

    // Canvas renderers
    this.heroRenderer = null;
    this.studioRenderer = null;
    this.hubRenderer = null;
    this.countdownTimer = null;

    this.init();
  }

  init() {
    this.bindGlobalEvents();
    this.initHeroShowcase();
    this.renderSignupAvatars();
    this.startCountdownTicker();

    // Check incoming URL hash (#share= or #giftdrop=)
    if (this.handleIncomingUrlHash()) {
      this.renderTopBar();
      return;
    }

    this.routeDefaultHome();
  }

  routeDefaultHome() {
    this.user = getCurrentUser();
    if (!this.user) {
      this.showView('landing');
    } else if (!this.user.onboardingCompleted) {
      this.openWizard(1);
    } else {
      this.showView('dashboard');
    }
  }

  handleIncomingUrlHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#share=')) {
      const code = hash.slice('#share='.length).split('&')[0];
      const snapshot = decodeSharedHubSnapshot(code);
      if (snapshot) {
        // If this hub actually exists locally on the same browser, merge live local gifts while opening in guest view!
        const localMatch = getHubById(snapshot.id);
        if (localMatch) {
          const isOwner = this.user && this.user.id === localMatch.ownerId;
          this.openLiveHub(localMatch, { forceGuest: !isOwner });
        } else {
          this.openLiveHub(snapshot, { forceGuest: true });
        }
        return true;
      }
    }

    if (hash.startsWith('#giftdrop=')) {
      const decoded = decodeSealedGiftDrop(hash);
      if (decoded) {
        const localHub = getHubById(decoded.hubId);
        if (localHub) {
          const res = addGiftToLocalHub(decoded.hubId, decoded.gift);
          window.history.replaceState(null, '', window.location.pathname);
          chimes.playGiftDrop();
          this.toast(res.duplicate
            ? 'This gift drop was already placed on your Gift Hub!'
            : `🎁 Sealed gift from ${decoded.gift.mysteryMode ? 'Mystery Friend' : decoded.gift.senderName} landed on your Gift Hub!`);
          this.openLiveHub(res.hub, { forceGuest: false });
          return true;
        } else {
          this.pendingGiftDropToken = hash;
          this.toast('Sign in to the account that owns this Gift Hub to place your friend’s gift!');
          this.openAuth('signin');
          return true;
        }
      }
    }
    return false;
  }

  bindGlobalEvents() {
    window.addEventListener('hashchange', () => {
      this.handleIncomingUrlHash();
    });

    document.getElementById('brandHomeBtn').addEventListener('click', () => {
      window.history.replaceState(null, '', window.location.pathname);
      this.routeDefaultHome();
    });

    // Hero buttons
    document.getElementById('heroSignupBtn').addEventListener('click', () => this.openAuth('signup'));
    document.getElementById('heroSigninBtn').addEventListener('click', () => this.openAuth('signin'));
    document.getElementById('heroDemoBtn').addEventListener('click', () => this.launchInstantDemo());
    document.getElementById('authDemoJumpBtn').addEventListener('click', () => this.launchInstantDemo());

    // Auth tabs & forms
    document.getElementById('tabSignupBtn').addEventListener('click', () => this.switchAuthTab('signup'));
    document.getElementById('tabSigninBtn').addEventListener('click', () => this.switchAuthTab('signin'));

    document.getElementById('signupName').addEventListener('input', (e) => {
      const userField = document.getElementById('signupUsername');
      if (!userField.dataset.touched) {
        userField.value = e.target.value
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '_')
          .replace(/^_|_$/g, '')
          .slice(0, 18);
      }
    });
    document.getElementById('signupUsername').addEventListener('input', (e) => {
      e.target.dataset.touched = e.target.value ? '1' : '';
    });

    document.getElementById('signupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('signupError');
      errEl.hidden = true;
      try {
        const created = await signUpAccount({
          displayName: document.getElementById('signupName').value,
          username: document.getElementById('signupUsername').value,
          email: document.getElementById('signupEmail').value,
          password: document.getElementById('signupPassword').value,
          avatarEmoji: this.signupAvatar
        });
        this.user = created;
        chimes.playSparkle();
        this.toast(`Welcome, ${created.displayName}! Let’s enter your details to find your holidays.`);
        this.openWizard(1);
      } catch (err) {
        errEl.textContent = err.message;
        errEl.hidden = false;
      }
    });

    document.getElementById('signinForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errEl = document.getElementById('signinError');
      errEl.hidden = true;
      try {
        const logged = await signInAccount({
          identifier: document.getElementById('signinIdentifier').value,
          password: document.getElementById('signinPassword').value
        });
        this.user = logged;
        chimes.playSparkle();
        this.toast(`Welcome back, ${logged.displayName}!`);
        if (this.pendingGiftDropToken) {
          const token = this.pendingGiftDropToken;
          this.pendingGiftDropToken = null;
          window.location.hash = token;
          if (this.handleIncomingUrlHash()) return;
        }
        this.routeDefaultHome();
      } catch (err) {
        errEl.textContent = err.message;
        errEl.hidden = false;
      }
    });

    // Wizard navigation
    document.getElementById('wizardBackBtn').addEventListener('click', () => {
      if (this.wizardStep > 1) {
        this.wizardStep--;
        this.renderWizardStep();
      } else if (this.user?.onboardingCompleted) {
        this.showView('dashboard');
      }
    });

    document.getElementById('wizardNextBtn').addEventListener('click', () => {
      if (this.wizardStep < 4) {
        this.wizardStep++;
        chimes.playSparkle();
        this.renderWizardStep();
      } else {
        this.user = saveUserProfile(this.user.id, this.wizardDraft, true);
        const matchedCount = evaluateUserHolidays(this.user.profile).filter((h) => h.isMatched).length;
        chimes.playGiftDrop();
        this.toast(`🎉 Profile saved! ${matchedCount} holidays matched to your calendar.`);
        this.dashTab = 'matched';
        this.showView('dashboard');
      }
    });

    // Dashboard toolbar buttons
    document.getElementById('dashImportDropBtn').addEventListener('click', () => this.openImportGiftDropModal());
    document.getElementById('dashAddCustomHolidayBtn').addEventListener('click', () => this.openCustomHolidayModal());

    // Studio events
    document.getElementById('studioBackBtn').addEventListener('click', () => this.showView('dashboard'));
    document.getElementById('studioSaveTopBtn').addEventListener('click', () => this.saveStudioHub());
    document.getElementById('studioForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveStudioHub();
    });
    document.getElementById('studioHubTitle').addEventListener('input', (e) => {
      if (!this.studioDraft) return;
      this.studioDraft.title = e.target.value;
      document.getElementById('studioLiveTitle').textContent = e.target.value || 'Live 2.5D Preview';
    });
    document.getElementById('studioWelcomeNote').addEventListener('input', (e) => {
      if (this.studioDraft) this.studioDraft.welcomeNote = e.target.value;
    });
    document.getElementById('wishlistAddBtn').addEventListener('click', () => {
      const titleEl = document.getElementById('wishlistItemTitle');
      const tierEl = document.getElementById('wishlistItemTier');
      const title = titleEl.value.trim();
      if (!title || !this.studioDraft) return;
      this.studioDraft.wishlist.push({
        id: `wl_${Date.now().toString(36)}`,
        title,
        priceTier: tierEl.value
      });
      titleEl.value = '';
      this.renderStudioWishlist();
    });

    // Modal close
    document.getElementById('modalCloseBtn').addEventListener('click', () => this.closeModal());
    document.getElementById('modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') this.closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  async launchInstantDemo() {
    this.user = await loginOrCreateInstantDemo();
    chimes.playGiftDrop();
    this.toast('✨ Signed into Alex Rivera’s Demo Account (1 Unlocked Hub today + 1 Countdown Hub)!');
    this.dashTab = 'matched';
    this.showView('dashboard');
  }

  showView(viewName) {
    this.currentView = viewName;
    const views = ['landing', 'auth', 'wizard', 'dashboard', 'studio', 'hub'];
    views.forEach((v) => {
      const el = document.getElementById(`view-${v}`);
      if (el) el.hidden = v !== viewName;
    });

    // Start/stop active canvas loops cleanly to save GPU cycles
    if (this.heroRenderer) {
      if (viewName === 'landing') {
        this.heroRenderer.start();
        requestAnimationFrame(() => this.heroRenderer.handleResize());
      } else {
        this.heroRenderer.stop();
      }
    }
    if (this.studioRenderer) {
      if (viewName === 'studio') {
        this.studioRenderer.start();
        requestAnimationFrame(() => this.studioRenderer.handleResize());
      } else {
        this.studioRenderer.stop();
      }
    }
    if (this.hubRenderer) {
      if (viewName === 'hub') {
        this.hubRenderer.start();
        requestAnimationFrame(() => this.hubRenderer.handleResize());
      } else {
        this.hubRenderer.stop();
      }
    }

    if (viewName === 'dashboard') {
      this.renderDashboard();
    }

    this.renderTopBar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderTopBar() {
    this.user = getCurrentUser();
    const navEl = document.getElementById('topNavLinks');
    const actEl = document.getElementById('topBarActions');
    const muteIcon = chimes.muted ? '🔇' : '🔊';

    if (!this.user) {
      navEl.innerHTML = '';
      actEl.innerHTML = `
        <button type="button" class="btn-icon" id="topMuteBtn" title="Toggle Music-Box Audio">${muteIcon}</button>
        <button type="button" class="btn btn-glass btn-sm" id="topSigninBtn">🔑 Sign In</button>
        <button type="button" class="btn btn-gold btn-sm" id="topSignupBtn">✨ Make Account</button>
      `;
      document.getElementById('topMuteBtn').onclick = () => {
        chimes.toggleMute();
        this.renderTopBar();
      };
      document.getElementById('topSigninBtn').onclick = () => this.openAuth('signin');
      document.getElementById('topSignupBtn').onclick = () => this.openAuth('signup');
      return;
    }

    const evaluated = evaluateUserHolidays(this.user.profile);
    const matchedCount = evaluated.filter((h) => h.isMatched).length;
    const hubsCount = getUserHubs(this.user.id).length;

    navEl.innerHTML = `
      <button type="button" class="nav-pill ${this.currentView === 'dashboard' && this.dashTab === 'matched' ? 'active' : ''}" id="navMatchedBtn">
        <span>🎯 My Holidays</span>
        <span class="nav-badge">${matchedCount}</span>
      </button>
      <button type="button" class="nav-pill ${this.currentView === 'dashboard' && this.dashTab === 'hubs' ? 'active' : ''}" id="navHubsBtn">
        <span>🎁 My Gift Hubs</span>
        <span class="nav-badge">${hubsCount}</span>
      </button>
      <button type="button" class="nav-pill ${this.currentView === 'dashboard' && this.dashTab === 'explore' ? 'active' : ''}" id="navExploreBtn">
        <span>🌍 All Holidays</span>
      </button>
      <button type="button" class="nav-pill ${this.currentView === 'wizard' ? 'active' : ''}" id="navWizardBtn">
        <span>⚙️ My Details</span>
      </button>
    `;

    actEl.innerHTML = `
      <button type="button" class="btn-icon" id="topMuteBtn" title="Toggle Music-Box Audio">${muteIcon}</button>
      <button type="button" class="btn btn-glass btn-sm" id="topAccountBtn">
        <span>${escapeHtml(this.user.avatarEmoji || '🎁')}</span>
        <span>${escapeHtml(this.user.displayName)}</span>
      </button>
    `;

    document.getElementById('navMatchedBtn').onclick = () => {
      this.dashTab = 'matched';
      this.showView('dashboard');
    };
    document.getElementById('navHubsBtn').onclick = () => {
      this.dashTab = 'hubs';
      this.showView('dashboard');
    };
    document.getElementById('navExploreBtn').onclick = () => {
      this.dashTab = 'explore';
      this.showView('dashboard');
    };
    document.getElementById('navWizardBtn').onclick = () => this.openWizard(1);
    document.getElementById('topMuteBtn').onclick = () => {
      chimes.toggleMute();
      this.renderTopBar();
    };
    document.getElementById('topAccountBtn').onclick = () => this.openAccountSettingsModal();
  }

  // --- VIEW 1: HERO INTERACTIVE SHOWCASE ---

  initHeroShowcase() {
    const canvas = document.getElementById('heroPreviewCanvas');
    const switcher = document.getElementById('heroHolidaySwitcher');
    this.heroRenderer = new HolidaySceneRenderer(canvas, {
      onGiftClick: (gift) => {
        this.heroRenderer.triggerGiftShake(gift.id);
        chimes.playLockedRattle();
        this.toast(`🔒 Gift from ${gift.senderName} is locked until midnight! Create an account to build your own Gift Hub.`);
      }
    });

    let activeIdx = 0;
    const applyPreset = (idx) => {
      activeIdx = idx;
      const preset = HERO_SHOWCASE_PRESETS[idx];
      document.getElementById('heroStageTitle').textContent = `${preset.title} Preview`;
      this.heroRenderer.setScene({
        centerpiece: preset.centerpiece,
        design: preset.design,
        gifts: DEMO_PREVIEW_GIFTS,
        isUnlocked: false
      });
      switcher.querySelectorAll('.switcher-pill').forEach((btn, i) => {
        btn.classList.toggle('active', i === activeIdx);
      });
    };

    switcher.innerHTML = HERO_SHOWCASE_PRESETS.map(
      (p, idx) => `<button type="button" class="switcher-pill ${idx === 0 ? 'active' : ''}" data-idx="${idx}">${p.label}</button>`
    ).join('');

    switcher.querySelectorAll('.switcher-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        chimes.playSparkle();
        applyPreset(Number(btn.dataset.idx));
      });
    });

    applyPreset(0);
  }

  // --- VIEW 2: AUTHENTICATION ---

  renderSignupAvatars() {
    const container = document.getElementById('signupAvatarPicker');
    container.innerHTML = AVATAR_EMOJIS.map(
      (em) => `<button type="button" class="emoji-choice ${em === this.signupAvatar ? 'selected' : ''}" data-em="${em}">${em}</button>`
    ).join('');
    container.querySelectorAll('.emoji-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.signupAvatar = btn.dataset.em;
        this.renderSignupAvatars();
      });
    });
  }

  openAuth(tab = 'signup') {
    this.switchAuthTab(tab);
    this.renderSavedAccountsHint();
    this.showView('auth');
  }

  switchAuthTab(tab) {
    const isSignup = tab === 'signup';
    document.getElementById('tabSignupBtn').classList.toggle('active', isSignup);
    document.getElementById('tabSigninBtn').classList.toggle('active', !isSignup);
    document.getElementById('signupForm').hidden = !isSignup;
    document.getElementById('signinForm').hidden = isSignup;
    document.getElementById('signupError').hidden = true;
    document.getElementById('signinError').hidden = true;
  }

  renderSavedAccountsHint() {
    const accounts = listSavedAccounts();
    const box = document.getElementById('savedAccountsBox');
    const list = document.getElementById('savedAccountsList');
    if (!accounts.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    list.innerHTML = accounts
      .map(
        (acc) => `
        <button type="button" class="style-chip" data-user="${escapeHtml(acc.username)}">
          <span>${escapeHtml(acc.avatarEmoji)}</span>
          <span>@${escapeHtml(acc.username)}</span>
        </button>`
      )
      .join('');
    list.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('signinIdentifier').value = btn.dataset.user;
        document.getElementById('signinPassword').focus();
      });
    });
  }

  // --- VIEW 3: 4-STEP PERSONAL DETAILS & HOLIDAY DISCOVERY WIZARD ---

  openWizard(step = 1) {
    this.user = getCurrentUser();
    if (!this.user) {
      this.openAuth('signup');
      return;
    }
    this.wizardStep = step;
    this.wizardDraft = JSON.parse(JSON.stringify({
      ...createEmptyProfile(),
      ...(this.user.profile || {})
    }));
    this.showView('wizard');
    this.renderWizardStep();
  }

  renderWizardStep() {
    const pillsEl = document.getElementById('wizardStepPills');
    const labels = ['1. Milestones', '2. Region & Roots', '3. Traditions', '4. Family & Roles'];
    pillsEl.innerHTML = labels
      .map((lbl, idx) => {
        const s = idx + 1;
        const cls = s === this.wizardStep ? 'active' : s < this.wizardStep ? 'done' : '';
        return `<span class="step-dot ${cls}">${lbl}</span>`;
      })
      .join('');

    const backBtn = document.getElementById('wizardBackBtn');
    backBtn.hidden = this.wizardStep === 1 && !this.user?.onboardingCompleted;
    backBtn.textContent = this.wizardStep === 1 ? '← Back to Dashboard' : '← Previous Step';

    const nextBtn = document.getElementById('wizardNextBtn');
    nextBtn.textContent = this.wizardStep < 4
      ? 'Next Step →'
      : '🎉 Save Details & Reveal My Holidays →';

    const body = document.getElementById('wizardStepContainer');
    const d = this.wizardDraft;

    if (this.wizardStep === 1) {
      const hasPartner = ['partnered', 'engaged', 'married'].includes(d.relationshipStatus);
      body.innerHTML = `
        <div class="field-group">
          <label for="wizBirthDate">🎂 Your Birthday (unlocks your annual Birthday Cake Gift Hub)</label>
          <input type="date" id="wizBirthDate" value="${escapeHtml(d.birthDate)}" />
        </div>

        <div class="field-group">
          <label>💕 Relationship Status</label>
          <div class="selection-grid" id="wizRelGrid">
            ${RELATIONSHIP_STATUSES.map(
              (r) => `
              <button type="button" class="select-tile ${d.relationshipStatus === r.id ? 'selected' : ''}" data-rel="${r.id}">
                <span class="select-tile-icon">${r.icon}</span>
                <span><strong class="select-tile-title">${escapeHtml(r.label)}</strong></span>
              </button>`
            ).join('')}
          </div>
        </div>

        ${hasPartner ? `
          <div class="field-row-2">
            <div class="field-group">
              <label for="wizPartnerName">Partner's First Name (optional)</label>
              <input type="text" id="wizPartnerName" value="${escapeHtml(d.partnerName)}" placeholder="e.g. Sam" />
            </div>
            <div class="field-group">
              <label for="wizAnnivDate">💍 Relationship / Wedding Anniversary Date</label>
              <input type="date" id="wizAnnivDate" value="${escapeHtml(d.anniversaryDate)}" />
            </div>
          </div>
        ` : ''}
      `;

      document.getElementById('wizBirthDate').addEventListener('change', (e) => {
        this.wizardDraft.birthDate = e.target.value;
        this.renderWizardLivePreview();
      });
      body.querySelectorAll('[data-rel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.wizardDraft.relationshipStatus = btn.dataset.rel;
          this.renderWizardStep();
        });
      });
      if (hasPartner) {
        document.getElementById('wizPartnerName').addEventListener('input', (e) => {
          this.wizardDraft.partnerName = e.target.value;
          this.renderWizardLivePreview();
        });
        document.getElementById('wizAnnivDate').addEventListener('change', (e) => {
          this.wizardDraft.anniversaryDate = e.target.value;
          this.renderWizardLivePreview();
        });
      }
    } else if (this.wizardStep === 2) {
      body.innerHTML = `
        <div class="field-group">
          <label for="wizCountry">🌍 Country / Region You Live In (sets national &amp; regional holiday dates)</label>
          <select id="wizCountry">
            ${COUNTRIES.map(
              (c) => `<option value="${c.code}" ${d.country === c.code ? 'selected' : ''}>${c.flag} ${escapeHtml(c.name)}</option>`
            ).join('')}
          </select>
        </div>

        <div class="field-group">
          <label>🌺 Your Cultural &amp; Heritage Roots (select all that apply to your family!)</label>
          <div class="selection-grid" id="wizHeritageGrid">
            ${HERITAGES.map((h) => {
              const sel = d.heritages.includes(h.id);
              return `
                <button type="button" class="select-tile ${sel ? 'selected' : ''}" data-her="${h.id}">
                  <span class="select-tile-icon">${h.icon}</span>
                  <span><strong class="select-tile-title">${escapeHtml(h.label)}</strong></span>
                </button>`;
            }).join('')}
          </div>
        </div>
      `;

      document.getElementById('wizCountry').addEventListener('change', (e) => {
        this.wizardDraft.country = e.target.value;
        const countryDef = COUNTRIES.find((c) => c.code === e.target.value);
        if (countryDef?.suggestedHeritage?.length) {
          const merged = new Set([...this.wizardDraft.heritages, ...countryDef.suggestedHeritage]);
          this.wizardDraft.heritages = Array.from(merged);
        }
        this.renderWizardStep();
      });

      body.querySelectorAll('[data-her]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.her;
          const set = new Set(this.wizardDraft.heritages);
          if (set.has(id)) set.delete(id);
          else set.add(id);
          this.wizardDraft.heritages = Array.from(set);
          this.renderWizardStep();
        });
      });
    } else if (this.wizardStep === 3) {
      body.innerHTML = `
        <div class="field-group">
          <label>🕯️ Faith, Spiritual &amp; Seasonal Traditions You Celebrate (select one or multiple)</label>
          <div class="selection-grid">
            ${TRADITIONS.map((tr) => {
              const sel = d.traditions.includes(tr.id);
              return `
                <button type="button" class="select-tile ${sel ? 'selected' : ''}" data-trad="${tr.id}">
                  <span class="select-tile-icon">${tr.icon}</span>
                  <span>
                    <strong class="select-tile-title">${escapeHtml(tr.label)}</strong>
                    <span class="select-tile-desc">${escapeHtml(tr.desc)}</span>
                  </span>
                </button>`;
            }).join('')}
          </div>
        </div>
      `;

      body.querySelectorAll('[data-trad]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.trad;
          const set = new Set(this.wizardDraft.traditions);
          if (set.has(id)) set.delete(id);
          else set.add(id);
          if (set.size === 0) set.add('secular');
          this.wizardDraft.traditions = Array.from(set);
          this.renderWizardStep();
        });
      });
    } else if (this.wizardStep === 4) {
      const roleDateRoles = LIFE_ROLES.filter((r) => r.dateField && d.roles.includes(r.id));
      body.innerHTML = `
        <div class="field-group">
          <label>🎊 Family Celebrations &amp; Upcoming Life Milestones</label>
          <div class="selection-grid">
            ${LIFE_ROLES.map((r) => {
              const sel = d.roles.includes(r.id);
              return `
                <button type="button" class="select-tile ${sel ? 'selected' : ''}" data-role="${r.id}">
                  <span class="select-tile-icon">${r.icon}</span>
                  <span><strong class="select-tile-title">${escapeHtml(r.label)}</strong></span>
                </button>`;
            }).join('')}
          </div>
        </div>

        ${roleDateRoles.length ? `
          <div class="field-row-2" style="margin-top:1rem;">
            ${roleDateRoles.map((r) => `
              <div class="field-group">
                <label>${r.icon} ${escapeHtml(r.dateLabel)} (optional)</label>
                <input type="date" data-role-date="${r.dateField}" value="${escapeHtml(d[r.dateField] || '')}" />
              </div>
            `).join('')}
          </div>
        ` : ''}
      `;

      body.querySelectorAll('[data-role]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.role;
          const set = new Set(this.wizardDraft.roles);
          if (set.has(id)) set.delete(id);
          else set.add(id);
          this.wizardDraft.roles = Array.from(set);
          this.renderWizardStep();
        });
      });

      body.querySelectorAll('[data-role-date]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          this.wizardDraft[inp.dataset.roleDate] = e.target.value;
          this.renderWizardLivePreview();
        });
      });
    }

    this.renderWizardLivePreview();
  }

  renderWizardLivePreview() {
    const matched = evaluateUserHolidays(this.wizardDraft).filter((h) => h.isMatched);
    const box = document.getElementById('wizardLivePreview');
    box.innerHTML = `
      <div>
        <strong>🎯 Live Match Preview: ${matched.length} Holidays Unlocked From Your Details</strong>
        <span class="muted-text" style="display:inline;margin-left:0.4rem;">(You can make interactive Gift Hubs for all of these!)</span>
      </div>
      <div class="preview-holiday-chips">
        ${matched.map((h) => `<span class="preview-chip">${h.icon} ${escapeHtml(h.name)} · ${escapeHtml(h.shortDate)}</span>`).join('')}
      </div>
    `;
  }

  // --- VIEW 4: PERSONALIZED HOLIDAY DASHBOARD ---

  renderDashboard() {
    this.user = getCurrentUser();
    if (!this.user) {
      this.showView('landing');
      return;
    }

    const evaluated = evaluateUserHolidays(this.user.profile);
    const matched = evaluated.filter((h) => h.isMatched);
    const userHubs = getUserHubs(this.user.id);
    const totalGifts = userHubs.reduce((sum, h) => sum + (h.gifts?.length || 0), 0);
    const countryObj = COUNTRIES.find((c) => c.code === this.user.profile?.country) || COUNTRIES[0];

    const traditionLabels = (this.user.profile?.traditions || [])
      .map((id) => TRADITIONS.find((t) => t.id === id))
      .filter(Boolean)
      .map((t) => `${t.icon} ${t.label}`);

    const bannerEl = document.getElementById('dashboardProfileBanner');
    bannerEl.innerHTML = `
      <div class="profile-identity">
        <div class="profile-avatar-lg">${escapeHtml(this.user.avatarEmoji || '🎁')}</div>
        <div>
          <h1>${escapeHtml(this.user.displayName)}’s Holiday Calendar</h1>
          <div class="profile-tags-row">
            <span class="detail-tag">@${escapeHtml(this.user.username)}</span>
            <span class="detail-tag">${countryObj.flag} ${escapeHtml(countryObj.name)}</span>
            ${this.user.profile?.birthDate ? `<span class="detail-tag">🎂 Birthday Set</span>` : `<span class="detail-tag">🎂 Add Birthday in Details</span>`}
            ${traditionLabels.map((lbl) => `<span class="detail-tag">${escapeHtml(lbl)}</span>`).join('')}
            <button type="button" class="btn-link" id="bannerEditDetailsBtn" style="font-size:0.8rem;">⚙️ Edit My Details</button>
          </div>
        </div>
      </div>

      <div class="profile-stats-row">
        <div class="stat-pill-box">
          <span class="stat-num">${matched.length}</span>
          <span class="stat-lbl">Your Holidays</span>
        </div>
        <div class="stat-pill-box">
          <span class="stat-num">${userHubs.length}</span>
          <span class="stat-lbl">Gift Hubs Made</span>
        </div>
        <div class="stat-pill-box">
          <span class="stat-num">${totalGifts}</span>
          <span class="stat-lbl">Wrapped Gifts</span>
        </div>
      </div>
    `;

    document.getElementById('bannerEditDetailsBtn').onclick = () => this.openWizard(1);

    // Sub-tabs
    const tabsEl = document.getElementById('dashboardTabs');
    tabsEl.innerHTML = `
      <button type="button" class="nav-pill ${this.dashTab === 'matched' ? 'active' : ''}" data-dtab="matched">
        🎯 Matched From Your Details (${matched.length})
      </button>
      <button type="button" class="nav-pill ${this.dashTab === 'hubs' ? 'active' : ''}" data-dtab="hubs">
        🎁 My Active Gift Hubs (${userHubs.length})
      </button>
      <button type="button" class="nav-pill ${this.dashTab === 'explore' ? 'active' : ''}" data-dtab="explore">
        🌍 Explore All Holidays (${evaluated.length})
      </button>
    `;
    tabsEl.querySelectorAll('[data-dtab]').forEach((btn) => {
      btn.onclick = () => {
        this.dashTab = btn.dataset.dtab;
        this.renderDashboard();
        this.renderTopBar();
      };
    });

    const contentEl = document.getElementById('dashboardContent');

    if (this.dashTab === 'matched') {
      const unlockedNow = matched.filter((h) => h.isUnlocked);
      const upcoming = matched.filter((h) => !h.isUnlocked);

      contentEl.innerHTML = `
        ${!this.user.profile?.birthDate ? `
          <div class="wizard-live-preview" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.8rem;">
            <span>🎂 <strong>Tip:</strong> Add your Birthday date in your profile details so we can unlock your personal Birthday Cake Gift Hub!</span>
            <button type="button" class="btn btn-gold btn-sm" id="addBdayPromptBtn">Add Birthday</button>
          </div>
        ` : ''}

        ${unlockedNow.length ? `
          <h2 class="section-group-title">🎉 Happening Now — Unlocked &amp; Ready to Unwrap!</h2>
          <div class="holidays-grid">
            ${unlockedNow.map((h) => this.renderHolidayCardHTML(h)).join('')}
          </div>
        ` : ''}

        <h2 class="section-group-title">⏳ Your Upcoming Holidays (Next 12 Months)</h2>
        <div class="holidays-grid">
          ${upcoming.map((h) => this.renderHolidayCardHTML(h)).join('')}
        </div>
      `;

      const bdayBtn = document.getElementById('addBdayPromptBtn');
      if (bdayBtn) bdayBtn.onclick = () => this.openWizard(1);
      this.bindHolidayCardActions(contentEl, evaluated);
    } else if (this.dashTab === 'hubs') {
      if (!userHubs.length) {
        contentEl.innerHTML = `
          <div class="glass-panel" style="padding:2.5rem;text-align:center;">
            <div style="font-size:3rem;margin-bottom:0.5rem;">🎁</div>
            <h2 style="margin:0 0 0.5rem;font-family:var(--font-display);">You haven't decorated a Gift Hub yet!</h2>
            <p class="muted-text" style="max-width:480px;margin:0 auto 1.3rem;">Pick any of your matched holidays to customize an interactive 2.5D centerpiece and share its link with friends.</p>
            <button type="button" class="btn btn-gold" id="emptyGoMatchedBtn">🎯 Pick From My Matched Holidays</button>
          </div>
        `;
        document.getElementById('emptyGoMatchedBtn').onclick = () => {
          this.dashTab = 'matched';
          this.renderDashboard();
        };
        return;
      }

      contentEl.innerHTML = `
        <div class="holidays-grid">
          ${userHubs.map((hub) => {
            const cd = formatCountdownParts(hub.unlockDateISO);
            const unread = (hub.gifts || []).filter((g) => !g.openedAt).length;
            return `
              <article class="holiday-card ${cd.unlocked ? 'unlocked-card' : ''}">
                <div>
                  <div class="hcard-top">
                    <div class="hcard-icon">${escapeHtml(hub.holidayIcon || '🎁')}</div>
                    <span class="hcard-countdown ${cd.unlocked ? 'ready' : ''}">
                      ${cd.unlocked ? '🎉 Unlocked!' : `🔒 ${cd.days}d ${cd.hours}h left`}
                    </span>
                  </div>
                  <h3 class="hcard-title">${escapeHtml(hub.title)}</h3>
                  <div class="hcard-date">${escapeHtml(hub.holidayName)} · Unlocks ${escapeHtml(hub.unlockDateISO)}</div>
                  <p class="hcard-tagline">${escapeHtml(hub.welcomeNote)}</p>
                  <div class="match-reason-pill">
                    🎁 ${(hub.gifts || []).length} Gifts (${unread} unopened)
                  </div>
                </div>
                <div class="hcard-actions">
                  <button type="button" class="btn btn-gold btn-sm" data-open-hub="${hub.id}">🎁 Open Hub</button>
                  <button type="button" class="btn btn-glass btn-sm" data-share-hub="${hub.id}">🔗 Share</button>
                  <button type="button" class="btn btn-glass btn-sm" data-edit-hub="${hub.id}">🎨 Design</button>
                  <button type="button" class="btn btn-glass btn-sm" data-del-hub="${hub.id}" title="Delete Gift Hub">🗑️</button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;

      contentEl.querySelectorAll('[data-open-hub]').forEach((btn) => {
        btn.onclick = () => {
          const hub = getHubById(btn.dataset.openHub);
          if (hub) this.openLiveHub(hub, { forceGuest: false });
        };
      });
      contentEl.querySelectorAll('[data-share-hub]').forEach((btn) => {
        btn.onclick = () => {
          const hub = getHubById(btn.dataset.shareHub);
          if (hub) this.openShareHubModal(hub);
        };
      });
      contentEl.querySelectorAll('[data-edit-hub]').forEach((btn) => {
        btn.onclick = () => {
          const hub = getHubById(btn.dataset.editHub);
          if (hub) this.openStudioForExistingHub(hub);
        };
      });
      contentEl.querySelectorAll('[data-del-hub]').forEach((btn) => {
        btn.onclick = () => {
          const hub = getHubById(btn.dataset.delHub);
          if (hub && confirm(`Delete "${hub.title}" and all gifts inside it?`)) {
            deleteGiftHub(this.user.id, hub.id);
            this.toast('Gift Hub deleted.');
            this.renderDashboard();
            this.renderTopBar();
          }
        };
      });
    } else {
      // Explore All World Holidays
      contentEl.innerHTML = `
        <p class="muted-text" style="margin-bottom:1.1rem;">
          Celebrating a holiday with friends from another culture or tradition? Toggle any world holiday onto your personal calendar or build a Gift Hub for it anytime!
        </p>
        <div class="holidays-grid">
          ${evaluated.map((h) => this.renderHolidayCardHTML(h, true)).join('')}
        </div>
      `;
      this.bindHolidayCardActions(contentEl, evaluated);
    }
  }

  renderHolidayCardHTML(h, showOptInToggle = false) {
    const existingHub = this.user ? getUserHubForHoliday(this.user.id, h.id) : null;
    const countdownLabel = !h.targetDate
      ? 'Set date in profile'
      : h.isUnlocked
        ? '🎉 Unlocked Today!'
        : h.daysUntil === 1
          ? '🔒 Tomorrow at Midnight!'
          : `🔒 In ${h.daysUntil} days`;

    return `
      <article class="holiday-card ${h.isUnlocked ? 'unlocked-card' : ''}">
        <div>
          <div class="hcard-top">
            <div class="hcard-icon">${h.icon}</div>
            <span class="hcard-countdown ${h.isUnlocked ? 'ready' : ''}">${countdownLabel}</span>
          </div>
          <h3 class="hcard-title">${escapeHtml(h.name)}</h3>
          <div class="hcard-date">${escapeHtml(h.formattedDate)} · ${escapeHtml(h.category)}</div>
          <p class="hcard-tagline">${escapeHtml(h.tagline)}</p>
          ${h.matchReason
            ? `<div class="match-reason-pill">${escapeHtml(h.matchReason)}</div>`
            : `<div class="match-reason-pill" style="opacity:0.65;">🌍 World Holiday Catalog</div>`}
        </div>

        <div class="hcard-actions">
          ${existingHub ? `
            <button type="button" class="btn btn-gold btn-sm" data-open-hub="${existingHub.id}">
              🎁 Open Gift Hub (${existingHub.gifts.length})
            </button>
            <button type="button" class="btn btn-glass btn-sm" data-edit-hub="${existingHub.id}">🎨</button>
          ` : h.targetDate ? `
            <button type="button" class="btn btn-gold btn-sm" data-make-hub="${h.id}">
              ✨ Make Gift Hub
            </button>
          ` : `
            <button type="button" class="btn btn-outline btn-sm" data-set-profile-date="${h.id}">
              ⚙️ Enter Date in Details
            </button>
          `}

          ${showOptInToggle && !h.autoMatched && !h.isCustom ? `
            <button type="button" class="btn btn-glass btn-sm" data-toggle-opt="${h.id}">
              ${h.isOptedIn ? '✓ In Calendar' : '➕ Add'}
            </button>
          ` : ''}
        </div>
      </article>
    `;
  }

  bindHolidayCardActions(container, evaluated) {
    container.querySelectorAll('[data-make-hub]').forEach((btn) => {
      btn.onclick = () => {
        const hol = evaluated.find((h) => h.id === btn.dataset.makeHub);
        if (hol) this.openStudioForHoliday(hol);
      };
    });
    container.querySelectorAll('[data-open-hub]').forEach((btn) => {
      btn.onclick = () => {
        const hub = getHubById(btn.dataset.openHub);
        if (hub) this.openLiveHub(hub, { forceGuest: false });
      };
    });
    container.querySelectorAll('[data-edit-hub]').forEach((btn) => {
      btn.onclick = () => {
        const hub = getHubById(btn.dataset.editHub);
        if (hub) this.openStudioForExistingHub(hub);
      };
    });
    container.querySelectorAll('[data-set-profile-date]').forEach((btn) => {
      btn.onclick = () => this.openWizard(1);
    });
    container.querySelectorAll('[data-toggle-opt]').forEach((btn) => {
      btn.onclick = () => {
        this.user = toggleExtraHoliday(this.user.id, btn.dataset.toggleOpt);
        chimes.playSparkle();
        this.renderDashboard();
        this.renderTopBar();
      };
    });
  }

  // --- VIEW 5: GIFT HUB DECORATOR STUDIO ---

  ensureStudioRenderer() {
    if (!this.studioRenderer) {
      const canvas = document.getElementById('studioCanvas');
      this.studioRenderer = new HolidaySceneRenderer(canvas);
    }
  }

  openStudioForHoliday(holidayDef) {
    this.user = getCurrentUser();
    if (!this.user) {
      this.openAuth('signup');
      return;
    }
    this.studioDraft = {
      id: null,
      holidayId: holidayDef.id,
      holidayName: holidayDef.name,
      holidayIcon: holidayDef.icon,
      centerpiece: holidayDef.centerpiece,
      themeColor: holidayDef.themeColor,
      unlockDateISO: holidayDef.targetISO,
      title: `${this.user.displayName}'s ${holidayDef.name}`,
      welcomeNote: `Leave a wrapped gift or secret note for me! Everything stays locked until midnight on ${holidayDef.name}.`,
      design: { ...holidayDef.defaults },
      wishlist: []
    };
    this.mountStudioUI();
  }

  openStudioForExistingHub(hub) {
    this.studioDraft = JSON.parse(JSON.stringify(hub));
    this.mountStudioUI();
  }

  mountStudioUI() {
    this.ensureStudioRenderer();
    const d = this.studioDraft;

    document.getElementById('studioPageTitle').textContent = d.id ? `Customize ${d.title}` : `Create Your ${d.holidayIcon} ${d.holidayName} Hub`;
    document.getElementById('studioHolidayMeta').textContent = `Midnight Unlock Date: ${d.unlockDateISO}`;
    document.getElementById('studioUnlockChip').textContent = `🔒 Unlocks ${d.unlockDateISO} at 00:00`;
    document.getElementById('studioLiveTitle').textContent = d.title;
    document.getElementById('studioHubTitle').value = d.title;
    document.getElementById('studioWelcomeNote').value = d.welcomeNote;

    this.renderStudioPickers();
    this.renderStudioWishlist();
    this.syncStudioCanvas();
    this.showView('studio');
  }

  renderStudioPickers() {
    const d = this.studioDraft;

    const bindChipGroup = (elId, items, currentVal, renderChip, onSelect) => {
      const container = document.getElementById(elId);
      container.innerHTML = items.map((item) => renderChip(item, item.id === currentVal)).join('');
      container.querySelectorAll('[data-val]').forEach((btn) => {
        btn.onclick = () => {
          onSelect(btn.dataset.val);
          chimes.playSparkle();
          this.renderStudioPickers();
          this.syncStudioCanvas();
        };
      });
    };

    bindChipGroup(
      'studioCenterpiecePicker',
      CENTERPIECE_OPTIONS,
      d.centerpiece,
      (item, sel) => `<button type="button" class="style-chip ${sel ? 'selected' : ''}" data-val="${item.id}">${item.icon} ${escapeHtml(item.label)}</button>`,
      (val) => { d.centerpiece = val; }
    );

    bindChipGroup(
      'studioStylePicker',
      CENTERPIECE_STYLES,
      d.design.style,
      (item, sel) => `<button type="button" class="style-chip ${sel ? 'selected' : ''}" data-val="${item.id}"><span class="color-dot" style="background:${item.primary};border:1px solid ${item.accent}"></span>${escapeHtml(item.label)}</button>`,
      (val) => { d.design.style = val; }
    );

    bindChipGroup(
      'studioBackdropPicker',
      BACKDROPS,
      d.design.backdrop,
      (item, sel) => `<button type="button" class="style-chip ${sel ? 'selected' : ''}" data-val="${item.id}"><span class="color-dot" style="background:${item.bottom}"></span>${escapeHtml(item.label)}</button>`,
      (val) => { d.design.backdrop = val; }
    );

    bindChipGroup(
      'studioLightsPicker',
      LIGHT_PALETTES,
      d.design.lights,
      (item, sel) => `<button type="button" class="style-chip ${sel ? 'selected' : ''}" data-val="${item.id}"><span class="color-dot" style="background:${item.colors[0]}"></span>${escapeHtml(item.label)}</button>`,
      (val) => { d.design.lights = val; }
    );

    bindChipGroup(
      'studioTopperPicker',
      TOPPERS,
      d.design.topper,
      (item, sel) => `<button type="button" class="style-chip ${sel ? 'selected' : ''}" data-val="${item.id}">${item.icon} ${escapeHtml(item.label)}</button>`,
      (val) => { d.design.topper = val; }
    );

    bindChipGroup(
      'studioWeatherPicker',
      WEATHERS,
      d.design.weather,
      (item, sel) => `<button type="button" class="style-chip ${sel ? 'selected' : ''}" data-val="${item.id}">${item.icon} ${escapeHtml(item.label)}</button>`,
      (val) => { d.design.weather = val; }
    );
  }

  renderStudioWishlist() {
    const listEl = document.getElementById('studioWishlistItems');
    const items = this.studioDraft?.wishlist || [];
    if (!items.length) {
      listEl.innerHTML = `<span class="muted-text" style="font-size:0.8rem;">No wishlist hints added yet (optional).</span>`;
      return;
    }
    listEl.innerHTML = items.map((w, idx) => `
      <div class="wishlist-pill-item">
        <span><strong>${escapeHtml(w.priceTier)}</strong> · ${escapeHtml(w.title)}</span>
        <button type="button" class="btn-link" data-rm-wl="${idx}" style="color:var(--coral);text-decoration:none;">✕</button>
      </div>
    `).join('');
    listEl.querySelectorAll('[data-rm-wl]').forEach((btn) => {
      btn.onclick = () => {
        this.studioDraft.wishlist.splice(Number(btn.dataset.rmWl), 1);
        this.renderStudioWishlist();
      };
    });
  }

  syncStudioCanvas() {
    if (!this.studioRenderer || !this.studioDraft) return;
    this.studioRenderer.setScene({
      centerpiece: this.studioDraft.centerpiece,
      design: this.studioDraft.design,
      gifts: this.studioDraft.gifts?.length ? this.studioDraft.gifts : DEMO_PREVIEW_GIFTS.slice(0, 3),
      isUnlocked: false
    });
  }

  saveStudioHub() {
    if (!this.studioDraft || !this.user) return;
    this.studioDraft.title = document.getElementById('studioHubTitle').value.trim() || this.studioDraft.title;
    this.studioDraft.welcomeNote = document.getElementById('studioWelcomeNote').value.trim() || this.studioDraft.welcomeNote;
    const saved = upsertGiftHub(this.user.id, this.studioDraft);
    chimes.playGiftDrop();
    this.toast(`🚀 "${saved.title}" is live! Share your link so friends can drop off locked gifts.`);
    this.openLiveHub(saved, { forceGuest: false });
  }

  // --- VIEW 6: LIVE INTERACTIVE GIFT HUB STAGE ---

  ensureHubRenderer() {
    if (!this.hubRenderer) {
      const canvas = document.getElementById('hubLiveCanvas');
      this.hubRenderer = new HolidaySceneRenderer(canvas, {
        onGiftClick: (gift) => this.handleGiftClicked(gift)
      });
    }
  }

  isHubUnlockedNow(hub) {
    if (!hub) return false;
    if (this.demoEarlyUnlock) return true;
    return formatCountdownParts(hub.unlockDateISO).unlocked;
  }

  openLiveHub(hub, { forceGuest = false } = {}) {
    this.ensureHubRenderer();
    this.user = getCurrentUser();
    this.activeHub = hub;
    const isOwner = Boolean(this.user && hub.ownerId === this.user.id && !hub.isRemoteSnapshot);
    this.guestPreviewMode = forceGuest || !isOwner;
    this.demoEarlyUnlock = false;
    this.demoPeekOpenedIds = new Set();

    this.showView('hub');
    this.renderLiveHubUI();
  }

  refreshActiveLocalHub() {
    if (this.activeHub && !this.activeHub.isRemoteSnapshot) {
      const fresh = getHubById(this.activeHub.id);
      if (fresh) this.activeHub = fresh;
    }
  }

  renderLiveHubUI() {
    this.refreshActiveLocalHub();
    const hub = this.activeHub;
    if (!hub) return;

    const isOwner = Boolean(this.user && hub.ownerId === this.user.id && !hub.isRemoteSnapshot);
    const actingAsGuest = this.guestPreviewMode || !isOwner;
    const unlocked = this.isHubUnlockedNow(hub);

    // Update 2.5D Canvas Renderer
    const displayGifts = (hub.gifts || []).map((g) => (
      this.demoEarlyUnlock && this.demoPeekOpenedIds.has(g.id) && !g.openedAt
        ? { ...g, openedAt: 'demo_opened' }
        : g
    ));

    this.hubRenderer.setScene({
      centerpiece: hub.centerpiece,
      design: hub.design,
      gifts: displayGifts,
      isUnlocked: unlocked && !actingAsGuest
    });

    // Top bar above stage
    const topBar = document.getElementById('hubTopBar');
    topBar.innerHTML = `
      <div>
        ${this.user ? `<button type="button" class="btn btn-glass btn-sm" id="hubBackDashBtn">← My Holiday Dashboard</button>` : `<button type="button" class="btn btn-glass btn-sm" id="hubGoHomeBtn">✨ Discover Your Own Holidays</button>`}
      </div>
      <div class="hub-topbar-actions">
        ${isOwner ? `
          <button type="button" class="btn ${actingAsGuest ? 'btn-gold' : 'btn-glass'} btn-sm" id="hubToggleGuestBtn">
            ${actingAsGuest ? '👑 Back to Owner View' : '👀 Preview as Visiting Friend'}
          </button>
          <button type="button" class="btn btn-glass btn-sm" id="hubSimFriendBtn" title="Drop a realistic locked gift from a sample friend">
            + Simulate Friend Gift
          </button>
          ${!formatCountdownParts(hub.unlockDateISO).unlocked ? `
            <button type="button" class="btn ${this.demoEarlyUnlock ? 'btn-coral' : 'btn-glass'} btn-sm" id="hubDemoUnlockBtn">
              ${this.demoEarlyUnlock ? '🔒 Re-Lock Countdown' : '⚡ Demo Midnight Peek'}
            </button>
          ` : ''}
          <button type="button" class="btn btn-glass btn-sm" id="hubCustomizeBtn">🎨 Customize</button>
          <button type="button" class="btn btn-gold btn-sm" id="hubShareBtn">🔗 Share Hub Link</button>
        ` : `
          <button type="button" class="btn btn-gold btn-sm" id="hubGuestSendTopBtn">🎁 Leave a Wrapped Gift</button>
        `}
      </div>
    `;

    const backDash = document.getElementById('hubBackDashBtn');
    if (backDash) backDash.onclick = () => {
      window.history.replaceState(null, '', window.location.pathname);
      this.showView('dashboard');
    };
    const goHome = document.getElementById('hubGoHomeBtn');
    if (goHome) goHome.onclick = () => {
      window.history.replaceState(null, '', window.location.pathname);
      this.openAuth('signup');
    };

    if (isOwner) {
      document.getElementById('hubToggleGuestBtn').onclick = () => {
        this.guestPreviewMode = !this.guestPreviewMode;
        this.toast(this.guestPreviewMode
          ? '👀 Viewing as a friend! Try leaving a wrapped gift.'
          : '👑 Back in Owner View.');
        this.renderLiveHubUI();
      };
      document.getElementById('hubSimFriendBtn').onclick = () => {
        addSimulatedFriendGift(hub.id);
        chimes.playGiftDrop();
        this.toast('🎁 A friend just dropped off a wrapped gift on your hub!');
        this.renderLiveHubUI();
      };
      const demoBtn = document.getElementById('hubDemoUnlockBtn');
      if (demoBtn) {
        demoBtn.onclick = () => {
          this.demoEarlyUnlock = !this.demoEarlyUnlock;
          if (this.demoEarlyUnlock) {
            chimes.playSparkle();
            this.toast('⚡ Demo Midnight Peek active—tap any gift on your hub to test unwrapping!');
          } else {
            this.demoPeekOpenedIds.clear();
          }
          this.renderLiveHubUI();
        };
      }
      document.getElementById('hubCustomizeBtn').onclick = () => this.openStudioForExistingHub(hub);
      document.getElementById('hubShareBtn').onclick = () => this.openShareHubModal(hub);
    } else {
      document.getElementById('hubGuestSendTopBtn').onclick = () => this.openSendGiftModal(hub);
    }

    this.updateLiveCountdownBanner();

    const giftCount = (hub.gifts || []).length;
    document.getElementById('hubStageFooter').innerHTML = `
      <span>💡 ${actingAsGuest
        ? 'Click "Leave a Wrapped Gift" to hang your secret present on this hub!'
        : unlocked
          ? 'Click any glowing wrapped gift on the scene to untie its ribbon & read the message!'
          : 'Click any wrapped gift on the scene—padlocks keep every note secret until midnight!'}</span>
      <span>🎁 ${giftCount} Wrapped ${giftCount === 1 ? 'Gift' : 'Gifts'}</span>
    `;

    // Sidebar Info Card
    const sidebarInfo = document.getElementById('hubSidebarInfo');
    const wishlistHTML = (hub.wishlist || []).length ? `
      <div style="margin-top:1rem;padding-top:0.9rem;border-top:1px solid var(--border-glass);">
        <h4 style="margin:0 0 0.5rem;font-size:0.88rem;">✨ ${escapeHtml(hub.ownerName)}’s Wishlist Hints</h4>
        <div class="wishlist-items-list">
          ${hub.wishlist.map((w) => `
            <div class="wishlist-pill-item">
              <span><strong>${escapeHtml(w.priceTier)}</strong> · ${escapeHtml(w.title)}</span>
              <span style="font-size:0.75rem;color:${w.claimedByGiftId ? 'var(--mint)' : 'var(--gold)'};">
                ${w.claimedByGiftId ? '✓ Secretly Reserved' : 'Available'}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    sidebarInfo.innerHTML = `
      <div class="hub-owner-line">
        <span style="font-size:1.45rem;">${escapeHtml(hub.holidayIcon || '🎁')}</span>
        <span class="eyebrow-pill">${escapeHtml(hub.holidayName)}</span>
      </div>
      <h1>${escapeHtml(hub.title)}</h1>
      <div class="muted-text" style="font-size:0.83rem;margin-bottom:0.65rem;">
        Created by <strong>${escapeHtml(hub.ownerAvatar || '🎁')} ${escapeHtml(hub.ownerName)}</strong> (@${escapeHtml(hub.ownerHandle)})
      </div>
      <p style="margin:0 0 1.1rem;font-size:0.92rem;line-height:1.55;color:#e6ebff;">${escapeHtml(hub.welcomeNote)}</p>

      ${actingAsGuest ? `
        <button type="button" class="btn btn-gold btn-block btn-lg" id="sidebarLeaveGiftBtn">
          🎁 Leave a Wrapped Gift &amp; Secret Note
        </button>
      ` : `
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-gold" style="flex:1;" id="sidebarShareHubBtn">🔗 Share Hub Link</button>
          <button type="button" class="btn btn-glass" id="sidebarImportDropBtn">📥 Import Gift Code</button>
        </div>
      `}

      ${wishlistHTML}

      ${!this.user ? `
        <div class="viral-cta-banner">
          <strong>✨ Want Gift Hubs for all YOUR holidays?</strong>
          <p class="muted-text" style="font-size:0.8rem;margin:0.25rem 0 0.65rem;">Make a free account &amp; enter your details to see every holiday you celebrate.</p>
          <button type="button" class="btn btn-outline btn-sm btn-block" id="viralMakeAccountBtn">Create My Account →</button>
        </div>
      ` : ''}
    `;

    const leaveBtn = document.getElementById('sidebarLeaveGiftBtn');
    if (leaveBtn) leaveBtn.onclick = () => this.openSendGiftModal(hub);
    const shareSideBtn = document.getElementById('sidebarShareHubBtn');
    if (shareSideBtn) shareSideBtn.onclick = () => this.openShareHubModal(hub);
    const importSideBtn = document.getElementById('sidebarImportDropBtn');
    if (importSideBtn) importSideBtn.onclick = () => this.openImportGiftDropModal();
    const viralBtn = document.getElementById('viralMakeAccountBtn');
    if (viralBtn) viralBtn.onclick = () => {
      window.history.replaceState(null, '', window.location.pathname);
      this.openAuth('signup');
    };

    // Sidebar Gifts Drawer
    const giftsCard = document.getElementById('hubGiftsListCard');
    const gifts = displayGifts;
    giftsCard.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <h3 style="margin:0;font-size:1.05rem;">🎁 Gifts on This Hub (${gifts.length})</h3>
        <span class="muted-text" style="font-size:0.78rem;">${unlocked && !actingAsGuest ? 'Unlocked!' : '🔒 Midnight Lock'}</span>
      </div>
      ${!gifts.length ? `
        <p class="muted-text" style="margin:0.9rem 0 0.2rem;font-size:0.86rem;">
          No wrapped gifts placed yet. Share your link (or switch to Visiting Friend preview) to drop the first present!
        </p>
      ` : `
        <div class="gifts-mini-grid">
          ${gifts.map((g) => {
            const wrapper = GIFT_WRAPPERS.find((w) => w.id === g.wrapperId) || GIFT_WRAPPERS[0];
            const senderDisplay = g.mysteryMode && (!unlocked || actingAsGuest || !g.openedAt)
              ? 'Mystery Friend 🎭'
              : g.senderName;
            const statusTxt = actingAsGuest || !unlocked
              ? '🔒 Locked'
              : (g.openedAt ? '✨ Opened — Read' : '🎉 Tap to Unwrap!');
            return `
              <button type="button" class="gift-tile-btn" data-gift-id="${escapeHtml(g.id)}">
                <div class="gift-tile-top">
                  <span>${wrapper.icon}</span>
                  <span style="font-size:1rem;">${escapeHtml(g.charm || '🌟')}</span>
                </div>
                <div class="gift-tile-sender">${escapeHtml(senderDisplay)}</div>
                <div class="gift-tile-status">${statusTxt}</div>
              </button>
            `;
          }).join('')}
        </div>
      `}
    `;

    giftsCard.querySelectorAll('[data-gift-id]').forEach((btn) => {
      btn.onclick = () => {
        const g = gifts.find((item) => item.id === btn.dataset.giftId);
        if (g) this.handleGiftClicked(g);
      };
    });
  }

  startCountdownTicker() {
    if (this.countdownTimer) clearInterval(this.countdownTimer);
    this.countdownTimer = setInterval(() => {
      if (this.currentView === 'hub' && this.activeHub) {
        this.updateLiveCountdownBanner();
      }
    }, 1000);
  }

  updateLiveCountdownBanner() {
    const banner = document.getElementById('hubCountdownBanner');
    const hub = this.activeHub;
    if (!banner || !hub) return;

    const cd = formatCountdownParts(hub.unlockDateISO);
    const unlocked = this.demoEarlyUnlock || cd.unlocked;

    if (unlocked) {
      banner.innerHTML = `
        <span>🎉 <strong>It’s ${escapeHtml(hub.holidayName)}!</strong>${this.demoEarlyUnlock && !cd.unlocked ? ' (Demo Early Peek Mode)' : ''}</span>
        <span class="countdown-clock unlocked">✨ UNLOCKED — Tap Any Gift to Unwrap!</span>
      `;
    } else {
      banner.innerHTML = `
        <span>🔒 Sealed until midnight on <strong>${escapeHtml(hub.unlockDateISO)}</strong></span>
        <span class="countdown-clock">⏳ ${cd.label}</span>
      `;
    }
  }

  handleGiftClicked(gift) {
    const hub = this.activeHub;
    if (!hub) return;
    const isOwner = Boolean(this.user && hub.ownerId === this.user.id && !hub.isRemoteSnapshot);
    const actingAsGuest = this.guestPreviewMode || !isOwner;
    const unlocked = this.isHubUnlockedNow(hub);

    if (actingAsGuest) {
      this.hubRenderer?.triggerGiftShake(gift.id);
      chimes.playLockedRattle();
      const sender = gift.mysteryMode ? 'Mystery Friend' : gift.senderName;
      this.toast(`🔒 Private gift from ${sender}! Only ${hub.ownerName} can unwrap gifts at midnight.`);
      return;
    }

    if (!unlocked) {
      this.hubRenderer?.triggerGiftShake(gift.id);
      chimes.playLockedRattle();
      const cd = formatCountdownParts(hub.unlockDateISO);
      const sender = gift.mysteryMode ? 'Mystery Friend 🎭' : gift.senderName;
      this.openModal(`
        <div class="unwrap-stage">
          <div class="unwrap-big-box" style="background:rgba(255,212,59,0.12);border:1px solid rgba(255,212,59,0.35);">🔒</div>
          <span class="eyebrow-pill">No Peeking Before Midnight!</span>
          <h2 style="font-family:var(--font-display);margin:0.8rem 0 0.4rem;">Wrapped Gift from ${escapeHtml(sender)}</h2>
          <p class="muted-text">Just like Abeto, every message and keepsake stays strictly sealed until 00:00 on <strong>${escapeHtml(hub.holidayName)}</strong> (${escapeHtml(hub.unlockDateISO)}).</p>
          <div style="margin:1.2rem 0;padding:0.85rem;border-radius:14px;background:rgba(0,0,0,0.32);font-weight:800;color:var(--gold);font-size:1.15rem;">
            ⏳ Unlocks in ${cd.label}
          </div>
          <button type="button" class="btn btn-glass" id="lockedModalOkBtn">Keep Counting Down ✨</button>
        </div>
      `);
      document.getElementById('lockedModalOkBtn').onclick = () => this.closeModal();
      return;
    }

    // UNLOCKED OWNER UNWRAP CEREMONY!
    this.openUnwrapCeremonyModal(hub, gift);
  }

  openUnwrapCeremonyModal(hub, gift) {
    const wrapper = GIFT_WRAPPERS.find((w) => w.id === gift.wrapperId) || GIFT_WRAPPERS[0];
    const ribbon = RIBBON_COLORS.find((r) => r.id === gift.ribbonId) || RIBBON_COLORS[0];
    const claimedWish = gift.wishlistItemId
      ? (hub.wishlist || []).find((w) => w.id === gift.wishlistItemId)
      : null;

    const renderRevealedLetter = () => {
      chimes.playMelody(gift.melodyId);
      if (!this.demoEarlyUnlock || formatCountdownParts(hub.unlockDateISO).unlocked) {
        this.activeHub = markGiftUnwrapped(hub.id, gift.id) || hub;
      } else {
        this.demoPeekOpenedIds.add(gift.id);
      }
      this.renderLiveHubUI();

      this.openModal(`
        <div class="unwrap-stage">
          <span class="eyebrow-pill">🎉 Happy ${escapeHtml(hub.holidayName)}!</span>
          <h2 style="font-family:var(--font-display);margin:0.7rem 0 0.25rem;">
            ${escapeHtml(gift.charm || '🌟')} A Gift From ${escapeHtml(gift.senderName)}
          </h2>
          ${gift.mysteryMode ? `<span class="muted-text" style="font-size:0.8rem;">🎭 Mystery Sender Unmasked at Midnight!</span>` : ''}

          <div class="keepsake-letter">
            <div style="font-size:0.78rem;color:var(--gold);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">
              Holiday Keepsake Card
            </div>
            <div class="keepsake-message">${escapeHtml(gift.message || 'Wishing you the happiest celebration!')}</div>
            ${gift.keepsakeTag ? `
              <div class="match-reason-pill" style="margin-top:0.4rem;">
                🎟️ Attached Keepsake: ${escapeHtml(gift.keepsakeTag)}
              </div>
            ` : ''}
            ${claimedWish ? `
              <div class="match-reason-pill" style="margin-top:0.4rem;background:rgba(56,217,169,0.16);color:#63e6be;border-color:rgba(56,217,169,0.35);">
                🎁 Pledged Wishlist Gift: ${escapeHtml(claimedWish.title)}
              </div>
            ` : ''}
            <div style="margin-top:0.95rem;font-weight:700;text-align:right;color:#ffe07d;">
              — With love, ${escapeHtml(gift.senderName)}
            </div>
          </div>

          <div style="display:flex;gap:0.6rem;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-glass btn-sm" id="replayMelodyBtn">🎵 Replay Music-Box Chime</button>
            <button type="button" class="btn btn-gold btn-sm" id="doneUnwrapBtn">❤️ Keep on My Hub</button>
          </div>
        </div>
      `);

      document.getElementById('replayMelodyBtn').onclick = () => chimes.playMelody(gift.melodyId);
      document.getElementById('doneUnwrapBtn').onclick = () => this.closeModal();
    };

    if (gift.openedAt) {
      renderRevealedLetter();
      return;
    }

    // Step 1: Tactile Ribbon-Untying Suspense Screen
    const senderPreview = gift.mysteryMode ? 'Mystery Friend 🎭' : gift.senderName;
    this.openModal(`
      <div class="unwrap-stage">
        <span class="eyebrow-pill">✨ Ready to Unwrap!</span>
        <div class="unwrap-big-box" style="background:${wrapper.boxColor};border:4px solid ${ribbon.hex};">
          <span>${wrapper.icon}</span>
        </div>
        <h2 style="font-family:var(--font-display);margin:0.3rem 0 0.35rem;">Present from ${escapeHtml(senderPreview)}</h2>
        <p class="muted-text" style="margin-bottom:1.3rem;">Decorated with a ${escapeHtml(ribbon.label)} ribbon &amp; ${escapeHtml(gift.charm)} charm.</p>
        <button type="button" class="btn btn-gold btn-lg" id="untieRibbonNowBtn">
          🎀 Untie Ribbon &amp; Open Gift
        </button>
      </div>
    `);
    document.getElementById('untieRibbonNowBtn').onclick = () => renderRevealedLetter();
  }

  // --- FRIEND / GUEST GIFT COMPOSER MODAL ---

  openSendGiftModal(hub) {
    let selWrapper = GIFT_WRAPPERS[0].id;
    let selRibbon = RIBBON_COLORS[0].id;
    let selCharm = GIFT_CHARMS[0];
    let selMelody = MUSIC_MELODIES[0].id;
    const availableWishes = (hub.wishlist || []).filter((w) => !w.claimedByGiftId);

    this.openModal(`
      <div>
        <span class="eyebrow-pill">${escapeHtml(hub.holidayIcon)} Send to ${escapeHtml(hub.ownerName)}’s Hub</span>
        <h2 style="font-family:var(--font-display);margin:0.55rem 0 0.25rem;">Wrap a Secret Holiday Gift</h2>
        <p class="muted-text" style="margin-bottom:1.1rem;">Your message stays locked inside your gift box until midnight on <strong>${escapeHtml(hub.unlockDateISO)}</strong>!</p>

        <form id="sendGiftForm">
          <div class="field-row-2">
            <div class="field-group">
              <label for="giftSenderName">Your Name</label>
              <input type="text" id="giftSenderName" required maxlength="40" value="${escapeHtml(this.user?.displayName || '')}" placeholder="e.g. Sarah" />
            </div>
            <div class="field-group" style="display:flex;align-items:flex-end;padding-bottom:0.35rem;">
              <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;margin:0;">
                <input type="checkbox" id="giftMysteryChk" />
                <span>🎭 Hide name as "Mystery Friend" until midnight</span>
              </label>
            </div>
          </div>

          <div class="field-group">
            <label>1. Choose Gift Box / Silk Envelope / Chest</label>
            <div class="chip-grid" id="giftWrapperGrid"></div>
          </div>

          <div class="field-group">
            <label>2. Satin Ribbon Color</label>
            <div class="chip-grid" id="giftRibbonGrid"></div>
          </div>

          <div class="field-group">
            <label>3. Attach a Holiday Charm</label>
            <div class="emoji-picker-row" id="giftCharmGrid"></div>
          </div>

          <div class="field-group">
            <label for="giftMelodySelect">4. Unwrap Music-Box Melody</label>
            <div style="display:flex;gap:0.5rem;">
              <select id="giftMelodySelect">
                ${MUSIC_MELODIES.map((m) => `<option value="${m.id}">${escapeHtml(m.label)}</option>`).join('')}
              </select>
              <button type="button" class="btn btn-glass btn-sm" id="previewMelodyBtn">▶ Preview</button>
            </div>
          </div>

          <div class="field-group">
            <label for="giftSecretMsg">5. Secret Holiday Note (Locked Until Midnight!)</label>
            <textarea id="giftSecretMsg" rows="3" required maxlength="600" placeholder="Write a heartfelt holiday wish, memory, or surprise note..."></textarea>
          </div>

          <div class="field-group">
            <label for="giftKeepsakeInput">Optional Virtual Voucher / Keepsake Tag</label>
            <input type="text" id="giftKeepsakeInput" maxlength="70" placeholder="e.g. Good for 1 coffee &amp; pastry date ☕" />
          </div>

          ${availableWishes.length ? `
            <div class="field-group">
              <label for="giftWishlistClaim">Optional: Secretly Reserve an Item from ${escapeHtml(hub.ownerName)}’s Wishlist</label>
              <select id="giftWishlistClaim">
                <option value="">— No wishlist reservation (virtual gift &amp; card only) —</option>
                ${availableWishes.map((w) => `<option value="${w.id}">${escapeHtml(w.priceTier)} · ${escapeHtml(w.title)}</option>`).join('')}
              </select>
            </div>
          ` : ''}

          <button type="submit" class="btn btn-gold btn-block btn-lg">
            🎁 Seal &amp; Place Wrapped Gift on Hub
          </button>
        </form>
      </div>
    `);

    const renderGiftStyleChips = () => {
      const wGrid = document.getElementById('giftWrapperGrid');
      wGrid.innerHTML = GIFT_WRAPPERS.map(
        (w) => `<button type="button" class="style-chip ${w.id === selWrapper ? 'selected' : ''}" data-w="${w.id}">${w.icon} ${escapeHtml(w.label)}</button>`
      ).join('');
      wGrid.querySelectorAll('[data-w]').forEach((b) => {
        b.onclick = () => { selWrapper = b.dataset.w; renderGiftStyleChips(); };
      });

      const rGrid = document.getElementById('giftRibbonGrid');
      rGrid.innerHTML = RIBBON_COLORS.map(
        (r) => `<button type="button" class="style-chip ${r.id === selRibbon ? 'selected' : ''}" data-r="${r.id}"><span class="color-dot" style="background:${r.hex}"></span>${escapeHtml(r.label)}</button>`
      ).join('');
      rGrid.querySelectorAll('[data-r]').forEach((b) => {
        b.onclick = () => { selRibbon = b.dataset.r; renderGiftStyleChips(); };
      });

      const cGrid = document.getElementById('giftCharmGrid');
      cGrid.innerHTML = GIFT_CHARMS.map(
        (ch) => `<button type="button" class="emoji-choice ${ch === selCharm ? 'selected' : ''}" data-c="${ch}">${ch}</button>`
      ).join('');
      cGrid.querySelectorAll('[data-c]').forEach((b) => {
        b.onclick = () => { selCharm = b.dataset.c; renderGiftStyleChips(); };
      });
    };

    renderGiftStyleChips();

    document.getElementById('previewMelodyBtn').onclick = () => {
      selMelody = document.getElementById('giftMelodySelect').value;
      chimes.playMelody(selMelody);
    };

    document.getElementById('sendGiftForm').onsubmit = (e) => {
      e.preventDefault();
      const giftPayload = {
        senderName: document.getElementById('giftSenderName').value.trim(),
        mysteryMode: document.getElementById('giftMysteryChk').checked,
        wrapperId: selWrapper,
        ribbonId: selRibbon,
        charm: selCharm,
        melodyId: document.getElementById('giftMelodySelect').value,
        message: document.getElementById('giftSecretMsg').value.trim(),
        keepsakeTag: document.getElementById('giftKeepsakeInput').value.trim(),
        wishlistItemId: document.getElementById('giftWishlistClaim')?.value || ''
      };

      const localSaved = addGiftToLocalHub(hub.id, giftPayload);
      const dropLink = buildSealedGiftDropLink(hub.id, localSaved?.gift || giftPayload);
      chimes.playGiftDrop();

      if (localSaved) {
        this.activeHub = localSaved.hub;
        this.renderLiveHubUI();
        this.closeModal();
        this.toast(`🎁 Your wrapped gift is now hanging on ${hub.ownerName}’s Gift Hub!`);
      } else {
        // Remote static GitHub Pages visitor! Place visual shell on their screen + give 1-click Gift-Drop Link to DM back to the owner!
        hub.gifts.push({ ...giftPayload, id: `shell_${Date.now()}`, message: '', isPublicShell: true });
        this.renderLiveHubUI();
        const waText = encodeURIComponent(`🎁 I just wrapped a secret ${hub.holidayName} gift for your GiftHub! Click once to hang it on your hub (stays locked until midnight!): ${dropLink.url}`);
        this.openModal(`
          <div class="unwrap-stage">
            <div style="font-size:3rem;">🎁🔒</div>
            <h2 style="font-family:var(--font-display);margin:0.5rem 0;">Your Gift Capsule Is Sealed!</h2>
            <p class="muted-text">Since GiftHub runs privately on GitHub Pages with zero tracking servers, send this sealed Gift-Drop link to <strong>${escapeHtml(hub.ownerName)}</strong> so your locked gift lands on their centerpiece (they cannot read it until midnight!):</p>
            <div class="share-url-box">
              <input type="text" id="dropReturnUrlInput" readonly value="${escapeHtml(dropLink.url)}" />
              <button type="button" class="btn btn-gold btn-sm" id="copyDropUrlBtn">Copy Link</button>
            </div>
            <div style="display:flex;gap:0.6rem;justify-content:center;flex-wrap:wrap;">
              <a class="btn btn-glass btn-sm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">💬 Send via WhatsApp</a>
              <button type="button" class="btn btn-outline btn-sm" id="doneDropModalBtn">Done</button>
            </div>
          </div>
        `);
        document.getElementById('copyDropUrlBtn').onclick = () => {
          navigator.clipboard?.writeText(dropLink.url);
          this.toast('📋 Sealed Gift-Drop link copied!');
        };
        document.getElementById('doneDropModalBtn').onclick = () => this.closeModal();
      }
    };
  }

  // --- SHARE HUB, IMPORT GIFT-DROP, CUSTOM HOLIDAY & ACCOUNT SETTINGS MODALS ---

  openShareHubModal(hub) {
    const shareUrl = buildPublicShareUrl(hub);
    const waText = encodeURIComponent(`${hub.holidayIcon} Leave a wrapped secret gift on my ${hub.holidayName} Gift Hub! Everything unlocks at midnight: ${shareUrl}`);

    this.openModal(`
      <div>
        <span class="eyebrow-pill">🔗 Share Everywhere</span>
        <h2 style="font-family:var(--font-display);margin:0.6rem 0 0.3rem;">Share "${escapeHtml(hub.title)}"</h2>
        <p class="muted-text">Post your link on WhatsApp, Instagram, TikTok, or group chats. Friends don’t need an account to wrap a secret gift for you!</p>

        <div class="share-url-box">
          <input type="text" id="publicShareUrlInput" readonly value="${escapeHtml(shareUrl)}" />
          <button type="button" class="btn btn-gold btn-sm" id="copyShareUrlBtn">📋 Copy Link</button>
        </div>

        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-bottom:1.25rem;">
          <a class="btn btn-glass btn-sm" href="https://wa.me/?text=${waText}" target="_blank" rel="noopener">💬 Share on WhatsApp</a>
          <button type="button" class="btn btn-glass btn-sm" id="previewAsFriendFromModalBtn">👀 Test Friend View Now</button>
        </div>

        <div style="padding-top:1rem;border-top:1px solid var(--border-glass);">
          <h4 style="margin:0 0 0.35rem;font-size:0.9rem;">📥 Received a Sealed Gift-Drop Link from a Friend?</h4>
          <p class="muted-text" style="font-size:0.8rem;margin-bottom:0.6rem;">Paste their <code>#giftdrop=...</code> link or code below to hang their sealed gift on your centerpiece:</p>
          <div class="share-url-box">
            <input type="text" id="inlineDropPasteInput" placeholder="Paste friend's #giftdrop=... link here" />
            <button type="button" class="btn btn-outline btn-sm" id="inlineDropImportBtn">Hang Gift</button>
          </div>
        </div>
      </div>
    `);

    document.getElementById('copyShareUrlBtn').onclick = () => {
      navigator.clipboard?.writeText(shareUrl);
      chimes.playSparkle();
      this.toast('📋 Shareable Gift Hub link copied to clipboard!');
    };
    document.getElementById('previewAsFriendFromModalBtn').onclick = () => {
      this.closeModal();
      this.openLiveHub(hub, { forceGuest: true });
    };
    document.getElementById('inlineDropImportBtn').onclick = () => {
      const val = document.getElementById('inlineDropPasteInput').value;
      this.processGiftDropImportString(val);
    };
  }

  openImportGiftDropModal() {
    this.openModal(`
      <div>
        <span class="eyebrow-pill">📥 Hang a Friend's Sealed Present</span>
        <h2 style="font-family:var(--font-display);margin:0.6rem 0 0.3rem;">Import Gift-Drop Link or Code</h2>
        <p class="muted-text">When a friend on another device wraps a gift via your GitHub Pages link and sends back their sealed <code>#giftdrop=...</code> link, paste it below. Their gift stays 100% locked until midnight!</p>
        <div class="field-group" style="margin-top:1rem;">
          <input type="text" id="modalDropCodeInput" placeholder="https://...#giftdrop=eyJ2Ijox..." />
        </div>
        <button type="button" class="btn btn-gold btn-block" id="modalDropSubmitBtn">🎁 Place Locked Gift on My Hub</button>
      </div>
    `);
    document.getElementById('modalDropSubmitBtn').onclick = () => {
      this.processGiftDropImportString(document.getElementById('modalDropCodeInput').value);
    };
  }

  processGiftDropImportString(str) {
    const decoded = decodeSealedGiftDrop(str);
    if (!decoded) {
      this.toast('⚠️ Invalid Gift-Drop link or code. Make sure you copied the full link!');
      return;
    }
    const res = addGiftToLocalHub(decoded.hubId, decoded.gift);
    if (!res) {
      this.toast('⚠️ Could not find that Gift Hub on this account.');
      return;
    }
    chimes.playGiftDrop();
    this.closeModal();
    this.toast(res.duplicate
      ? 'That gift is already hanging on your Gift Hub!'
      : `🎁 Locked gift from ${decoded.gift.mysteryMode ? 'Mystery Friend' : decoded.gift.senderName} placed on "${res.hub.title}"!`);
    this.openLiveHub(res.hub, { forceGuest: false });
  }

  openCustomHolidayModal() {
    if (!this.user) return;
    this.openModal(`
      <div>
        <span class="eyebrow-pill">➕ Custom Personal Celebration</span>
        <h2 style="font-family:var(--font-display);margin:0.6rem 0 0.3rem;">Add Any Custom Holiday</h2>
        <p class="muted-text" style="margin-bottom:1rem;">Family reunion, promotion, book launch, friendiversary, or local festival—add it to your calendar and build a Gift Hub for it!</p>
        <form id="customHolidayForm">
          <div class="field-row-2">
            <div class="field-group">
              <label for="custHolName">Celebration Name</label>
              <input type="text" id="custHolName" required maxlength="45" placeholder="e.g. Summer Family Reunion" />
            </div>
            <div class="field-group">
              <label for="custHolDate">Celebration Date</label>
              <input type="date" id="custHolDate" required />
            </div>
          </div>
          <div class="field-row-2">
            <div class="field-group">
              <label for="custHolIcon">Icon</label>
              <select id="custHolIcon">
                <option value="🎉">🎉 Party Popper</option>
                <option value="🌟">🌟 Golden Star</option>
                <option value="🏆">🏆 Trophy Milestone</option>
                <option value="🌴">🌴 Vacation / Trip</option>
                <option value="💍">💍 Engagement / Wedding</option>
                <option value="🎶">🎶 Concert / Release</option>
              </select>
            </div>
            <div class="field-group">
              <label for="custHolCenterpiece">2.5D Centerpiece</label>
              <select id="custHolCenterpiece">
                ${CENTERPIECE_OPTIONS.map((c) => `<option value="${c.id}">${c.icon} ${escapeHtml(c.label)}</option>`).join('')}
              </select>
            </div>
          </div>
          <button type="submit" class="btn btn-gold btn-block">✨ Add Holiday to My Calendar</button>
        </form>
      </div>
    `);

    document.getElementById('customHolidayForm').onsubmit = (e) => {
      e.preventDefault();
      this.user = addCustomHoliday(this.user.id, {
        name: document.getElementById('custHolName').value,
        date: document.getElementById('custHolDate').value,
        icon: document.getElementById('custHolIcon').value,
        centerpiece: document.getElementById('custHolCenterpiece').value
      });
      chimes.playSparkle();
      this.closeModal();
      this.dashTab = 'matched';
      this.renderDashboard();
      this.renderTopBar();
      this.toast('🎉 Custom holiday added to your calendar!');
    };
  }

  openAccountSettingsModal() {
    if (!this.user) return;
    this.openModal(`
      <div>
        <span class="eyebrow-pill">👤 Account &amp; Data Portability</span>
        <h2 style="font-family:var(--font-display);margin:0.6rem 0 0.2rem;">${escapeHtml(this.user.avatarEmoji)} ${escapeHtml(this.user.displayName)}</h2>
        <p class="muted-text">@${escapeHtml(this.user.username)}${this.user.email ? ` · ${escapeHtml(this.user.email)}` : ''}</p>

        <div style="display:grid;gap:0.65rem;margin:1.3rem 0;">
          <button type="button" class="btn btn-glass btn-block" id="accEditProfileBtn">🧭 Edit Personal Holiday Details</button>
          <button type="button" class="btn btn-glass btn-block" id="accExportJsonBtn">💾 Download Account &amp; Gift Hubs Backup (.json)</button>
          <label class="btn btn-glass btn-block" style="cursor:pointer;margin:0;">
            <span>📂 Restore Backup (.json)</span>
            <input type="file" id="accImportJsonInput" accept="application/json" hidden />
          </label>
        </div>

        <button type="button" class="btn btn-coral btn-block" id="accSignoutBtn">🚪 Sign Out</button>
      </div>
    `);

    document.getElementById('accEditProfileBtn').onclick = () => {
      this.closeModal();
      this.openWizard(1);
    };

    document.getElementById('accExportJsonBtn').onclick = () => {
      const blob = new Blob([exportAccountBackupJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `gifthub-backup-${this.user.username}.json`;
      a.click();
      URL.revokeObjectURL(url);
      this.toast('💾 Backup downloaded!');
    };

    document.getElementById('accImportJsonInput').onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importAccountBackupJSON(String(reader.result));
          this.user = getCurrentUser();
          this.closeModal();
          this.toast('📂 Account & Gift Hubs backup restored!');
          this.routeDefaultHome();
        } catch (err) {
          this.toast(`⚠️ ${err.message}`);
        }
      };
      reader.readAsText(file);
    };

    document.getElementById('accSignoutBtn').onclick = () => {
      signOutAccount();
      this.user = null;
      this.closeModal();
      this.toast('Signed out.');
      this.showView('landing');
    };
  }

  openModal(html) {
    document.getElementById('modalBody').innerHTML = html;
    document.getElementById('modalBackdrop').hidden = false;
  }

  closeModal() {
    document.getElementById('modalBackdrop').hidden = true;
    document.getElementById('modalBody').innerHTML = '';
  }

  toast(message) {
    const stack = document.getElementById('toastStack');
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    stack.appendChild(item);
    setTimeout(() => {
      item.remove();
    }, 4200);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new GiftHubApp();
});
