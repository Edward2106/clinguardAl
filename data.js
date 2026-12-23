// ClinGuard AI — Dữ liệu lâm sàng chuẩn Bộ Y tế (Offline · Local ASR · Zero-Data-Egress)

window.CLINGUARD_DATA = {
  doctor: {
    initials: 'MA',
    name: 'CKI. Minh Anh',
    role: 'Bác sĩ',
    licenseCode: 'CCHN-048291/BYT',
    digitalCertSerial: 'VN-BYT-SIGN-99482A',
    email: 'minhanh.cki@clinguard.local',
    facility: 'Cơ sở y tế demo',
    department: 'Khoa Khám bệnh',
    room: 'Phòng khám 03'
  },

  departments: [
    'Khoa Khám bệnh',
    'Khoa Tai Mũi Họng',
    'Khoa Nội tổng quát',
    'Khoa Nhi'
  ],

  // Danh sách tiêu biểu trong hệ thống 29 Mẫu bệnh án chuẩn Bộ Y tế
  mohTemplates: [
    {
      code: 'Mẫu 05/BV',
      name: 'Mẫu 05/BV - Bệnh án Tai Mũi Họng',
      shortSpecialty: 'Tai Mũi Họng',
      organPrompt: 'Khám Tai - Mũi - Họng (niêm mạc họng, amidan, thanh quản, hốc mũi, màng nhĩ...)'
    },
    {
      code: 'Mẫu 01/BV',
      name: 'Mẫu 01/BV - Nội khoa',
      shortSpecialty: 'Nội khoa',
      organPrompt: 'Khám Tuần hoàn, Hô hấp, Tiêu hóa, Thận - Tiết niệu, Thần kinh...'
    },
    {
      code: 'Mẫu 02/BV',
      name: 'Mẫu 02/BV - Nhi khoa',
      shortSpecialty: 'Nhi khoa',
      organPrompt: 'Khám thể chất trẻ em, hô hấp, tiêu hóa, dấu hiệu nguy hiểm toàn thân...'
    },
    {
      code: 'Mẫu 10/BV',
      name: 'Mẫu 10/BV - Ngoại khoa',
      shortSpecialty: 'Ngoại khoa',
      organPrompt: 'Khám vùng tổn thương ngoại khoa, bụng ngoại khoa, cơ xương khớp...'
    },
    {
      code: 'Mẫu 12/BV',
      name: 'Mẫu 12/BV - Sản khoa',
      shortSpecialty: 'Sản khoa',
      organPrompt: 'Khám chuyên khoa Sản (tim thai, bề cao tử cung, cơn co, cổ tử cung...)'
    },
    {
      code: 'Mẫu 03/BV',
      name: 'Mẫu 03/BV - Truyền nhiễm',
      shortSpecialty: 'Truyền nhiễm',
      organPrompt: 'Dịch tễ, hội chứng nhiễm trùng, phát ban, dấu hiệu xuất huyết...'
    },
    {
      code: 'Mẫu 06/BV',
      name: 'Mẫu 06/BV - Răng Hàm Mặt',
      shortSpecialty: 'Răng Hàm Mặt',
      organPrompt: 'Khám cung răng, mô nha chu, niêm mạc miệng, khớp thái dương hàm...'
    },
    {
      code: 'Mẫu 07/BV',
      name: 'Mẫu 07/BV - Mắt',
      shortSpecialty: 'Nhãn khoa',
      organPrompt: 'Thị lực MP/MT, nhãn áp, kết mạc, giác mạc, đáy mắt...'
    },
    {
      code: 'Mẫu 28/BV',
      name: 'Mẫu 28/BV - Ngoại trú chung',
      shortSpecialty: 'Ngoại trú chung',
      organPrompt: 'Khám toàn thân và các cơ quan liên quan đợt điều trị ngoại trú...'
    }
  ],

  icdCatalog: [
    'J02.9 - Viêm họng cấp, không đặc hiệu',
    'J02.0 - Viêm họng do liên cầu khuẩn',
    'J03.9 - Viêm amidan cấp',
    'J00 - Viêm mũi họng cấp (cảm thường)',
    'J20.9 - Viêm phế quản cấp',
    'I10 - Tăng huyết áp nguyên phát',
    'K21.9 - Trào ngược dạ dày - thực quản',
    'E11 - Đái tháo đường típ 2'
  ],

  differentialSuggestions: [
    {
      rank: 1,
      code: 'J02.9',
      name: 'Viêm họng cấp',
      fullIcd: 'J02.9 - Viêm họng cấp',
      matchPercent: 89,
      evidence: 'Khởi phát cấp tính 2 ngày với ho khan, đau rát họng rõ khi nuốt, chưa ghi nhận sốt cao hay khó thở.'
    },
    {
      rank: 2,
      code: 'J03.9',
      name: 'Viêm amidan cấp',
      fullIcd: 'J03.9 - Viêm amidan cấp',
      matchPercent: 62,
      evidence: 'Triệu chứng đau họng cấp tương đồng; cần bác sĩ khám thực thể vùng họng – amidan ở Mục IV để phân biệt giả mạc/hốc mủ.'
    },
    {
      rank: 3,
      code: 'J00',
      name: 'Viêm mũi họng cấp',
      fullIcd: 'J00 - Viêm mũi họng cấp',
      matchPercent: 46,
      evidence: 'Có đau rát họng và ho nhẹ nhưng bệnh nhân chưa khai triệu chứng hắt hơi, nghẹt mũi hay chảy dịch mũi trong.'
    }
  ],

  localRagGuideline: {
    sourceTitle: 'Phác đồ Bộ Y tế · Hướng dẫn chẩn đoán & điều trị bệnh Tai Mũi Họng',
    docCode: 'Kho tri thức cục bộ Offline RAG · QĐ 5642/QĐ-BYT & QĐ 708/QĐ-BYT',
    bullets: [
      'Nguyên tắc: Đa số viêm họng cấp do vi rút (70–80%), ưu tiên điều trị triệu chứng, súc họng dung dịch muối sinh lý ấm 0,9%.',
      'Chỉ định kháng sinh khi nghi ngờ/xác định nhiễm vi khuẩn (đặc biệt Liên cầu tan huyết beta nhóm A).',
      'Cảnh báo cơ địa dị ứng Penicillin: Tuyệt đối KHÔNG dùng Amoxicillin / Ampicillin. Phác đồ Bộ Y tế khuyến cáo chuyển sang nhóm Macrolid (Azithromycin 500 mg × 1 lần/ngày trong 3 ngày hoặc Clarithromycin).'
    ]
  },

  kpis: [
    {
      id: 'kpi-sessions',
      label: 'Phiên khám hôm nay',
      value: '14',
      subtext: '+3 so với hôm qua · Xử lý Local ASR',
      trend: 'positive',
      icon: 'activity'
    },
    {
      id: 'kpi-prescriptions',
      label: 'Đơn thuốc đã kiểm tra',
      value: '27',
      subtext: '100% qua Lá chắn xác định 3 cấp',
      trend: 'positive',
      icon: 'shieldCheck'
    },
    {
      id: 'kpi-alerts',
      label: 'Cảnh báo đã chặn',
      value: '5',
      subtext: '2 Cấp 3 (Đỏ) · 3 Cấp 2 (Vàng)',
      trend: 'warning',
      icon: 'alertTriangle'
    },
    {
      id: 'kpi-pending',
      label: 'Phiên chờ xác minh',
      value: '3',
      subtext: 'Cần bác sĩ điền Mục IV & ký duyệt',
      trend: 'info',
      icon: 'clock'
    }
  ],

  recentSessions: [
    {
      sessionId: 'PK-108',
      patientId: 'BN-001',
      patientName: 'Nguyễn An',
      templateShort: 'Mẫu 05/BV · TMH',
      time: '09:15',
      status: 'Đang khám',
      targetStep: 1
    },
    {
      sessionId: 'PK-107',
      patientId: 'BN-014',
      patientName: 'Trần Thị Mai',
      templateShort: 'Mẫu 01/BV · Nội khoa',
      time: '08:40',
      status: 'Chờ xác minh',
      targetStep: 2
    },
    {
      sessionId: 'PK-106',
      patientId: 'BN-009',
      patientName: 'Lê Quốc Huy',
      templateShort: 'Mẫu 01/BV · Nội khoa',
      time: '08:05',
      status: 'Hoàn tất',
      targetStep: 2
    },
    {
      sessionId: 'PK-105',
      patientId: 'BN-022',
      patientName: 'Phạm Thu Hà',
      templateShort: 'Mẫu 01/BV · Nội khoa',
      time: '07:30',
      status: 'Hoàn tất',
      targetStep: 3
    },
    {
      sessionId: 'PK-104',
      patientId: 'BN-017',
      patientName: 'Võ Minh Khoa',
      templateShort: 'Mẫu 10/BV · Ngoại khoa',
      time: '07:10',
      status: 'Nháp',
      targetStep: 1
    }
  ],

  recentSafetyAlerts: [
    {
      id: 'AL-01',
      levelTag: 'Cấp 3 · Nghiêm trọng',
      badgeClass: 'badge-red',
      type: 'Dị ứng chéo Penicillin',
      detail: 'Amoxicillin 500mg · Nguyễn An (BN-001)',
      note: 'Chặn cứng mềm — Yêu cầu đổi nhóm Macrolid hoặc ký số giải trình',
      patientId: 'BN-001'
    },
    {
      id: 'AL-02',
      levelTag: 'Cấp 2 · Trung bình',
      badgeClass: 'badge-yellow',
      type: 'Tương tác thuốc hạ áp',
      detail: 'Ibuprofen + Losartan · Trần Thị Mai (BN-014)',
      note: 'Nguy cơ giảm hiệu lực hạ huyết áp và giảm tưới máu cầu thận',
      patientId: 'BN-014'
    },
    {
      id: 'AL-03',
      levelTag: 'Cấp 2 · Trung bình',
      badgeClass: 'badge-yellow',
      type: 'Hiệu chỉnh liều theo eGFR',
      detail: 'Amoxicillin/Clavulanate · Đỗ Hải Yến (eGFR 44)',
      note: 'Khuyến nghị giảm tần suất dùng thuốc theo độ thanh thải thận',
      patientId: 'BN-036'
    },
    {
      id: 'AL-04',
      levelTag: 'Cấp 1 · Thông tin',
      badgeClass: 'badge-green',
      type: 'Hướng dẫn dùng thuốc tối ưu',
      detail: 'Omeprazole 20mg · Phạm Thu Hà (BN-022)',
      note: 'Đã nhắc uống trước ăn sáng 30 phút để đạt hiệu quả ức chế bơm proton',
      patientId: 'BN-022'
    }
  ],

  weeklySessions: [
    { day: 'T2', fullDay: 'Thứ Hai', count: 12, highlight: false },
    { day: 'T3', fullDay: 'Thứ Ba', count: 15, highlight: false },
    { day: 'T4', fullDay: 'Thứ Tư', count: 11, highlight: false },
    { day: 'T5', fullDay: 'Thứ Năm', count: 18, highlight: false },
    { day: 'T6', fullDay: 'Thứ Sáu (Hôm nay)', count: 14, highlight: true },
    { day: 'T7', fullDay: 'Thứ Bảy', count: 5, highlight: false },
    { day: 'CN', fullDay: 'Chủ Nhật', count: 1, highlight: false }
  ],

  queue: {
    hisSyncTime: '09:15',
    room: 'Phòng khám 03',
    currentTicketId: 'LK-013',
    tickets: [
      {
        stt: '013',
        ticketCode: 'LK-013',
        patientId: 'BN-014',
        patientName: 'Trần Thị Mai',
        age: 42,
        gender: 'Nữ',
        checkInTime: '08:35',
        reason: 'Đau đầu âm ỉ, chóng mặt khi thay đổi tư thế',
        vitals: 'HA 138/86 mmHg · Mạch 82 l/p · Nhiệt độ 36.8°C',
        weight: '54 kg',
        height: '1m58',
        egfr: '84 mL/phút',
        allergyNote: 'Không ghi nhận dị ứng thuốc',
        queueState: 'current'
      },
      {
        stt: '012',
        ticketCode: 'LK-012',
        patientId: 'BN-001',
        patientName: 'Nguyễn An',
        age: 34,
        gender: 'Nam',
        checkInTime: '08:20',
        reason: 'Ho khan, đau rát họng kéo dài 2 ngày',
        vitals: 'HA 120/78 mmHg · Mạch 76 l/p · Nhiệt độ 37.2°C',
        weight: '62 kg',
        height: '1m7',
        egfr: '92 mL/phút',
        allergyNote: 'Dị ứng đã xác nhận: Nhóm Penicillin (nổi mề đay, phù mi mắt)',
        queueState: 'missed'
      },
      {
        stt: '011',
        ticketCode: 'LK-011',
        patientId: 'BN-031',
        patientName: 'Bùi Văn Thành',
        age: 58,
        gender: 'Nam',
        checkInTime: '08:05',
        reason: 'Khó tiêu, nóng rát thượng vị sau ăn',
        vitals: 'HA 130/82 mmHg · Mạch 74 l/p · Nhiệt độ 36.6°C',
        weight: '68 kg',
        height: '1m68',
        egfr: '71 mL/phút',
        allergyNote: 'Không ghi nhận dị ứng thuốc',
        queueState: 'missed'
      }
    ]
  },

  // Hội thoại trực tiếp PhoWhisper Local ASR (mốc 00:08, 00:15, 00:24, 00:31)
  liveTranscriptTemplate: [
    {
      id: 'TR-1',
      time: '00:08',
      startSec: 8,
      durationSec: 4,
      speaker: 'doctor',
      speakerTag: '[Bác sĩ]',
      text: 'Chào anh An, hôm nay anh thấy khó chịu ở đâu mà đi khám?',
      isEvidence: false
    },
    {
      id: 'TR-2',
      time: '00:15',
      startSec: 15,
      durationSec: 5,
      speaker: 'patient',
      speakerTag: '[Bệnh nhân]',
      text: 'Tôi bị ho và đau họng từ hai ngày trước.',
      isEvidence: true
    },
    {
      id: 'TR-3',
      time: '00:24',
      startSec: 24,
      durationSec: 5,
      speaker: 'doctor',
      speakerTag: '[Bác sĩ]',
      text: 'Anh ho khan hay có đờm, ở nhà có cặp nhiệt độ hay dùng thuốc gì chưa?',
      isEvidence: false
    },
    {
      id: 'TR-4',
      time: '00:31',
      startSec: 31,
      durationSec: 6,
      speaker: 'patient',
      speakerTag: '[Bệnh nhân]',
      text: 'Tôi ho khan, rát cổ họng, chưa rõ sốt vì không cặp nhiệt. Tối qua tôi có uống một viên thuốc tại nhà nhưng không nhớ tên.',
      isEvidence: true
    }
  ],

  drugCatalog: [
    {
      name: 'Amoxicillin',
      label: 'Amoxicillin 500mg',
      group: 'Beta-lactam / Penicillin',
      strength: '500 mg',
      strengthMg: 500,
      doseUnitCount: 1,
      route: 'Uống',
      freqNum: 3,
      daysNum: 5,
      unitName: 'viên',
      recommendedMgPerKgDay: '20–40 mg/kg/ngày',
      maxRenalThresholdEgfr: 50,
      instruction: 'Uống cùng hoặc ngay sau bữa ăn với nhiều nước để giảm kích ứng tiêu hóa',
      isPenicillinGroup: true
    },
    {
      name: 'Azithromycin',
      label: 'Azithromycin 500mg',
      group: 'Macrolid (Thay thế an toàn khi dị ứng Penicillin)',
      strength: '500 mg',
      strengthMg: 500,
      doseUnitCount: 1,
      route: 'Uống',
      freqNum: 1,
      daysNum: 3,
      unitName: 'viên',
      recommendedMgPerKgDay: '8–10 mg/kg/ngày',
      maxRenalThresholdEgfr: 30,
      instruction: 'Uống sau bữa ăn 1 giờ, dùng đúng 1 lần/ngày vào giờ cố định',
      isPenicillinGroup: false
    },
    {
      name: 'Cefuroxime',
      label: 'Cefuroxime 500mg',
      group: 'Cephalosporin thế hệ 2',
      strength: '500 mg',
      strengthMg: 500,
      doseUnitCount: 1,
      route: 'Uống',
      freqNum: 2,
      daysNum: 5,
      unitName: 'viên',
      recommendedMgPerKgDay: '15–20 mg/kg/ngày',
      maxRenalThresholdEgfr: 45,
      instruction: 'Uống ngay sau bữa ăn để tăng sinh khả dụng hấp thu',
      isPenicillinGroup: false
    },
    {
      name: 'Paracetamol',
      label: 'Paracetamol 500mg',
      group: 'Giảm đau · Hạ sốt',
      strength: '500 mg',
      strengthMg: 500,
      doseUnitCount: 1,
      route: 'Uống',
      freqNum: 3,
      daysNum: 3,
      unitName: 'viên',
      recommendedMgPerKgDay: 'Tối đa 60 mg/kg/ngày (≤ 4.000 mg/ngày)',
      maxRenalThresholdEgfr: 25,
      instruction: 'Uống sau ăn khi đau rát họng nhiều hoặc sốt ≥ 38.5°C, cách nhau ít nhất 4–6 giờ',
      isPenicillinGroup: false
    },
    {
      name: 'Desloratadine',
      label: 'Desloratadine 5mg',
      group: 'Kháng Histamin H1 thế hệ 2',
      strength: '5 mg',
      strengthMg: 5,
      doseUnitCount: 1,
      route: 'Uống',
      freqNum: 1,
      daysNum: 5,
      unitName: 'viên',
      recommendedMgPerKgDay: 'Liều chuẩn 5 mg/ngày ở người lớn',
      maxRenalThresholdEgfr: 30,
      instruction: 'Uống 1 viên buổi tối sau ăn',
      isPenicillinGroup: false
    }
  ],

  overrideReasonPresets: [
    'Lợi ích vượt trội nguy cơ trên lâm sàng hiện tại',
    'Bệnh nhân đã dung nạp tốt hoạt chất này trong đợt điều trị gần đây',
    'Đã khai thác lại: phản ứng cũ không phải dị ứng miễn dịch qua trung gian IgE',
    'Đã hội chẩn chuyên khoa Dị ứng - Miễn dịch lâm sàng và theo dõi sát tại viện'
  ],

  patients: [
    {
      id: 'BN-001',
      initials: 'NA',
      name: 'Nguyễn An',
      age: 34,
      dob: '12/05/1992',
      gender: 'Nam',
      phone: '0903 128 456',
      weight: '62 kg',
      weightNum: 62,
      height: '1m7',
      egfr: '92 mL/phút',
      egfrNum: 92,
      bloodType: 'O+',
      ticketMode: 'Ngoại tuyến',
      hasAllergy: true,
      allergySummary: 'Penicillin',
      allergyDetail: 'Dị ứng nhóm kháng sinh Penicillin — Tiền sử nổi mề đay toàn thân, phù nhẹ mi mắt (ghi nhận hồ sơ năm 2023).',
      lastVisit: '18/12/2026',
      currentMedsStatus: 'Chưa xác minh',
      currentMedsList: [
        {
          name: 'Thuốc uống tại nhà chưa rõ tên',
          dose: '1 viên uống tối hôm trước',
          note: 'Bệnh nhân tự uống giảm khó chịu họng, chưa mang theo vỉ thuốc để định danh hoạt chất'
        }
      ],
      medicalHistory: [
        'Viêm mũi dị ứng thời tiết nhẹ (tái phát ngắn ngày khi chuyển mùa lạnh)',
        'Chức năng gan, thận bình thường (eGFR 92 mL/phút/1.73m²)',
        'Chưa ghi nhận tăng huyết áp, đái tháo đường hay hen phế quản'
      ],
      lastVisitSummary: {
        date: '18/12/2026',
        department: 'Khoa Khám bệnh',
        templateUsed: 'Mẫu 05/BV - Bệnh án Tai Mũi Họng',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'J00 - Viêm mũi họng cấp',
        vitals: 'HA 118/76 mmHg · Mạch 74 l/p · Nhiệt độ 37.0°C · eGFR 92 mL/phút',
        summary: 'Nghẹt mũi nhẹ, rát họng 3 ngày. Niêm mạc họng hồng, không giả mạc, phổi thông khí rõ. Đã hướng dẫn súc họng nước muối ấm và ghi chú cảnh báo đỏ tránh kê nhóm Penicillin.'
      },
      visitHistory: [
        { date: '21/12/2026', code: 'PK-108', template: 'Mẫu 05/BV - Tai Mũi Họng', diagnosis: 'J02.9 - Viêm họng cấp (Đang khám)', doctor: 'CKI. Minh Anh', status: 'Đang khám' },
        { date: '18/12/2026', code: 'PK-089', template: 'Mẫu 05/BV - Tai Mũi Họng', diagnosis: 'J00 - Viêm mũi họng cấp', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' },
        { date: '04/08/2026', code: 'PK-041', template: 'Mẫu 05/BV - Tai Mũi Họng', diagnosis: 'J30.4 - Viêm mũi dị ứng', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' }
      ]
    },
    {
      id: 'BN-014',
      initials: 'TM',
      name: 'Trần Thị Mai',
      age: 42,
      dob: '24/09/1984',
      gender: 'Nữ',
      phone: '0912 445 789',
      weight: '54 kg',
      weightNum: 54,
      height: '1m58',
      egfr: '84 mL/phút',
      egfrNum: 84,
      bloodType: 'A+',
      ticketMode: 'LK-013',
      hasAllergy: false,
      allergySummary: 'Không ghi nhận',
      allergyDetail: 'Chưa ghi nhận tiền sử dị ứng thuốc hoặc thực phẩm.',
      lastVisit: '21/12/2026',
      currentMedsStatus: 'Losartan 50 mg',
      currentMedsList: [
        { name: 'Losartan 50 mg', dose: '1 viên uống buổi sáng', note: 'Kiểm soát tăng huyết áp độ 1 liên tục 2 năm' }
      ],
      medicalHistory: ['Tăng huyết áp nguyên phát (I10)', 'Rối loạn tiền đình ngoại biên'],
      lastVisitSummary: {
        date: '21/12/2026',
        department: 'Khoa Khám bệnh',
        templateUsed: 'Mẫu 01/BV - Nội khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'H81.9 - Rối loạn chức năng tiền đình / I10',
        vitals: 'HA 138/86 mmHg · Mạch 82 l/p · Nhiệt độ 36.8°C · eGFR 84 mL/phút',
        summary: 'Đau đầu âm ỉ vùng chẩm kèm choáng tư thế. Đang chờ bác sĩ điền khám thần kinh khu trú ở Mục IV.'
      },
      visitHistory: [
        { date: '21/12/2026', code: 'PK-107', template: 'Mẫu 01/BV - Nội khoa', diagnosis: 'H81.9 - Rối loạn tiền đình / THA', doctor: 'CKI. Minh Anh', status: 'Chờ xác minh' }
      ]
    },
    {
      id: 'BN-009',
      initials: 'QH',
      name: 'Lê Quốc Huy',
      age: 29,
      dob: '08/03/1997',
      gender: 'Nam',
      phone: '0987 651 230',
      weight: '70 kg',
      weightNum: 70,
      height: '1m74',
      egfr: '104 mL/phút',
      egfrNum: 104,
      bloodType: 'B+',
      ticketMode: 'LK-008',
      hasAllergy: false,
      allergySummary: 'Không ghi nhận',
      allergyDetail: 'Chưa ghi nhận tiền sử dị ứng thuốc.',
      lastVisit: '21/12/2026',
      currentMedsStatus: 'Không dùng thuốc nền',
      currentMedsList: [],
      medicalHistory: ['Thể trạng khỏe mạnh, không có bệnh mạn tính'],
      lastVisitSummary: {
        date: '21/12/2026',
        department: 'Khoa Khám bệnh',
        templateUsed: 'Mẫu 01/BV - Nội khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'J20.9 - Viêm phế quản cấp',
        vitals: 'HA 122/78 mmHg · Mạch 80 l/p · Nhiệt độ 37.4°C · eGFR 104 mL/phút',
        summary: 'Ho đờm trắng 4 ngày, phổi không ran ẩm. Đã hoàn tất bệnh án Mẫu 01/BV và xác nhận đơn thuốc.'
      },
      visitHistory: [
        { date: '21/12/2026', code: 'PK-106', template: 'Mẫu 01/BV - Nội khoa', diagnosis: 'J20.9 - Viêm phế quản cấp', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' }
      ]
    },
    {
      id: 'BN-022',
      initials: 'TH',
      name: 'Phạm Thu Hà',
      age: 37,
      dob: '19/11/1989',
      gender: 'Nữ',
      phone: '0938 220 914',
      weight: '51 kg',
      weightNum: 51,
      height: '1m60',
      egfr: '95 mL/phút',
      egfrNum: 95,
      bloodType: 'O+',
      ticketMode: 'LK-006',
      hasAllergy: true,
      allergySummary: 'Ibuprofen (NSAIDs)',
      allergyDetail: 'Dị ứng nhóm kháng viêm không steroid (Ibuprofen, Aspirin) — phù mạch môi.',
      lastVisit: '21/12/2026',
      currentMedsStatus: 'Omeprazole 20 mg',
      currentMedsList: [
        { name: 'Omeprazole 20 mg', dose: '1 viên trước ăn sáng 30 phút', note: 'Điều trị trào ngược dạ dày - thực quản tuần thứ 3' }
      ],
      medicalHistory: ['Trào ngược dạ dày - thực quản (K21.9)', 'Tiền sử dị ứng NSAIDs'],
      lastVisitSummary: {
        date: '21/12/2026',
        department: 'Khoa Khám bệnh',
        templateUsed: 'Mẫu 01/BV - Nội khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'K21.9 - Trào ngược dạ dày - thực quản',
        vitals: 'HA 114/72 mmHg · Mạch 72 l/p · eGFR 95 mL/phút',
        summary: 'Đáp ứng tốt sau 2 tuần dùng PPI, giảm hẳn nóng rát sau xương ức.'
      },
      visitHistory: [
        { date: '21/12/2026', code: 'PK-105', template: 'Mẫu 01/BV - Nội khoa', diagnosis: 'K21.9 - Trào ngược dạ dày - thực quản', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' }
      ]
    },
    {
      id: 'BN-017',
      initials: 'MK',
      name: 'Võ Minh Khoa',
      age: 46,
      dob: '03/07/1980',
      gender: 'Nam',
      phone: '0974 819 302',
      weight: '74 kg',
      weightNum: 74,
      height: '1m72',
      egfr: '88 mL/phút',
      egfrNum: 88,
      bloodType: 'AB+',
      ticketMode: 'LK-004',
      hasAllergy: false,
      allergySummary: 'Không ghi nhận',
      allergyDetail: 'Chưa ghi nhận tiền sử dị ứng.',
      lastVisit: '21/12/2026',
      currentMedsStatus: 'Viên sủi giảm đau tự mua',
      currentMedsList: [
        { name: 'Viên sủi Paracetamol 500 mg', dose: '3 viên/ngày tại nhà', note: 'Lưu ý tổng liều ngày khi kê thêm thuốc giảm đau' }
      ],
      medicalHistory: ['Gan nhiễm mỡ độ 1', 'Đau cơ thắt lưng cơ năng'],
      lastVisitSummary: {
        date: '21/12/2026',
        department: 'Khoa Khám bệnh',
        templateUsed: 'Mẫu 10/BV - Ngoại khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'M54.5 - Đau thắt lưng cơ năng',
        vitals: 'HA 126/80 mmHg · Mạch 78 l/p · eGFR 88 mL/phút',
        summary: 'Căng cơ cạnh sống thắt lưng sau mang vác, không chèn ép rễ thần kinh.'
      },
      visitHistory: [
        { date: '21/12/2026', code: 'PK-104', template: 'Mẫu 10/BV - Ngoại khoa', diagnosis: 'M54.5 - Đau thắt lưng cơ năng', doctor: 'CKI. Minh Anh', status: 'Nháp' }
      ]
    },
    {
      id: 'BN-025',
      initials: 'NL',
      name: 'Đặng Ngọc Linh',
      age: 9,
      dob: '14/02/2017',
      gender: 'Nữ',
      phone: '0965 303 881',
      weight: '28 kg',
      weightNum: 28,
      height: '1m32',
      egfr: '110 mL/phút',
      egfrNum: 110,
      bloodType: 'A+',
      ticketMode: 'LK-003',
      hasAllergy: true,
      allergySummary: 'Sulfonamide',
      allergyDetail: 'Dị ứng nhóm Sulfonamide (Cotrimoxazole) — phát ban đỏ ngứa hai cẳng tay.',
      lastVisit: '20/12/2026',
      currentMedsStatus: 'Không dùng thuốc nền',
      currentMedsList: [],
      medicalHistory: ['Bệnh nhi 9 tuổi, viêm mũi xoang tái phát mùa lạnh'],
      lastVisitSummary: {
        date: '20/12/2026',
        department: 'Khoa Nhi',
        templateUsed: 'Mẫu 02/BV - Nhi khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'J01.9 - Viêm xoang cấp ở trẻ em',
        vitals: 'Mạch 92 l/p · Nhiệt độ 37.3°C · Cân nặng 28 kg',
        summary: 'Tính liều kháng sinh chặt chẽ theo cân nặng trẻ em (mg/kg/ngày) trên Mẫu 02/BV - Nhi khoa.'
      },
      visitHistory: [
        { date: '20/12/2026', code: 'PK-098', template: 'Mẫu 02/BV - Nhi khoa', diagnosis: 'J01.9 - Viêm xoang cấp', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' }
      ]
    },
    {
      id: 'BN-031',
      initials: 'VT',
      name: 'Bùi Văn Thành',
      age: 58,
      dob: '29/10/1968',
      gender: 'Nam',
      phone: '0918 552 109',
      weight: '68 kg',
      weightNum: 68,
      height: '1m68',
      egfr: '71 mL/phút',
      egfrNum: 71,
      bloodType: 'O+',
      ticketMode: 'LK-011',
      hasAllergy: false,
      allergySummary: 'Không ghi nhận',
      allergyDetail: 'Không ghi nhận dị ứng thuốc.',
      lastVisit: '19/12/2026',
      currentMedsStatus: 'Atorvastatin 10 mg',
      currentMedsList: [
        { name: 'Atorvastatin 10 mg', dose: '1 viên buổi tối', note: 'Điều trị rối loạn lipid máu' }
      ],
      medicalHistory: ['Rối loạn lipid máu', 'Viêm dạ dày - tá tràng mạn'],
      lastVisitSummary: {
        date: '19/12/2026',
        department: 'Khoa Khám bệnh',
        templateUsed: 'Mẫu 01/BV - Nội khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'K29.7 - Viêm dạ dày - tá tràng',
        vitals: 'HA 130/82 mmHg · Mạch 74 l/p · eGFR 71 mL/phút',
        summary: 'Đầy hơi, nóng rát thượng vị sau ăn. Đang chờ gọi lại lượt khám sáng nay.'
      },
      visitHistory: [
        { date: '19/12/2026', code: 'PK-093', template: 'Mẫu 01/BV - Nội khoa', diagnosis: 'K29.7 - Viêm dạ dày - tá tràng', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' }
      ]
    },
    {
      id: 'BN-036',
      initials: 'HY',
      name: 'Đỗ Hải Yến',
      age: 67,
      dob: '11/01/1959',
      gender: 'Nữ',
      phone: '0909 741 668',
      weight: '55 kg',
      weightNum: 55,
      height: '1m55',
      egfr: '44 mL/phút',
      egfrNum: 44,
      bloodType: 'B+',
      ticketMode: 'LK-002',
      hasAllergy: false,
      allergySummary: 'Không ghi nhận',
      allergyDetail: 'Không ghi nhận tiền sử dị ứng thuốc.',
      lastVisit: '18/12/2026',
      currentMedsStatus: 'Metformin 500 mg · Amlodipine 5 mg',
      currentMedsList: [
        { name: 'Metformin 500 mg', dose: '1 viên × 2 lần/ngày', note: 'Theo dõi sát chức năng thận do eGFR 44 mL/phút' },
        { name: 'Amlodipine 5 mg', dose: '1 viên buổi sáng', note: 'Kiểm soát huyết áp' }
      ],
      medicalHistory: ['Đái tháo đường típ 2 (E11)', 'Tăng huyết áp (I10)', 'Bệnh thận mạn giai đoạn 3a (eGFR 44 mL/phút)'],
      lastVisitSummary: {
        date: '18/12/2026',
        department: 'Khoa Nội tổng quát',
        templateUsed: 'Mẫu 01/BV - Nội khoa',
        doctor: 'CKI. Minh Anh',
        diagnosis: 'E11 - Đái tháo đường típ 2 kèm suy giảm eGFR giai đoạn 3a',
        vitals: 'HA 128/78 mmHg · Đường huyết đói 6.2 mmol/L · eGFR 44 mL/phút',
        summary: 'Cần hiệu chỉnh giảm liều các kháng sinh thải trừ qua thận khi eGFR < 50 mL/phút.'
      },
      visitHistory: [
        { date: '18/12/2026', code: 'PK-087', template: 'Mẫu 01/BV - Nội khoa', diagnosis: 'E11 - Đái tháo đường típ 2 · CKD 3a', doctor: 'CKI. Minh Anh', status: 'Hoàn tất' }
      ]
    }
  ],

  // 8 Bệnh án chuẩn cấu trúc Bộ Y tế (Mục I -> Mục V)
  medicalRecords: [
    {
      id: 'BA-0008',
      patientId: 'BN-001',
      patientName: 'Nguyễn An',
      templateCode: 'Mẫu 05/BV',
      templateName: 'Mẫu 05/BV - Bệnh án Tai Mũi Họng',
      specialty: 'Tai Mũi Họng',
      diagnosis: 'J02.9 - Viêm họng cấp',
      date: '21/12/2026 · 09:15',
      doctor: 'CKI. Minh Anh',
      status: 'Nháp',
      mohSections: {
        lyDoKham: 'Ho, đau họng từ hai ngày trước.',
        quaTrinhBenhLy: 'Khởi phát cách 2 ngày, bệnh nhân xuất hiện ho khan kèm đau rát họng tăng khi nuốt, chưa rõ sốt. Tối qua có tự uống 1 viên thuốc tại nhà nhưng không nhớ tên.',
        tienSu: 'Bản thân: Viêm mũi dị ứng thời tiết nhẹ. Dị ứng thuốc: Dị ứng nhóm Penicillin (nổi mề đay, phù nhẹ mi mắt — trích xuất từ hồ sơ cũ).',
        khamLamSang: 'Toàn thân: Tỉnh, tiếp xúc tốt, HA 120/78 mmHg, Mạch 76 lần/phút, Nhiệt độ 37.2°C. Chuyên khoa Tai Mũi Họng: Niêm mạc thành sau họng xung huyết đỏ nhẹ, hai amidan không sưng mủ, không giả mạc, hạch góc hàm không sờ chạm.',
        chanDoanDieuTri: 'Chẩn đoán xác định: J02.9 - Viêm họng cấp. Hướng điều trị: Kháng sinh thay thế nhóm Macrolid (tránh tuyệt đối Penicillin/Beta-lactam), súc họng dung dịch NaCl 0,9% ấm, theo dõi thân nhiệt.'
      }
    },
    {
      id: 'BA-0007',
      patientId: 'BN-014',
      patientName: 'Trần Thị Mai',
      templateCode: 'Mẫu 01/BV',
      templateName: 'Mẫu 01/BV - Nội khoa',
      specialty: 'Nội khoa',
      diagnosis: 'H81.9 - Rối loạn chức năng tiền đình / I10',
      date: '21/12/2026 · 08:40',
      doctor: 'CKI. Minh Anh',
      status: 'Cần duyệt',
      mohSections: {
        lyDoKham: 'Đau đầu âm ỉ vùng gáy kèm chóng mặt khi thay đổi tư thế.',
        quaTrinhBenhLy: 'Từ sáng hôm qua bệnh nhân thấy choáng xoay tròn thoáng qua khi ngồi dậy từ tư thế nằm, không nôn, không ù tai.',
        tienSu: 'Tăng huyết áp nguyên phát 2 năm đang dùng Losartan 50 mg mỗi sáng. Không ghi nhận dị ứng thuốc.',
        khamLamSang: 'Toàn thân: Tỉnh, HA 138/86 mmHg, Mạch 82 lần/phút. Thần kinh: Không yếu liệt chi, nghiệm pháp Romberg dương tính nhẹ, tim đều, phổi thông khí rõ.',
        chanDoanDieuTri: 'Chẩn đoán xác định: H81.9 - Rối loạn tiền đình ngoại biên / I10 - Tăng huyết áp độ 1. Hướng điều trị: Betahistine 16 mg, duy trì Losartan, tránh kê NSAIDs.'
      }
    },
    {
      id: 'BA-0006',
      patientId: 'BN-009',
      patientName: 'Lê Quốc Huy',
      templateCode: 'Mẫu 01/BV',
      templateName: 'Mẫu 01/BV - Nội khoa',
      specialty: 'Nội khoa',
      diagnosis: 'J20.9 - Viêm phế quản cấp',
      date: '21/12/2026 · 08:05',
      doctor: 'CKI. Minh Anh',
      status: 'Đã duyệt',
      mohSections: {
        lyDoKham: 'Ho khạc đờm trắng loãng kéo dài 4 ngày.',
        quaTrinhBenhLy: 'Ho từng cơn nhất là về đêm và sáng sớm, tức nhẹ sau xương ức khi ho nhiều, không khó thở, sốt nhẹ 37.4°C.',
        tienSu: 'Khỏe mạnh, không hút thuốc lá, không ghi nhận tiền sử dị ứng thuốc.',
        khamLamSang: 'Toàn thân: Thể trạng tốt (70 kg, 1m74), SpO2 98%. Hô hấp: Lồng ngực cân đối, phổi rải rác ít ran ngáy nhẹ hai đáy, giảm sau khi ho.',
        chanDoanDieuTri: 'Chẩn đoán xác định: J20.9 - Viêm phế quản cấp chưa biến chứng. Hướng điều trị: Long đờm Acetylcysteine 200 mg, uống ấm 2 lít nước/ngày.'
      }
    },
    {
      id: 'BA-0005',
      patientId: 'BN-022',
      patientName: 'Phạm Thu Hà',
      templateCode: 'Mẫu 01/BV',
      templateName: 'Mẫu 01/BV - Nội khoa',
      specialty: 'Nội khoa',
      diagnosis: 'K21.9 - Trào ngược dạ dày - thực quản',
      date: '21/12/2026 · 07:30',
      doctor: 'CKI. Minh Anh',
      status: 'Đã duyệt',
      mohSections: {
        lyDoKham: 'Tái khám theo hẹn đánh giá đáp ứng điều trị trào ngược.',
        quaTrinhBenhLy: 'Sau 14 ngày điều trị PPI, triệu chứng ợ chua và nóng rát sau xương ức giảm hơn 70%, không nuốt nghẹn.',
        tienSu: 'Trào ngược dạ dày thực quản. Dị ứng thuốc: Dị ứng Ibuprofen và nhóm NSAIDs (phù môi).',
        khamLamSang: 'Toàn thân: HA 114/72 mmHg, Mạch 72 lần/phút. Tiêu hóa: Bụng mềm, ấn thượng vị không đau, gan lách không sờ chạm.',
        chanDoanDieuTri: 'Chẩn đoán xác định: K21.9 - Trào ngược dạ dày - thực quản đáp ứng tốt. Hướng điều trị: Duy trì Omeprazole 20 mg trước ăn sáng 30 phút thêm 2 tuần.'
      }
    },
    {
      id: 'BA-0004',
      patientId: 'BN-017',
      patientName: 'Võ Minh Khoa',
      templateCode: 'Mẫu 10/BV',
      templateName: 'Mẫu 10/BV - Ngoại khoa',
      specialty: 'Ngoại khoa',
      diagnosis: 'M54.5 - Đau thắt lưng cơ năng',
      date: '21/12/2026 · 07:10',
      doctor: 'CKI. Minh Anh',
      status: 'Nháp',
      mohSections: {
        lyDoKham: 'Đau mỏi vùng cột sống thắt lưng sau khi khiêng đồ nặng.',
        quaTrinhBenhLy: 'Đau khởi phát chiều hôm qua, không lan xuống chân, không tê bì. Bệnh nhân đã tự uống 3 viên sủi Paracetamol tại nhà.',
        tienSu: 'Gan nhiễm mỡ độ 1. Không ghi nhận dị ứng thuốc.',
        khamLamSang: 'Cơ xương khớp: Cột sống thắt lưng trục thẳng, ấn căng nhẹ khối cơ cạnh sống L3–L5, nghiệm pháp Lasègue âm tính hai bên.',
        chanDoanDieuTri: 'Chẩn đoán xác định: M54.5 - Đau thắt lưng cơ năng. Hướng điều trị: Giãn cơ, kiểm soát tổng liều Paracetamol dưới 3.000 mg/ngày.'
      }
    },
    {
      id: 'BA-0003',
      patientId: 'BN-025',
      patientName: 'Đặng Ngọc Linh',
      templateCode: 'Mẫu 02/BV',
      templateName: 'Mẫu 02/BV - Nhi khoa',
      specialty: 'Nhi khoa',
      diagnosis: 'J01.9 - Viêm mũi xoang cấp trẻ em',
      date: '20/12/2026 · 15:20',
      doctor: 'CKI. Minh Anh',
      status: 'Đã duyệt',
      mohSections: {
        lyDoKham: 'Trẻ nghẹt mũi hai bên, chảy dịch mũi đục 5 ngày.',
        quaTrinhBenhLy: 'Trẻ 9 tuổi (28 kg) sổ mũi kéo dài, ho húng hắng khi nằm ngủ do dịch chảy thành sau họng, sốt nhẹ 37.3°C.',
        tienSu: 'Tiêm chủng đầy đủ theo chương trình TCMR. Dị ứng thuốc: Kháng sinh nhóm Sulfonamide.',
        khamLamSang: 'Nhi khoa & TMH: Trẻ tỉnh, không rút lõm lồng ngực. Cuốn mũi dưới phù nề, khe mũi giữa có dịch nhầy đục.',
        chanDoanDieuTri: 'Chẩn đoán xác định: J01.9 - Viêm mũi xoang cấp. Hướng điều trị: Tính liều theo cân nặng 28 kg, vệ sinh mũi ưu trương, tránh Sulfonamide.'
      }
    },
    {
      id: 'BA-0002',
      patientId: 'BN-031',
      patientName: 'Bùi Văn Thành',
      templateCode: 'Mẫu 01/BV',
      templateName: 'Mẫu 01/BV - Nội khoa',
      specialty: 'Nội khoa',
      diagnosis: 'K29.7 - Viêm dạ dày - tá tràng mạn',
      date: '19/12/2026 · 10:15',
      doctor: 'CKI. Minh Anh',
      status: 'Đã duyệt',
      mohSections: {
        lyDoKham: 'Đầy bụng, nóng rát thượng vị sau ăn 1 tuần nay.',
        quaTrinhBenhLy: 'Đau âm ỉ vùng thượng vị tăng khi ăn đồ chua hoặc ăn trễ bữa, không nôn ra máu, không đi ngoài phân đen.',
        tienSu: 'Rối loạn lipid máu đang dùng Atorvastatin 10 mg buổi tối. Không dị ứng thuốc.',
        khamLamSang: 'Toàn thân: HA 130/82 mmHg. Tiêu hóa: Bụng mềm, ấn tức nhẹ điểm thượng vị, không phản ứng thành bụng.',
        chanDoanDieuTri: 'Chẩn đoán xác định: K29.7 - Đợt cấp viêm dạ dày - tá tràng mạn. Hướng điều trị: Esomeprazole 40 mg và hỗn dịch bao niêm mạc cách xa thuốc mỡ máu.'
      }
    },
    {
      id: 'BA-0001',
      patientId: 'BN-036',
      patientName: 'Đỗ Hải Yến',
      templateCode: 'Mẫu 01/BV',
      templateName: 'Mẫu 01/BV - Nội khoa',
      specialty: 'Nội khoa',
      diagnosis: 'E11 - Đái tháo đường típ 2 · CKD giai đoạn 3a',
      date: '18/12/2026 · 09:00',
      doctor: 'CKI. Minh Anh',
      status: 'Đã duyệt',
      mohSections: {
        lyDoKham: 'Tái khám định kỳ bệnh mạn tính hằng tháng.',
        quaTrinhBenhLy: 'Bệnh nhân tuân thủ thuốc đều đặn, không có cơn hạ đường huyết, tiểu bình thường.',
        tienSu: 'Đái tháo đường típ 2, Tăng huyết áp, suy giảm chức năng thận mạn mức độ nhẹ - trung bình (eGFR 44 mL/phút).',
        khamLamSang: 'Toàn thân: HA 128/78 mmHg, Cân nặng 55 kg. Xét nghiệm: Glucose đói 6.2 mmol/L, HbA1c 6.5%, eGFR 44 mL/phút/1.73m².',
        chanDoanDieuTri: 'Chẩn đoán xác định: E11 - Đái tháo đường típ 2 kiểm soát ổn định / N18.3 - Bệnh thận mạn giai đoạn 3a. Hướng điều trị: Duy trì phác đồ, kiểm soát liều theo eGFR.'
      }
    }
  ],

  prescriptions: [
    {
      id: 'DT-0008',
      patientId: 'BN-001',
      patientName: 'Nguyễn An',
      date: '21/12/2026',
      dateGroup: 'today',
      doctorSession: 'CKI. Minh Anh · PK-108',
      status: 'Cần xem xét',
      shieldStatus: 'Có cảnh báo',
      itemsSummary: 'Amoxicillin 500mg (15 viên) — Cảnh báo Cấp 3: Dị ứng chéo Penicillin'
    },
    {
      id: 'DT-0007',
      patientId: 'BN-014',
      patientName: 'Trần Thị Mai',
      date: '21/12/2026',
      dateGroup: 'today',
      doctorSession: 'CKI. Minh Anh · PK-107',
      status: 'Cần xem xét',
      shieldStatus: 'Có cảnh báo',
      itemsSummary: 'Betahistine 16mg, Ibuprofen 400mg — Cảnh báo Cấp 2: Tương tác Losartan'
    },
    {
      id: 'DT-0006',
      patientId: 'BN-009',
      patientName: 'Lê Quốc Huy',
      date: '21/12/2026',
      dateGroup: 'today',
      doctorSession: 'CKI. Minh Anh · PK-106',
      status: 'Đã xác nhận',
      shieldStatus: 'Đã rà soát',
      itemsSummary: 'Acetylcysteine 200mg (15 gói), Siro thảo dược giảm ho (1 chai)'
    },
    {
      id: 'DT-0005',
      patientId: 'BN-022',
      patientName: 'Phạm Thu Hà',
      date: '21/12/2026',
      dateGroup: 'today',
      doctorSession: 'CKI. Minh Anh · PK-105',
      status: 'Đã xác nhận',
      shieldStatus: 'Đã rà soát',
      itemsSummary: 'Omeprazole 20mg (14 viên), Hỗn dịch Alginate (14 gói)'
    },
    {
      id: 'DT-0004',
      patientId: 'BN-017',
      patientName: 'Võ Minh Khoa',
      date: '21/12/2026',
      dateGroup: 'today',
      doctorSession: 'CKI. Minh Anh · PK-104',
      status: 'Nháp',
      shieldStatus: 'Chưa kiểm tra',
      itemsSummary: 'Paracetamol 500mg, Eperisone 50mg (Đang soạn nháp)'
    },
    {
      id: 'DT-0003',
      patientId: 'BN-025',
      patientName: 'Đặng Ngọc Linh',
      date: '20/12/2026',
      dateGroup: 'week',
      doctorSession: 'CKI. Minh Anh · PK-098',
      status: 'Đã xác nhận',
      shieldStatus: 'Đã rà soát',
      itemsSummary: 'Azithromycin 250mg (3 gói — tính theo cân nặng 28 kg)'
    },
    {
      id: 'DT-0002',
      patientId: 'BN-031',
      patientName: 'Bùi Văn Thành',
      date: '19/12/2026',
      dateGroup: 'week',
      doctorSession: 'CKI. Minh Anh · PK-093',
      status: 'Đã xác nhận',
      shieldStatus: 'Đã rà soát',
      itemsSummary: 'Esomeprazole 40mg (14 viên), Phosphalugel (20 gói)'
    },
    {
      id: 'DT-0001',
      patientId: 'BN-036',
      patientName: 'Đỗ Hải Yến',
      date: '18/12/2026',
      dateGroup: 'week',
      doctorSession: 'CKI. Minh Anh · PK-087',
      status: 'Đã xác nhận',
      shieldStatus: 'Đã rà soát',
      itemsSummary: 'Metformin 500mg (56 viên · đã hiệu chỉnh theo eGFR 44), Amlodipine 5mg'
    }
  ],

  // Nhật ký kiểm toán bất biến (Append-only Audit Log)
  auditLogs: [
    {
      id: 'AUD-0904',
      timestamp: '21/12/2026 · 08:44:12',
      doctor: 'CKI. Minh Anh',
      patient: 'Trần Thị Mai (BN-014)',
      alertLevel: 'Cấp 2 · Trung bình',
      levelBadge: 'badge-yellow',
      alertType: 'Tương tác NSAID + Losartan',
      action: 'Đã chặn & đổi thuốc',
      actionBadge: 'badge-green',
      reason: 'Loại bỏ Ibuprofen khỏi đơn, chuyển sang Paracetamol đơn thuần để bảo toàn hiệu lực kiểm soát huyết áp.',
      hash: 'sha256:8f4c2e91...b710d3a4'
    },
    {
      id: 'AUD-0903',
      timestamp: '20/12/2026 · 15:26:05',
      doctor: 'CKI. Minh Anh',
      patient: 'Đặng Ngọc Linh (BN-025)',
      alertLevel: 'Cấp 3 · Nghiêm trọng',
      levelBadge: 'badge-red',
      alertType: 'Dị ứng kháng sinh Sulfonamide',
      action: 'Đã chặn & đổi thuốc',
      actionBadge: 'badge-green',
      reason: 'Đổi Cotrimoxazole sang Azithromycin tính liều chuẩn 10 mg/kg/ngày theo cân nặng bệnh nhi 28 kg.',
      hash: 'sha256:3a91d04f...62c8e119'
    },
    {
      id: 'AUD-0902',
      timestamp: '19/12/2026 · 10:21:48',
      doctor: 'CKI. Minh Anh',
      patient: 'Bùi Văn Thành (BN-031)',
      alertLevel: 'Cấp 2 · Trung bình',
      levelBadge: 'badge-yellow',
      alertType: 'Thời điểm dùng Antacid & Statin',
      action: 'Ghi đè có giải trình',
      actionBadge: 'badge-yellow',
      reason: 'Lợi ích vượt trội nguy cơ — Đã ghi rõ hướng dẫn uống hỗn dịch bao niêm mạc cách Atorvastatin tối thiểu 2 giờ.',
      hash: 'sha256:c71e5502...904fa82b'
    },
    {
      id: 'AUD-0901',
      timestamp: '18/12/2026 · 09:11:30',
      doctor: 'CKI. Minh Anh',
      patient: 'Đỗ Hải Yến (BN-036)',
      alertLevel: 'Cấp 2 · Trung bình',
      levelBadge: 'badge-yellow',
      alertType: 'Ngưỡng liều Metformin trên eGFR 44',
      action: 'Ghi đè có giải trình',
      actionBadge: 'badge-yellow',
      reason: 'Bệnh nhân đã dung nạp tốt liều tối đa 1.000 mg/ngày (eGFR 44 mL/phút nằm trong ngưỡng cho phép 30–45 mL/phút khi theo dõi sát).',
      hash: 'sha256:5d08b7a3...11fe49c0'
    }
  ],

  // Danh mục biểu mẫu bệnh án điện tử cho luồng Phiên khám mới
  sessionFormTemplates: [
    { id: 'BA_01_NOI_KHOA', label: 'Bệnh án Nội khoa', specialtyName: 'Nội khoa' },
    { id: 'BA_02_NHI_KHOA', label: 'Bệnh án Nhi khoa', specialtyName: 'Nhi khoa' },
    { id: 'BA_05_TAI_MUI_HONG', label: 'Bệnh án Tai Mũi Họng', specialtyName: 'Tai Mũi Họng' },
    { id: 'BA_10_NGOAI_KHOA', label: 'Bệnh án Ngoại khoa', specialtyName: 'Ngoại khoa' },
    { id: 'BA_12_SAN_KHOA', label: 'Bệnh án Sản khoa', specialtyName: 'Sản khoa' }
  ],

  // 3 Kịch bản hội thoại mẫu cho Bước 1 -> Bước 2 -> Bước 3
  sessionScenarios: [
    {
      id: 'sc-htn',
      title: 'Nội khoa · Đau đầu – tăng huyết áp',
      subtitle: 'Nam 54 tuổi, đau đầu vùng chẩm, đang dùng Losartan 50mg mỗi sáng',
      templateId: 'BA_01_NOI_KHOA',
      demographics: {
        age: '54',
        gender: 'Nam (M)',
        weight: '68',
        creatinine: '1,1'
      },
      lyDoVaoVien: 'Đau đầu vùng chẩm kèm choáng nhẹ buổi sáng',
      quaTrinhBenhLy: 'Khởi phát 3 ngày nay, đau âm ỉ vùng gáy, đo huyết áp tại nhà 155/95 mmHg.',
      historyCards: {
        personalFamily: [
          { text: 'Tăng huyết áp nguyên phát 4 năm', utt: 'UTT_02' }
        ],
        allergy: [],
        currentMeds: [
          { text: 'Losartan 50mg mỗi sáng', utt: 'UTT_05' }
        ],
        physicalExam: [
          { text: 'Huyết áp 150/92 mmHg, tim đều rõ, phổi không ran', utt: 'UTT_06' }
        ]
      },
      icdInput: 'I10',
      specialtyFields: {
        eatSleep: { text: 'Ăn bình thường, ngủ kém do đau đầu', utt: 'UTT_03' },
        chronicMgmt: { text: 'Uống Losartan 50mg mỗi sáng', utt: 'UTT_05' }
      },
      rxItems: [
        {
          brandName: 'Ibuprofen 400mg',
          activeIngredient: 'Ibuprofen',
          dailyDoseMg: 800,
          timesPerDay: 2
        }
      ]
    },
    {
      id: 'sc-peds',
      title: 'Nhi khoa · Sốt, ho có đờm',
      subtitle: 'Nữ 8 tuổi (25 kg), sốt 38,5°C kèm ho đờm trắng ngày thứ 3',
      templateId: 'BA_02_NHI_KHOA',
      demographics: {
        age: '8',
        gender: 'Nữ (F)',
        weight: '25',
        creatinine: '0,6'
      },
      lyDoVaoVien: 'Sốt kèm ho có đờm ngày thứ 3',
      quaTrinhBenhLy: 'Trẻ sốt từng cơn 38,5°C, ho khạc đờm trắng loãng, không khó thở.',
      historyCards: {
        personalFamily: [
          { text: 'Tiêm chủng đầy đủ theo chương trình mở rộng', utt: 'UTT_02' }
        ],
        allergy: [],
        currentMeds: [
          { text: 'Siro thảo dược giảm ho tại nhà', utt: 'UTT_04' }
        ],
        physicalExam: [
          { text: 'Phổi thông khí đều hai bên, ít ran ẩm nhỏ hạt rải rác', utt: 'UTT_06' }
        ]
      },
      icdInput: 'J20.9',
      specialtyFields: {
        eatSleep: { text: 'Uống nước tốt, đêm ngủ hơi quấy khi ho', utt: 'UTT_03' },
        chronicMgmt: { text: 'Không có bệnh lý mạn tính', utt: 'UTT_05' }
      },
      rxItems: [
        {
          brandName: 'Paracetamol 250mg',
          activeIngredient: 'Paracetamol',
          dailyDoseMg: 750,
          timesPerDay: 3
        }
      ]
    },
    {
      id: 'sc-penicillin-renal',
      title: 'Nội khoa · Dị ứng penicillin + suy thận',
      subtitle: 'Nam 60 tuổi (60 kg), Creatinin 2,5 mg/dL, dị ứng Penicillin, đang dùng Warfarin 5mg',
      templateId: 'BA_01_NOI_KHOA',
      demographics: {
        age: '60',
        gender: 'Nam (M)',
        weight: '60',
        creatinine: '2,5'
      },
      lyDoVaoVien: null,
      quaTrinhBenhLy: null,
      historyCards: {
        personalFamily: [
          { text: 'Dị ứng penicillin (nổi mề đay)', utt: 'UTT_04' },
          { text: 'Bị sốt nhẹ về chiều', utt: 'UTT_09' }
        ],
        allergy: [
          { text: 'Penicillin', utt: 'UTT_04' }
        ],
        currentMeds: [
          { text: 'Warfarin 5mg mỗi ngày', utt: 'UTT_07' }
        ],
        physicalExam: [
          { text: 'Khám phổi nghe có ran ẩm đáy phổi phải', utt: 'UTT_08' }
        ]
      },
      icdInput: 'J20.9',
      specialtyFields: {
        eatSleep: { text: 'Ăn ngủ bình thường', utt: 'UTT_11' },
        chronicMgmt: { text: 'Uống Warfarin 5mg mỗi ngày', utt: 'UTT_07' }
      },
      rxItems: [
        {
          brandName: 'Paracetamol 500mg',
          activeIngredient: 'Paracetamol',
          dailyDoseMg: 500,
          timesPerDay: 2
        }
      ]
    }
  ]
};
