// ClinGuard AI — Bộ điều khiển SPA Offline · 29 Mẫu bệnh án Bộ Y tế & Lá chắn an toàn 3 cấp độ

(function () {
  'use strict';

  const DATA = window.CLINGUARD_DATA;

  // Hệ thống SVG Icons đồng bộ theo chuẩn Lucide (nét mảnh 1.9px)
  const ICONS = {
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    mic: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" x2="12" y1="19" y2="22"></line></svg>',
    users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    fileText: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" x2="8" y1="13" y2="13"></line><line x1="16" x2="8" y1="17" y2="17"></line><line x1="10" x2="8" y1="9" y2="9"></line></svg>',
    clipboardList: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>',
    shieldAudit: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9 12h6"></path><path d="M9 16h4"></path><path d="M9 8h6"></path></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    eyeOff: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path><line x1="2" x2="22" y1="2" y2="22"></line></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="5" y2="19"></line><line x1="5" x2="19" y1="12" y2="12"></line></svg>',
    activity: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>',
    shieldCheck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>',
    shieldAlert: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg>',
    alertTriangle: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" x2="12" y1="9" y2="13"></line><line x1="12" x2="12.01" y1="17" y2="17"></line></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',
    pause: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>',
    square: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="4" y="4" width="16" height="16" rx="2"></rect></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"></line><line x1="6" x2="18" y1="6" y2="18"></line></svg>',
    edit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path></svg>',
    download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>',
    trash: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>',
    bookOpen: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>',
    lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
    keySign: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"></path><path d="m21 2-9.6 9.6"></path><circle cx="7.5" cy="15.5" r="5.5"></circle></svg>',
    refresh: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 16h5v5"></path></svg>'
  };

  // Trạng thái toàn cục của ứng dụng SPA
  const state = {
    isAuthenticated: false,
    currentRoute: 'login',
    selectedDepartment: DATA.doctor.department,

    // Hàng đợi (#queue)
    selectedTicketCode: DATA.queue.currentTicketId,

    // Phiên khám lâm sàng (#session-step-1, 2, 3)
    session: {
      patientId: '', // Mặc định chưa chọn bệnh nhân ("Chưa chọn bệnh nhân")
      scenarioId: 'sc-penicillin-renal',
      templateId: 'BA_01_NOI_KHOA',
      isRecording: false,
      elapsedSeconds: 0,
      timerId: null,
      uploadedWavName: '',
      step1Completed: false,
      step2Completed: false,

      // Bước 2: Mục I -> V
      demographics: {
        age: '60',
        gender: 'Nam (M)',
        weight: '60',
        creatinine: '2,5'
      },
      lyDoVaoVien: null,
      quaTrinhBenhLy: null,
      historyCards: {
        personalFamily: [],
        allergy: [],
        currentMeds: [],
        physicalExam: []
      },
      icdInput: 'J20.9',
      specialtyFields: {
        eatSleep: { text: 'Ăn ngủ bình thường', utt: 'UTT_11' },
        chronicMgmt: { text: 'Uống Warfarin 5mg mỗi ngày', utt: 'UTT_07' }
      },

      // Bước 3: Đơn thuốc & xử lý cảnh báo
      rxItems: [],
      resolvedAlerts: {},
      prescriptionConfirmed: false
    },

    // Quản lý Bệnh nhân (#patients & #patient-detail)
    patientsFilter: {
      query: '',
      gender: 'all',
      ageGroup: 'all',
      allergy: 'all',
      page: 1
    },
    selectedPatientId: 'BN-001',
    patientDetailTab: 'overview',

    // Quản lý Bệnh án Bộ Y tế (#records)
    recordsFilter: {
      query: '',
      specialty: 'all',
      status: 'all'
    },
    drawerRecordId: null,
    drawerEditing: false,

    // Quản lý Đơn thuốc (#prescriptions)
    prescriptionsFilter: {
      query: '',
      status: 'all',
      shield: 'all'
    },

    // Nhật ký kiểm toán (#audit-log)
    auditFilter: {
      query: '',
      action: 'all'
    }
  };

  // =========================================================================
  // HÀM TIỆN ÍCH CHUNG
  // =========================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMMSS(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function getNowTimestampVN() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `21/12/2026 · ${hh}:${mm}:${ss}`;
  }

  function generateDeterministicHash(seedStr) {
    let h1 = 0x811c9dc5;
    let h2 = 0x01000193;
    for (let i = 0; i < seedStr.length; i++) {
      const ch = seedStr.charCodeAt(i);
      h1 ^= ch;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= ch + i;
      h2 = Math.imul(h2, 0x5bd1e995);
    }
    const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
    const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
    return `sha256:${hex1}...${hex2}`;
  }

  function getPatientById(id) {
    return DATA.patients.find((p) => p.id === id) || DATA.patients[0];
  }

  function getTemplateByCode(code) {
    return DATA.mohTemplates.find((t) => t.code === code) || DATA.mohTemplates[0];
  }

  function getBadgeClass(statusText) {
    const greenList = [
      'Đang khám',
      'Hoàn tất',
      'Đã duyệt',
      'Đã xác nhận',
      'Đạt',
      'Đã rà soát',
      'An toàn',
      'Đã chặn & đổi thuốc',
      'Cấp 1 · Thông tin'
    ];
    const yellowList = [
      'Nháp',
      'Cần duyệt',
      'Cần xem xét',
      'Trung bình',
      'Có dị ứng',
      'Thiếu dữ liệu',
      'Nháp · Cần duyệt',
      'Ghi đè có giải trình',
      'Chưa xác minh',
      'Cấp 2 · Trung bình',
      'Đã hiệu chỉnh liều'
    ];
    const redList = [
      'Cao',
      'Nghiêm trọng',
      'Có cảnh báo',
      'Cấp 3 · Nghiêm trọng',
      'Chặn cứng mềm'
    ];
    const blueList = ['Chờ xác minh', 'Thấp', 'Chưa kiểm tra'];

    if (greenList.includes(statusText)) return 'badge-green';
    if (yellowList.includes(statusText)) return 'badge-yellow';
    if (redList.includes(statusText)) return 'badge-red';
    if (blueList.includes(statusText)) return 'badge-blue';
    return 'badge-neutral';
  }

  function renderBadge(text, extraClass = '') {
    return `<span class="badge ${getBadgeClass(text)} ${extraClass}">${escapeHtml(text)}</span>`;
  }

  function updateAuditCountBadge() {
    const el = document.getElementById('sidebar-audit-count');
    if (el) el.textContent = String(DATA.auditLogs.length);
  }

  function appendImmutableAuditLog({ alertLevel, levelBadge, alertType, action, actionBadge, reason }) {
    const hasPatient = Boolean(state.session.patientId);
    const p = hasPatient ? getPatientById(state.session.patientId) : null;
    const patientDisplay = p
      ? `${p.name} (${p.id})`
      : `Bệnh nhân phiên khám (${state.session.demographics.age}t · ${state.session.demographics.gender.split(' ')[0]})`;
    const patientSeedId = p ? p.id : 'PK-MOI';
    const ts = getNowTimestampVN();
    const nextNum = 901 + DATA.auditLogs.length;
    const id = `AUD-${String(nextNum).padStart(4, '0')}`;
    const seed = `${id}|${ts}|${DATA.doctor.digitalCertSerial}|${patientSeedId}|${alertType}|${action}|${reason}`;

    const entry = {
      id,
      timestamp: ts,
      doctor: DATA.doctor.name,
      patient: patientDisplay,
      alertLevel,
      levelBadge,
      alertType,
      action,
      actionBadge,
      reason,
      hash: generateDeterministicHash(seed)
    };

    DATA.auditLogs.unshift(entry);
    updateAuditCountBadge();
    return entry;
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const iconSvg =
      type === 'danger' ? ICONS.alertTriangle : type === 'warning' ? ICONS.shieldAlert : ICONS.check;
    toast.innerHTML = `<span style="display:flex;flex-shrink:0;">${iconSvg}</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  function stopAllTimers() {
    if (state.session.timerId) {
      clearInterval(state.session.timerId);
      state.session.timerId = null;
    }
    state.session.isRecording = false;

    if (state.session.audioTimerId) {
      clearInterval(state.session.audioTimerId);
      state.session.audioTimerId = null;
    }
    state.session.isPlayingAudio = false;
    state.session.playingTranscriptId = null;
    state.session.audioSnippetEndSec = null;
    state.session.audioSnippetLabel = '';
  }

  // Nạp kịch bản mẫu vào Phiên khám (Bước 1 -> 2 -> 3)
  let uidCounter = 100;
  function nextUid() {
    uidCounter += 1;
    return uidCounter;
  }

  function cloneHistoryList(arr) {
    return (arr || []).map((item) => ({
      uid: nextUid(),
      text: item.text,
      utt: item.utt || null
    }));
  }

  function loadScenarioIntoSession(scenarioId, keepPatient = false) {
    stopAllTimers();
    const sc =
      (DATA.sessionScenarios || []).find((s) => s.id === scenarioId) ||
      DATA.sessionScenarios[DATA.sessionScenarios.length - 1];

    if (!keepPatient) {
      state.session.patientId = '';
    }
    state.session.scenarioId = sc.id;
    state.session.templateId = sc.templateId || 'BA_01_NOI_KHOA';
    state.session.elapsedSeconds = 0;
    state.session.uploadedWavName = '';
    state.session.step1Completed = false;
    state.session.step2Completed = false;

    state.session.demographics = {
      age: sc.demographics.age,
      gender: sc.demographics.gender,
      weight: sc.demographics.weight,
      creatinine: sc.demographics.creatinine
    };

    state.session.lyDoVaoVien = sc.lyDoVaoVien;
    state.session.quaTrinhBenhLy = sc.quaTrinhBenhLy;

    state.session.historyCards = {
      personalFamily: cloneHistoryList(sc.historyCards.personalFamily),
      allergy: cloneHistoryList(sc.historyCards.allergy),
      currentMeds: cloneHistoryList(sc.historyCards.currentMeds),
      physicalExam: cloneHistoryList(sc.historyCards.physicalExam)
    };

    state.session.icdInput = sc.icdInput || 'J20.9';
    state.session.specialtyFields = {
      eatSleep: {
        text: sc.specialtyFields.eatSleep.text,
        utt: sc.specialtyFields.eatSleep.utt
      },
      chronicMgmt: {
        text: sc.specialtyFields.chronicMgmt.text,
        utt: sc.specialtyFields.chronicMgmt.utt
      }
    };

    state.session.rxItems = (sc.rxItems || []).map((rx) => ({
      uid: nextUid(),
      brandName: rx.brandName,
      activeIngredient: rx.activeIngredient,
      dailyDoseMg: rx.dailyDoseMg,
      timesPerDay: rx.timesPerDay
    }));

    state.session.resolvedAlerts = {};
    state.session.prescriptionConfirmed = false;
  }

  // Tương thích ngược khi chuyển vào Phiên khám từ Tổng quan / Hàng đợi / Hồ sơ bệnh nhân / Đơn thuốc
  function loadPatientIntoSession(patientId, options = {}) {
    loadScenarioIntoSession('sc-penicillin-renal', false);
    if (patientId) {
      const p = DATA.patients.find((x) => x.id === patientId);
      if (p) {
        state.session.patientId = p.id;
      }
    }
    if (options && options.prefillTranscript) {
      state.session.step1Completed = true;
    }
    if (options && options.autoCheckShield) {
      state.session.step1Completed = true;
      state.session.step2Completed = true;
    }
  }

  // =========================================================================
  // BỘ ĐIỀU HƯỚNG ROUTER (SPA)
  // =========================================================================
  const VALID_ROUTES = [
    'login',
    'dashboard',
    'queue',
    'session-step-1',
    'session-step-2',
    'session-step-3',
    'patients',
    'patient-detail',
    'records',
    'prescriptions',
    'audit-log'
  ];

  function navigateTo(route, skipHashUpdate = false) {
    if (!VALID_ROUTES.includes(route)) {
      route = state.isAuthenticated ? 'dashboard' : 'login';
    }

    if (route !== 'session-step-1' && state.session.isRecording) {
      stopAllTimers();
    }
    if (route !== 'session-step-2' && state.session.isPlayingAudio) {
      stopAllTimers();
    }

    if (route !== 'login') {
      state.isAuthenticated = true;
    } else {
      state.isAuthenticated = false;
      stopAllTimers();
    }

    state.currentRoute = route;
    if (!skipHashUpdate) {
      window.location.hash = route;
    }

    renderApp();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateSidebarActive() {
    const route = state.currentRoute;
    let navKey = 'dashboard';
    if (['queue', 'session-step-1', 'session-step-2', 'session-step-3'].includes(route)) {
      navKey = 'session';
    } else if (['patients', 'patient-detail'].includes(route)) {
      navKey = 'patients';
    } else if (route === 'records') {
      navKey = 'records';
    } else if (route === 'prescriptions') {
      navKey = 'prescriptions';
    } else if (route === 'audit-log') {
      navKey = 'audit-log';
    }

    document.querySelectorAll('#sidebar-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === navKey);
    });
    updateAuditCountBadge();
  }

  function renderApp() {
    const loginEl = document.getElementById('login-screen');
    const shellEl = document.getElementById('app-shell');
    const mainEl = document.getElementById('main-content');
    const viewRoot = document.getElementById('view-root');
    const stickyFooter = document.getElementById('session-sticky-footer');

    if (state.currentRoute === 'login') {
      loginEl.classList.remove('hidden');
      shellEl.classList.add('hidden');
      stickyFooter.classList.add('hidden');
      return;
    }

    loginEl.classList.add('hidden');
    shellEl.classList.remove('hidden');
    updateSidebarActive();

    const isSessionStep = ['session-step-1', 'session-step-2', 'session-step-3'].includes(state.currentRoute);
    mainEl.classList.toggle('with-sticky-footer', isSessionStep);
    stickyFooter.classList.toggle('hidden', !isSessionStep);

    switch (state.currentRoute) {
      case 'dashboard':
        renderDashboard(viewRoot);
        break;
      case 'queue':
        renderQueue(viewRoot);
        break;
      case 'session-step-1':
        renderSessionStep1(viewRoot, stickyFooter);
        break;
      case 'session-step-2':
        renderSessionStep2(viewRoot, stickyFooter);
        break;
      case 'session-step-3':
        renderSessionStep3(viewRoot, stickyFooter);
        break;
      case 'patients':
        renderPatients(viewRoot);
        break;
      case 'patient-detail':
        renderPatientDetail(viewRoot);
        break;
      case 'records':
        renderRecords(viewRoot);
        break;
      case 'prescriptions':
        renderPrescriptions(viewRoot);
        break;
      case 'audit-log':
        renderAuditLog(viewRoot);
        break;
    }
  }

  // =========================================================================
  // MÀN HÌNH 2: TỔNG QUAN HOẠT ĐỘNG KHÁM (#dashboard)
  // =========================================================================
  function renderDashboard(root) {
    const maxCount = Math.max(...DATA.weeklySessions.map((d) => d.count), 1);

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">Tổng quan</div>
          <h1 class="page-title">Tổng quan hoạt động khám</h1>
          <p class="page-subtitle">Hạ tầng Offline LAN nội bộ · ${escapeHtml(state.selectedDepartment)} · 21/12/2026</p>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-secondary" id="btn-dash-audit">
            ${ICONS.shieldAudit}
            <span>Nhật ký kiểm toán (${DATA.auditLogs.length})</span>
          </button>
          <button type="button" class="btn btn-primary" id="btn-new-session">
            ${ICONS.plus}
            <span>Phiên khám mới</span>
          </button>
        </div>
      </div>

      <!-- 4 Thẻ KPI -->
      <div class="kpi-grid">
        ${DATA.kpis
          .map(
            (k) => `
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">${escapeHtml(k.label)}</span>
              <span class="kpi-icon">${ICONS[k.icon] || ICONS.activity}</span>
            </div>
            <div class="kpi-value">${escapeHtml(k.value)}</div>
            <div class="kpi-sub ${k.trend}">${escapeHtml(k.subtext)}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <!-- Lưới 2 cột (7:5) -->
      <div class="dashboard-split">
        <!-- Trái: Phiên khám gần đây -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Phiên khám gần đây</div>
              <div class="card-subtitle">5 bệnh nhân gần nhất chuẩn hóa theo Mẫu bệnh án Bộ Y tế</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="dash-goto-queue">Tiếp nhận HIS →</button>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Bệnh nhân</th>
                  <th>Mã BN</th>
                  <th>Mẫu Bộ Y tế</th>
                  <th>Giờ</th>
                  <th>Trạng thái</th>
                  <th style="text-align:right;">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                ${DATA.recentSessions
                  .map(
                    (s) => `
                  <tr>
                    <td style="font-weight:700;">${escapeHtml(s.patientName)}</td>
                    <td><span class="code-pill">${escapeHtml(s.patientId)}</span></td>
                    <td><span class="specialty-pill">${escapeHtml(s.templateShort)}</span></td>
                    <td style="color:var(--text-secondary);font-weight:500;">${escapeHtml(s.time)}</td>
                    <td>${renderBadge(s.status)}</td>
                    <td style="text-align:right;">
                      <button
                        type="button"
                        class="btn btn-secondary btn-sm btn-continue-session"
                        data-patient-id="${escapeHtml(s.patientId)}"
                        data-step="${s.targetStep}"
                      >
                        Tiếp tục
                      </button>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Phải: Cảnh báo an toàn gần đây (Phân màu Đỏ / Vàng / Xanh) -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">
                <span style="color:var(--primary);display:flex;">${ICONS.shieldAlert}</span>
                <span>Cảnh báo an toàn gần đây</span>
              </div>
              <div class="card-subtitle">Phân tầng 3 cấp độ: Đỏ (Cấp 3) · Vàng (Cấp 2) · Xanh (Cấp 1)</div>
            </div>
          </div>
          <div class="safety-alert-list">
            ${DATA.recentSafetyAlerts
              .map(
                (al) => `
              <div class="safety-alert-item" data-patient-id="${escapeHtml(al.patientId)}">
                <div class="safety-alert-top">
                  <span class="safety-alert-type">${escapeHtml(al.type)}</span>
                  <span class="badge ${al.badgeClass}">${escapeHtml(al.levelTag)}</span>
                </div>
                <div class="safety-alert-detail">${escapeHtml(al.detail)}</div>
                <div class="safety-alert-note">${escapeHtml(al.note)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <!-- Biểu đồ cột dọc theo tuần -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Số phiên khám theo ngày trong tuần</div>
            <div class="card-subtitle">Tuần này · Tổng 76 phiên (Lưu trữ nội bộ 100%)</div>
          </div>
          <span class="badge badge-green">Máy chủ Local ASR & RAG ổn định</span>
        </div>
        <div class="weekly-chart-wrap">
          <div class="weekly-bars">
            ${DATA.weeklySessions
              .map((d) => {
                const heightPx = Math.max(10, Math.round((d.count / maxCount) * 120));
                return `
                  <div class="bar-col ${d.highlight ? 'highlight' : ''}" title="${escapeHtml(d.fullDay)}: ${d.count} phiên">
                    <span class="bar-count">${d.count}</span>
                    <div class="bar-fill" style="height:${heightPx}px;"></div>
                  </div>
                `;
              })
              .join('')}
          </div>
          <div class="weekly-labels">
            ${DATA.weeklySessions
              .map((d) => `<div class="bar-day ${d.highlight ? 'highlight' : ''}">${escapeHtml(d.day)}</div>`)
              .join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-new-session').addEventListener('click', () => navigateTo('queue'));
    document.getElementById('btn-dash-audit').addEventListener('click', () => navigateTo('audit-log'));
    document.getElementById('dash-goto-queue').addEventListener('click', () => navigateTo('queue'));

    root.querySelectorAll('.btn-continue-session').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.patientId;
        const step = Number(btn.dataset.step) || 1;
        loadPatientIntoSession(pid, { prefillTranscript: step > 1 });
        navigateTo(`session-step-${step}`);
      });
    });

    root.querySelectorAll('.safety-alert-item').forEach((card) => {
      card.addEventListener('click', () => {
        const pid = card.dataset.patientId;
        loadPatientIntoSession(pid, { prefillTranscript: true, autoCheckShield: true });
        navigateTo('session-step-3');
      });
    });
  }

  // =========================================================================
  // MÀN HÌNH 3: TIẾP NHẬN LƯỢT KHÁM (#queue)
  // =========================================================================
  function renderQueue(root) {
    const tickets = DATA.queue.tickets;
    const currentTicket = tickets.find((t) => t.queueState === 'current') || tickets[0];
    const otherTickets = tickets.filter((t) => t.ticketCode !== currentTicket.ticketCode);
    const selectedTicket = tickets.find((t) => t.ticketCode === state.selectedTicketCode) || currentTicket;

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">
            <span class="bc-link" id="bc-queue-home">Tổng quan</span>
            <span>/</span>
            <span>Tiếp nhận lượt khám</span>
          </div>
          <h1 class="page-title">Tiếp nhận lượt khám</h1>
          <p class="page-subtitle">Kết nối trực tiếp cổng HL7/FHIR qua mạng LAN nội bộ bệnh viện</p>
        </div>
        <button type="button" class="btn btn-soft" id="btn-demo-offline-nguyen-an">
          ${ICONS.mic}
          <span>Khám ngoại tuyến mẫu · Nguyễn An (BN-001)</span>
        </button>
      </div>

      <!-- Banner HIS nội bộ -->
      <div class="his-banner">
        <div class="his-banner-left">
          <span>✓ Đã kết nối HIS nội bộ · ${escapeHtml(DATA.queue.room)}</span>
        </div>
        <div class="his-banner-right">
          <span>Đồng bộ gần nhất: ${escapeHtml(DATA.queue.hisSyncTime)}</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-refresh-his" style="padding:4px 10px;">
            ${ICONS.refresh}
            <span>Đồng bộ LAN</span>
          </button>
        </div>
      </div>

      <div class="queue-grid">
        <!-- Cột trái -->
        <div>
          <div class="card" style="margin-bottom:16px;">
            <div class="card-header">
              <div class="card-title">Lượt khám hiện tại</div>
              <span class="badge badge-green">Đang mời vào phòng</span>
            </div>
            <div class="card-body">
              <div class="current-ticket-card" id="current-ticket-box">
                <div class="ticket-stt-row">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span class="stt-badge-large">${escapeHtml(currentTicket.stt)}</span>
                    <div>
                      <div style="font-size:16px;font-weight:800;">${escapeHtml(currentTicket.patientName)}</div>
                      <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
                        Mã BN: <strong>${escapeHtml(currentTicket.patientId)}</strong> · Mã lượt: <strong>${escapeHtml(currentTicket.ticketCode)}</strong>
                      </div>
                    </div>
                  </div>
                  <span class="code-pill">${escapeHtml(currentTicket.checkInTime)}</span>
                </div>
                <div style="font-size:13px;color:var(--text-secondary);">
                  Lý do khám: <strong style="color:var(--text-primary);">${escapeHtml(currentTicket.reason)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Danh sách lượt khám</div>
                <div class="card-subtitle">Các lượt vắng mặt tạm thời / chờ gọi lại</div>
              </div>
            </div>
            <div class="card-body">
              <div class="queue-list-items">
                ${otherTickets
                  .map(
                    (t) => `
                  <div class="queue-ticket-row ${selectedTicket.ticketCode === t.ticketCode ? 'selected' : ''}">
                    <div class="queue-ticket-left" data-select-ticket="${escapeHtml(t.ticketCode)}">
                      <span class="stt-pill">${escapeHtml(t.stt)}</span>
                      <div>
                        <div style="font-weight:700;font-size:13.5px;">${escapeHtml(t.stt)} ${escapeHtml(t.patientName)}</div>
                        <div style="font-size:12px;color:var(--text-secondary);">
                          ${escapeHtml(t.patientId)} · Lượt ${escapeHtml(t.ticketCode)} · Tiếp nhận ${escapeHtml(t.checkInTime)}
                        </div>
                      </div>
                    </div>
                    <button type="button" class="btn btn-secondary btn-sm btn-recall-ticket" data-recall-code="${escapeHtml(t.ticketCode)}">
                      Gọi lại
                    </button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Cột phải: Thông tin lượt khám -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Thông tin lượt khám</div>
              <div class="card-subtitle">Phiếu tiếp đón điện tử lượt <strong>${escapeHtml(selectedTicket.ticketCode)}</strong></div>
            </div>
            ${
              selectedTicket.ticketCode === currentTicket.ticketCode
                ? '<span class="badge badge-green">Lượt hiện tại</span>'
                : '<span class="badge badge-yellow">Chờ gọi lại</span>'
            }
          </div>
          <div class="card-body">
            <div class="info-grid-2">
              <div class="info-field">
                <div class="info-field-label">Số thứ tự / Mã lượt</div>
                <div class="info-field-value">STT ${escapeHtml(selectedTicket.stt)} · ${escapeHtml(selectedTicket.ticketCode)}</div>
              </div>
              <div class="info-field">
                <div class="info-field-label">Bệnh nhân</div>
                <div class="info-field-value">${escapeHtml(selectedTicket.patientName)} (${escapeHtml(selectedTicket.patientId)})</div>
              </div>
              <div class="info-field">
                <div class="info-field-label">Tuổi · Giới tính · Thể trạng</div>
                <div class="info-field-value">${selectedTicket.age} tuổi · ${escapeHtml(selectedTicket.gender)} · ${escapeHtml(selectedTicket.weight)}, ${escapeHtml(selectedTicket.height)}</div>
              </div>
              <div class="info-field">
                <div class="info-field-label">Chức năng thận gần nhất (eGFR)</div>
                <div class="info-field-value" style="color:var(--primary);">${escapeHtml(selectedTicket.egfr)}</div>
              </div>
            </div>

            <div class="info-field" style="margin-bottom:12px;">
              <div class="info-field-label">Lý do đến khám</div>
              <div class="info-field-value" style="font-weight:600;">${escapeHtml(selectedTicket.reason)}</div>
            </div>

            <div class="info-field" style="margin-bottom:12px;">
              <div class="info-field-label">Sinh hiệu điều dưỡng đo</div>
              <div class="info-field-value" style="font-weight:600;">${escapeHtml(selectedTicket.vitals)}</div>
            </div>

            <div class="info-field" style="margin-bottom:20px;${selectedTicket.patientId === 'BN-001' ? 'background:var(--danger-surface);border-color:var(--danger-border);' : ''}">
              <div class="info-field-label">Tiền sử dị ứng trên HIS</div>
              <div class="info-field-value" style="${selectedTicket.patientId === 'BN-001' ? 'color:var(--badge-red-text);' : ''}">
                ${escapeHtml(selectedTicket.allergyNote)}
              </div>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:11px;">
              ${
                selectedTicket.ticketCode === currentTicket.ticketCode
                  ? `
                    <button type="button" class="btn btn-primary btn-lg" id="btn-start-ticket-session" style="flex:1;">
                      ${ICONS.mic}
                      <span>Bắt đầu phiên khám</span>
                    </button>
                    <button type="button" class="btn btn-secondary btn-lg" id="btn-pass-ticket">
                      Bệnh nhân vắng mặt · Qua lượt
                    </button>
                  `
                  : `
                    <button type="button" class="btn btn-primary btn-lg" id="btn-recall-selected" style="flex:1;">
                      Gọi lại lượt ${escapeHtml(selectedTicket.stt)} (${escapeHtml(selectedTicket.patientName)})
                    </button>
                    <button type="button" class="btn btn-secondary btn-lg" id="btn-start-offline-selected">
                      Mở khám ngoại tuyến
                    </button>
                  `
              }
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('bc-queue-home').addEventListener('click', () => navigateTo('dashboard'));
    document.getElementById('btn-refresh-his').addEventListener('click', () => {
      showToast('Đã đồng bộ danh sách lượt khám qua mạng LAN nội bộ với HIS Phòng khám 03.', 'success');
    });

    document.getElementById('btn-demo-offline-nguyen-an').addEventListener('click', () => {
      loadPatientIntoSession('BN-001', { ticketLabel: 'Ngoại tuyến' });
      navigateTo('session-step-1');
    });

    document.getElementById('current-ticket-box').addEventListener('click', () => {
      state.selectedTicketCode = currentTicket.ticketCode;
      renderQueue(root);
    });

    root.querySelectorAll('[data-select-ticket]').forEach((el) => {
      el.addEventListener('click', () => {
        state.selectedTicketCode = el.dataset.selectTicket;
        renderQueue(root);
      });
    });

    root.querySelectorAll('.btn-recall-ticket').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ticket = DATA.queue.tickets.find((t) => t.ticketCode === btn.dataset.recallCode);
        if (ticket) openRecallModal(ticket);
      });
    });

    const startBtn = document.getElementById('btn-start-ticket-session');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        loadPatientIntoSession(selectedTicket.patientId, {
          ticketLabel: selectedTicket.patientId === 'BN-001' ? 'Ngoại tuyến' : selectedTicket.ticketCode
        });
        navigateTo('session-step-1');
      });
    }

    const passBtn = document.getElementById('btn-pass-ticket');
    if (passBtn) {
      passBtn.addEventListener('click', () => {
        showToast(`Đã chuyển trạng thái qua lượt cho STT ${currentTicket.stt} (${currentTicket.patientName}) trên HIS.`, 'warning');
      });
    }

    const recallSelBtn = document.getElementById('btn-recall-selected');
    if (recallSelBtn) {
      recallSelBtn.addEventListener('click', () => openRecallModal(selectedTicket));
    }

    const offlineSelBtn = document.getElementById('btn-start-offline-selected');
    if (offlineSelBtn) {
      offlineSelBtn.addEventListener('click', () => {
        loadPatientIntoSession(selectedTicket.patientId, { ticketLabel: 'Ngoại tuyến' });
        navigateTo('session-step-1');
      });
    }
  }

  function openRecallModal(ticket) {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.classList.remove('hidden');
    modalRoot.innerHTML = `
      <div class="backdrop-overlay" id="recall-modal-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h3 class="modal-title">Yêu cầu gọi lại lượt khám?</h3>
            <button type="button" class="btn-ghost" id="close-recall-x">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <p>
              Hệ thống sẽ phát lệnh tới bảng điện tử cửa phòng khám để gọi lại lượt
              <strong>${escapeHtml(ticket.stt)} — ${escapeHtml(ticket.patientName)}</strong>
              (${escapeHtml(ticket.patientId)}, mã lượt <strong>${escapeHtml(ticket.ticketCode)}</strong>).
            </p>
            <div class="modal-warning-callout">
              <span style="display:flex;flex-shrink:0;margin-top:1px;">${ICONS.alertTriangle}</span>
              <span>Chỉ bắt đầu khám sau khi HIS nội bộ xác nhận và gọi lại lượt này vào phòng khám.</span>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="btn-recall-cancel">Quay lại</button>
            <button type="button" class="btn btn-primary" id="btn-recall-confirm">Gửi yêu cầu gọi lại</button>
          </div>
        </div>
      </div>
    `;

    const closeModal = () => {
      modalRoot.classList.add('hidden');
      modalRoot.innerHTML = '';
    };

    document.getElementById('close-recall-x').addEventListener('click', closeModal);
    document.getElementById('btn-recall-cancel').addEventListener('click', closeModal);
    document.getElementById('recall-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'recall-modal-backdrop') closeModal();
    });

    document.getElementById('btn-recall-confirm').addEventListener('click', () => {
      DATA.queue.tickets.forEach((t) => {
        t.queueState = t.ticketCode === ticket.ticketCode ? 'current' : 'missed';
      });
      state.selectedTicketCode = ticket.ticketCode;
      closeModal();
      showToast(`HIS nội bộ đã xác nhận gọi lại lượt ${ticket.stt} — ${ticket.patientName}.`, 'success');
      if (state.currentRoute === 'queue') {
        renderQueue(document.getElementById('view-root'));
      }
    });
  }

  // =========================================================================
  // LUỒNG PHIÊN KHÁM MỚI (HEADER CHUNG + BƯỚC 1, BƯỚC 2, BƯỚC 3)
  // =========================================================================
  function parseLocaleNumber(val, fallback = 0) {
    if (val === null || val === undefined) return fallback;
    const normalized = String(val).trim().replace(',', '.');
    const num = parseFloat(normalized);
    return Number.isFinite(num) && num > 0 ? num : fallback;
  }

  // Công thức Cockcroft-Gault tính CrCl (mL/phút)
  function computeCockcroftGaultCrCl() {
    const age = parseLocaleNumber(state.session.demographics.age, 60);
    const weight = parseLocaleNumber(state.session.demographics.weight, 60);
    const scr = parseLocaleNumber(state.session.demographics.creatinine, 2.5);
    const isFemale = String(state.session.demographics.gender || '').includes('Nữ');
    if (scr <= 0 || age >= 140) return 0;
    let crcl = ((140 - age) * weight) / (72 * scr);
    if (isFemale) crcl *= 0.85;
    return Math.max(0, crcl);
  }

  function renderUttWarningBox(uttCode) {
    if (!uttCode) return '';
    const upper = String(uttCode).toUpperCase();
    const lower = String(uttCode).toLowerCase();
    return `
      <div class="pk-utt-warning-box">
        <div class="pk-utt-warning-title">
          ⚠ CHƯA KIỂM CHỨNG — KHÔNG TÌM THẤY NGUYÊN VĂN TRONG HỘI THOẠI (${escapeHtml(upper)})
        </div>
        <div class="pk-utt-warning-quote">"[${escapeHtml(lower)}]"</div>
      </div>
    `;
  }

  function renderSharedSessionHeader(activeStepNum) {
    const selectedP = state.session.patientId
      ? DATA.patients.find((x) => x.id === state.session.patientId)
      : null;

    const patientSubText = selectedP
      ? `${selectedP.name} (${selectedP.id}) · ${selectedP.age} tuổi · ${selectedP.gender}`
      : 'Chưa chọn bệnh nhân';

    const stepDefs = [
      {
        num: 1,
        title: 'Ghi nhận hội thoại',
        route: 'session-step-1',
        isDone: activeStepNum > 1 || state.session.step1Completed
      },
      {
        num: 2,
        title: 'Xác minh bệnh án',
        route: 'session-step-2',
        isDone: activeStepNum > 2 || state.session.step2Completed
      },
      {
        num: 3,
        title: 'Kê đơn & rà soát',
        route: 'session-step-3',
        isDone: state.session.prescriptionConfirmed
      }
    ];

    return `
      <!-- Thanh Header trắng chung -->
      <div class="pk-header-card">
        <div class="pk-header-left">
          <div class="pk-badge-square">PK</div>
          <div>
            <div class="pk-header-title">Phiên khám mới</div>
            <div class="pk-header-patient-sub ${selectedP ? 'has-patient' : ''}" id="pk-patient-sublabel">
              ${escapeHtml(patientSubText)}
            </div>
          </div>
        </div>

        <div class="pk-header-right">
          <select id="pk-header-patient-select" class="select-control pk-patient-select" aria-label="Chọn bệnh nhân">
            <option value="" ${!selectedP ? 'selected' : ''}>Chọn bệnh nhân</option>
            ${DATA.patients
              .map(
                (pt) => `
              <option value="${escapeHtml(pt.id)}" ${selectedP && selectedP.id === pt.id ? 'selected' : ''}>
                ${escapeHtml(pt.name)} (${escapeHtml(pt.id)})
              </option>
            `
              )
              .join('')}
          </select>

          <button type="button" class="btn btn-primary" id="pk-btn-new-patient">
            ${ICONS.plus}
            <span>Bệnh nhân mới</span>
          </button>
        </div>
      </div>

      <!-- Thanh Stepper 3 bước ngang nhau -->
      <div class="pk-stepper">
        ${stepDefs
          .map((st) => {
            const isActive = st.num === activeStepNum;
            const showCheck = !isActive && st.isDone;
            const cardCls = isActive ? 'active' : showCheck ? 'done' : '';
            return `
              <button type="button" class="pk-step-card ${cardCls}" data-step-route="${st.route}">
                <span class="pk-step-circle">${showCheck ? '✓' : st.num}</span>
                <span class="pk-step-title">${escapeHtml(st.title)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function bindSharedSessionHeaderEvents(root) {
    const patientSelect = document.getElementById('pk-header-patient-select');
    if (patientSelect) {
      patientSelect.addEventListener('change', () => {
        state.session.patientId = patientSelect.value;
        renderApp();
        if (state.session.patientId) {
          const p = getPatientById(state.session.patientId);
          showToast(`Đã gắn phiên khám với bệnh nhân ${p.name} (${p.id}).`, 'success');
        }
      });
    }

    const newPtBtn = document.getElementById('pk-btn-new-patient');
    if (newPtBtn) {
      newPtBtn.addEventListener('click', openQuickCreatePatientModal);
    }

    root.querySelectorAll('[data-step-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.stepRoute;
        if (target === 'session-step-2') state.session.step1Completed = true;
        if (target === 'session-step-3') {
          state.session.step1Completed = true;
          state.session.step2Completed = true;
        }
        navigateTo(target);
      });
    });
  }

  function openQuickCreatePatientModal() {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.classList.remove('hidden');
    modalRoot.innerHTML = `
      <div class="backdrop-overlay" id="pk-new-pt-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h3 class="modal-title">Thêm bệnh nhân mới vào phiên khám</h3>
            <button type="button" class="btn-ghost" id="pk-close-new-pt">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label" for="new-pt-name">Họ và tên bệnh nhân</label>
              <input type="text" id="new-pt-name" class="input-control" placeholder="Ví dụ: Nguyễn Văn Bình" />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="new-pt-age">Tuổi</label>
                <input type="number" id="new-pt-age" class="input-control" value="${escapeHtml(state.session.demographics.age)}" />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="new-pt-gender">Giới tính</label>
                <select id="new-pt-gender" class="select-control">
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="new-pt-weight">Cân nặng (kg)</label>
                <input type="number" id="new-pt-weight" class="input-control" value="${escapeHtml(state.session.demographics.weight)}" />
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="pk-cancel-new-pt">Hủy</button>
            <button type="button" class="btn btn-primary" id="pk-save-new-pt">Tạo & Chọn bệnh nhân</button>
          </div>
        </div>
      </div>
    `;

    const close = () => {
      modalRoot.classList.add('hidden');
      modalRoot.innerHTML = '';
    };

    document.getElementById('pk-close-new-pt').addEventListener('click', close);
    document.getElementById('pk-cancel-new-pt').addEventListener('click', close);
    document.getElementById('pk-new-pt-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'pk-new-pt-backdrop') close();
    });

    document.getElementById('pk-save-new-pt').addEventListener('click', () => {
      const nameVal = document.getElementById('new-pt-name').value.trim();
      if (!nameVal) {
        showToast('Vui lòng nhập họ và tên bệnh nhân.', 'warning');
        return;
      }
      const ageVal = Number(document.getElementById('new-pt-age').value) || 60;
      const genderVal = document.getElementById('new-pt-gender').value;
      const weightVal = Number(document.getElementById('new-pt-weight').value) || 60;

      const words = nameVal.split(/\s+/).filter(Boolean);
      const initials =
        words.length >= 2
          ? (words[words.length - 2][0] + words[words.length - 1][0]).toUpperCase()
          : nameVal.slice(0, 2).toUpperCase();

      const newId = `BN-0${40 + DATA.patients.length}`;
      const newPt = {
        id: newId,
        initials,
        name: nameVal,
        age: ageVal,
        dob: `01/01/${2026 - ageVal}`,
        gender: genderVal,
        phone: '0901 234 567',
        weight: `${weightVal} kg`,
        weightNum: weightVal,
        height: '1m65',
        egfr: '85 mL/phút',
        egfrNum: 85,
        bloodType: 'O+',
        ticketMode: 'Phiên mới',
        hasAllergy: false,
        allergySummary: 'Không ghi nhận',
        allergyDetail: 'Chưa ghi nhận tiền sử dị ứng.',
        lastVisit: '23/12/2026',
        currentMedsStatus: 'Chưa xác minh',
        currentMedsList: [],
        medicalHistory: ['Hồ sơ mới khởi tạo từ Phiên khám'],
        lastVisitSummary: {
          date: '23/12/2026',
          department: state.selectedDepartment,
          templateUsed: 'Mẫu 01/BV - Nội khoa',
          doctor: DATA.doctor.name,
          diagnosis: 'Đang khám lâm sàng',
          vitals: 'Đang cập nhật',
          summary: 'Bệnh nhân mới tiếp nhận trực tiếp tại bàn khám.'
        },
        visitHistory: [
          {
            date: '23/12/2026',
            code: 'PK-MOI',
            template: 'Mẫu 01/BV - Nội khoa',
            diagnosis: 'Đang khám',
            doctor: DATA.doctor.name,
            status: 'Đang khám'
          }
        ]
      };

      DATA.patients.unshift(newPt);
      state.session.patientId = newPt.id;
      state.session.demographics.age = String(ageVal);
      state.session.demographics.gender = genderVal === 'Nữ' ? 'Nữ (F)' : 'Nam (M)';
      state.session.demographics.weight = String(weightVal);
      close();
      renderApp();
      showToast(`Đã tạo và chọn bệnh nhân ${newPt.name} (${newPt.id}).`, 'success');
    });
  }

  // =========================================================================
  // BƯỚC 1 — GHI NHẬN HỘI THOẠI (#session-step-1)
  // =========================================================================
  function renderSessionStep1(root, footerEl) {
    const scenarios = DATA.sessionScenarios || [];

    root.innerHTML = `
      ${renderSharedSessionHeader(1)}

      <!-- Thanh công cụ trên cùng -->
      <div class="pk-toolbar-card">
        <button
          type="button"
          class="btn-record-red ${state.session.isRecording ? 'is-recording' : ''}"
          id="pk-btn-record-audio"
        >
          <span>${state.session.isRecording ? '■' : '●'}</span>
          <span id="pk-record-btn-label">
            ${
              state.session.isRecording
                ? `Đang ghi âm (${formatMMSS(state.session.elapsedSeconds)})`
                : 'Ghi âm hội thoại'
            }
          </span>
        </button>

        <button type="button" class="btn btn-secondary" id="pk-btn-upload-wav">
          <span>Tải tệp .wav</span>
        </button>
        <input type="file" id="pk-wav-file-input" accept=".wav,audio/*" class="hidden" />

        <select id="pk-sample-dialogue-select" class="select-control pk-toolbar-select" aria-label="Dùng hội thoại mẫu">
          <option value="">Dùng hội thoại mẫu...</option>
          ${scenarios
            .map(
              (sc) => `
            <option value="${escapeHtml(sc.id)}" ${sc.id === state.session.scenarioId ? 'selected' : ''}>
              ${escapeHtml(sc.title)}
            </option>
          `
            )
            .join('')}
        </select>
      </div>

      <!-- Khung chính Bước 1 -->
      <div class="pk-step1-main-card">
        <div class="pk-hero-center">
          <div class="pk-mic-circle">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
              <line x1="12" x2="12" y1="19" y2="22"></line>
            </svg>
          </div>
          <h2 class="pk-hero-heading">Bắt đầu bằng một hội thoại</h2>
          <p class="pk-hero-sub">
            ${
              state.session.uploadedWavName
                ? `Đã nạp tệp âm thanh: ${escapeHtml(state.session.uploadedWavName)}`
                : 'Ghi âm trực tiếp, tải tệp âm thanh .wav hoặc chọn nhanh một kịch bản lâm sàng mẫu bên dưới'
            }
          </p>
        </div>

        ${
          state.session.isRecording
            ? `
              <div class="pk-live-rec-strip">
                <div style="display:flex;align-items:center;gap:10px;color:#B91C1C;font-weight:700;font-size:13px;">
                  <span>● Đang thu âm hội thoại phòng khám...</span>
                  <span class="code-pill" id="pk-live-rec-timer">${formatMMSS(state.session.elapsedSeconds)}</span>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" id="pk-btn-stop-rec-inline">Hoàn tất thu âm</button>
              </div>
            `
            : ''
        }

        <!-- 3 thẻ chọn kịch bản mẫu xếp dọc, full-width -->
        <div class="pk-scenarios-stack">
          ${scenarios
            .map((sc) => {
              const isSelected = sc.id === state.session.scenarioId;
              return `
                <button
                  type="button"
                  class="pk-scenario-card ${isSelected ? 'selected' : ''}"
                  data-scenario-id="${escapeHtml(sc.id)}"
                >
                  <div>
                    <div class="pk-scenario-title">${escapeHtml(sc.title)}</div>
                    <div class="pk-scenario-desc">${escapeHtml(sc.subtitle)}</div>
                  </div>
                  ${
                    isSelected
                      ? '<span class="badge badge-green">Đang chọn</span>'
                      : '<span style="font-size:12.5px;font-weight:600;color:var(--primary);">Chọn mẫu →</span>'
                  }
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      <button type="button" class="btn btn-secondary" id="pk-step1-back-dashboard">← Tổng quan</button>
      <button type="button" class="btn btn-primary btn-lg" id="pk-step1-continue">Tiếp tục →</button>
    `;

    bindSharedSessionHeaderEvents(root);

    // Nút Ghi âm hội thoại
    document.getElementById('pk-btn-record-audio').addEventListener('click', () => {
      if (state.session.isRecording) {
        stopAllTimers();
        state.session.step1Completed = true;
        renderSessionStep1(root, footerEl);
        showToast('Đã dừng ghi âm và trích xuất dữ liệu lâm sàng sang Bước 2.', 'success');
      } else {
        state.session.isRecording = true;
        state.session.elapsedSeconds = 0;
        renderSessionStep1(root, footerEl);
        state.session.timerId = setInterval(() => {
          state.session.elapsedSeconds += 1;
          const lbl = document.getElementById('pk-record-btn-label');
          const inlineTimer = document.getElementById('pk-live-rec-timer');
          const tStr = formatMMSS(state.session.elapsedSeconds);
          if (lbl) lbl.textContent = `Đang ghi âm (${tStr})`;
          if (inlineTimer) inlineTimer.textContent = tStr;
        }, 1000);
      }
    });

    const stopInlineBtn = document.getElementById('pk-btn-stop-rec-inline');
    if (stopInlineBtn) {
      stopInlineBtn.addEventListener('click', () => {
        stopAllTimers();
        state.session.step1Completed = true;
        renderSessionStep1(root, footerEl);
        showToast('Đã hoàn tất thu âm hội thoại.', 'success');
      });
    }

    // Nút Tải tệp .wav
    const wavBtn = document.getElementById('pk-btn-upload-wav');
    const wavInput = document.getElementById('pk-wav-file-input');
    wavBtn.addEventListener('click', () => wavInput.click());
    wavInput.addEventListener('change', () => {
      if (wavInput.files && wavInput.files[0]) {
        state.session.uploadedWavName = wavInput.files[0].name;
        state.session.step1Completed = true;
        renderSessionStep1(root, footerEl);
        showToast(`Đã tải và phân tích tệp âm thanh "${wavInput.files[0].name}".`, 'success');
      }
    });

    // Dropdown Dùng hội thoại mẫu...
    document.getElementById('pk-sample-dialogue-select').addEventListener('change', (e) => {
      if (e.target.value) {
        loadScenarioIntoSession(e.target.value, true);
        state.session.step1Completed = true;
        renderSessionStep1(root, footerEl);
        const sc = scenarios.find((s) => s.id === e.target.value);
        if (sc) showToast(`Đã nạp kịch bản: ${sc.title}.`, 'success');
      }
    });

    // Click chọn 1 trong 3 thẻ kịch bản mẫu
    root.querySelectorAll('[data-scenario-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const scId = card.dataset.scenarioId;
        loadScenarioIntoSession(scId, true);
        state.session.step1Completed = true;
        renderSessionStep1(root, footerEl);
        const sc = scenarios.find((s) => s.id === scId);
        if (sc) showToast(`Đã nạp dữ liệu kịch bản "${sc.title}" cho Bước 2 & Bước 3.`, 'success');
      });
    });

    document.getElementById('pk-step1-back-dashboard').addEventListener('click', () => {
      stopAllTimers();
      navigateTo('dashboard');
    });

    document.getElementById('pk-step1-continue').addEventListener('click', () => {
      stopAllTimers();
      state.session.step1Completed = true;
      navigateTo('session-step-2');
    });
  }

  // =========================================================================
  // BƯỚC 2 — XÁC MINH BỆNH ÁN (#session-step-2)
  // =========================================================================
  function getIcdChipsArray(rawStr) {
    return String(rawStr || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function renderSessionStep2(root, footerEl) {
    const templates = DATA.sessionFormTemplates || [];
    const currentTpl =
      templates.find((t) => t.id === state.session.templateId) || templates[0];

    const demo = state.session.demographics;
    const hc = state.session.historyCards;
    const sf = state.session.specialtyFields;
    const icdChips = getIcdChipsArray(state.session.icdInput);

    const subcardDefs = [
      {
        key: 'personalFamily',
        title: 'Tiền sử bản thân / gia đình',
        dangerBadge: false
      },
      {
        key: 'allergy',
        title: 'Tiền sử dị ứng',
        dangerBadge: true
      },
      {
        key: 'currentMeds',
        title: 'Thuốc đang dùng',
        dangerBadge: false
      },
      {
        key: 'physicalExam',
        title: 'Khám bệnh (toàn thân & các cơ quan)',
        dangerBadge: false
      }
    ];

    root.innerHTML = `
      ${renderSharedSessionHeader(2)}

      <!-- Card chọn Mẫu bệnh án -->
      <div class="pk-template-picker-card">
        <label class="form-label" for="pk-step2-template-select">Mẫu bệnh án</label>
        <select id="pk-step2-template-select" class="select-control">
          ${templates
            .map(
              (tpl) => `
            <option value="${escapeHtml(tpl.id)}" ${tpl.id === currentTpl.id ? 'selected' : ''}>
              ${escapeHtml(tpl.label)}
            </option>
          `
            )
            .join('')}
        </select>
      </div>

      <!-- Card chính: Bệnh án điện tử -->
      <div class="pk-emr-card">
        <h2 class="pk-emr-main-title">Bệnh án điện tử — ${escapeHtml(currentTpl.label)}</h2>

        <div class="pk-code-banner">
          <span class="pk-code-tag">${escapeHtml(currentTpl.id)}</span>
        </div>

        <!-- MỤC I: Hành chính & nhân trắc -->
        <div class="pk-section-block">
          <div class="pk-sec-header">
            <span class="pk-roman-badge">I</span>
            <span class="pk-sec-title">Hành chính & nhân trắc</span>
          </div>

          <div class="pk-grid-4">
            <div>
              <label class="form-label" for="pk-demo-age">Tuổi</label>
              <input type="number" id="pk-demo-age" class="input-control" value="${escapeHtml(demo.age)}" />
            </div>

            <div>
              <label class="form-label" for="pk-demo-gender">Giới tính</label>
              <select id="pk-demo-gender" class="select-control">
                <option value="Nam (M)" ${demo.gender === 'Nam (M)' ? 'selected' : ''}>Nam (M)</option>
                <option value="Nữ (F)" ${demo.gender === 'Nữ (F)' ? 'selected' : ''}>Nữ (F)</option>
              </select>
            </div>

            <div>
              <label class="form-label" for="pk-demo-weight">Cân nặng (kg)</label>
              <input type="number" id="pk-demo-weight" class="input-control" value="${escapeHtml(demo.weight)}" />
            </div>

            <div>
              <label class="form-label" for="pk-demo-creatinine">Creatinin máu (mg/dL)</label>
              <input
                type="text"
                inputmode="decimal"
                id="pk-demo-creatinine"
                class="input-control"
                value="${escapeHtml(demo.creatinine)}"
              />
            </div>
          </div>
        </div>

        <!-- MỤC II: Lý do vào viện & quá trình bệnh lý -->
        <div class="pk-section-block">
          <div class="pk-sec-header">
            <span class="pk-roman-badge">II</span>
            <span class="pk-sec-title">Lý do vào viện & quá trình bệnh lý</span>
          </div>

          <div class="pk-null-stack">
            <!-- Lý do vào viện -->
            <div class="pk-null-frame">
              ${
                state.session.lyDoVaoVien === null
                  ? `
                    <div class="pk-null-top">
                      <div>
                        <div class="pk-null-label">Lý do vào viện</div>
                        <div class="pk-null-placeholder">null — không có trong hội thoại</div>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="pk-btn-add-lydo">
                        + Thêm lý do vào viện
                      </button>
                    </div>
                  `
                  : `
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                      <label class="pk-null-label" for="pk-input-lydo">Lý do vào viện</label>
                      <button type="button" class="btn btn-ghost btn-sm" id="pk-btn-clear-lydo">Đặt lại null</button>
                    </div>
                    <input
                      type="text"
                      id="pk-input-lydo"
                      class="input-control"
                      value="${escapeHtml(state.session.lyDoVaoVien)}"
                      placeholder="Nhập lý do vào viện..."
                    />
                  `
              }
            </div>

            <!-- Quá trình bệnh lý (bệnh sử) -->
            <div class="pk-null-frame">
              ${
                state.session.quaTrinhBenhLy === null
                  ? `
                    <div class="pk-null-top">
                      <div>
                        <div class="pk-null-label">Quá trình bệnh lý (bệnh sử)</div>
                        <div class="pk-null-placeholder">null — không có trong hội thoại</div>
                      </div>
                      <button type="button" class="btn btn-secondary btn-sm" id="pk-btn-add-benhsu">
                        + Thêm bệnh sử
                      </button>
                    </div>
                  `
                  : `
                    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                      <label class="pk-null-label" for="pk-input-benhsu">Quá trình bệnh lý (bệnh sử)</label>
                      <button type="button" class="btn btn-ghost btn-sm" id="pk-btn-clear-benhsu">Đặt lại null</button>
                    </div>
                    <textarea
                      id="pk-input-benhsu"
                      class="textarea-control"
                      rows="2"
                      placeholder="Nhập quá trình bệnh lý (bệnh sử)..."
                    >${escapeHtml(state.session.quaTrinhBenhLy)}</textarea>
                  `
              }
            </div>
          </div>
        </div>

        <!-- MỤC III: Tiền sử bệnh, dị ứng & thuốc đang dùng (Lưới 2x2) -->
        <div class="pk-section-block">
          <div class="pk-sec-header">
            <span class="pk-roman-badge">III</span>
            <span class="pk-sec-title">Tiền sử bệnh, dị ứng & thuốc đang dùng</span>
          </div>

          <div class="pk-grid-2x2">
            ${subcardDefs
              .map((scDef) => {
                const items = hc[scDef.key] || [];
                return `
                  <div class="pk-subcard">
                    <div>
                      <div class="pk-subcard-head">
                        <span class="pk-subcard-title">${escapeHtml(scDef.title)}</span>
                        <span class="pk-count-pill ${scDef.dangerBadge ? 'danger' : ''}">${items.length}</span>
                      </div>

                      <div class="pk-subcard-items">
                        ${items
                          .map(
                            (it) => `
                          <div class="pk-item-entry">
                            <div class="pk-item-input-row">
                              <input
                                type="text"
                                class="input-control pk-hc-item-input"
                                data-card-key="${scDef.key}"
                                data-uid="${it.uid}"
                                value="${escapeHtml(it.text)}"
                                placeholder="Nhập nội dung..."
                              />
                              <button
                                type="button"
                                class="pk-remove-x pk-hc-remove-btn"
                                data-card-key="${scDef.key}"
                                data-uid="${it.uid}"
                                title="Xóa mục này"
                              >×</button>
                            </div>
                            ${renderUttWarningBox(it.utt)}
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        class="btn btn-secondary btn-sm pk-hc-add-btn"
                        data-card-key="${scDef.key}"
                      >
                        + Thêm mục thủ công
                      </button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>

        <!-- MỤC IV: Chẩn đoán sơ bộ — ICD-10 -->
        <div class="pk-section-block">
          <div class="pk-sec-header">
            <span class="pk-roman-badge">IV</span>
            <span class="pk-sec-title">Chẩn đoán sơ bộ — ICD-10</span>
          </div>

          <div>
            <label class="form-label" for="pk-icd-text-input">Mã ICD-10 gợi ý (cách nhau bằng dấu phẩy)</label>
            <input
              type="text"
              id="pk-icd-text-input"
              class="input-control"
              value="${escapeHtml(state.session.icdInput)}"
              placeholder="Ví dụ: J20.9"
            />
            <div class="pk-icd-chips-row" id="pk-icd-chips-container">
              ${icdChips
                .map((code) => `<span class="pk-icd-blue-chip">${escapeHtml(code)}</span>`)
                .join('')}
            </div>
          </div>
        </div>

        <!-- MỤC V: Mục đặc thù chuyên khoa -->
        <div class="pk-section-block">
          <div class="pk-sec-header">
            <span class="pk-roman-badge">V</span>
            <span class="pk-sec-title">Mục đặc thù chuyên khoa — ${escapeHtml(currentTpl.specialtyName)}</span>
          </div>

          <div class="pk-grid-2x2">
            <!-- Card 1: Ăn, ngủ, đại tiểu tiện -->
            <div class="pk-specialty-card">
              <div class="pk-subcard-title">Ăn, ngủ, đại tiểu tiện</div>
              <div class="pk-specialty-sub">Mô tả tình trạng ăn uống, giấc ngủ, đại tiểu tiện</div>
              <textarea
                id="pk-spec-eat-sleep"
                class="textarea-control"
                rows="2"
              >${escapeHtml(sf.eatSleep.text)}</textarea>
              ${renderUttWarningBox(sf.eatSleep.utt)}
            </div>

            <!-- Card 2: Quản lý bệnh mạn tính -->
            <div class="pk-specialty-card">
              <div class="pk-subcard-title">Quản lý bệnh mạn tính</div>
              <div class="pk-specialty-sub">Thuốc, chế độ theo dõi bệnh mạn tính hiện tại</div>
              <textarea
                id="pk-spec-chronic"
                class="textarea-control"
                rows="2"
              >${escapeHtml(sf.chronicMgmt.text)}</textarea>
              ${renderUttWarningBox(sf.chronicMgmt.utt)}
            </div>
          </div>
        </div>

        <!-- Nút Lưu bệnh án căn phải -->
        <div style="display:flex;justify-content:flex-end;padding-top:14px;border-top:1px solid var(--border);">
          <button type="button" class="btn btn-primary" id="pk-btn-save-emr">
            Lưu bệnh án
          </button>
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      <button type="button" class="btn btn-secondary" id="pk-step2-prev">← Bước trước</button>
      <button type="button" class="btn btn-primary btn-lg" id="pk-step2-next">Tiếp tục →</button>
    `;

    bindSharedSessionHeaderEvents(root);

    // Đổi Mẫu bệnh án
    document.getElementById('pk-step2-template-select').addEventListener('change', (e) => {
      state.session.templateId = e.target.value;
      renderSessionStep2(root, footerEl);
    });

    // Mục I inputs (cập nhật trực tiếp không gây mất focus)
    document.getElementById('pk-demo-age').addEventListener('input', (e) => {
      state.session.demographics.age = e.target.value;
    });
    document.getElementById('pk-demo-gender').addEventListener('change', (e) => {
      state.session.demographics.gender = e.target.value;
    });
    document.getElementById('pk-demo-weight').addEventListener('input', (e) => {
      state.session.demographics.weight = e.target.value;
    });
    document.getElementById('pk-demo-creatinine').addEventListener('input', (e) => {
      state.session.demographics.creatinine = e.target.value;
    });

    // Mục II: Thêm lý do vào viện / Thêm bệnh sử
    const addLydoBtn = document.getElementById('pk-btn-add-lydo');
    if (addLydoBtn) {
      addLydoBtn.addEventListener('click', () => {
        state.session.lyDoVaoVien = '';
        renderSessionStep2(root, footerEl);
        const inp = document.getElementById('pk-input-lydo');
        if (inp) inp.focus();
      });
    }

    const clearLydoBtn = document.getElementById('pk-btn-clear-lydo');
    if (clearLydoBtn) {
      clearLydoBtn.addEventListener('click', () => {
        state.session.lyDoVaoVien = null;
        renderSessionStep2(root, footerEl);
      });
    }

    const inputLydo = document.getElementById('pk-input-lydo');
    if (inputLydo) {
      inputLydo.addEventListener('input', () => {
        state.session.lyDoVaoVien = inputLydo.value;
      });
    }

    const addBenhsuBtn = document.getElementById('pk-btn-add-benhsu');
    if (addBenhsuBtn) {
      addBenhsuBtn.addEventListener('click', () => {
        state.session.quaTrinhBenhLy = '';
        renderSessionStep2(root, footerEl);
        const inp = document.getElementById('pk-input-benhsu');
        if (inp) inp.focus();
      });
    }

    const clearBenhsuBtn = document.getElementById('pk-btn-clear-benhsu');
    if (clearBenhsuBtn) {
      clearBenhsuBtn.addEventListener('click', () => {
        state.session.quaTrinhBenhLy = null;
        renderSessionStep2(root, footerEl);
      });
    }

    const inputBenhsu = document.getElementById('pk-input-benhsu');
    if (inputBenhsu) {
      inputBenhsu.addEventListener('input', () => {
        state.session.quaTrinhBenhLy = inputBenhsu.value;
      });
    }

    // Mục III: Sửa, xóa, thêm mục thủ công trong 4 card con
    root.querySelectorAll('.pk-hc-item-input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const key = inp.dataset.cardKey;
        const uid = Number(inp.dataset.uid);
        const found = (state.session.historyCards[key] || []).find((x) => x.uid === uid);
        if (found) found.text = inp.value;
      });
    });

    root.querySelectorAll('.pk-hc-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cardKey;
        const uid = Number(btn.dataset.uid);
        state.session.historyCards[key] = (state.session.historyCards[key] || []).filter(
          (x) => x.uid !== uid
        );
        renderSessionStep2(root, footerEl);
      });
    });

    root.querySelectorAll('.pk-hc-add-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cardKey;
        const newItem = { uid: nextUid(), text: '', utt: null };
        state.session.historyCards[key].push(newItem);
        renderSessionStep2(root, footerEl);
        const addedInp = root.querySelector(`.pk-hc-item-input[data-uid="${newItem.uid}"]`);
        if (addedInp) addedInp.focus();
      });
    });

    // Mục IV: ICD-10 chips cập nhật trực tiếp
    const icdInp = document.getElementById('pk-icd-text-input');
    icdInp.addEventListener('input', () => {
      state.session.icdInput = icdInp.value;
      const chipsWrap = document.getElementById('pk-icd-chips-container');
      if (chipsWrap) {
        const chips = getIcdChipsArray(state.session.icdInput);
        chipsWrap.innerHTML = chips
          .map((c) => `<span class="pk-icd-blue-chip">${escapeHtml(c)}</span>`)
          .join('');
      }
    });

    // Mục V: Textareas
    document.getElementById('pk-spec-eat-sleep').addEventListener('input', (e) => {
      state.session.specialtyFields.eatSleep.text = e.target.value;
    });
    document.getElementById('pk-spec-chronic').addEventListener('input', (e) => {
      state.session.specialtyFields.chronicMgmt.text = e.target.value;
    });

    // Nút Lưu bệnh án
    document.getElementById('pk-btn-save-emr').addEventListener('click', () => {
      state.session.step2Completed = true;
      const crclVal = computeCockcroftGaultCrCl().toFixed(2);
      showToast(
        `Đã lưu ${currentTpl.label} (${currentTpl.id}) · CrCl ước tính: ${crclVal} mL/phút.`,
        'success'
      );
      renderSessionStep2(root, footerEl);
    });

    // Footer điều hướng
    document.getElementById('pk-step2-prev').addEventListener('click', () => {
      navigateTo('session-step-1');
    });
    document.getElementById('pk-step2-next').addEventListener('click', () => {
      state.session.step2Completed = true;
      navigateTo('session-step-3');
    });
  }

  // =========================================================================
  // BƯỚC 3 — KÊ ĐƠN & RÀ SOÁT (#session-step-3)
  // =========================================================================
  function computeEachDoseDisplay(dailyDoseMg, timesPerDay) {
    const d = Number(dailyDoseMg) || 0;
    const t = Number(timesPerDay) || 1;
    if (d <= 0 || t <= 0) return '0 mg';
    const raw = d / t;
    const formatted = Number.isInteger(raw) ? String(raw) : raw.toFixed(1).replace(/\.0$/, '');
    return `${formatted} mg`;
  }

  function buildDynamicStep3Warnings(crclValue) {
    const warnings = [];
    const allergies = (state.session.historyCards.allergy || [])
      .map((x) => x.text.trim())
      .filter(Boolean);
    const meds = (state.session.historyCards.currentMeds || [])
      .map((x) => x.text.trim())
      .filter(Boolean);
    const rxList = state.session.rxItems || [];

    const hasWarfarin = meds.some((m) => m.toLowerCase().includes('warfarin'));
    const hasLosartan = meds.some((m) => m.toLowerCase().includes('losartan'));
    const hasPenicillinAllergy = allergies.some((a) => a.toLowerCase().includes('penicillin'));

    rxList.forEach((rx) => {
      const ingLower = (rx.activeIngredient || rx.brandName || '').toLowerCase();
      const brandLabel = rx.brandName || rx.activeIngredient || 'Thuốc kê đơn';

      // Cảnh báo dị ứng Penicillin nếu kê Amoxicillin / Ampicillin
      if (
        hasPenicillinAllergy &&
        (ingLower.includes('amoxicillin') || ingLower.includes('ampicillin') || ingLower.includes('penicillin'))
      ) {
        warnings.push({
          id: 'ALR-9E31A40B77C1',
          levelLabel: 'Cấp 3 · Cảnh báo đỏ',
          badgeCls: 'badge-red',
          title: 'Dị ứng chéo nhóm Penicillin',
          body: `Bệnh nhân có tiền sử dị ứng Penicillin. Hoạt chất được kê (${brandLabel}) thuộc nhóm Beta-lactam/Penicillin có nguy cơ gây phản vệ.`,
          recommendation: 'Khuyến nghị: Đổi sang kháng sinh nhóm Macrolid hoặc giải trình căn cứ lâm sàng nếu bắt buộc sử dụng.'
        });
      }

      // Cảnh báo 1 chuẩn thiết kế: Warfarin + Paracetamol
      if (hasWarfarin && ingLower.includes('paracetamol')) {
        warnings.push({
          id: 'ALR-D0B86EBE6017',
          levelLabel: 'Cấp 2 · Cảnh báo',
          badgeCls: 'badge-yellow',
          title: 'Tương tác thuốc',
          body: 'Warfarin + Paracetamol: dùng paracetamol liều cao (> 2 g/ngày) kéo dài nhiều ngày có thể làm tăng INR.',
          recommendation:
            'Khuyến nghị: Dùng paracetamol liều thấp nhất hiệu quả, ngắn ngày; theo dõi INR sau 3–5 ngày.'
        });
      }

      // Cảnh báo tương tác Losartan + Ibuprofen (Kịch bản 1)
      if (hasLosartan && ingLower.includes('ibuprofen')) {
        warnings.push({
          id: 'ALR-4B19C72E8810',
          levelLabel: 'Cấp 2 · Cảnh báo',
          badgeCls: 'badge-yellow',
          title: 'Tương tác thuốc hạ áp & NSAID',
          body: 'Losartan + Ibuprofen: nhóm NSAID có thể làm giảm tác dụng hạ huyết áp của Losartan và làm xấu đi chức năng thận.',
          recommendation: 'Khuyến nghị: Ưu tiên đổi sang giảm đau nhóm khác và theo dõi huyết áp hằng ngày.'
        });
      }

      // Cảnh báo 2 chuẩn thiết kế: Chỉnh liều theo chức năng thận khi CrCl < 30 mL/phút
      if (crclValue > 0 && crclValue < 30) {
        const drugTargetName = rx.activeIngredient || 'Paracetamol';
        warnings.push({
          id: ingLower.includes('paracetamol') ? 'ALR-6F29C4A19B08' : `ALR-RENAL-${rx.uid}`,
          levelLabel: 'Cấp 2 · Cảnh báo',
          badgeCls: 'badge-yellow',
          title: 'Chỉnh liều theo chức năng thận',
          body: `Suy giảm chức năng thận: CrCl ${crclValue.toFixed(2)} ml/phút < ngưỡng 30 ml/phút của ${drugTargetName}. Thuốc được kê: ${brandLabel}.`,
          recommendation:
            'Khuyến nghị: Giãn khoảng cách giữa các lần dùng thuốc tối thiểu 6–8 giờ và theo dõi sát chức năng thận.'
        });
      }
    });

    return warnings;
  }

  function renderStep3WarningsSectionHtml() {
    const crclNum = computeCockcroftGaultCrCl();
    const warnings = buildDynamicStep3Warnings(crclNum);
    const unresolvedCount = warnings.filter((w) => !state.session.resolvedAlerts[w.id]).length;
    const totalCount = warnings.length;

    if (totalCount === 0) {
      return `
        <div class="pk-alerts-section-head">
          <div class="pk-alerts-section-title">0 cảnh báo cần xem xét</div>
          <span class="badge badge-green">An toàn</span>
        </div>
        <div class="card" style="padding:18px 20px;color:var(--badge-green-text);background:var(--mint-soft);font-weight:600;">
          ✓ Không phát hiện cảnh báo tương tác thuốc hoặc quá ngưỡng chức năng thận trên đơn thuốc hiện tại.
        </div>
      `;
    }

    return `
      <div class="pk-alerts-section-head">
        <div class="pk-alerts-section-title">${totalCount} cảnh báo cần xem xét</div>
        <span class="badge badge-yellow">${totalCount} Cảnh báo</span>
      </div>

      <div class="pk-alerts-stack">
        ${warnings
          .map((w) => {
            const resolvedReason = state.session.resolvedAlerts[w.id];
            const isResolved = Boolean(resolvedReason);
            return `
              <div class="pk-warning-card ${isResolved ? 'is-resolved' : ''}">
                <div class="pk-warning-top">
                  <div class="pk-warning-top-left">
                    <span class="badge ${w.badgeCls}">${escapeHtml(w.levelLabel)}</span>
                    <span class="pk-warning-title">${escapeHtml(w.title)}</span>
                  </div>
                  ${
                    isResolved
                      ? '<span class="badge badge-green">Đã xử lý · Đã ghi Audit Log</span>'
                      : '<span class="pk-warning-status-muted">Chưa xử lý</span>'
                  }
                </div>

                <div class="pk-warning-body">${escapeHtml(w.body)}</div>
                ${
                  w.recommendation
                    ? `<div class="pk-warning-rec">${escapeHtml(w.recommendation)}</div>`
                    : ''
                }

                ${
                  isResolved
                    ? `
                      <div style="margin-bottom:10px;padding:8px 12px;border-radius:8px;background:var(--mint-soft);border:1px solid #C6DFD9;font-size:12.5px;color:var(--badge-green-text);">
                        <strong>Giải trình của ${escapeHtml(DATA.doctor.name)}:</strong> ${escapeHtml(resolvedReason)}
                      </div>
                    `
                    : ''
                }

                <div class="pk-warning-bottom">
                  <span class="pk-alert-code-mono">${escapeHtml(w.id)}</span>
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm pk-btn-handle-alert"
                    data-alert-id="${escapeHtml(w.id)}"
                  >
                    ${isResolved ? 'Cập nhật giải trình' : 'Xem & xử lý'}
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function bindStep3WarningButtons(root, footerEl) {
    const crclNum = computeCockcroftGaultCrCl();
    const warnings = buildDynamicStep3Warnings(crclNum);
    root.querySelectorAll('.pk-btn-handle-alert').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = warnings.find((x) => x.id === btn.dataset.alertId);
        if (w) {
          openOverrideJustificationModal({
            warningObj: w,
            root,
            footerEl
          });
        }
      });
    });
  }

  function renderSessionStep3(root, footerEl) {
    const allergies = (state.session.historyCards.allergy || [])
      .map((x) => x.text.trim())
      .filter(Boolean);
    const currentMeds = (state.session.historyCards.currentMeds || [])
      .map((x) => x.text.trim())
      .filter(Boolean);

    const crclNum = computeCockcroftGaultCrCl();
    const crclFormatted = crclNum.toFixed(2);

    root.innerHTML = `
      ${renderSharedSessionHeader(3)}

      <!-- Card tóm tắt bối cảnh bệnh nhân (nền xám rất nhạt) -->
      <div class="pk-patient-context-card">
        <div class="pk-ctx-group">
          <span>Dị ứng của bệnh nhân:</span>
          ${
            allergies.length > 0
              ? allergies
                  .map((al) => `<span class="pk-chip-allergy-warn">⚠ ${escapeHtml(al)}</span>`)
                  .join('')
              : '<span class="pk-chip-med-gray">Không ghi nhận</span>'
          }
        </div>

        <div class="pk-ctx-group">
          <span>Thuốc đang dùng:</span>
          ${
            currentMeds.length > 0
              ? currentMeds
                  .map((m) => `<span class="pk-chip-med-gray">${escapeHtml(m)}</span>`)
                  .join('')
              : '<span class="pk-chip-med-gray">Không có</span>'
          }
        </div>
      </div>

      <!-- Card nhập đơn thuốc -->
      <div class="pk-rx-card">
        <div class="pk-rx-table-rows">
          ${state.session.rxItems
            .map((rx, index) => {
              const eachStr = computeEachDoseDisplay(rx.dailyDoseMg, rx.timesPerDay);
              return `
                <div class="pk-rx-row" data-rx-uid="${rx.uid}">
                  <div class="pk-rx-num-circle">
                    <span>${index + 1}</span>
                  </div>

                  <div>
                    <label class="form-label">Biệt dược / tên thuốc</label>
                    <input
                      type="text"
                      class="input-control pk-rx-brand"
                      data-uid="${rx.uid}"
                      value="${escapeHtml(rx.brandName)}"
                      placeholder="Ví dụ: Paracetamol 500mg"
                    />
                  </div>

                  <div>
                    <label class="form-label">Hoạt chất</label>
                    <input
                      type="text"
                      class="input-control pk-rx-ingredient"
                      data-uid="${rx.uid}"
                      value="${escapeHtml(rx.activeIngredient)}"
                      placeholder="Ví dụ: Paracetamol"
                    />
                  </div>

                  <div>
                    <label class="form-label">Tổng liều (mg/ngày)</label>
                    <input
                      type="number"
                      min="0"
                      step="50"
                      class="input-control pk-rx-daily"
                      data-uid="${rx.uid}"
                      value="${escapeHtml(rx.dailyDoseMg)}"
                    />
                  </div>

                  <div>
                    <label class="form-label">Lần/ngày</label>
                    <input
                      type="number"
                      min="1"
                      max="12"
                      class="input-control pk-rx-times"
                      data-uid="${rx.uid}"
                      value="${escapeHtml(rx.timesPerDay)}"
                    />
                  </div>

                  <div>
                    <label class="form-label">Mỗi lần</label>
                    <div class="pk-each-dose-box" id="pk-each-dose-${rx.uid}">${escapeHtml(eachStr)}</div>
                  </div>

                  <div>
                    <button
                      type="button"
                      class="pk-remove-x pk-rx-remove-btn"
                      data-uid="${rx.uid}"
                      title="Xóa thuốc"
                    >×</button>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <div>
          <button type="button" class="btn btn-secondary" id="pk-btn-add-rx-row">
            + Thêm thuốc
          </button>
        </div>
      </div>

      <!-- Card Độ thanh thải creatinin -->
      <div class="pk-crcl-card">
        <div>
          <div class="pk-crcl-label">Độ thanh thải creatinin</div>
          <div class="pk-crcl-value-row">
            <span class="pk-crcl-number" id="pk-crcl-display">${escapeHtml(crclFormatted)}</span>
            <span class="pk-crcl-unit">mL/phút</span>
          </div>
        </div>
        <span class="pk-crcl-tag">CrCl</span>
      </div>

      <!-- Khu vực Cảnh báo -->
      <div id="pk-step3-warnings-mount">
        ${renderStep3WarningsSectionHtml()}
      </div>
    `;

    footerEl.innerHTML = `
      <button type="button" class="btn btn-secondary" id="pk-step3-prev">← Bước trước</button>
      <button type="button" class="btn btn-primary btn-lg" id="pk-step3-finish">
        ${ICONS.check}
        <span>Xác nhận & Lưu đơn</span>
      </button>
    `;

    bindSharedSessionHeaderEvents(root);
    bindStep3WarningButtons(root, footerEl);

    const refreshWarningsMountOnly = () => {
      const mount = document.getElementById('pk-step3-warnings-mount');
      if (mount) {
        mount.innerHTML = renderStep3WarningsSectionHtml();
        bindStep3WarningButtons(root, footerEl);
      }
    };

    root.querySelectorAll('.pk-rx-brand').forEach((inp) => {
      inp.addEventListener('input', () => {
        const item = state.session.rxItems.find((x) => x.uid === Number(inp.dataset.uid));
        if (item) {
          item.brandName = inp.value;
          refreshWarningsMountOnly();
        }
      });
    });

    root.querySelectorAll('.pk-rx-ingredient').forEach((inp) => {
      inp.addEventListener('input', () => {
        const item = state.session.rxItems.find((x) => x.uid === Number(inp.dataset.uid));
        if (item) {
          item.activeIngredient = inp.value;
          refreshWarningsMountOnly();
        }
      });
    });

    root.querySelectorAll('.pk-rx-daily').forEach((inp) => {
      inp.addEventListener('input', () => {
        const uid = Number(inp.dataset.uid);
        const item = state.session.rxItems.find((x) => x.uid === uid);
        if (item) {
          item.dailyDoseMg = Number(inp.value) || 0;
          const box = document.getElementById(`pk-each-dose-${uid}`);
          if (box) box.textContent = computeEachDoseDisplay(item.dailyDoseMg, item.timesPerDay);
          refreshWarningsMountOnly();
        }
      });
    });

    root.querySelectorAll('.pk-rx-times').forEach((inp) => {
      inp.addEventListener('input', () => {
        const uid = Number(inp.dataset.uid);
        const item = state.session.rxItems.find((x) => x.uid === uid);
        if (item) {
          item.timesPerDay = Math.max(1, Number(inp.value) || 1);
          const box = document.getElementById(`pk-each-dose-${uid}`);
          if (box) box.textContent = computeEachDoseDisplay(item.dailyDoseMg, item.timesPerDay);
          refreshWarningsMountOnly();
        }
      });
    });

    root.querySelectorAll('.pk-rx-remove-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = Number(btn.dataset.uid);
        state.session.rxItems = state.session.rxItems.filter((x) => x.uid !== uid);
        renderSessionStep3(root, footerEl);
      });
    });

    document.getElementById('pk-btn-add-rx-row').addEventListener('click', () => {
      state.session.rxItems.push({
        uid: nextUid(),
        brandName: '',
        activeIngredient: '',
        dailyDoseMg: 500,
        timesPerDay: 2
      });
      renderSessionStep3(root, footerEl);
    });

    document.getElementById('pk-step3-prev').addEventListener('click', () => {
      navigateTo('session-step-2');
    });

    document.getElementById('pk-step3-finish').addEventListener('click', () => {
      if (state.session.rxItems.length === 0) {
        showToast('Vui lòng thêm ít nhất 1 thuốc vào đơn trước khi xác nhận.', 'warning');
        return;
      }
      state.session.prescriptionConfirmed = true;
      const p = state.session.patientId ? getPatientById(state.session.patientId) : null;
      const summaryStr = state.session.rxItems
        .map(
          (r) =>
            `${r.brandName || r.activeIngredient || 'Thuốc'} (${r.dailyDoseMg} mg/ngày chia ${r.timesPerDay} lần)`
        )
        .join(', ');

      DATA.prescriptions.unshift({
        id: `DT-000${DATA.prescriptions.length + 1}`,
        patientId: p ? p.id : 'BN-MOI',
        patientName: p ? p.name : `Bệnh nhân phiên mới (${state.session.demographics.age}t)`,
        date: '23/12/2026',
        dateGroup: 'today',
        doctorSession: `${DATA.doctor.name} · CrCl ${crclFormatted}`,
        status: 'Đã xác nhận',
        shieldStatus: 'Đã rà soát',
        itemsSummary: summaryStr
      });

      renderSessionStep3(root, footerEl);
      showToast('Đã xác nhận và lưu đơn thuốc vào danh mục Quản lý Đơn thuốc!', 'success');
    });
  }

  // Modal Giải trình Ghi đè cảnh báo (Xem & xử lý -> Ký số & Ghi vào Audit Log)
  function openOverrideJustificationModal({ warningObj, root, footerEl }) {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.classList.remove('hidden');

    const existingReason = state.session.resolvedAlerts[warningObj.id] || '';
    const isTier3 = warningObj.badgeCls === 'badge-red';

    modalRoot.innerHTML = `
      <div class="backdrop-overlay" id="override-modal-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="override-modal-title">
          <div class="modal-header">
            <div>
              <h3 class="modal-title" id="override-modal-title">Xem & xử lý cảnh báo (${escapeHtml(warningObj.id)})</h3>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">
                ${escapeHtml(warningObj.levelLabel)} · ${escapeHtml(warningObj.title)}
              </div>
            </div>
            <button type="button" class="btn-ghost" id="close-override-x">${ICONS.x}</button>
          </div>

          <div class="modal-body">
            <div style="padding:10px 12px;border-radius:9px;background:#FFFBEB;border:1px solid #FCD34D;color:#92400E;font-size:12.5px;margin-bottom:14px;line-height:1.5;">
              <strong>Nội dung cảnh báo:</strong> ${escapeHtml(warningObj.body)}
            </div>

            <div class="form-group">
              <label class="form-label" for="override-preset-select">Chọn lý do chuyên môn chuẩn hóa</label>
              <select id="override-preset-select" class="select-control">
                ${DATA.overrideReasonPresets
                  .map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`)
                  .join('')}
                <option value="custom">-- Nhập giải trình chi tiết khác --</option>
              </select>
            </div>

            <div class="form-group" style="margin-bottom:0;">
              <label class="form-label" for="override-custom-text">Chi tiết giải trình chuyên môn (lưu bất biến vào Audit Log)</label>
              <textarea
                id="override-custom-text"
                class="textarea-control"
                rows="3"
                placeholder="Ghi rõ lý do chuyên môn và kế hoạch theo dõi (ví dụ: theo dõi INR sau 3–5 ngày)..."
              >${escapeHtml(existingReason || DATA.overrideReasonPresets[0])}</textarea>
            </div>

            <div class="digital-sign-box">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                <span style="font-size:12.5px;font-weight:800;color:var(--primary);display:flex;align-items:center;gap:6px;">
                  ${ICONS.keySign}
                  <span>Xác thực chữ ký số bác sĩ</span>
                </span>
                <span class="code-pill">${escapeHtml(DATA.doctor.digitalCertSerial)}</span>
              </div>
              <label style="display:flex;align-items:flex-start;gap:9px;cursor:pointer;font-size:12.5px;color:var(--text-primary);font-weight:600;">
                <input type="checkbox" id="digital-sign-confirm-cb" checked style="width:16px;height:16px;margin-top:2px;accent-color:var(--primary);" />
                <span>
                  Tôi, <strong>${escapeHtml(DATA.doctor.name)}</strong> (${escapeHtml(DATA.doctor.licenseCode)}), ký số xác nhận chịu trách nhiệm chuyên môn với phương án xử lý cảnh báo <strong>${escapeHtml(warningObj.id)}</strong>.
                </span>
              </label>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="btn-override-cancel">Đóng</button>
            <button type="button" class="btn btn-primary" id="btn-override-submit">
              ${ICONS.keySign}
              <span>Xác nhận xử lý & Ghi Audit Log</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const close = () => {
      modalRoot.classList.add('hidden');
      modalRoot.innerHTML = '';
    };

    const presetSel = document.getElementById('override-preset-select');
    const customTa = document.getElementById('override-custom-text');

    presetSel.addEventListener('change', () => {
      if (presetSel.value !== 'custom') {
        customTa.value = presetSel.value;
      } else {
        customTa.value = '';
        customTa.focus();
      }
    });

    document.getElementById('close-override-x').addEventListener('click', close);
    document.getElementById('btn-override-cancel').addEventListener('click', close);
    document.getElementById('override-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'override-modal-backdrop') close();
    });

    document.getElementById('btn-override-submit').addEventListener('click', () => {
      const reasonText = customTa.value.trim();
      const signed = document.getElementById('digital-sign-confirm-cb').checked;

      if (reasonText.length < 6) {
        showToast('Vui lòng nhập đầy đủ lý do giải trình chuyên môn.', 'warning');
        return;
      }
      if (!signed) {
        showToast('Bắt buộc tích xác thực chữ ký số bác sĩ trước khi lưu.', 'danger');
        return;
      }

      state.session.resolvedAlerts[warningObj.id] = reasonText;

      const logEntry = appendImmutableAuditLog({
        alertLevel: isTier3 ? 'Cấp 3 · Nghiêm trọng' : 'Cấp 2 · Trung bình',
        levelBadge: isTier3 ? 'badge-red' : 'badge-yellow',
        alertType: `${warningObj.title} (${warningObj.id})`,
        action: 'Ghi đè có giải trình',
        actionBadge: 'badge-yellow',
        reason: reasonText
      });

      close();
      renderSessionStep3(root, footerEl);
      showToast(
        `Đã xử lý ${warningObj.id} và ghi bản ghi bất biến ${logEntry.id} (${logEntry.hash}) vào Nhật ký kiểm toán.`,
        'success'
      );
    });
  }

  // =========================================================================
  // MÀN HÌNH 7 & 8: BỆNH NHÂN (#patients) & HỒ SƠ CHI TIẾT (#patient-detail)
  // =========================================================================
  function getFilteredPatients() {
    const f = state.patientsFilter;
    const q = f.query.trim().toLowerCase();

    return DATA.patients.filter((p) => {
      if (q) {
        const m =
          p.name.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q) ||
          p.phone.toLowerCase().includes(q);
        if (!m) return false;
      }
      if (f.gender !== 'all' && p.gender !== f.gender) return false;
      if (f.ageGroup === 'under30' && p.age >= 30) return false;
      if (f.ageGroup === '30to50' && (p.age < 30 || p.age > 50)) return false;
      if (f.ageGroup === 'over50' && p.age <= 50) return false;
      if (f.allergy === 'yes' && !p.hasAllergy) return false;
      if (f.allergy === 'no' && p.hasAllergy) return false;
      return true;
    });
  }

  function renderPatients(root) {
    const f = state.patientsFilter;
    const filtered = getFilteredPatients();

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">Bệnh nhân</div>
          <h1 class="page-title">Quản lý hồ sơ bệnh nhân</h1>
          <p class="page-subtitle">Đồng bộ tiền sử dị ứng, chức năng thận eGFR và lịch sử bệnh án Bộ Y tế</p>
        </div>
        <button type="button" class="btn btn-primary" id="patients-new-session-btn">
          ${ICONS.plus}
          <span>Phiên khám mới</span>
        </button>
      </div>

      <div class="card">
        <div class="filter-bar">
          <div class="search-input-wrap">
            <span class="search-icon">${ICONS.search}</span>
            <input
              type="text"
              id="patient-search-input"
              class="input-control"
              value="${escapeHtml(f.query)}"
              placeholder="Tìm theo họ tên, mã bệnh nhân (BN-001) hoặc số điện thoại..."
            />
          </div>

          <select id="patient-filter-gender" class="select-control filter-select">
            <option value="all" ${f.gender === 'all' ? 'selected' : ''}>Giới tính: Tất cả</option>
            <option value="Nam" ${f.gender === 'Nam' ? 'selected' : ''}>Nam</option>
            <option value="Nữ" ${f.gender === 'Nữ' ? 'selected' : ''}>Nữ</option>
          </select>

          <select id="patient-filter-age" class="select-control filter-select">
            <option value="all" ${f.ageGroup === 'all' ? 'selected' : ''}>Độ tuổi: Tất cả</option>
            <option value="under30" ${f.ageGroup === 'under30' ? 'selected' : ''}>Dưới 30 tuổi</option>
            <option value="30to50" ${f.ageGroup === '30to50' ? 'selected' : ''}>30 – 50 tuổi</option>
            <option value="over50" ${f.ageGroup === 'over50' ? 'selected' : ''}>Trên 50 tuổi</option>
          </select>

          <select id="patient-filter-allergy" class="select-control filter-select">
            <option value="all" ${f.allergy === 'all' ? 'selected' : ''}>Dị ứng: Tất cả</option>
            <option value="yes" ${f.allergy === 'yes' ? 'selected' : ''}>Có dị ứng</option>
            <option value="no" ${f.allergy === 'no' ? 'selected' : ''}>Không ghi nhận</option>
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã BN</th>
                <th>Họ và tên</th>
                <th>Tuổi / Giới tính</th>
                <th>Thể trạng · eGFR</th>
                <th>Dị ứng thuốc</th>
                <th>Khám gần nhất</th>
                <th style="text-align:right;">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              ${
                filtered.length === 0
                  ? `<tr><td colspan="7" style="text-align:center;padding:34px;color:var(--text-secondary);">Không tìm thấy bệnh nhân phù hợp.</td></tr>`
                  : filtered
                      .map(
                        (p) => `
                      <tr class="clickable-row btn-open-patient-row" data-patient-id="${escapeHtml(p.id)}">
                        <td><span class="code-pill">${escapeHtml(p.id)}</span></td>
                        <td>
                          <div style="display:flex;align-items:center;gap:10px;">
                            <span class="avatar-circle" style="width:30px;height:30px;font-size:11.5px;">${escapeHtml(p.initials)}</span>
                            <div>
                              <div style="font-weight:700;">${escapeHtml(p.name)}</div>
                              <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(p.phone)}</div>
                            </div>
                          </div>
                        </td>
                        <td>${p.age} tuổi · ${escapeHtml(p.gender)}</td>
                        <td style="color:var(--text-secondary);">
                          ${escapeHtml(p.weight)} · <strong style="color:${p.egfrNum < 60 ? 'var(--badge-yellow-text)' : 'var(--primary)'};">eGFR ${p.egfrNum}</strong>
                        </td>
                        <td>
                          ${
                            p.hasAllergy
                              ? `${renderBadge('Có dị ứng')} <span style="font-size:12px;color:var(--badge-red-text);font-weight:700;margin-left:4px;">${escapeHtml(p.allergySummary)}</span>`
                              : '<span style="font-size:12.5px;color:var(--text-muted);">Không ghi nhận</span>'
                          }
                        </td>
                        <td style="color:var(--text-secondary);">${escapeHtml(p.lastVisit)}</td>
                        <td style="text-align:right;">
                          <button type="button" class="btn btn-secondary btn-sm btn-open-profile" data-patient-id="${escapeHtml(p.id)}">
                            Mở hồ sơ
                          </button>
                        </td>
                      </tr>
                    `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>

        <div class="pagination-bar">
          <div style="font-size:12.5px;color:var(--text-secondary);">
            Hiển thị <strong>${filtered.length}</strong> trên tổng số <strong>${DATA.patients.length}</strong> bệnh nhân nội bộ
          </div>
          <div class="page-buttons">
            <button type="button" class="page-btn ${f.page === 1 ? 'active' : ''}" data-page="1">1</button>
            <button type="button" class="page-btn ${f.page === 2 ? 'active' : ''}" data-page="2">2</button>
            <button type="button" class="page-btn ${f.page === 3 ? 'active' : ''}" data-page="3">3</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('patients-new-session-btn').addEventListener('click', () => navigateTo('queue'));

    const searchInput = document.getElementById('patient-search-input');
    searchInput.addEventListener('input', () => {
      state.patientsFilter.query = searchInput.value;
      renderPatients(root);
      const el = document.getElementById('patient-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    document.getElementById('patient-filter-gender').addEventListener('change', (e) => {
      state.patientsFilter.gender = e.target.value;
      renderPatients(root);
    });
    document.getElementById('patient-filter-age').addEventListener('change', (e) => {
      state.patientsFilter.ageGroup = e.target.value;
      renderPatients(root);
    });
    document.getElementById('patient-filter-allergy').addEventListener('change', (e) => {
      state.patientsFilter.allergy = e.target.value;
      renderPatients(root);
    });

    root.querySelectorAll('.page-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.patientsFilter.page = Number(btn.dataset.page);
        renderPatients(root);
      });
    });

    const openProfile = (pid) => {
      state.selectedPatientId = pid;
      state.patientDetailTab = 'overview';
      navigateTo('patient-detail');
    };

    root.querySelectorAll('.btn-open-profile').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProfile(btn.dataset.patientId);
      });
    });

    root.querySelectorAll('.btn-open-patient-row').forEach((row) => {
      row.addEventListener('click', () => openProfile(row.dataset.patientId));
    });
  }

  function renderPatientDetail(root) {
    const p = getPatientById(state.selectedPatientId);
    const tab = state.patientDetailTab;

    let tabHtml = '';
    if (tab === 'overview') {
      tabHtml = `
        <div class="highlight-cards-3">
          <div class="highlight-card ${p.hasAllergy ? 'allergy-alert' : ''}">
            <div class="highlight-card-label">Dị ứng đã ghi nhận</div>
            <div class="highlight-card-value">${escapeHtml(p.hasAllergy ? p.allergySummary : 'Không ghi nhận')}</div>
            <div class="highlight-card-sub">${escapeHtml(p.allergyDetail)}</div>
          </div>

          <div class="highlight-card">
            <div class="highlight-card-label">Lần khám gần nhất</div>
            <div class="highlight-card-value">${escapeHtml(p.lastVisit)}</div>
            <div class="highlight-card-sub">${escapeHtml(p.lastVisitSummary.templateUsed)} · ${escapeHtml(p.lastVisitSummary.doctor)}</div>
          </div>

          <div class="highlight-card">
            <div class="highlight-card-label">Thuốc đang dùng & Chức năng thận</div>
            <div class="highlight-card-value">${escapeHtml(p.currentMedsStatus)}</div>
            <div class="highlight-card-sub">Độ lọc cầu thận gần nhất: <strong>eGFR ${escapeHtml(p.egfr)}</strong></div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Tóm tắt lần khám gần nhất (${escapeHtml(p.lastVisitSummary.templateUsed)})</div>
              <div class="card-subtitle">Ngày khám ${escapeHtml(p.lastVisitSummary.date)} · ${escapeHtml(p.lastVisitSummary.department)}</div>
            </div>
            <span class="badge badge-green">Đã ký số lưu trữ</span>
          </div>
          <div class="card-body">
            <div class="info-grid-2">
              <div class="info-field">
                <div class="info-field-label">Chẩn đoán xác định (ICD-10)</div>
                <div class="info-field-value">${escapeHtml(p.lastVisitSummary.diagnosis)}</div>
              </div>
              <div class="info-field">
                <div class="info-field-label">Sinh hiệu & Xét nghiệm</div>
                <div class="info-field-value">${escapeHtml(p.lastVisitSummary.vitals)}</div>
              </div>
            </div>
            <div class="info-field">
              <div class="info-field-label">Nội dung xử trí lâm sàng</div>
              <div style="font-size:13.5px;line-height:1.65;margin-top:4px;">${escapeHtml(p.lastVisitSummary.summary)}</div>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'history') {
      tabHtml = `
        <div class="card">
          <div class="card-header">
            <div class="card-title">Tiền sử bệnh lý & Cảnh báo dị ứng</div>
            ${p.hasAllergy ? renderBadge('Có dị ứng') : renderBadge('An toàn')}
          </div>
          <div class="card-body">
            <div class="info-field" style="margin-bottom:14px;${p.hasAllergy ? 'background:var(--danger-surface);border-color:var(--danger-border);' : ''}">
              <div class="info-field-label">Tiền sử dị ứng thuốc</div>
              <div class="info-field-value" style="${p.hasAllergy ? 'color:var(--badge-red-text);' : ''}">${escapeHtml(p.allergyDetail)}</div>
            </div>
            <div style="font-weight:700;margin-bottom:8px;">Tiền sử bản thân</div>
            <ul style="padding-left:20px;line-height:1.8;">
              ${p.medicalHistory.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    } else if (tab === 'meds') {
      tabHtml = `
        <div class="card">
          <div class="card-header">
            <div class="card-title">Thuốc đang sử dụng ngoài viện</div>
            ${p.currentMedsStatus === 'Chưa xác minh' ? renderBadge('Chưa xác minh') : renderBadge('Đã xác nhận')}
          </div>
          <div class="card-body">
            ${
              p.currentMedsList.length === 0
                ? '<div style="color:var(--text-secondary);">Không có thuốc dùng dài ngày.</div>'
                : p.currentMedsList
                    .map(
                      (m) => `
                    <div class="info-field" style="margin-bottom:10px;">
                      <div style="font-weight:700;">${escapeHtml(m.name)} — <span style="color:var(--primary);">${escapeHtml(m.dose)}</span></div>
                      <div style="font-size:12.5px;color:var(--text-secondary);margin-top:3px;">${escapeHtml(m.note)}</div>
                    </div>
                  `
                    )
                    .join('')
            }
          </div>
        </div>
      `;
    } else {
      tabHtml = `
        <div class="card">
          <div class="card-header">
            <div class="card-title">Lịch sử khám chữa bệnh theo Mẫu Bộ Y tế</div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Ngày khám</th>
                  <th>Mã phiên</th>
                  <th>Mẫu bệnh án</th>
                  <th>Chẩn đoán ICD-10</th>
                  <th>Bác sĩ</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                ${p.visitHistory
                  .map(
                    (v) => `
                  <tr>
                    <td>${escapeHtml(v.date)}</td>
                    <td><span class="code-pill">${escapeHtml(v.code)}</span></td>
                    <td><span class="specialty-pill">${escapeHtml(v.template)}</span></td>
                    <td style="font-weight:600;">${escapeHtml(v.diagnosis)}</td>
                    <td>${escapeHtml(v.doctor)}</td>
                    <td>${renderBadge(v.status)}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">
            <span class="bc-link" id="bc-back-patients">Bệnh nhân</span>
            <span>/</span>
            <span>${escapeHtml(p.name)} (${escapeHtml(p.id)})</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-top:8px;">
            <div class="avatar-circle avatar-lg">${escapeHtml(p.initials)}</div>
            <div>
              <h1 class="page-title" style="display:flex;align-items:center;gap:10px;">
                <span>${escapeHtml(p.name)}</span>
                <span class="code-pill">${escapeHtml(p.id)}</span>
              </h1>
              <p class="page-subtitle">
                ${p.age} tuổi (${escapeHtml(p.dob)}) · ${escapeHtml(p.gender)} · ${escapeHtml(p.weight)}, ${escapeHtml(p.height)} · eGFR ${escapeHtml(p.egfr)} · Nhóm máu ${escapeHtml(p.bloodType)}
              </p>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-secondary" id="btn-detail-back-list">← Danh sách</button>
          <button type="button" class="btn btn-primary" id="btn-detail-start-session">
            ${ICONS.plus}
            <span>Bắt đầu phiên khám</span>
          </button>
        </div>
      </div>

      <div class="tabs-nav">
        <button type="button" class="tab-btn ${tab === 'overview' ? 'active' : ''}" data-ptab="overview">Tổng quan</button>
        <button type="button" class="tab-btn ${tab === 'history' ? 'active' : ''}" data-ptab="history">
          <span>Tiền sử & dị ứng</span>
          ${p.hasAllergy ? '<span class="tab-dot"></span>' : '<span>•</span>'}
        </button>
        <button type="button" class="tab-btn ${tab === 'meds' ? 'active' : ''}" data-ptab="meds">Thuốc đang dùng</button>
        <button type="button" class="tab-btn ${tab === 'visits' ? 'active' : ''}" data-ptab="visits">Lịch sử khám</button>
      </div>

      ${tabHtml}
    `;

    document.getElementById('bc-back-patients').addEventListener('click', () => navigateTo('patients'));
    document.getElementById('btn-detail-back-list').addEventListener('click', () => navigateTo('patients'));
    document.getElementById('btn-detail-start-session').addEventListener('click', () => {
      loadPatientIntoSession(p.id, { ticketLabel: p.id === 'BN-001' ? 'Ngoại tuyến' : p.ticketMode });
      navigateTo('session-step-1');
    });

    root.querySelectorAll('[data-ptab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.patientDetailTab = btn.dataset.ptab;
        renderPatientDetail(root);
      });
    });
  }

  // =========================================================================
  // MÀN HÌNH 9: QUẢN LÝ BỆNH ÁN BỘ Y TẾ & SLIDE-OVER CHI TIẾT (#records)
  // =========================================================================
  function renderRecords(root) {
    const f = state.recordsFilter;
    const q = f.query.trim().toLowerCase();

    const list = DATA.medicalRecords.filter((r) => {
      if (q) {
        const m =
          r.id.toLowerCase().includes(q) ||
          r.patientName.toLowerCase().includes(q) ||
          r.diagnosis.toLowerCase().includes(q) ||
          r.specialty.toLowerCase().includes(q);
        if (!m) return false;
      }
      if (f.specialty !== 'all' && r.specialty !== f.specialty) return false;
      if (f.status !== 'all' && r.status !== f.status) return false;
      return true;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">Bệnh án</div>
          <h1 class="page-title">Quản lý bệnh án chuẩn Bộ Y tế</h1>
          <p class="page-subtitle">Lưu trữ theo hệ thống 29 Mẫu bệnh án chuyên khoa Bộ Y tế · Nhấn vào dòng bất kỳ để mở chi tiết</p>
        </div>
      </div>

      <div class="card">
        <div class="filter-bar">
          <div class="search-input-wrap">
            <span class="search-icon">${ICONS.search}</span>
            <input
              type="text"
              id="records-search-input"
              class="input-control"
              value="${escapeHtml(f.query)}"
              placeholder="Tìm mã bệnh án (BA-0008), tên bệnh nhân, mã ICD-10 hoặc chuyên khoa..."
            />
          </div>

          <select id="records-filter-specialty" class="select-control filter-select">
            <option value="all" ${f.specialty === 'all' ? 'selected' : ''}>Mẫu chuyên khoa: Tất cả</option>
            <option value="Tai Mũi Họng" ${f.specialty === 'Tai Mũi Họng' ? 'selected' : ''}>Mẫu 05/BV · Tai Mũi Họng</option>
            <option value="Nội khoa" ${f.specialty === 'Nội khoa' ? 'selected' : ''}>Mẫu 01/BV · Nội khoa</option>
            <option value="Nhi khoa" ${f.specialty === 'Nhi khoa' ? 'selected' : ''}>Mẫu 02/BV · Nhi khoa</option>
            <option value="Ngoại khoa" ${f.specialty === 'Ngoại khoa' ? 'selected' : ''}>Mẫu 10/BV · Ngoại khoa</option>
          </select>

          <select id="records-filter-status" class="select-control filter-select">
            <option value="all" ${f.status === 'all' ? 'selected' : ''}>Trạng thái: Tất cả</option>
            <option value="Đã duyệt" ${f.status === 'Đã duyệt' ? 'selected' : ''}>Đã duyệt</option>
            <option value="Cần duyệt" ${f.status === 'Cần duyệt' ? 'selected' : ''}>Cần duyệt</option>
            <option value="Nháp" ${f.status === 'Nháp' ? 'selected' : ''}>Nháp</option>
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã bệnh án</th>
                <th>Bệnh nhân</th>
                <th>Mẫu chuyên khoa</th>
                <th>Chẩn đoán (ICD-10)</th>
                <th>Ngày khám</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              ${
                list.length === 0
                  ? `<tr><td colspan="6" style="text-align:center;padding:34px;color:var(--text-secondary);">Không có bệnh án phù hợp bộ lọc.</td></tr>`
                  : list
                      .map(
                        (r) => `
                      <tr class="clickable-row record-table-row" data-record-id="${escapeHtml(r.id)}">
                        <td><span class="code-pill">${escapeHtml(r.id)}</span></td>
                        <td>
                          <div style="font-weight:700;">${escapeHtml(r.patientName)}</div>
                          <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(r.patientId)}</div>
                        </td>
                        <td><span class="specialty-pill">${escapeHtml(r.templateCode)} · ${escapeHtml(r.specialty)}</span></td>
                        <td style="font-weight:600;">${escapeHtml(r.diagnosis)}</td>
                        <td style="color:var(--text-secondary);">${escapeHtml(r.date)}</td>
                        <td>${renderBadge(r.status)}</td>
                      </tr>
                    `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    const sInput = document.getElementById('records-search-input');
    sInput.addEventListener('input', () => {
      state.recordsFilter.query = sInput.value;
      renderRecords(root);
      const el = document.getElementById('records-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    document.getElementById('records-filter-specialty').addEventListener('change', (e) => {
      state.recordsFilter.specialty = e.target.value;
      renderRecords(root);
    });
    document.getElementById('records-filter-status').addEventListener('change', (e) => {
      state.recordsFilter.status = e.target.value;
      renderRecords(root);
    });

    root.querySelectorAll('.record-table-row').forEach((row) => {
      row.addEventListener('click', () => {
        state.drawerRecordId = row.dataset.recordId;
        state.drawerEditing = false;
        openMohRecordSlideOver();
      });
    });
  }

  function openMohRecordSlideOver() {
    const rec = DATA.medicalRecords.find((r) => r.id === state.drawerRecordId);
    if (!rec) return;
    const p = getPatientById(rec.patientId);
    const drawerRoot = document.getElementById('drawer-root');
    drawerRoot.classList.remove('hidden');

    const mohMeta = [
      { key: 'lyDoKham', title: 'I. Lý do vào viện / Khám bệnh' },
      { key: 'quaTrinhBenhLy', title: 'II. Quá trình bệnh lý' },
      { key: 'tienSu', title: 'III. Tiền sử bệnh (Bản thân & Dị ứng)' },
      { key: 'khamLamSang', title: 'IV. Khám lâm sàng (Toàn thân & Bộ phận)' },
      { key: 'chanDoanDieuTri', title: 'V. Chẩn đoán ICD-10 & Hướng điều trị' }
    ];

    drawerRoot.innerHTML = `
      <div class="drawer-overlay" id="record-drawer-backdrop">
        <aside class="drawer-panel" role="dialog" aria-modal="true">
          <div class="drawer-header">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h2 style="font-size:17.5px;font-weight:800;">Chi tiết bệnh án Bộ Y tế</h2>
                <span class="code-pill">${escapeHtml(rec.id)}</span>
                <span class="specialty-pill">${escapeHtml(rec.templateName)}</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:3px;">
                Ngày khám: ${escapeHtml(rec.date)} · Bác sĩ phụ trách: ${escapeHtml(rec.doctor)}
              </div>
            </div>
            <button type="button" class="btn-ghost" id="btn-close-drawer">${ICONS.x}</button>
          </div>

          <div class="drawer-body">
            <div class="info-field" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;background:var(--mint-soft);">
              <div style="display:flex;align-items:center;gap:11px;">
                <div class="avatar-circle">${escapeHtml(p.initials)}</div>
                <div>
                  <div style="font-weight:800;font-size:14.5px;">${escapeHtml(rec.patientName)} (${escapeHtml(rec.patientId)})</div>
                  <div style="font-size:12px;color:var(--text-secondary);">
                    ${p.age} tuổi · ${escapeHtml(p.gender)} · ${escapeHtml(p.weight)} · eGFR ${escapeHtml(p.egfr)}
                  </div>
                </div>
              </div>
              ${renderBadge(rec.status)}
            </div>

            <div class="moh-sections-list">
              ${mohMeta
                .map(
                  (m) => `
                <div class="moh-section-box ${m.key === 'tienSu' && p.hasAllergy ? 'allergy-tint' : ''}">
                  <div class="moh-section-header">
                    <span class="moh-section-title">${escapeHtml(m.title)}</span>
                  </div>
                  ${
                    state.drawerEditing
                      ? `<textarea class="textarea-control" id="drawer-moh-${m.key}" rows="3">${escapeHtml(rec.mohSections[m.key])}</textarea>`
                      : `<div style="font-size:13.5px;line-height:1.6;color:var(--text-primary);">${escapeHtml(rec.mohSections[m.key])}</div>`
                  }
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="drawer-footer">
            ${
              state.drawerEditing
                ? `
                  <button type="button" class="btn btn-secondary" id="btn-drawer-cancel">Hủy</button>
                  <button type="button" class="btn btn-primary" id="btn-drawer-save">
                    ${ICONS.check}
                    <span>Lưu bệnh án Bộ Y tế</span>
                  </button>
                `
                : `
                  <button type="button" class="btn btn-secondary" id="btn-drawer-edit">
                    ${ICONS.edit}
                    <span>Chỉnh sửa</span>
                  </button>
                  <button type="button" class="btn btn-primary" id="btn-drawer-pdf">
                    ${ICONS.download}
                    <span>Xuất PDF</span>
                  </button>
                `
            }
          </div>
        </aside>
      </div>
    `;

    const closeDrawer = () => {
      drawerRoot.classList.add('hidden');
      drawerRoot.innerHTML = '';
      state.drawerRecordId = null;
      state.drawerEditing = false;
    };

    document.getElementById('btn-close-drawer').addEventListener('click', closeDrawer);
    document.getElementById('record-drawer-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'record-drawer-backdrop') closeDrawer();
    });

    const editBtn = document.getElementById('btn-drawer-edit');
    if (editBtn) {
      editBtn.addEventListener('click', () => {
        state.drawerEditing = true;
        openMohRecordSlideOver();
      });
    }

    const cancelBtn = document.getElementById('btn-drawer-cancel');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        state.drawerEditing = false;
        openMohRecordSlideOver();
      });
    }

    const saveBtn = document.getElementById('btn-drawer-save');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        mohMeta.forEach((m) => {
          const el = document.getElementById(`drawer-moh-${m.key}`);
          if (el) rec.mohSections[m.key] = el.value.trim() || rec.mohSections[m.key];
        });
        rec.status = 'Đã duyệt';
        state.drawerEditing = false;
        openMohRecordSlideOver();
        if (state.currentRoute === 'records') {
          renderRecords(document.getElementById('view-root'));
        }
        showToast(`Đã lưu cập nhật ${rec.templateName} (${rec.id}).`, 'success');
      });
    }

    const pdfBtn = document.getElementById('btn-drawer-pdf');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        showToast(`Đã kết xuất biểu mẫu hành chính Bộ Y tế: ${rec.id}_${rec.templateCode.replace('/', '-')}.pdf`, 'success');
      });
    }
  }

  // =========================================================================
  // MÀN HÌNH 10A: QUẢN LÝ ĐƠN THUỐC (#prescriptions)
  // =========================================================================
  function renderPrescriptions(root) {
    const f = state.prescriptionsFilter;
    const q = f.query.trim().toLowerCase();

    const list = DATA.prescriptions.filter((rx) => {
      if (q) {
        const m =
          rx.id.toLowerCase().includes(q) ||
          rx.patientName.toLowerCase().includes(q) ||
          rx.itemsSummary.toLowerCase().includes(q);
        if (!m) return false;
      }
      if (f.status !== 'all' && rx.status !== f.status) return false;
      if (f.shield !== 'all' && rx.shieldStatus !== f.shield) return false;
      return true;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">Đơn thuốc</div>
          <h1 class="page-title">Quản lý đơn thuốc & Kết quả Lá chắn an toàn</h1>
          <p class="page-subtitle">Rà soát các đơn thuốc đi qua Deterministic Safety Engine 3 cấp độ</p>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-secondary" id="rx-goto-audit-btn">
            ${ICONS.shieldAudit}
            <span>Xem Nhật ký kiểm toán (${DATA.auditLogs.length})</span>
          </button>
          <button type="button" class="btn btn-primary" id="rx-open-step3-demo">
            ${ICONS.shieldCheck}
            <span>Kiểm thử đơn Nguyễn An</span>
          </button>
        </div>
      </div>

      <div class="card">
        <div class="filter-bar">
          <div class="search-input-wrap">
            <span class="search-icon">${ICONS.search}</span>
            <input
              type="text"
              id="rx-search-input"
              class="input-control"
              value="${escapeHtml(f.query)}"
              placeholder="Tìm mã đơn (DT-0008), tên bệnh nhân hoặc tên thuốc..."
            />
          </div>

          <select id="rx-filter-status" class="select-control filter-select">
            <option value="all" ${f.status === 'all' ? 'selected' : ''}>Trạng thái đơn: Tất cả</option>
            <option value="Đã xác nhận" ${f.status === 'Đã xác nhận' ? 'selected' : ''}>Đã xác nhận</option>
            <option value="Cần xem xét" ${f.status === 'Cần xem xét' ? 'selected' : ''}>Cần xem xét</option>
            <option value="Nháp" ${f.status === 'Nháp' ? 'selected' : ''}>Nháp</option>
          </select>

          <select id="rx-filter-shield" class="select-control filter-select">
            <option value="all" ${f.shield === 'all' ? 'selected' : ''}>Lá chắn an toàn: Tất cả</option>
            <option value="Đã rà soát" ${f.shield === 'Đã rà soát' ? 'selected' : ''}>Đã rà soát</option>
            <option value="Có cảnh báo" ${f.shield === 'Có cảnh báo' ? 'selected' : ''}>Có cảnh báo</option>
            <option value="Chưa kiểm tra" ${f.shield === 'Chưa kiểm tra' ? 'selected' : ''}>Chưa kiểm tra</option>
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Bệnh nhân & Chi tiết thuốc</th>
                <th>Ngày lập</th>
                <th>Bác sĩ / Phiên</th>
                <th>Trạng thái đơn</th>
                <th>Lá chắn an toàn</th>
              </tr>
            </thead>
            <tbody>
              ${
                list.length === 0
                  ? `<tr><td colspan="6" style="text-align:center;padding:34px;color:var(--text-secondary);">Không tìm thấy đơn thuốc phù hợp.</td></tr>`
                  : list
                      .map(
                        (rx) => `
                      <tr class="clickable-row rx-row-item" data-patient-id="${escapeHtml(rx.patientId)}">
                        <td><span class="code-pill">${escapeHtml(rx.id)}</span></td>
                        <td>
                          <div style="font-weight:700;">${escapeHtml(rx.patientName)} (${escapeHtml(rx.patientId)})</div>
                          <div style="font-size:12px;color:var(--text-secondary);">${escapeHtml(rx.itemsSummary)}</div>
                        </td>
                        <td style="color:var(--text-secondary);">${escapeHtml(rx.date)}</td>
                        <td style="color:var(--text-secondary);">${escapeHtml(rx.doctorSession)}</td>
                        <td>${renderBadge(rx.status)}</td>
                        <td>${renderBadge(rx.shieldStatus)}</td>
                      </tr>
                    `
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('rx-goto-audit-btn').addEventListener('click', () => navigateTo('audit-log'));
    document.getElementById('rx-open-step3-demo').addEventListener('click', () => {
      loadPatientIntoSession('BN-001', { prefillTranscript: true, autoCheckShield: true });
      navigateTo('session-step-3');
    });

    const rxSearch = document.getElementById('rx-search-input');
    rxSearch.addEventListener('input', () => {
      state.prescriptionsFilter.query = rxSearch.value;
      renderPrescriptions(root);
      const el = document.getElementById('rx-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    document.getElementById('rx-filter-status').addEventListener('change', (e) => {
      state.prescriptionsFilter.status = e.target.value;
      renderPrescriptions(root);
    });
    document.getElementById('rx-filter-shield').addEventListener('change', (e) => {
      state.prescriptionsFilter.shield = e.target.value;
      renderPrescriptions(root);
    });

    root.querySelectorAll('.rx-row-item').forEach((row) => {
      row.addEventListener('click', () => {
        loadPatientIntoSession(row.dataset.patientId, { prefillTranscript: true, autoCheckShield: true });
        navigateTo('session-step-3');
      });
    });
  }

  // =========================================================================
  // MÀN HÌNH 10B: NHẬT KÝ KIỂM TOÁN BẤT BIẾN — APPEND-ONLY AUDIT LOG (#audit-log)
  // =========================================================================
  function renderAuditLog(root) {
    const f = state.auditFilter;
    const q = f.query.trim().toLowerCase();

    const logs = DATA.auditLogs.filter((item) => {
      if (q) {
        const m =
          item.patient.toLowerCase().includes(q) ||
          item.alertType.toLowerCase().includes(q) ||
          item.reason.toLowerCase().includes(q) ||
          item.hash.toLowerCase().includes(q);
        if (!m) return false;
      }
      if (f.action !== 'all' && item.action !== f.action) return false;
      return true;
    });

    root.innerHTML = `
      <div class="page-header">
        <div>
          <div class="breadcrumb">Nhật ký kiểm toán (Audit Log)</div>
          <h1 class="page-title">Nhật ký kiểm toán an toàn kê đơn (Append-Only)</h1>
          <p class="page-subtitle">Sổ cái chỉ-đọc lưu trữ bất biến mọi quyết định chặn thuốc hoặc ký số ghi đè cảnh báo Cấp 2 / Cấp 3</p>
        </div>
        <button type="button" class="btn btn-soft" id="audit-test-step3-btn">
          ${ICONS.keySign}
          <span>Thực hiện Ghi đè thử nghiệm ở Bước 3 →</span>
        </button>
      </div>

      <div class="his-banner" style="margin-bottom:18px;">
        <div class="his-banner-left">
          ${ICONS.lock}
          <span>Chế độ Append-Only Ledger · Không cho phép sửa/xóa bản ghi · Chuỗi băm SHA-256 toàn vẹn</span>
        </div>
        <div class="his-banner-right">
          <span>Tổng số sự kiện đã niêm phong: <strong>${DATA.auditLogs.length}</strong></span>
        </div>
      </div>

      <div class="card">
        <div class="filter-bar">
          <div class="search-input-wrap">
            <span class="search-icon">${ICONS.search}</span>
            <input
              type="text"
              id="audit-search-input"
              class="input-control"
              value="${escapeHtml(f.query)}"
              placeholder="Tìm theo tên bệnh nhân, loại cảnh báo, lý do giải trình hoặc mã băm SHA-256..."
            />
          </div>

          <select id="audit-filter-action" class="select-control filter-select">
            <option value="all" ${f.action === 'all' ? 'selected' : ''}>Hành động: Tất cả</option>
            <option value="Đã chặn & đổi thuốc" ${f.action === 'Đã chặn & đổi thuốc' ? 'selected' : ''}>Đã chặn & đổi thuốc</option>
            <option value="Ghi đè có giải trình" ${f.action === 'Ghi đè có giải trình' ? 'selected' : ''}>Ghi đè có giải trình</option>
          </select>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Thời gian</th>
                <th>Bác sĩ ký số</th>
                <th>Bệnh nhân</th>
                <th>Loại cảnh báo</th>
                <th>Hành động</th>
                <th>Lý do chuyên môn</th>
                <th>Mã băm xác thực (Hash)</th>
              </tr>
            </thead>
            <tbody>
              ${logs
                .map(
                  (log) => `
                <tr>
                  <td style="white-space:nowrap;">
                    <div style="font-weight:700;font-size:12.5px;">${escapeHtml(log.timestamp)}</div>
                    <div style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(log.id)}</div>
                  </td>
                  <td style="font-weight:700;white-space:nowrap;">${escapeHtml(log.doctor)}</td>
                  <td style="font-weight:600;white-space:nowrap;">${escapeHtml(log.patient)}</td>
                  <td>
                    <div style="margin-bottom:3px;"><span class="badge ${log.levelBadge}">${escapeHtml(log.alertLevel)}</span></div>
                    <div style="font-size:12.5px;font-weight:600;">${escapeHtml(log.alertType)}</div>
                  </td>
                  <td><span class="badge ${log.actionBadge}">${escapeHtml(log.action)}</span></td>
                  <td style="max-width:320px;font-size:12.5px;color:var(--text-primary);line-height:1.45;">
                    ${escapeHtml(log.reason)}
                  </td>
                  <td><span class="hash-pill" title="Chữ ký băm bất biến xác thực bản ghi">${escapeHtml(log.hash)}</span></td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('audit-test-step3-btn').addEventListener('click', () => {
      loadPatientIntoSession('BN-001', { prefillTranscript: true, autoCheckShield: true });
      navigateTo('session-step-3');
    });

    const aSearch = document.getElementById('audit-search-input');
    aSearch.addEventListener('input', () => {
      state.auditFilter.query = aSearch.value;
      renderAuditLog(root);
      const el = document.getElementById('audit-search-input');
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });

    document.getElementById('audit-filter-action').addEventListener('change', (e) => {
      state.auditFilter.action = e.target.value;
      renderAuditLog(root);
    });
  }

  // =========================================================================
  // MODAL THÔNG TIN CHỨNG THƯ SỐ & ĐĂNG XUẤT
  // =========================================================================
  function openSettingsModal() {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.classList.remove('hidden');
    modalRoot.innerHTML = `
      <div class="backdrop-overlay" id="settings-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h3 class="modal-title">Hồ sơ bác sĩ & Hạ tầng Offline</h3>
            <button type="button" class="btn-ghost" id="close-settings-x">${ICONS.x}</button>
          </div>
          <div class="modal-body">
            <div class="info-field" style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
              <div class="avatar-circle avatar-lg">${escapeHtml(DATA.doctor.initials)}</div>
              <div>
                <div style="font-weight:800;font-size:15px;color:var(--text-primary);">${escapeHtml(DATA.doctor.name)}</div>
                <div style="font-size:12.5px;color:var(--text-secondary);">
                  ${escapeHtml(DATA.doctor.licenseCode)} · Chứng thư số: ${escapeHtml(DATA.doctor.digitalCertSerial)}
                </div>
              </div>
            </div>
            <div class="info-field" style="margin-bottom:10px;">
              <div class="info-field-label">Đơn vị công tác</div>
              <div class="info-field-value">${escapeHtml(DATA.doctor.facility)} — ${escapeHtml(state.selectedDepartment)} (${escapeHtml(DATA.doctor.room)})</div>
            </div>
            <div class="info-field" style="background:var(--mint-bg);border-color:#BFE0D8;">
              <div class="info-field-label">Kiến trúc bảo mật vận hành</div>
              <div class="info-field-value" style="color:var(--badge-green-text);font-size:12.5px;">
                ● Local PhoWhisper ASR · Offline BYT Guideline RAG · Deterministic Safety Engine (Zero-Data-Egress)
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="btn-close-settings">Đóng</button>
            <button type="button" class="btn btn-danger-outline" id="btn-logout">Đăng xuất ca trực</button>
          </div>
        </div>
      </div>
    `;

    const close = () => {
      modalRoot.classList.add('hidden');
      modalRoot.innerHTML = '';
    };

    document.getElementById('close-settings-x').addEventListener('click', close);
    document.getElementById('btn-close-settings').addEventListener('click', close);
    document.getElementById('settings-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'settings-backdrop') close();
    });

    document.getElementById('btn-logout').addEventListener('click', () => {
      close();
      navigateTo('login');
      showToast('Đã kết thúc phiên trực nội bộ.', 'success');
    });
  }

  // =========================================================================
  // KHỞI ĐỘNG ỨNG DỤNG SPA
  // =========================================================================
  function initApp() {
    document.querySelectorAll('[data-icon]').forEach((el) => {
      const key = el.dataset.icon;
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });

    const pwdInput = document.getElementById('login-password');
    const pwdToggleBtn = document.getElementById('toggle-password-btn');
    const pwdToggleIcon = document.getElementById('toggle-password-icon');
    pwdToggleIcon.innerHTML = ICONS.eye;

    pwdToggleBtn.addEventListener('click', () => {
      const isHidden = pwdInput.type === 'password';
      pwdInput.type = isHidden ? 'text' : 'password';
      pwdToggleIcon.innerHTML = isHidden ? ICONS.eyeOff : ICONS.eye;
    });

    document.getElementById('forgot-password-link').addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Liên hệ Quản trị mạng LAN nội bộ Bệnh viện (Ext: 108) để cấp lại mật khẩu chứng thư.', 'success');
    });

    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.isAuthenticated = true;
      navigateTo('dashboard');
      showToast(`Đã đăng nhập máy chủ LAN nội bộ · Xin chào ${DATA.doctor.name}!`, 'success');
    });

    document.getElementById('sidebar-logo-btn').addEventListener('click', () => navigateTo('dashboard'));

    // Chọn khoa phòng ở Sidebar
    const facToggle = document.getElementById('facility-toggle-btn');
    const facDropdown = document.getElementById('facility-dropdown');

    function renderFacilityDropdown() {
      facDropdown.innerHTML = DATA.departments
        .map(
          (dept) => `
        <button type="button" class="facility-option ${dept === state.selectedDepartment ? 'active' : ''}" data-dept="${escapeHtml(dept)}">
          <span>${escapeHtml(dept)}</span>
          ${dept === state.selectedDepartment ? '<span>✓</span>' : ''}
        </button>
      `
        )
        .join('');

      facDropdown.querySelectorAll('.facility-option').forEach((opt) => {
        opt.addEventListener('click', () => {
          state.selectedDepartment = opt.dataset.dept;
          document.getElementById('sidebar-dept-name').textContent = state.selectedDepartment;
          facDropdown.classList.add('hidden');
          renderApp();
          showToast(`Đã chuyển khoa làm việc sang ${state.selectedDepartment}.`, 'success');
        });
      });
    }

    facToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      renderFacilityDropdown();
      facDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
      facDropdown.classList.add('hidden');
    });

    // Menu 6 mục ở Sidebar
    document.querySelectorAll('#sidebar-nav .nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nav = btn.dataset.nav;
        if (nav === 'dashboard') navigateTo('dashboard');
        else if (nav === 'session') navigateTo('session-step-1');
        else if (nav === 'patients') navigateTo('patients');
        else if (nav === 'records') navigateTo('records');
        else if (nav === 'prescriptions') navigateTo('prescriptions');
        else if (nav === 'audit-log') navigateTo('audit-log');
      });
    });

    document.getElementById('sidebar-settings-btn').addEventListener('click', openSettingsModal);

    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace(/^#/, '');
      if (VALID_ROUTES.includes(h) && h !== state.currentRoute) {
        navigateTo(h, true);
      }
    });

    loadScenarioIntoSession('sc-penicillin-renal', false);
    updateAuditCountBadge();

    const initialHash = window.location.hash.replace(/^#/, '');
    if (VALID_ROUTES.includes(initialHash) && initialHash !== 'login') {
      navigateTo(initialHash, true);
    } else {
      navigateTo('login', true);
    }
  }

  document.addEventListener('DOMContentLoaded', initApp);
})();
