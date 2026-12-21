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
      patientId: 'BN-001',
      ticketLabel: 'Ngoại tuyến',
      status: 'Đang khám',
      selectedTemplateCode: 'Mẫu 05/BV', // Mặc định Mẫu 05/BV - Bệnh án Tai Mũi Họng
      consentGiven: true,
      isRecording: false,
      elapsedSeconds: 0,
      timerId: null,
      visibleTranscript: [],
      quickChiefComplaint: 'Ho, đau họng cấp 2 ngày',
      quickOnset: 'Cách đây 2 ngày',
      doctorNotes: 'Chưa ghi nhận sốt cao, cần khám kỹ thành sau họng và hai hốc amidan. Tuyệt đối lưu ý dị ứng Penicillin.',

      // Bước 2: Phát đoạn bằng chứng âm thanh 5 giây & Cấu trúc Bệnh án Bộ Y tế (I -> V)
      isPlayingAudio: false,
      audioPlaySec: 15,
      audioSnippetEndSec: null,
      audioSnippetLabel: '',
      audioTimerId: null,
      highlightedTranscriptId: 'TR-2',
      playingTranscriptId: null,
      recordVerified: false,
      editingSectionKey: null,
      mohRecord: {
        lyDoKham: 'Ho, đau họng từ hai ngày trước',
        quaTrinhBenhLy: 'Khởi phát cách 2 ngày, ho khan, rát họng, chưa rõ sốt.',
        tienSu: 'Dị ứng nhóm Penicillin (từ hồ sơ cũ)',
        khamLamSang: '', // Để trống mặc định — AI tuyệt đối không tự suy diễn khám thực thể
        chanDoanIcd: 'J02.9 - Viêm họng cấp'
      },

      // Bước 3: Kê đơn & Lá chắn an toàn xác định 3 cấp độ
      drugs: [
        {
          uid: 1,
          name: 'Amoxicillin',
          strength: '500 mg',
          strengthMg: 500,
          doseUnitCount: 1,
          route: 'Uống',
          freqNum: 3,
          daysNum: 5,
          quantity: '15 viên',
          instruction: 'Uống cùng hoặc ngay sau bữa ăn với nhiều nước để giảm kích ứng tiêu hóa'
        }
      ],
      shieldChecked: false,
      tier3OverrideReason: '',
      tier2OverrideReason: '',
      tier2AutoAdjusted: false,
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
    const p = getPatientById(state.session.patientId);
    const ts = getNowTimestampVN();
    const nextNum = 901 + DATA.auditLogs.length;
    const id = `AUD-${String(nextNum).padStart(4, '0')}`;
    const seed = `${id}|${ts}|${DATA.doctor.digitalCertSerial}|${p.id}|${alertType}|${action}|${reason}`;

    const entry = {
      id,
      timestamp: ts,
      doctor: DATA.doctor.name,
      patient: `${p.name} (${p.id})`,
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

  // Nạp bệnh nhân vào Phiên khám
  function loadPatientIntoSession(patientId, options = {}) {
    stopAllTimers();
    const patient = getPatientById(patientId);
    const isNguyenAn = patient.id === 'BN-001';

    state.session.patientId = patient.id;
    state.session.ticketLabel = options.ticketLabel || (isNguyenAn ? 'Ngoại tuyến' : patient.ticketMode || 'LK-013');
    state.session.status = 'Đang khám';
    state.session.consentGiven = true;
    state.session.elapsedSeconds = options.prefillTranscript ? 42 : 0;
    state.session.visibleTranscript = options.prefillTranscript ? [...DATA.liveTranscriptTemplate] : [];

    if (isNguyenAn) {
      state.session.selectedTemplateCode = 'Mẫu 05/BV';
      state.session.quickChiefComplaint = 'Ho, đau họng cấp 2 ngày';
      state.session.quickOnset = 'Cách đây 2 ngày';
      state.session.doctorNotes = 'Chưa ghi nhận sốt cao, cần khám thực thể thành sau họng và hai hốc amidan. Lưu ý tiền sử dị ứng Penicillin.';
      state.session.mohRecord = {
        lyDoKham: 'Ho, đau họng từ hai ngày trước',
        quaTrinhBenhLy: 'Khởi phát cách 2 ngày, ho khan, rát họng, chưa rõ sốt.',
        tienSu: 'Dị ứng nhóm Penicillin (từ hồ sơ cũ)',
        khamLamSang: '', // Để trống để bác sĩ tự điền — AI không tự suy diễn
        chanDoanIcd: 'J02.9 - Viêm họng cấp'
      };
      state.session.drugs = [
        {
          uid: Date.now(),
          name: 'Amoxicillin',
          strength: '500 mg',
          strengthMg: 500,
          doseUnitCount: 1,
          route: 'Uống',
          freqNum: 3,
          daysNum: 5,
          quantity: '15 viên',
          instruction: 'Uống cùng hoặc ngay sau bữa ăn với nhiều nước để giảm kích ứng tiêu hóa'
        }
      ];
    } else {
      state.session.selectedTemplateCode = patient.age < 16 ? 'Mẫu 02/BV' : 'Mẫu 01/BV';
      state.session.quickChiefComplaint = patient.lastVisitSummary?.diagnosis || 'Khám chuyên khoa theo lượt';
      state.session.quickOnset = '1–2 ngày gần đây';
      state.session.doctorNotes = `Đối chiếu chức năng thận (${patient.egfr}) và thuốc nền của bệnh nhân ${patient.name}.`;
      state.session.mohRecord = {
        lyDoKham: `Khám theo triệu chứng khởi phát mới của bệnh nhân ${patient.name}`,
        quaTrinhBenhLy: patient.lastVisitSummary?.summary || 'Diễn tiến triệu chứng 2 ngày nay, bệnh nhân tỉnh táo.',
        tienSu: patient.hasAllergy
          ? `Dị ứng thuốc: ${patient.allergySummary} (từ hồ sơ cũ)`
          : (patient.medicalHistory || []).join('; ') || 'Không ghi nhận dị ứng thuốc',
        khamLamSang: '',
        chanDoanIcd: patient.lastVisitSummary?.diagnosis || 'J02.9 - Viêm họng cấp'
      };
      state.session.drugs = [
        {
          uid: Date.now(),
          name: 'Amoxicillin',
          strength: '500 mg',
          strengthMg: 500,
          doseUnitCount: 1,
          route: 'Uống',
          freqNum: 3,
          daysNum: 5,
          quantity: '15 viên',
          instruction: 'Uống cùng hoặc ngay sau bữa ăn để giảm kích ứng tiêu hóa'
        }
      ];
    }

    state.session.recordVerified = false;
    state.session.editingSectionKey = null;
    state.session.shieldChecked = Boolean(options.autoCheckShield);
    state.session.tier3OverrideReason = '';
    state.session.tier2OverrideReason = '';
    state.session.tier2AutoAdjusted = false;
    state.session.prescriptionConfirmed = false;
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
  // THANH THÔNG TIN BỆNH NHÂN (CÓ eGFR) & STEPPER 3 BƯỚC
  // =========================================================================
  function renderSharedSessionHeader(activeStepNum) {
    const p = getPatientById(state.session.patientId);
    const tpl = getTemplateByCode(state.session.selectedTemplateCode);

    const steps = [
      { num: 1, title: '1. Ghi nhận hội thoại', route: 'session-step-1' },
      { num: 2, title: '2. Xác minh mẫu bệnh án Bộ Y tế', route: 'session-step-2' },
      { num: 3, title: '3. Kê đơn & Lá chắn an toàn', route: 'session-step-3' }
    ];

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div class="breadcrumb" style="margin-bottom:0;">
          <span class="bc-link" data-goto-route="queue">← Tiếp nhận lượt khám</span>
          <span>/</span>
          <span>Phiên khám · ${escapeHtml(tpl.name)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${
            p.id !== 'BN-001'
              ? `<button type="button" class="btn btn-soft btn-sm" id="btn-switch-na">Chuyển về Nguyễn An (BN-001 · eGFR 92)</button>`
              : `<button type="button" class="btn btn-ghost btn-sm" id="btn-switch-renal-demo" title="Thử kịch bản bệnh nhân suy giảm chức năng thận">Thử BN suy thận (Đỗ Hải Yến · eGFR 44)</button>`
          }
        </div>
      </div>

      <!-- Thanh thông tin bệnh nhân cố định -->
      <div class="patient-context-bar">
        <div class="pcb-identity">
          <div class="avatar-circle avatar-lg">${escapeHtml(p.initials)}</div>
          <div>
            <div class="pcb-name-row">
              <span class="pcb-name">${escapeHtml(p.name)}</span>
              <span class="code-pill">${escapeHtml(p.id)}</span>
              ${p.hasAllergy ? `<span class="badge badge-red">Dị ứng: ${escapeHtml(p.allergySummary)}</span>` : ''}
            </div>
            <div class="pcb-sub">${p.age} tuổi · ${escapeHtml(p.gender)} · Biểu mẫu: ${escapeHtml(tpl.code)} (${escapeHtml(tpl.shortSpecialty)})</div>
          </div>
        </div>

        <div class="pcb-metrics">
          <div class="pcb-metric">
            <span class="pcb-metric-label">Cân nặng</span>
            <span class="pcb-metric-val">${escapeHtml(p.weight)}</span>
          </div>
          <div class="pcb-metric">
            <span class="pcb-metric-label">Chiều cao</span>
            <span class="pcb-metric-val">${escapeHtml(p.height)}</span>
          </div>
          <div class="pcb-metric">
            <span class="pcb-metric-label">Chức năng thận (eGFR)</span>
            <span class="pcb-metric-val" style="color:${p.egfrNum < 60 ? 'var(--badge-yellow-text)' : 'var(--primary)'};">
              ${escapeHtml(p.egfr)}
            </span>
          </div>
          <div class="pcb-metric">
            <span class="pcb-metric-label">Chế độ phiên</span>
            <span class="pcb-metric-val">${escapeHtml(state.session.ticketLabel)}</span>
          </div>
          <div class="pcb-metric">
            <span class="pcb-metric-label">Trạng thái</span>
            <div>${renderBadge(state.session.status)}</div>
          </div>
        </div>
      </div>

      <!-- Stepper 3 bước -->
      <div class="session-stepper">
        ${steps
          .map((st) => {
            const cls = st.num === activeStepNum ? 'active' : st.num < activeStepNum ? 'completed' : '';
            const numLabel = st.num < activeStepNum ? '✓' : st.num;
            return `
              <button type="button" class="step-tab ${cls}" data-step-route="${st.route}">
                <span class="step-num">${numLabel}</span>
                <span class="step-label">${escapeHtml(st.title)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function bindSharedSessionHeaderEvents(root) {
    root.querySelectorAll('[data-goto-route]').forEach((el) => {
      el.addEventListener('click', () => navigateTo(el.dataset.gotoRoute));
    });

    root.querySelectorAll('[data-step-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.stepRoute;
        if (target !== 'session-step-1' && state.session.visibleTranscript.length === 0) {
          state.session.visibleTranscript = [...DATA.liveTranscriptTemplate];
          state.session.elapsedSeconds = 42;
        }
        navigateTo(target);
      });
    });

    const swNa = document.getElementById('btn-switch-na');
    if (swNa) {
      swNa.addEventListener('click', () => {
        loadPatientIntoSession('BN-001', {
          ticketLabel: 'Ngoại tuyến',
          prefillTranscript: state.currentRoute !== 'session-step-1',
          autoCheckShield: state.currentRoute === 'session-step-3'
        });
        renderApp();
        showToast('Đã chuyển về bệnh nhân mặc định Nguyễn An (BN-001 · eGFR 92 mL/phút).', 'success');
      });
    }

    const swRenal = document.getElementById('btn-switch-renal-demo');
    if (swRenal) {
      swRenal.addEventListener('click', () => {
        loadPatientIntoSession('BN-036', {
          ticketLabel: 'Ngoại tuyến',
          prefillTranscript: state.currentRoute !== 'session-step-1',
          autoCheckShield: state.currentRoute === 'session-step-3'
        });
        renderApp();
        showToast('Đã nạp hồ sơ Đỗ Hải Yến (eGFR 44 mL/phút) để kiểm thử hiệu chỉnh liều thận.', 'warning');
      });
    }
  }

  // =========================================================================
  // MÀN HÌNH 4: BƯỚC 1 — GHI NHẬN HỘI THOẠI CỤC BỘ (#session-step-1)
  // =========================================================================
  function renderTranscriptBubblesHtml(list, showEvidenceState = false) {
    if (!list || list.length === 0) {
      return `
        <div style="text-align:center;padding:38px 20px;color:var(--text-secondary);">
          <div style="width:44px;height:44px;border-radius:50%;background:var(--mint-bg);color:var(--primary);display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px;">
            ${ICONS.mic}
          </div>
          <div style="font-weight:700;color:var(--text-primary);margin-bottom:4px;">PhoWhisper Local ASR đang chờ tín hiệu micro</div>
          <div style="font-size:12.5px;">Xác nhận sự đồng ý của bệnh nhân và bấm nút ghi âm tròn để tách lời thoại [Bác sĩ] – [Bệnh nhân] hoàn toàn cục bộ.</div>
        </div>
      `;
    }

    return list
      .map((item) => {
        const isHighlighted = showEvidenceState && item.id === state.session.highlightedTranscriptId;
        const isPlayingThis = showEvidenceState && item.id === state.session.playingTranscriptId;
        return `
          <div
            class="chat-bubble ${item.speaker} ${isHighlighted ? 'evidence-highlight' : ''} ${isPlayingThis ? 'playing-snippet' : ''}"
            id="tr-item-${item.id}"
          >
            <div class="chat-meta">
              <span class="chat-speaker">
                ${escapeHtml(item.speakerTag)}
                ${
                  isPlayingThis
                    ? '<span class="badge badge-green badge-no-dot" style="margin-left:6px;padding:1px 8px;font-size:11px;">▶ Đang phát bằng chứng 5s</span>'
                    : isHighlighted
                    ? '<span class="badge badge-green badge-no-dot" style="margin-left:6px;padding:1px 8px;font-size:11px;">Mốc bằng chứng</span>'
                    : ''
                }
              </span>
              <span class="chat-time">${escapeHtml(item.time)}</span>
            </div>
            <div class="chat-text">“${escapeHtml(item.text)}”</div>
          </div>
        `;
      })
      .join('');
  }

  function renderSessionStep1(root, footerEl) {
    const waveBarsHtml = Array.from({ length: 26 })
      .map(() => '<span class="wave-bar"></span>')
      .join('');

    root.innerHTML = `
      ${renderSharedSessionHeader(1)}

      <div class="step1-grid">
        <!-- Cột trái: Ghi âm cục bộ PhoWhisper + Hội thoại trực tiếp -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Ghi âm cục bộ (PhoWhisper Local ASR)</div>
                <div class="card-subtitle">Xử lý giọng nói tiếng Việt trên GPU nội bộ · Không truyền âm thanh ra ngoài</div>
              </div>
              <span>
                ${
                  state.session.isRecording
                    ? '<span class="badge badge-red">Đang ghi âm Local ASR</span>'
                    : state.session.elapsedSeconds > 0
                    ? '<span class="badge badge-green">Đã đệm âm thanh RAM</span>'
                    : '<span class="badge badge-neutral">Chờ bắt đầu</span>'
                }
              </span>
            </div>
            <div class="card-body recorder-box">
              <label class="consent-banner" id="consent-label-box">
                <input type="checkbox" id="consent-checkbox" ${state.session.consentGiven ? 'checked' : ''} />
                <span>Tôi xác nhận bệnh nhân đã đồng ý ghi âm (âm thanh tự hủy sau khi ký xác nhận)</span>
              </label>

              <div class="recorder-controls-panel">
                <button
                  type="button"
                  id="btn-toggle-record"
                  class="record-main-btn ${state.session.isRecording ? 'recording' : ''}"
                  title="${state.session.isRecording ? 'Tạm dừng ghi âm' : 'Bắt đầu ghi âm cục bộ'}"
                >
                  ${state.session.isRecording ? ICONS.pause : ICONS.mic}
                </button>

                <div>
                  <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--text-muted);">Thời gian thực</div>
                  <div class="timer-display" id="record-timer-text">${formatMMSS(state.session.elapsedSeconds)}</div>
                </div>

                <div class="waveform ${state.session.isRecording ? 'active' : ''}" id="record-waveform">
                  ${waveBarsHtml}
                </div>

                <button type="button" class="btn btn-secondary" id="btn-finish-record">
                  <span style="color:#DC2626;display:flex;">${ICONS.square}</span>
                  <span>Kết thúc</span>
                </button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Hội thoại trực tiếp</div>
                <div class="card-subtitle">Tự động phân tách [Bác sĩ] và [Bệnh nhân] theo mốc thời gian (00:08, 00:15, 00:24, 00:31)</div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="btn-fill-sample-dialogue">
                Nạp nhanh 4 lượt thoại mẫu
              </button>
            </div>
            <div class="card-body">
              <div class="transcript-stream" id="live-transcript-box" style="max-height:330px;">
                ${renderTranscriptBubblesHtml(state.session.visibleTranscript, false)}
              </div>
            </div>
          </div>
        </div>

        <!-- Cột phải: Chọn Mẫu bệnh án Bộ Y tế + Nhập nhanh + Ghi chú -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Mẫu bệnh án chuyên khoa (Bộ Y tế)</div>
                <div class="card-subtitle">Hệ thống 29 biểu mẫu bệnh án chuẩn hóa theo quy định Bộ Y tế</div>
              </div>
            </div>
            <div class="card-body">
              <div class="form-group" style="margin-bottom:14px;">
                <label class="form-label" for="step1-moh-template">Chọn mẫu bệnh án áp dụng</label>
                <select id="step1-moh-template" class="select-control" style="font-weight:700;color:var(--primary);background:var(--mint-soft);">
                  ${DATA.mohTemplates
                    .map(
                      (tpl) => `
                    <option value="${escapeHtml(tpl.code)}" ${tpl.code === state.session.selectedTemplateCode ? 'selected' : ''}>
                      ${escapeHtml(tpl.name)}
                    </option>
                  `
                    )
                    .join('')}
                </select>
              </div>

              <div class="form-group">
                <label class="form-label" for="input-chief-complaint">Nhập nhanh: Lý do đến khám</label>
                <input
                  type="text"
                  id="input-chief-complaint"
                  class="input-control"
                  value="${escapeHtml(state.session.quickChiefComplaint)}"
                  placeholder="Ví dụ: Ho, đau họng cấp..."
                />
              </div>

              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="input-onset-time">Thời gian khởi phát</label>
                <input
                  type="text"
                  id="input-onset-time"
                  class="input-control"
                  value="${escapeHtml(state.session.quickOnset)}"
                  placeholder="Ví dụ: Cách đây 2 ngày..."
                />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <div>
                <div class="card-title">Ghi chú bác sĩ</div>
                <div class="card-subtitle">Ghi nhanh dấu hiệu quan sát lâm sàng tại bàn khám</div>
              </div>
            </div>
            <div class="card-body">
              <textarea
                id="input-doctor-notes"
                class="textarea-control"
                rows="5"
                placeholder="Ghi nhận sơ bộ của bác sĩ..."
              >${escapeHtml(state.session.doctorNotes)}</textarea>
            </div>
          </div>
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      <div class="footer-legal-note">
        <span style="color:var(--primary);display:flex;">${ICONS.shieldCheck}</span>
        <span>Zero-Data-Egress: Tệp ghi âm chỉ lưu tạm trên RAM máy chủ nội bộ và tự động hủy vĩnh viễn ngay sau khi bác sĩ ký số bệnh án.</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="btn btn-secondary" id="step1-save-draft">Lưu nháp</button>
        <button type="button" class="btn btn-primary" id="step1-next-btn">Tiếp tục: Xác minh mẫu bệnh án Bộ Y tế →</button>
      </div>
    `;

    bindSharedSessionHeaderEvents(root);

    document.getElementById('step1-moh-template').addEventListener('change', (e) => {
      state.session.selectedTemplateCode = e.target.value;
      renderSessionStep1(root, footerEl);
      const tpl = getTemplateByCode(state.session.selectedTemplateCode);
      showToast(`Đã chọn biểu mẫu chuẩn: ${tpl.name}.`, 'success');
    });

    const consentCheckbox = document.getElementById('consent-checkbox');
    consentCheckbox.addEventListener('change', () => {
      state.session.consentGiven = consentCheckbox.checked;
      if (!consentCheckbox.checked && state.session.isRecording) {
        stopRecordingSession();
        renderSessionStep1(root, footerEl);
      }
    });

    document.getElementById('input-chief-complaint').addEventListener('input', (e) => {
      state.session.quickChiefComplaint = e.target.value;
    });
    document.getElementById('input-onset-time').addEventListener('input', (e) => {
      state.session.quickOnset = e.target.value;
    });
    document.getElementById('input-doctor-notes').addEventListener('input', (e) => {
      state.session.doctorNotes = e.target.value;
    });

    document.getElementById('btn-toggle-record').addEventListener('click', () => {
      if (!state.session.consentGiven) {
        showToast('Bắt buộc xác nhận bệnh nhân đã đồng ý ghi âm trước khi kích hoạt PhoWhisper.', 'warning');
        document.getElementById('consent-label-box').style.boxShadow = '0 0 0 3px rgba(245, 158, 11, 0.35)';
        return;
      }

      if (state.session.isRecording) {
        stopRecordingSession();
        showToast('Đã tạm dừng thu âm cục bộ.', 'warning');
      } else {
        startRecordingSession();
      }
      renderSessionStep1(root, footerEl);
    });

    document.getElementById('btn-finish-record').addEventListener('click', () => {
      stopRecordingSession();
      state.session.visibleTranscript = [...DATA.liveTranscriptTemplate];
      if (state.session.elapsedSeconds < 31) state.session.elapsedSeconds = 42;
      renderSessionStep1(root, footerEl);
      showToast('Đã kết thúc thu âm và bóc tách dữ liệu vào Mẫu bệnh án Bộ Y tế.', 'success');
    });

    document.getElementById('btn-fill-sample-dialogue').addEventListener('click', () => {
      state.session.visibleTranscript = [...DATA.liveTranscriptTemplate];
      if (state.session.elapsedSeconds === 0) state.session.elapsedSeconds = 42;
      renderSessionStep1(root, footerEl);
      showToast('Đã nạp đủ 4 lượt thoại mẫu (00:08, 00:15, 00:24, 00:31).', 'success');
    });

    document.getElementById('step1-save-draft').addEventListener('click', () => {
      showToast('Đã lưu nháp phiên ghi nhận trên máy chủ cục bộ.', 'success');
    });

    document.getElementById('step1-next-btn').addEventListener('click', () => {
      stopRecordingSession();
      if (state.session.visibleTranscript.length === 0) {
        state.session.visibleTranscript = [...DATA.liveTranscriptTemplate];
        state.session.elapsedSeconds = 42;
      }
      navigateTo('session-step-2');
    });
  }

  function startRecordingSession() {
    state.session.isRecording = true;
    if (state.session.timerId) clearInterval(state.session.timerId);

    state.session.timerId = setInterval(() => {
      state.session.elapsedSeconds += 1;
      const timerEl = document.getElementById('record-timer-text');
      if (timerEl) timerEl.textContent = formatMMSS(state.session.elapsedSeconds);

      const triggerMap = [
        { atSec: 2, index: 0 },
        { atSec: 5, index: 1 },
        { atSec: 8, index: 2 },
        { atSec: 11, index: 3 }
      ];

      let added = false;
      triggerMap.forEach((tr) => {
        const tpl = DATA.liveTranscriptTemplate[tr.index];
        if (
          state.session.elapsedSeconds >= tr.atSec &&
          tpl &&
          !state.session.visibleTranscript.some((v) => v.id === tpl.id)
        ) {
          state.session.visibleTranscript.push(tpl);
          added = true;
        }
      });

      if (added) {
        const box = document.getElementById('live-transcript-box');
        if (box) {
          box.innerHTML = renderTranscriptBubblesHtml(state.session.visibleTranscript, false);
          box.scrollTop = box.scrollHeight;
        }
      }
    }, 1000);
  }

  function stopRecordingSession() {
    if (state.session.timerId) {
      clearInterval(state.session.timerId);
      state.session.timerId = null;
    }
    state.session.isRecording = false;
  }

  // =========================================================================
  // MÀN HÌNH 5: BƯỚC 2 — XÁC MINH MẪU BỆNH ÁN BỘ Y TẾ (#session-step-2)
  // =========================================================================
  function playEvidenceSnippet5s(transcriptId, startSec, labelText, root, footerEl) {
    if (state.session.audioTimerId) {
      clearInterval(state.session.audioTimerId);
      state.session.audioTimerId = null;
    }

    const endSec = Math.min(42, startSec + 5);
    state.session.highlightedTranscriptId = transcriptId;
    state.session.playingTranscriptId = transcriptId;
    state.session.isPlayingAudio = true;
    state.session.audioPlaySec = startSec;
    state.session.audioSnippetEndSec = endSec;
    state.session.audioSnippetLabel = labelText;

    renderSessionStep2(root, footerEl);

    const bubble = document.getElementById(`tr-item-${transcriptId}`);
    if (bubble) bubble.scrollIntoView({ behavior: 'smooth', block: 'center' });

    state.session.audioTimerId = setInterval(() => {
      state.session.audioPlaySec += 1;
      const fill = document.getElementById('step2-audio-fill');
      const clk = document.getElementById('step2-audio-clock');
      if (fill && clk) {
        fill.style.width = `${Math.min(100, Math.round((state.session.audioPlaySec / 42) * 100))}%`;
        clk.textContent = `${formatMMSS(state.session.audioPlaySec)} / 00:42`;
      }
      if (state.session.audioPlaySec >= endSec) {
        clearInterval(state.session.audioTimerId);
        state.session.audioTimerId = null;
        state.session.isPlayingAudio = false;
        state.session.playingTranscriptId = null;
        state.session.audioSnippetEndSec = null;
        renderSessionStep2(root, footerEl);
      }
    }, 650);
  }

  function renderSessionStep2(root, footerEl) {
    const tpl = getTemplateByCode(state.session.selectedTemplateCode);
    const rec = state.session.mohRecord;
    const transcriptList =
      state.session.visibleTranscript.length > 0
        ? state.session.visibleTranscript
        : DATA.liveTranscriptTemplate;

    const progressPct = Math.min(100, Math.round((state.session.audioPlaySec / 42) * 100));
    const hasClinicalFilled = rec.khamLamSang.trim().length > 0;

    root.innerHTML = `
      ${renderSharedSessionHeader(2)}

      <div class="step2-grid">
        <!-- CỘT 1: HỘI THOẠI GỐC -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Hội thoại gốc</div>
              <div class="card-subtitle">Đối chiếu đoạn bằng chứng âm thanh 5 giây</div>
            </div>
            <span class="code-pill">00:42</span>
          </div>
          <div class="card-body">
            <div class="audio-player-bar">
              <button type="button" class="btn btn-soft btn-sm" id="btn-replay-full-audio">
                <span style="display:flex;">${state.session.isPlayingAudio ? ICONS.pause : ICONS.play}</span>
                <span>${state.session.isPlayingAudio ? 'Dừng' : 'Phát lại'}</span>
              </button>
              <div class="audio-progress-track">
                <div class="audio-progress-fill" id="step2-audio-fill" style="width:${progressPct}%;"></div>
              </div>
              <span class="code-pill" id="step2-audio-clock">${formatMMSS(state.session.audioPlaySec)} / 00:42</span>
            </div>

            ${
              state.session.playingTranscriptId
                ? `
                  <div class="snippet-playing-notice">
                    <span>▶</span>
                    <span>Đang phát bằng chứng 5 giây: ${escapeHtml(state.session.audioSnippetLabel)}</span>
                  </div>
                `
                : ''
            }

            <div class="transcript-stream" style="max-height:540px;">
              ${renderTranscriptBubblesHtml(transcriptList, true)}
            </div>
          </div>
        </div>

        <!-- CỘT 2: MẪU BỆNH ÁN CHUẨN BỘ Y TẾ (CẤU TRÚC MỤC I -> MỤC V) -->
        <div class="card">
          <div class="card-header" style="flex-wrap:wrap;gap:10px;">
            <div>
              <div class="card-title">Mẫu bệnh án chuẩn Bộ Y tế</div>
              <div class="card-subtitle"> Bóc tách có kiểm soát từ hội thoại & hồ sơ lịch sử HIS</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <select id="step2-moh-template-select" class="select-control" style="padding:5px 10px;font-size:12.5px;font-weight:700;color:var(--primary);width:auto;">
                ${DATA.mohTemplates
                  .map(
                    (t) => `
                  <option value="${escapeHtml(t.code)}" ${t.code === state.session.selectedTemplateCode ? 'selected' : ''}>
                    ${escapeHtml(t.name)}
                  </option>
                `
                  )
                  .join('')}
              </select>
              ${state.session.recordVerified ? renderBadge('Đã duyệt') : renderBadge('Nháp · Cần duyệt')}
            </div>
          </div>

          <div class="card-body">
            <div class="moh-sections-list">
              <!-- Mục I -->
              <div class="moh-section-box">
                <div class="moh-section-header">
                  <span class="moh-section-title">I. Lý do vào viện / Khám bệnh</span>
                  <button type="button" class="btn btn-ghost btn-sm btn-toggle-moh-edit" data-sec="lyDoKham">
                    ${ICONS.edit} <span>Sửa</span>
                  </button>
                </div>
                ${
                  state.session.editingSectionKey === 'lyDoKham'
                    ? `
                      <input type="text" class="input-control" id="edit-moh-lyDoKham" value="${escapeHtml(rec.lyDoKham)}" />
                      <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:8px;">
                        <button type="button" class="btn btn-secondary btn-sm btn-cancel-moh-sec">Hủy</button>
                        <button type="button" class="btn btn-primary btn-sm btn-save-moh-sec" data-sec="lyDoKham">Lưu</button>
                      </div>
                    `
                    : `<div style="font-size:13.5px;color:var(--text-primary);">${escapeHtml(rec.lyDoKham)}</div>`
                }
                <div>
                  <button
                    type="button"
                    class="evidence-chip btn-play-chip"
                    data-tr-id="TR-2"
                    data-start="15"
                    data-label="00:15 → 00:20 (5s) · Tôi bị ho và đau họng từ hai ngày trước"
                  >
                    <span>▶ Nghe 00:15 (5s) · “Tôi bị ho và đau họng từ hai ngày trước”</span>
                  </button>
                </div>
              </div>

              <!-- Mục II -->
              <div class="moh-section-box">
                <div class="moh-section-header">
                  <span class="moh-section-title">II. Quá trình bệnh lý</span>
                  <button type="button" class="btn btn-ghost btn-sm btn-toggle-moh-edit" data-sec="quaTrinhBenhLy">
                    ${ICONS.edit} <span>Sửa</span>
                  </button>
                </div>
                ${
                  state.session.editingSectionKey === 'quaTrinhBenhLy'
                    ? `
                      <textarea class="textarea-control" id="edit-moh-quaTrinhBenhLy" rows="2">${escapeHtml(rec.quaTrinhBenhLy)}</textarea>
                      <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:8px;">
                        <button type="button" class="btn btn-secondary btn-sm btn-cancel-moh-sec">Hủy</button>
                        <button type="button" class="btn btn-primary btn-sm btn-save-moh-sec" data-sec="quaTrinhBenhLy">Lưu</button>
                      </div>
                    `
                    : `<div style="font-size:13.5px;color:var(--text-primary);">${escapeHtml(rec.quaTrinhBenhLy)}</div>`
                }
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  <button
                    type="button"
                    class="evidence-chip btn-play-chip"
                    data-tr-id="TR-2"
                    data-start="15"
                    data-label="00:15 → 00:20 (5s)"
                  >
                    <span>▶ Nghe 00:15</span>
                  </button>
                  <button
                    type="button"
                    class="evidence-chip btn-play-chip"
                    data-tr-id="TR-4"
                    data-start="31"
                    data-label="00:31 → 00:36 (5s) · Ho khan, rát cổ họng, chưa rõ sốt"
                  >
                    <span>▶ Nghe 00:31 (5s)</span>
                  </button>
                </div>
              </div>

              <!-- Mục III: Tiền sử bệnh (Bản thân & Dị ứng) -->
              <div class="moh-section-box allergy-tint">
                <div class="moh-section-header">
                  <span class="moh-section-title">III. Tiền sử bệnh (Bản thân & Dị ứng)</span>
                  <span class="badge badge-red">Cảnh báo hồ sơ cũ</span>
                </div>
                <div style="font-size:13.5px;font-weight:700;color:var(--badge-red-text);">
                  ${escapeHtml(rec.tienSu)}
                </div>
              </div>

              <!-- Mục IV: Khám lâm sàng (Trống/Tô mờ — AI tuyệt đối không tự suy diễn) -->
              <div class="moh-section-box ${hasClinicalFilled ? '' : 'unrecorded-clinical'}">
                <div class="moh-section-header">
                  <span class="moh-section-title">IV. Khám lâm sàng (Toàn thân & Bộ phận — ${escapeHtml(tpl.shortSpecialty)})</span>
                  <button type="button" class="btn btn-soft btn-sm" id="btn-insert-normal-exam" style="padding:3px 9px;font-size:11.5px;">
                    + Điền mẫu khám thực thể
                  </button>
                </div>
                <div class="anti-hallucination-tag">
                  <span>⚠ Chưa ghi nhận trong hội thoại — Bác sĩ tự điền bổ sung (AI không tự suy diễn)</span>
                </div>
                <textarea
                  id="moh-clinical-exam-input"
                  class="textarea-control"
                  rows="3"
                  placeholder="Bác sĩ gõ trực tiếp kết quả khám Toàn thân & ${escapeHtml(tpl.organPrompt)}"
                  style="background:#FFFFFF;"
                >${escapeHtml(rec.khamLamSang)}</textarea>
              </div>

              <!-- Mục V: Chẩn đoán xác định (ICD-10) -->
              <div class="moh-section-box">
                <div class="moh-section-header">
                  <span class="moh-section-title">V. Chẩn đoán xác định (ICD-10)</span>
                  <span class="code-pill"> Chuẩn danh mục BYT </span>
                </div>
                <div style="display:grid;grid-template-columns:1fr auto;gap:8px;">
                  <input
                    type="text"
                    id="moh-icd-input"
                    list="icd10-datalist"
                    class="input-control"
                    style="font-weight:700;color:var(--primary);"
                    value="${escapeHtml(rec.chanDoanIcd)}"
                    placeholder="Nhập hoặc chọn mã ICD-10 (ví dụ: J02.9 - Viêm họng cấp)"
                  />
                  <select id="moh-icd-quick-select" class="select-control" style="width:175px;">
                    <option value="">Chọn nhanh ICD-10...</option>
                    ${DATA.icdCatalog
                      .map((icd) => `<option value="${escapeHtml(icd)}">${escapeHtml(icd)}</option>`)
                      .join('')}
                  </select>
                </div>
                <datalist id="icd10-datalist">
                  ${DATA.icdCatalog.map((icd) => `<option value="${escapeHtml(icd)}"></option>`).join('')}
                </datalist>
              </div>
            </div>

            <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
              <button type="button" class="btn btn-secondary" id="btn-step2-save-draft">Lưu nháp</button>
              <button type="button" class="btn btn-primary" id="btn-step2-confirm-record">
                ${ICONS.check}
                <span>Xác nhận bệnh án</span>
              </button>
            </div>
          </div>
        </div>

        <!-- CỘT 3: GỢI Ý CHẨN ĐOÁN PHÂN BIỆT & TRA CỨU PHÁC ĐỒ (LOCAL RAG) -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">
                <span style="color:var(--primary);display:flex;">${ICONS.bookOpen}</span>
                <span>Chẩn đoán phân biệt & Phác đồ</span>
              </div>
              <div class="card-subtitle">Truy xuất kho văn bản Bộ Y tế nội bộ (Local RAG)</div>
            </div>
          </div>
          <div class="card-body">
            <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--text-secondary);letter-spacing:0.04em;margin-bottom:9px;">
              Gợi ý chẩn đoán phân biệt (Nhấn để áp dụng vào Mục V)
            </div>

            <div class="diff-diag-list">
              ${DATA.differentialSuggestions
                .map((sug) => {
                  const isSelected = rec.chanDoanIcd.includes(sug.code);
                  return `
                    <div class="diff-diag-card ${isSelected ? 'selected-icd' : ''}" data-apply-icd="${escapeHtml(sug.fullIcd)}" style="cursor:pointer;">
                      <div class="diff-diag-top">
                        <strong style="font-size:13px;color:var(--text-primary);">
                          ${sug.rank}. ${escapeHtml(sug.name)} - ${escapeHtml(sug.code)}
                        </strong>
                        <span class="badge ${sug.matchPercent >= 80 ? 'badge-green' : 'badge-neutral'} badge-no-dot">
                          ${sug.matchPercent}% phù hợp
                        </span>
                      </div>
                      <div class="match-bar-track">
                        <div class="match-bar-fill" style="width:${sug.matchPercent}%;"></div>
                      </div>
                      <div style="font-size:12px;color:var(--text-secondary);line-height:1.45;">
                        ${escapeHtml(sug.evidence)}
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <!-- Hộp Tra cứu Phác đồ Bộ Y tế (Offline RAG) -->
            <div class="rag-guideline-box">
              <div class="rag-guideline-header">
                ${ICONS.shieldCheck}
                <span>Tra cứu Phác đồ Bộ Y tế (Offline RAG)</span>
              </div>
              <div style="font-size:11.5px;color:var(--text-secondary);font-weight:600;">
                ${escapeHtml(DATA.localRagGuideline.docCode)}
              </div>
              <ul class="rag-guideline-bullets">
                ${DATA.localRagGuideline.bullets
                  .map((b) => `<li>${escapeHtml(b)}</li>`)
                  .join('')}
              </ul>
            </div>

            <button type="button" class="btn btn-primary btn-full" id="btn-step2-goto-rx">
              <span>Chuyển sang Kê đơn & Kiểm tra an toàn</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    `;

    footerEl.innerHTML = `
      <div class="footer-legal-note">
        <span style="color:var(--primary);display:flex;">${ICONS.shieldCheck}</span>
        <span>Nguyên tắc Không suy diễn: Mục IV (Khám lâm sàng) luôn giữ trống cho bác sĩ trực tiếp ghi nhận chuyên môn.</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" class="btn btn-secondary" id="step2-back-btn">← Quay lại ghi nhận</button>
        <button type="button" class="btn btn-primary" id="step2-next-btn">Chuyển sang Kê đơn & Kiểm tra an toàn →</button>
      </div>
    `;

    bindSharedSessionHeaderEvents(root);

    // Chuyển Mẫu bệnh án chuyên khoa Bộ Y tế ngay tại Cột 2
    document.getElementById('step2-moh-template-select').addEventListener('change', (e) => {
      state.session.selectedTemplateCode = e.target.value;
      renderSessionStep2(root, footerEl);
      const chosen = getTemplateByCode(state.session.selectedTemplateCode);
      showToast(`Đã chuyển cấu trúc sang ${chosen.name}.`, 'success');
    });

    // Phát lại toàn bộ hội thoại 00:42
    document.getElementById('btn-replay-full-audio').addEventListener('click', () => {
      if (state.session.isPlayingAudio) {
        stopAllTimers();
        renderSessionStep2(root, footerEl);
      } else {
        state.session.isPlayingAudio = true;
        state.session.playingTranscriptId = null;
        if (state.session.audioPlaySec >= 42) state.session.audioPlaySec = 0;
        renderSessionStep2(root, footerEl);
        state.session.audioTimerId = setInterval(() => {
          state.session.audioPlaySec += 1;
          const fill = document.getElementById('step2-audio-fill');
          const clk = document.getElementById('step2-audio-clock');
          if (fill && clk) {
            fill.style.width = `${Math.min(100, Math.round((state.session.audioPlaySec / 42) * 100))}%`;
            clk.textContent = `${formatMMSS(state.session.audioPlaySec)} / 00:42`;
          }
          if (state.session.audioPlaySec >= 42) {
            stopAllTimers();
            renderSessionStep2(root, footerEl);
          }
        }, 500);
      }
    });

    // Click chip bằng chứng -> highlight lời thoại ở Cột 1 và phát đoạn 5 giây
    root.querySelectorAll('.btn-play-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const trId = chip.dataset.trId;
        const startSec = Number(chip.dataset.start) || 15;
        const label = chip.dataset.label || '00:15 (5s)';
        playEvidenceSnippet5s(trId, startSec, label, root, footerEl);
      });
    });

    // Sửa Mục I, II
    root.querySelectorAll('.btn-toggle-moh-edit').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.session.editingSectionKey = btn.dataset.sec;
        renderSessionStep2(root, footerEl);
      });
    });

    root.querySelectorAll('.btn-cancel-moh-sec').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.session.editingSectionKey = null;
        renderSessionStep2(root, footerEl);
      });
    });

    root.querySelectorAll('.btn-save-moh-sec').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = btn.dataset.sec;
        const inp = document.getElementById(`edit-moh-${sec}`);
        if (inp) {
          state.session.mohRecord[sec] = inp.value.trim() || state.session.mohRecord[sec];
        }
        state.session.editingSectionKey = null;
        renderSessionStep2(root, footerEl);
        showToast('Đã cập nhật nội dung mục bệnh án Bộ Y tế.', 'success');
      });
    });

    // Mục IV: Bác sĩ gõ trực tiếp khám lâm sàng
    const examTextarea = document.getElementById('moh-clinical-exam-input');
    examTextarea.addEventListener('input', () => {
      state.session.mohRecord.khamLamSang = examTextarea.value;
    });

    document.getElementById('btn-insert-normal-exam').addEventListener('click', () => {
      state.session.mohRecord.khamLamSang =
        'Toàn thân: Bệnh nhân tỉnh, tiếp xúc tốt, HA 120/78 mmHg, Mạch 76 lần/phút, Nhiệt độ 37.2°C. Khám chuyên khoa Tai Mũi Họng: Niêm mạc thành sau họng xung huyết đỏ nhẹ, hai amidan không sưng mủ, không có giả mạc, hạch góc hàm không sờ chạm.';
      renderSessionStep2(root, footerEl);
      showToast('Bác sĩ đã điền bổ sung kết quả khám thực thể vào Mục IV.', 'success');
    });

    // Mục V: ICD-10
    const icdInput = document.getElementById('moh-icd-input');
    icdInput.addEventListener('input', () => {
      state.session.mohRecord.chanDoanIcd = icdInput.value;
    });

    document.getElementById('moh-icd-quick-select').addEventListener('change', (e) => {
      if (e.target.value) {
        state.session.mohRecord.chanDoanIcd = e.target.value;
        renderSessionStep2(root, footerEl);
      }
    });

    // Cột 3: Click chọn gợi ý chẩn đoán phân biệt
    root.querySelectorAll('[data-apply-icd]').forEach((card) => {
      card.addEventListener('click', () => {
        state.session.mohRecord.chanDoanIcd = card.dataset.applyIcd;
        renderSessionStep2(root, footerEl);
        showToast(`Đã áp dụng mã ICD-10: ${card.dataset.applyIcd} vào Mục V.`, 'success');
      });
    });

    document.getElementById('btn-step2-save-draft').addEventListener('click', () => {
      showToast(`Đã lưu nháp ${tpl.name} trên hệ thống nội bộ.`, 'success');
    });

    document.getElementById('btn-step2-confirm-record').addEventListener('click', () => {
      if (!state.session.mohRecord.khamLamSang.trim()) {
        showToast('Khuyến nghị bác sĩ điền Mục IV (Khám lâm sàng) trước khi ký duyệt chính thức.', 'warning');
      }
      state.session.recordVerified = true;
      const existingRec = DATA.medicalRecords.find((r) => r.patientId === state.session.patientId);
      if (existingRec) {
        existingRec.status = 'Đã duyệt';
        existingRec.templateCode = tpl.code;
        existingRec.templateName = tpl.name;
        existingRec.specialty = tpl.shortSpecialty;
        existingRec.diagnosis = state.session.mohRecord.chanDoanIcd;
        existingRec.mohSections.lyDoKham = state.session.mohRecord.lyDoKham;
        existingRec.mohSections.quaTrinhBenhLy = state.session.mohRecord.quaTrinhBenhLy;
        existingRec.mohSections.tienSu = state.session.mohRecord.tienSu;
        if (state.session.mohRecord.khamLamSang.trim()) {
          existingRec.mohSections.khamLamSang = state.session.mohRecord.khamLamSang;
        }
      }
      renderSessionStep2(root, footerEl);
      showToast(`Đã xác nhận ${tpl.name} chuẩn Bộ Y tế.`, 'success');
    });

    document.getElementById('btn-step2-goto-rx').addEventListener('click', () => navigateTo('session-step-3'));
    document.getElementById('step2-back-btn').addEventListener('click', () => navigateTo('session-step-1'));
    document.getElementById('step2-next-btn').addEventListener('click', () => navigateTo('session-step-3'));
  }

  // =========================================================================
  // MÀN HÌNH 6: BƯỚC 3 — KÊ ĐƠN & LÁ CHẮN AN TOÀN 3 CẤP ĐỘ (#session-step-3)
  // =========================================================================
  function recalculateDrugQuantity(drug) {
    const cat = DATA.drugCatalog.find((c) => c.name === drug.name);
    const unitName = cat ? cat.unitName : 'viên';
    const total = (Number(drug.doseUnitCount) || 1) * (Number(drug.freqNum) || 1) * (Number(drug.daysNum) || 1);
    drug.quantity = `${total} ${unitName}`;
  }

  function evaluateDeterministicSafety() {
    const patient = getPatientById(state.session.patientId);
    const primaryDrug = state.session.drugs[0] || DATA.drugCatalog[0];
    const cat = DATA.drugCatalog.find((c) => c.name === primaryDrug.name) || DATA.drugCatalog[0];

    const dailyDoseMg = (Number(primaryDrug.strengthMg) || 500) * (Number(primaryDrug.doseUnitCount) || 1) * (Number(primaryDrug.freqNum) || 1);
    const mgPerKgDay = patient.weightNum ? (dailyDoseMg / patient.weightNum).toFixed(1) : '24.2';

    const hasAmoxicillin = state.session.drugs.some((d) => d.name.toLowerCase().includes('amoxicillin'));
    const hasPenicillinAllergy =
      patient.id === 'BN-001' ||
      (patient.hasAllergy && patient.allergySummary.toLowerCase().includes('penicillin'));

    // Cấp 3: Dị ứng chéo Penicillin
    const tier3Triggered = hasAmoxicillin && hasPenicillinAllergy;
    const tier3Resolved = !tier3Triggered || Boolean(state.session.tier3OverrideReason);

    // Cấp 2: Thuốc đang dùng chưa rõ tên HOẶC suy giảm eGFR cần giảm liều
    const isLowEgfrHighDose = patient.egfrNum < 50 && dailyDoseMg > 1000;
    const tier2Triggered = true;
    const tier2Resolved = Boolean(state.session.tier2OverrideReason) || Boolean(state.session.tier2AutoAdjusted);

    return {
      patient,
      primaryDrug,
      catalogMeta: cat,
      dailyDoseMg,
      mgPerKgDay,
      isLowEgfrHighDose,
      tier3Triggered,
      tier3Resolved,
      tier2Triggered,
      tier2Resolved
    };
  }

  function renderSessionStep3(root, footerEl) {
    const safety = evaluateDeterministicSafety();
    const isChecked = state.session.shieldChecked;
    const p = safety.patient;

    root.innerHTML = `
      ${renderSharedSessionHeader(3)}

      <div class="step3-grid">
        <!-- CỘT TRÁI: ĐƠN THUỐC -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Đơn thuốc ngoại trú</div>
              <div class="card-subtitle">Tự động liên kết Chẩn đoán Mục V từ ${escapeHtml(state.session.selectedTemplateCode)}</div>
            </div>
            ${state.session.prescriptionConfirmed ? renderBadge('Đã xác nhận') : renderBadge('Nháp')}
          </div>
          <div class="card-body">
            <div class="diagnosis-summary-box">
              <div>
                <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--primary);letter-spacing:0.04em;">
                  Chẩn đoán xác định (Mục V · ICD-10)
                </div>
                <div style="font-size:15px;font-weight:800;color:var(--text-primary);margin-top:2px;">
                  ${escapeHtml(state.session.mohRecord.chanDoanIcd)}
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" id="btn-back-edit-icd">Sửa ICD-10</button>
            </div>

            <!-- Chọn nhanh thuốc mẫu -->
            <div class="quick-drug-pills">
              <span style="font-size:12px;font-weight:700;color:var(--text-secondary);">Chọn nhanh thuốc mẫu:</span>
              <button type="button" class="quick-pill-btn ${safety.primaryDrug.name === 'Amoxicillin' ? 'active' : ''}" data-quick-drug="Amoxicillin">
                Amoxicillin 500mg (Kiểm thử Cấp 3)
              </button>
              <button type="button" class="quick-pill-btn ${safety.primaryDrug.name === 'Azithromycin' ? 'active' : ''}" data-quick-drug="Azithromycin">
                Azithromycin 500mg (Macrolid thay thế)
              </button>
              <button type="button" class="quick-pill-btn ${safety.primaryDrug.name === 'Paracetamol' ? 'active' : ''}" data-quick-drug="Paracetamol">
                Paracetamol 500mg
              </button>
            </div>

            <!-- Danh sách thuốc -->
            <div id="rx-drugs-list">
              ${state.session.drugs
                .map((drug, idx) => {
                  const numStr = String(idx + 1).padStart(2, '0');
                  return `
                    <div class="drug-item-card">
                      <div class="drug-item-header">
                        <span style="font-weight:800;font-size:13.5px;color:var(--primary);">Thuốc ${numStr}</span>
                        ${
                          state.session.drugs.length > 1
                            ? `<button type="button" class="btn btn-ghost btn-sm btn-remove-drug" data-uid="${drug.uid}" style="color:var(--badge-red-text);">
                                ${ICONS.trash} <span>Xóa</span>
                              </button>`
                            : '<span style="font-size:12px;color:var(--text-muted);">Số lượng tự tính = Liều × Tần suất × Số ngày</span>'
                        }
                      </div>

                      <div class="drug-form-grid">
                        <div class="col-span-2">
                          <label class="form-label">Tên thuốc / hoạt chất</label>
                          <select class="select-control drug-field-name" data-uid="${drug.uid}">
                            ${DATA.drugCatalog
                              .map(
                                (cat) => `
                              <option value="${escapeHtml(cat.name)}" ${cat.name === drug.name ? 'selected' : ''}>
                                ${escapeHtml(cat.label)} — ${escapeHtml(cat.group)}
                              </option>
                            `
                              )
                              .join('')}
                          </select>
                        </div>

                        <div>
                          <label class="form-label">Hàm lượng</label>
                          <input type="text" class="input-control drug-field-strength" data-uid="${drug.uid}" value="${escapeHtml(drug.strength)}" />
                        </div>

                        <div>
                          <label class="form-label">Liều mỗi lần</label>
                          <select class="select-control drug-field-dose" data-uid="${drug.uid}">
                            <option value="1" ${Number(drug.doseUnitCount) === 1 ? 'selected' : ''}>${escapeHtml(drug.strength)} (1 viên)</option>
                            <option value="2" ${Number(drug.doseUnitCount) === 2 ? 'selected' : ''}>Gấp đôi (2 viên)</option>
                          </select>
                        </div>

                        <div>
                          <label class="form-label">Đường dùng</label>
                          <select class="select-control drug-field-route" data-uid="${drug.uid}">
                            <option value="Uống" ${drug.route === 'Uống' ? 'selected' : ''}>Uống</option>
                            <option value="Ngậm" ${drug.route === 'Ngậm' ? 'selected' : ''}>Ngậm</option>
                            <option value="Xịt tại chỗ" ${drug.route === 'Xịt tại chỗ' ? 'selected' : ''}>Xịt tại chỗ</option>
                          </select>
                        </div>

                        <div>
                          <label class="form-label">Tần suất</label>
                          <select class="select-control drug-field-freq" data-uid="${drug.uid}">
                            <option value="1" ${Number(drug.freqNum) === 1 ? 'selected' : ''}>1 lần/ngày</option>
                            <option value="2" ${Number(drug.freqNum) === 2 ? 'selected' : ''}>2 lần/ngày</option>
                            <option value="3" ${Number(drug.freqNum) === 3 ? 'selected' : ''}>3 lần/ngày</option>
                            <option value="4" ${Number(drug.freqNum) === 4 ? 'selected' : ''}>4 lần/ngày</option>
                          </select>
                        </div>

                        <div>
                          <label class="form-label">Thời gian dùng</label>
                          <select class="select-control drug-field-days" data-uid="${drug.uid}">
                            <option value="3" ${Number(drug.daysNum) === 3 ? 'selected' : ''}>3 ngày</option>
                            <option value="5" ${Number(drug.daysNum) === 5 ? 'selected' : ''}>5 ngày</option>
                            <option value="7" ${Number(drug.daysNum) === 7 ? 'selected' : ''}>7 ngày</option>
                            <option value="14" ${Number(drug.daysNum) === 14 ? 'selected' : ''}>14 ngày</option>
                          </select>
                        </div>

                        <div>
                          <label class="form-label">Số lượng tự tính</label>
                          <input type="text" class="input-control" value="${escapeHtml(drug.quantity)}" readonly style="background:#EAF3F1;font-weight:800;color:var(--primary);" />
                        </div>

                        <div class="col-span-3">
                          <label class="form-label">Hướng dẫn sử dụng</label>
                          <input type="text" class="input-control drug-field-instruction" data-uid="${drug.uid}" value="${escapeHtml(drug.instruction)}" />
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
              <button type="button" class="btn btn-soft" id="btn-add-drug">
                ${ICONS.plus}
                <span>Thêm thuốc</span>
              </button>
              <button type="button" class="btn btn-primary" id="btn-check-safety-left">
                ${ICONS.shieldCheck}
                <span>Kiểm tra an toàn</span>
              </button>
            </div>
          </div>
        </div>

        <!-- CỘT PHẢI: LÁ CHẮN AN TOÀN XÁC ĐỊNH (DETERMINISTIC SAFETY ENGINE) -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">
                <span style="color:var(--primary);display:flex;">${ICONS.shieldCheck}</span>
                <span>Lá chắn an toàn xác định</span>
              </div>
              <div class="card-subtitle">Deterministic Safety Engine · Rà soát 3 cấp độ</div>
            </div>
            ${isChecked ? '<span class="badge badge-green">Đã kiểm tra</span>' : '<span class="badge badge-blue">Chờ kiểm tra</span>'}
          </div>
          <div class="card-body">
            <!-- Hộp công thức tính liều xác định theo Cân nặng & eGFR -->
            <div class="formula-engine-box">
              <div style="font-size:12px;font-weight:800;color:var(--text-primary);margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;">
                <span>Công thức tính liều theo Cân nặng & Chức năng thận</span>
                <span class="code-pill">Rule-Based Engine</span>
              </div>
              <div class="formula-row">
                <span style="color:var(--text-secondary);">Thông số bệnh nhân:</span>
                <span class="formula-mono">W = ${escapeHtml(p.weight)} · eGFR = ${escapeHtml(p.egfr)}</span>
              </div>
              <div class="formula-row">
                <span style="color:var(--text-secondary);">Tổng liều ngày (${escapeHtml(safety.primaryDrug.name)}):</span>
                <span class="formula-mono">${safety.dailyDoseMg} mg/ngày (${safety.mgPerKgDay} mg/kg/ngày)</span>
              </div>
              <div class="formula-row">
                <span style="color:var(--text-secondary);">Ngưỡng dược thư chuẩn:</span>
                <span style="font-size:12px;font-weight:600;color:var(--badge-green-text);">
                  ${escapeHtml(safety.catalogMeta.recommendedMgPerKgDay)} · eGFR ≥ ${safety.catalogMeta.maxRenalThresholdEgfr}
                </span>
              </div>
            </div>

            ${
              !isChecked
                ? `
                  <div style="text-align:center;padding:24px 14px;border:1px dashed var(--border-strong);border-radius:12px;background:#FAFDFC;">
                    <div style="font-weight:800;font-size:14.5px;margin-bottom:6px;">
                      Chưa chạy Lá chắn an toàn 3 cấp độ
                    </div>
                    <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:16px;line-height:1.5;">
                      Bấm nút dưới đây để kiểm tra đồng thời dị ứng chéo nhóm Beta-lactam/Penicillin, tương tác thuốc và ngưỡng thanh thải thận (${escapeHtml(p.egfr)}).
                    </p>
                    <button type="button" class="btn btn-primary btn-lg btn-full" id="btn-trigger-shield-right">
                      ${ICONS.shieldCheck}
                      <span>Kiểm tra an toàn</span>
                    </button>
                  </div>
                `
                : renderThreeTierWarningsHtml(safety)
            }
          </div>
        </div>
      </div>
    `;

    // Thanh footer Bước 3
    let footerLockHtml = '';
    let lockConfirmBtn = false;

    if (!isChecked) {
      lockConfirmBtn = true;
      footerLockHtml = `
        <div class="footer-lock-warning" style="background:var(--warning-surface);border-color:var(--warning-border);color:var(--badge-yellow-text);">
          ${ICONS.lock}
          <span>Yêu cầu kích hoạt "Kiểm tra an toàn" trước khi ký xác nhận đơn thuốc</span>
        </div>
      `;
    } else if (!safety.tier3Resolved) {
      lockConfirmBtn = true;
      footerLockHtml = `
        <div class="footer-lock-warning">
          ${ICONS.lock}
          <span>Chặn cứng mềm Cấp 3: Bắt buộc Đổi thuốc hoặc Ký số Giải trình Ghi đè để mở khóa đơn</span>
        </div>
      `;
    } else {
      lockConfirmBtn = false;
      footerLockHtml = `
        <div class="footer-unlock-ok">
          ${ICONS.check}
          <span>Lá chắn an toàn hợp lệ · Đã mở khóa ký xác nhận đơn thuốc</span>
        </div>
      `;
    }

    footerEl.innerHTML = `
      <button type="button" class="btn btn-secondary" id="step3-back-record">← Quay lại bệnh án Bộ Y tế</button>
      ${footerLockHtml}
      <button type="button" class="btn btn-primary btn-lg" id="step3-confirm-rx" ${lockConfirmBtn ? 'disabled' : ''}>
        ${ICONS.check}
        <span>Xác nhận đơn</span>
      </button>
    `;

    bindSharedSessionHeaderEvents(root);

    document.getElementById('btn-back-edit-icd').addEventListener('click', () => navigateTo('session-step-2'));
    document.getElementById('step3-back-record').addEventListener('click', () => navigateTo('session-step-2'));

    // Chọn nhanh thuốc mẫu (Amoxicillin 500mg / Azithromycin 500mg / Paracetamol 500mg)
    root.querySelectorAll('[data-quick-drug]').forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = DATA.drugCatalog.find((c) => c.name === pill.dataset.quickDrug);
        if (cat && state.session.drugs[0]) {
          const d = state.session.drugs[0];
          d.name = cat.name;
          d.strength = cat.strength;
          d.strengthMg = cat.strengthMg;
          d.doseUnitCount = cat.doseUnitCount;
          d.route = cat.route;
          d.freqNum = cat.freqNum;
          d.daysNum = cat.daysNum;
          d.instruction = cat.instruction;
          recalculateDrugQuantity(d);
          state.session.tier3OverrideReason = '';
          state.session.tier2OverrideReason = '';
          state.session.tier2AutoAdjusted = false;
          state.session.shieldChecked = true;
          renderSessionStep3(root, footerEl);
        }
      });
    });

    // Form thuốc thay đổi
    root.querySelectorAll('.drug-field-name').forEach((sel) => {
      sel.addEventListener('change', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(sel.dataset.uid));
        const cat = DATA.drugCatalog.find((c) => c.name === sel.value);
        if (drug && cat) {
          drug.name = cat.name;
          drug.strength = cat.strength;
          drug.strengthMg = cat.strengthMg;
          drug.doseUnitCount = cat.doseUnitCount;
          drug.route = cat.route;
          drug.freqNum = cat.freqNum;
          drug.daysNum = cat.daysNum;
          drug.instruction = cat.instruction;
          recalculateDrugQuantity(drug);
          state.session.tier3OverrideReason = '';
          renderSessionStep3(root, footerEl);
        }
      });
    });

    root.querySelectorAll('.drug-field-strength').forEach((inp) => {
      inp.addEventListener('input', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(inp.dataset.uid));
        if (drug) drug.strength = inp.value;
      });
    });

    root.querySelectorAll('.drug-field-dose').forEach((sel) => {
      sel.addEventListener('change', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(sel.dataset.uid));
        if (drug) {
          drug.doseUnitCount = Number(sel.value);
          recalculateDrugQuantity(drug);
          renderSessionStep3(root, footerEl);
        }
      });
    });

    root.querySelectorAll('.drug-field-route').forEach((sel) => {
      sel.addEventListener('change', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(sel.dataset.uid));
        if (drug) drug.route = sel.value;
      });
    });

    root.querySelectorAll('.drug-field-freq').forEach((sel) => {
      sel.addEventListener('change', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(sel.dataset.uid));
        if (drug) {
          drug.freqNum = Number(sel.value);
          recalculateDrugQuantity(drug);
          renderSessionStep3(root, footerEl);
        }
      });
    });

    root.querySelectorAll('.drug-field-days').forEach((sel) => {
      sel.addEventListener('change', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(sel.dataset.uid));
        if (drug) {
          drug.daysNum = Number(sel.value);
          recalculateDrugQuantity(drug);
          renderSessionStep3(root, footerEl);
        }
      });
    });

    root.querySelectorAll('.drug-field-instruction').forEach((inp) => {
      inp.addEventListener('input', () => {
        const drug = state.session.drugs.find((d) => d.uid === Number(inp.dataset.uid));
        if (drug) drug.instruction = inp.value;
      });
    });

    document.getElementById('btn-add-drug').addEventListener('click', () => {
      const cat = DATA.drugCatalog[3]; // Paracetamol
      state.session.drugs.push({
        uid: Date.now() + Math.floor(Math.random() * 999),
        name: cat.name,
        strength: cat.strength,
        strengthMg: cat.strengthMg,
        doseUnitCount: cat.doseUnitCount,
        route: cat.route,
        freqNum: cat.freqNum,
        daysNum: cat.daysNum,
        quantity: '9 viên',
        instruction: cat.instruction
      });
      renderSessionStep3(root, footerEl);
      showToast('Đã thêm thuốc mới vào đơn.', 'success');
    });

    root.querySelectorAll('.btn-remove-drug').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.session.drugs = state.session.drugs.filter((d) => d.uid !== Number(btn.dataset.uid));
        renderSessionStep3(root, footerEl);
      });
    });

    // Chạy Kiểm tra an toàn
    const runCheck = () => {
      state.session.shieldChecked = true;
      renderSessionStep3(root, footerEl);
      const ev = evaluateDeterministicSafety();
      if (!ev.tier3Resolved) {
        showToast('Cảnh báo Cấp 3 (Đỏ): Phát hiện dị ứng chéo nhóm Beta-lactam/Penicillin!', 'danger');
      } else {
        showToast('Đã hoàn tất kiểm tra Lá chắn an toàn xác định 3 cấp độ.', 'success');
      }
    };

    document.getElementById('btn-check-safety-left').addEventListener('click', runCheck);
    const btnRight = document.getElementById('btn-trigger-shield-right');
    if (btnRight) btnRight.addEventListener('click', runCheck);

    // CẤP 3: Nút Đổi thuốc ngay -> chuyển sang Azithromycin 500mg + ghi Audit Log
    const switchAzithBtn = document.getElementById('btn-tier3-switch-drug');
    if (switchAzithBtn) {
      switchAzithBtn.addEventListener('click', () => {
        const alt = DATA.drugCatalog.find((c) => c.name === 'Azithromycin');
        state.session.drugs.forEach((d) => {
          if (d.name.toLowerCase().includes('amoxicillin') && alt) {
            d.name = alt.name;
            d.strength = alt.strength;
            d.strengthMg = alt.strengthMg;
            d.doseUnitCount = alt.doseUnitCount;
            d.route = alt.route;
            d.freqNum = alt.freqNum;
            d.daysNum = alt.daysNum;
            d.instruction = alt.instruction;
            recalculateDrugQuantity(d);
          }
        });
        state.session.tier3OverrideReason = '';

        appendImmutableAuditLog({
          alertLevel: 'Cấp 3 · Nghiêm trọng',
          levelBadge: 'badge-red',
          alertType: 'Dị ứng chéo Penicillin (Amoxicillin 500mg)',
          action: 'Đã chặn & đổi thuốc',
          actionBadge: 'badge-green',
          reason: 'Tiếp nhận cảnh báo Cấp 3 và chuyển sang Azithromycin 500mg (nhóm Macrolid) theo Phác đồ Bộ Y tế.'
        });

        renderSessionStep3(root, footerEl);
        showToast('Đã đổi sang Azithromycin 500mg và lưu sự kiện vào Nhật ký kiểm toán.', 'success');
      });
    }

    // CẤP 3: Nút Ghi đè & Giải trình
    const overrideTier3Btn = document.getElementById('btn-tier3-override');
    if (overrideTier3Btn) {
      overrideTier3Btn.addEventListener('click', () => {
        openOverrideJustificationModal({
          tierNum: 3,
          alertTitle: 'Cấp 3 · Dị ứng chéo nhóm Penicillin (Amoxicillin 500mg)',
          root,
          footerEl
        });
      });
    }

    // CẤP 2: Chỉnh liều tự động
    const autoDoseBtn = document.getElementById('btn-tier2-auto-dose');
    if (autoDoseBtn) {
      autoDoseBtn.addEventListener('click', () => {
        if (state.session.drugs[0]) {
          const d = state.session.drugs[0];
          if (d.freqNum > 2) d.freqNum = 2;
          d.instruction = `${d.instruction} · Ngưng viên thuốc chưa rõ nhãn đã uống tại nhà`;
          recalculateDrugQuantity(d);
        }
        state.session.tier2AutoAdjusted = true;
        renderSessionStep3(root, footerEl);
        showToast('Đã tự động hiệu chỉnh liều an toàn và cập nhật hướng dẫn tránh trùng thuốc.', 'success');
      });
    }

    // CẤP 2: Ghi đè & Giải trình
    const overrideTier2Btn = document.getElementById('btn-tier2-override');
    if (overrideTier2Btn) {
      overrideTier2Btn.addEventListener('click', () => {
        openOverrideJustificationModal({
          tierNum: 2,
          alertTitle: safety.isLowEgfrHighDose
            ? `Cấp 2 · Hiệu chỉnh liều theo độ thanh thải thận (${p.egfr})`
            : 'Cấp 2 · Kiểm tra liều & Tương tác thuốc đang dùng tại nhà',
          root,
          footerEl
        });
      });
    }

    // Nút Xác nhận đơn
    const confirmRxBtn = document.getElementById('step3-confirm-rx');
    if (confirmRxBtn) {
      confirmRxBtn.addEventListener('click', () => {
        state.session.prescriptionConfirmed = true;
        state.session.status = 'Hoàn tất';

        const summaryStr = state.session.drugs
          .map((d) => `${d.name} ${d.strength} (${d.quantity})`)
          .join(', ');

        const existingRx = DATA.prescriptions.find((rx) => rx.patientId === state.session.patientId && rx.id === 'DT-0008');
        if (existingRx) {
          existingRx.status = 'Đã xác nhận';
          existingRx.shieldStatus = 'Đã rà soát';
          existingRx.itemsSummary = summaryStr;
        } else {
          DATA.prescriptions.unshift({
            id: `DT-000${DATA.prescriptions.length + 1}`,
            patientId: p.id,
            patientName: p.name,
            date: '21/12/2026',
            dateGroup: 'today',
            doctorSession: `${DATA.doctor.name} · PK-109`,
            status: 'Đã xác nhận',
            shieldStatus: 'Đã rà soát',
            itemsSummary: summaryStr
          });
        }

        const recent = DATA.recentSessions.find((s) => s.patientId === state.session.patientId);
        if (recent) recent.status = 'Hoàn tất';

        renderSessionStep3(root, footerEl);
        showToast('Đã ký xác nhận đơn thuốc an toàn và tự động hủy tệp ghi âm tạm trên RAM!', 'success');
      });
    }
  }

  function renderThreeTierWarningsHtml(safety) {
    const p = safety.patient;
    return `
      <div class="tier-cards-stack">
        <!-- CẤP 3 (ĐỎ — CHẶN CỨNG MỀM · NGHIÊM TRỌNG) -->
        ${
          safety.tier3Triggered
            ? `
              <div class="tier-alert-card ${safety.tier3Resolved ? 'tier-resolved' : 'tier-3'}">
                <div class="tier-card-top">
                  <strong style="font-size:13.5px;color:${safety.tier3Resolved ? 'var(--badge-green-text)' : 'var(--badge-red-text)'};">
                    Cấp 3 · Dị ứng chéo Penicillin
                  </strong>
                  ${
                    safety.tier3Resolved
                      ? renderBadge('Ghi đè có giải trình')
                      : '<span class="badge badge-red">Chặn cứng mềm · Nghiêm trọng</span>'
                  }
                </div>
                <div style="font-size:13px;color:var(--text-primary);line-height:1.5;">
                  Hồ sơ ghi nhận dị ứng Penicillin. Amoxicillin thuộc nhóm Beta-lactam/Penicillin.
                </div>
                ${
                  state.session.tier3OverrideReason
                    ? `
                      <div style="margin-top:8px;padding:8px 11px;border-radius:8px;background:var(--warning-surface);border:1px solid var(--warning-border);font-size:12px;color:#92400E;">
                        <strong>Giải trình đã ký số (${escapeHtml(DATA.doctor.name)}):</strong> ${escapeHtml(state.session.tier3OverrideReason)}
                      </div>
                    `
                    : ''
                }
                <div class="tier-card-actions">
                  <button type="button" class="btn btn-primary btn-sm" id="btn-tier3-switch-drug">
                    Đổi thuốc ngay (Azithromycin)
                  </button>
                  <button type="button" class="btn btn-danger-outline btn-sm" id="btn-tier3-override">
                    Ghi đè & Giải trình
                  </button>
                </div>
              </div>
            `
            : `
              <div class="tier-alert-card tier-resolved">
                <div class="tier-card-top">
                  <strong style="font-size:13.5px;color:var(--badge-green-text);">Cấp 3 · Rà soát dị ứng chéo</strong>
                  ${renderBadge('Đạt')}
                </div>
                <div style="font-size:12.5px;color:var(--text-secondary);">
                  Hoạt chất <strong>${escapeHtml(safety.primaryDrug.name)}</strong> không thuộc nhóm Beta-lactam/Penicillin gây dị ứng cho bệnh nhân.
                </div>
              </div>
            `
        }

        <!-- CẤP 2 (VÀNG — CẢNH BÁO · TRUNG BÌNH) -->
        <div class="tier-alert-card ${safety.tier2Resolved ? 'tier-resolved' : 'tier-2'}">
          <div class="tier-card-top">
            <strong style="font-size:13.5px;color:${safety.tier2Resolved ? 'var(--badge-green-text)' : 'var(--badge-yellow-text)'};">
              Cấp 2 · Kiểm tra liều / Tương tác thuốc
            </strong>
            ${
              state.session.tier2AutoAdjusted
                ? renderBadge('Đã hiệu chỉnh liều')
                : state.session.tier2OverrideReason
                ? renderBadge('Ghi đè có giải trình')
                : '<span class="badge badge-yellow">Cảnh báo · Trung bình</span>'
            }
          </div>
          <div style="font-size:12.5px;color:var(--text-primary);line-height:1.5;">
            ${
              safety.isLowEgfrHighDose
                ? `Cảnh báo liều cao trên nền suy giảm chức năng thận (${escapeHtml(p.egfr)} < 50 mL/phút): Tổng liều ${safety.dailyDoseMg} mg/ngày cần hiệu chỉnh giảm tần suất.`
                : 'Chưa rõ tên thuốc bệnh nhân đang dùng tại nhà (1 viên uống tối hôm trước). Cần rà soát tránh trùng lặp hoạt chất hoặc quá liều cộng dồn.'
            }
          </div>
          ${
            state.session.tier2OverrideReason
              ? `
                <div style="margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--warning-surface);border:1px solid var(--warning-border);font-size:12px;color:#92400E;">
                  <strong>Giải trình đã ký số:</strong> ${escapeHtml(state.session.tier2OverrideReason)}
                </div>
              `
              : ''
          }
          ${
            !safety.tier2Resolved
              ? `
                <div class="tier-card-actions">
                  <button type="button" class="btn btn-warning-outline btn-sm" id="btn-tier2-auto-dose">
                    Chỉnh liều tự động
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-tier2-override">
                    Ghi đè & Giải trình
                  </button>
                </div>
              `
              : ''
          }
        </div>

        <!-- CẤP 1 (XANH — THÔNG TIN) -->
        <div class="tier-alert-card tier-1">
          <div class="tier-card-top">
            <strong style="font-size:13.5px;color:var(--badge-green-text);">Cấp 1 · Hướng dẫn sử dụng</strong>
            <span class="badge badge-green">Thông tin</span>
          </div>
          <div style="font-size:12.5px;color:var(--badge-green-text);line-height:1.5;">
            Nên uống cùng hoặc ngay sau bữa ăn để giảm kích ứng tiêu hóa và duy trì nồng độ hấp thu ổn định.
          </div>
        </div>
      </div>
    `;
  }

  // Modal Giải trình Ghi đè bắt buộc kèm Xác thực chữ ký số bác sĩ & Ghi Audit Log
  function openOverrideJustificationModal({ tierNum, alertTitle, root, footerEl }) {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.classList.remove('hidden');

    const currentReason = tierNum === 3 ? state.session.tier3OverrideReason : state.session.tier2OverrideReason;

    modalRoot.innerHTML = `
      <div class="backdrop-overlay" id="override-modal-backdrop">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="override-modal-title">
          <div class="modal-header">
            <div>
              <h3 class="modal-title" id="override-modal-title">Giải trình chuyên môn & Ghi đè cảnh báo</h3>
              <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">${escapeHtml(alertTitle)}</div>
            </div>
            <button type="button" class="btn-ghost" id="close-override-x">${ICONS.x}</button>
          </div>

          <div class="modal-body">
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
              <label class="form-label" for="override-custom-text">Chi tiết căn cứ lâm sàng (lưu bất biến vào Audit Log)</label>
              <textarea
                id="override-custom-text"
                class="textarea-control"
                rows="3"
                placeholder="Ghi rõ lý do chuyên môn và phương án theo dõi bệnh nhân..."
              >${escapeHtml(currentReason || DATA.overrideReasonPresets[0])}</textarea>
            </div>

            <!-- Khung xác thực chữ ký số bác sĩ -->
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
                  Tôi, <strong>${escapeHtml(DATA.doctor.name)}</strong> (${escapeHtml(DATA.doctor.licenseCode)}), ký số xác nhận chịu trách nhiệm chuyên môn với quyết định ghi đè cảnh báo Cấp ${tierNum}.
                </span>
              </label>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="btn-override-cancel">Hủy bỏ</button>
            <button type="button" class="btn btn-primary" id="btn-override-submit">
              ${ICONS.keySign}
              <span>Ký số & Ghi Nhật ký kiểm toán</span>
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

      if (reasonText.length < 8) {
        showToast('Vui lòng nhập đầy đủ lý do giải trình chuyên môn.', 'warning');
        return;
      }
      if (!signed) {
        showToast('Bắt buộc tích xác thực chữ ký số bác sĩ CKI. Minh Anh trước khi ghi đè.', 'danger');
        return;
      }

      if (tierNum === 3) {
        state.session.tier3OverrideReason = reasonText;
      } else {
        state.session.tier2OverrideReason = reasonText;
      }

      const logEntry = appendImmutableAuditLog({
        alertLevel: tierNum === 3 ? 'Cấp 3 · Nghiêm trọng' : 'Cấp 2 · Trung bình',
        levelBadge: tierNum === 3 ? 'badge-red' : 'badge-yellow',
        alertType: alertTitle.replace(/^Cấp \d · /, ''),
        action: 'Ghi đè có giải trình',
        actionBadge: 'badge-yellow',
        reason: reasonText
      });

      close();
      renderSessionStep3(root, footerEl);
      showToast(`Đã ký số ghi đè và lưu bản ghi bất biến ${logEntry.id} (${logEntry.hash}) vào Nhật ký kiểm toán.`, 'warning');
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
        else if (nav === 'session') navigateTo('queue');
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

    loadPatientIntoSession('BN-001', { ticketLabel: 'Ngoại tuyến' });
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
