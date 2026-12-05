// Thông tin pháp nhân và các điều khoản dùng chung cho chân trang và các trang chính sách.
// Trường để chuỗi rỗng ('') sẽ hiển thị nhãn "[Cần bổ sung: ...]" trên website.
// PHẢI điền đủ trước khi đưa lên production và nộp hồ sơ thông báo nền tảng TMĐT.

export const company = {
  legalName: 'CÔNG TY TNHH TRUYỀN THÔNG VÀ CÔNG NGHỆ LATIO',
  brand: 'LATIO Academy',
  taxCode: '0402199339', // Mã số doanh nghiệp / mã số thuế
  taxIssuedBy: '', // Cơ quan cấp GCN ĐKDN (không bắt buộc, bỏ trống thì không hiển thị)
  taxIssuedDate: '', // Ngày cấp lần đầu, ví dụ '01/01/2020'
  address: '86 Đoàn Văn Cừ, phường Hòa Khánh, thành phố Đà Nẵng',
  phone: '0868 651 224',
  phoneHref: 'tel:0868651224',
  zalo: 'https://zalo.me/0868651224',
  facebook: 'https://www.facebook.com/latioacademy',
  email: 'latiodigital@gmail.com',
  workingHours: '8:30 - 18:00 các ngày làm việc',
  contentOwner: 'Lê Văn Thạnh - Giám đốc', // Người chịu trách nhiệm quản lý nội dung
  complaintOwner: 'Lê Văn Thạnh - Giám đốc', // Đầu mối giải quyết khiếu nại (họ tên, chức danh)
  bank: {
    // Tài khoản công ty đã khai trong hồ sơ latio.vn được Sở Công Thương Đà Nẵng xác nhận 25/11/2026.
    accountNumber: '133398888',
    bankName: 'Ngân hàng TMCP Quân đội (MB Bank)',
    branch: '',
  },
};

// ĐỀ XUẤT - cần Giám đốc duyệt trước khi công bố.
export const terms = {
  retentionYears: '05 năm',
  holdSeatDays: '03 ngày',
  installmentThreshold: '5.000.000 VNĐ',
  installmentFirst: '50%',
  installmentDeadlineSession: '3',
  maxClassSize: '15',
  minClassSize: '05',
  cancelNoticeDays: '03',
  deferMonths: '06 tháng',
  transferBeforeSession: '2',
  refundBeforeStart: '100%',
  refundAfterFirst: '70%',
  postponeLimitDays: '15 ngày',
};

export const policyLinks = [
  { to: '/chinh-sach-bao-mat', label: 'Chính sách bảo mật' },
  { to: '/chinh-sach-gia', label: 'Chính sách giá' },
  { to: '/chinh-sach-thanh-toan', label: 'Chính sách thanh toán' },
  { to: '/dieu-kien-cung-cap-dich-vu', label: 'Điều kiện cung cấp dịch vụ' },
  { to: '/chinh-sach-hoan-hoc-phi', label: 'Chính sách hoàn học phí' },
  { to: '/giai-quyet-khieu-nai', label: 'Giải quyết khiếu nại' },
];
