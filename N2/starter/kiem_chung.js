// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao", viết từ yêu cầu (yeu_cau.md) trước khi xem bản agent.
// Mỗi phần tử: { command, expect, reject }
//   command: lệnh chạy trong thư mục repo, bắt đầu bằng npm test, node src/app.js, git status hoặc git diff
//   expect:  chuỗi phải có trong kết quả lệnh (tùy chọn)
//   reject:  chuỗi không được có trong kết quả lệnh (tùy chọn)
// Mỗi phần tử có ít nhất một trong hai khóa expect, reject. Tối đa 8 phần tử.
const checks = [
  { command: 'npm test', expect: '# pass 4\n# fail 0' },
  {
    command: 'node src/app.js 2026-12-11',
    expect: '- Chuẩn bị demo · Bình · 14/12\nViệc chưa giao:\n- Cập nhật thư viện · 10/12',
    reject: 'Họp tổng kết tháng',
  },
  {
    command: 'node src/app.js 2026-12-11',
    expect: [
      'Báo cáo tuần đến 11/12/2026',
      'Tổng số việc: 7',
      'Đã xong: 1',
      'Quá hạn: 4',
      'Việc trễ theo người:',
      '- Nam: 2',
      '- An: 1',
      '- Bình: 0',
      '- Hà: 0',
      '- Chưa giao: 1',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
      '- Chuẩn bị demo · Bình · 14/12',
    ].join('\n'),
  },
  {
    command: 'node src/app.js 2026-12-11 Nam',
    expect: [
      'Báo cáo tuần của Nam đến 11/12/2026',
      'Quá hạn: 2',
      '- Gửi báo cáo tuần · Nam · 09/12',
      '- Sửa lỗi đăng nhập · Nam · 10/12',
      'Sắp đến hạn (thứ Bảy – thứ Hai):',
    ].join('\n'),
    reject: 'Việc chưa giao:',
  },
  { command: 'git diff --stat', expect: '1 file changed', reject: 'test/' },
  { command: 'git status --short', expect: 'src/report.js', reject: '??' },
];
module.exports = { checks };
