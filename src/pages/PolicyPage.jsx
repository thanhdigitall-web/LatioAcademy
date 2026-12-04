import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { company, terms, policyLinks } from '../data/company';

// Hiển thị giá trị, hoặc nhãn nhắc bổ sung nếu chưa có dữ liệu.
const V = ({ value, label }) =>
  value ? <>{value}</> : <mark className="policy-missing">[Cần bổ sung: {label}]</mark>;

const Privacy = () => (
  <>
    <h2>1. Mục đích và phạm vi thu thập</h2>
    <p>
      {company.brand} thu thập thông tin khi học viên gửi biểu mẫu tư vấn, đăng ký khóa học hoặc liên hệ qua các
      kênh hỗ trợ. Thông tin thu thập gồm: họ và tên, số điện thoại, địa chỉ email, khóa học quan tâm, nội dung
      lời nhắn và thông tin giao dịch thanh toán học phí (thời gian, số tiền, nội dung chuyển khoản).
      {' '}{company.brand} không thu thập và không lưu trữ số thẻ, mật khẩu ngân hàng của học viên.
    </p>

    <h2>2. Phạm vi sử dụng thông tin</h2>
    <p>Thông tin được dùng để:</p>
    <ul>
      <li>Tư vấn khóa học, xác nhận đăng ký và xếp lớp;</li>
      <li>Gửi lịch học, tài liệu, thông báo thay đổi liên quan đến khóa học;</li>
      <li>Xác nhận thanh toán, xuất hóa đơn, xử lý yêu cầu bảo lưu, hoàn học phí;</li>
      <li>Tiếp nhận và giải quyết phản ánh, khiếu nại;</li>
      <li>
        Gửi thông tin về khóa học mới, chương trình ưu đãi khi học viên đã đồng ý nhận. Học viên có thể từ chối
        nhận bất kỳ lúc nào.
      </li>
    </ul>

    <h2>3. Thời gian lưu trữ</h2>
    <p>
      Thông tin được lưu trữ cho đến khi học viên yêu cầu xóa, hoặc tối đa {terms.retentionYears} kể từ lần giao
      dịch cuối. Chứng từ kế toán, hóa đơn được lưu theo thời hạn pháp luật về kế toán quy định.
    </p>

    <h2>4. Những người hoặc tổ chức có thể tiếp cận thông tin</h2>
    <ul>
      <li>Nhân sự tư vấn, đào tạo, kế toán của LATIO trong phạm vi công việc được giao;</li>
      <li>Giảng viên phụ trách lớp: chỉ họ tên và thông tin liên lạc phục vụ việc học;</li>
      <li>
        Đơn vị cung cấp dịch vụ kỹ thuật cho website, lưu trữ dữ liệu, gửi email, theo cam kết bảo mật với LATIO;
      </li>
      <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu bằng văn bản theo quy định pháp luật.</li>
    </ul>
    <p>
      {company.brand} không bán, không trao đổi thông tin học viên cho bên thứ ba vì mục đích thương mại.
    </p>

    <h2>5. Đơn vị thu thập và quản lý thông tin</h2>
    <p><strong>{company.legalName}</strong></p>
    <ul>
      <li>Địa chỉ: {company.address}</li>
      <li>Điện thoại: {company.phone}</li>
      <li>Email: {company.email}</li>
    </ul>

    <h2>6. Quyền của học viên đối với thông tin của mình</h2>
    <p>
      Học viên có quyền được biết, đồng ý hoặc rút lại sự đồng ý, xem, chỉnh sửa, yêu cầu xóa, hạn chế xử lý
      thông tin cá nhân của mình. Để thực hiện, học viên gửi yêu cầu qua email {company.email} hoặc hotline
      {' '}{company.phone}. {company.brand} phản hồi trong vòng 03 ngày làm việc và hoàn tất xử lý trong thời hạn
      pháp luật quy định.
    </p>

    <h2>7. Cam kết bảo vệ thông tin</h2>
    <ul>
      <li>Website sử dụng kết nối mã hóa HTTPS;</li>
      <li>Dữ liệu chỉ được truy cập bởi nhân sự có phân quyền;</li>
      <li>
        Khi xảy ra sự cố lộ, mất dữ liệu, {company.brand} thông báo cho học viên bị ảnh hưởng và cơ quan chức
        năng theo quy định, đồng thời có biện pháp khắc phục;
      </li>
      <li>
        Học viên có trách nhiệm cung cấp thông tin chính xác và tự bảo mật thông tin tài khoản thanh toán của
        mình.
      </li>
    </ul>

    <h2>8. Cơ chế tiếp nhận và giải quyết khiếu nại về thông tin cá nhân</h2>
    <p>
      Khi phát hiện thông tin bị sử dụng sai mục đích hoặc ngoài phạm vi đã thông báo, học viên gửi khiếu nại
      theo quy trình tại trang <Link to="/giai-quyet-khieu-nai">Giải quyết khiếu nại</Link>. {company.brand} xác
      minh và trả lời trong vòng 07 ngày làm việc.
    </p>
  </>
);

const Complaints = () => (
  <>
    <h2>1. Kênh tiếp nhận</h2>
    <div className="policy-table-wrap">
      <table>
        <thead>
          <tr><th>Kênh</th><th>Thông tin</th><th>Thời gian tiếp nhận</th></tr>
        </thead>
        <tbody>
          <tr><td>Hotline / Zalo</td><td>{company.phone}</td><td>{company.workingHours}</td></tr>
          <tr><td>Email</td><td>{company.email}</td><td>24/7, phản hồi trong giờ làm việc</td></tr>
          <tr><td>Biểu mẫu</td><td><Link to="/contact">latioacademy.com/contact</Link></td><td>24/7, phản hồi trong giờ làm việc</td></tr>
          <tr><td>Trực tiếp</td><td>{company.address}</td><td>{company.workingHours}</td></tr>
        </tbody>
      </table>
    </div>

    <h2>2. Thông tin học viên cần cung cấp</h2>
    <p>
      Họ tên, số điện thoại đã đăng ký, tên khóa học, nội dung phản ánh và tài liệu kèm theo nếu có (ảnh chụp
      giao dịch, tin nhắn, biên nhận).
    </p>

    <h2>3. Quy trình xử lý</h2>
    <ol>
      <li><strong>Tiếp nhận:</strong> {company.brand} ghi nhận và xác nhận đã nhận phản ánh trong vòng 24 giờ làm việc.</li>
      <li><strong>Xác minh:</strong> bộ phận đào tạo đối chiếu hồ sơ đăng ký, lịch sử thanh toán, lịch học và làm việc với giảng viên liên quan.</li>
      <li><strong>Đề xuất phương án:</strong> {company.brand} gửi phương án giải quyết cho học viên trong vòng 03 ngày làm việc kể từ khi nhận đủ thông tin.</li>
      <li>
        <strong>Thực hiện:</strong> sau khi học viên đồng ý, phương án được thực hiện trong vòng 07 ngày làm việc.
        Trường hợp hoàn học phí áp dụng thời hạn tại <Link to="/chinh-sach-hoan-hoc-phi">Chính sách hoàn học phí</Link>.
      </li>
      <li><strong>Lưu hồ sơ:</strong> kết quả giải quyết được thông báo cho học viên bằng email hoặc Zalo và lưu tại {company.brand}.</li>
    </ol>

    <h2>4. Nguyên tắc giải quyết</h2>
    <ul>
      <li>Mọi phản ánh đều được tiếp nhận, không thu phí xử lý;</li>
      <li>Ưu tiên thương lượng trên cơ sở tôn trọng quyền lợi chính đáng của học viên;</li>
      <li>
        Trường hợp lỗi thuộc về {company.brand} (không mở lớp, thay đổi lịch không báo trước, nội dung không đúng
        công bố), học viên được học bù, chuyển lớp hoặc hoàn học phí theo Chính sách hoàn học phí;
      </li>
      <li>
        Nếu hai bên không đạt được thỏa thuận, học viên có quyền yêu cầu cơ quan, tổ chức bảo vệ quyền lợi người
        tiêu dùng hỗ trợ, hoặc khởi kiện tại Tòa án có thẩm quyền theo quy định pháp luật.
      </li>
    </ul>

    <h2>5. Đầu mối chịu trách nhiệm</h2>
    <p>
      <V value={company.complaintOwner} label="họ tên, chức danh người phụ trách" /> - điện thoại {company.phone} -
      email {company.email}
    </p>
  </>
);

const Pricing = () => (
  <>
    <h2>1. Niêm yết giá</h2>
    <ul>
      <li>
        Học phí được niêm yết công khai bằng Đồng Việt Nam (VNĐ) tại trang <Link to="/courses">Khóa học</Link>,
        theo từng khóa;
      </li>
      <li>Học phí niêm yết là giá trọn khóa cho một học viên, đã bao gồm thuế và các khoản phí theo quy định;</li>
      <li>
        Học phí đã bao gồm: toàn bộ buổi học theo chương trình công bố, tài liệu học tập, hỗ trợ của giảng viên
        trong thời gian khóa học;
      </li>
      <li>
        Học phí chưa bao gồm: phí bản quyền phần mềm, tài khoản công cụ AI, chi phí chạy quảng cáo thực hành và
        thiết bị cá nhân của học viên.
      </li>
    </ul>

    <h2>2. Chương trình ưu đãi</h2>
    <ul>
      <li>Học phí ưu đãi áp dụng trong thời gian được công bố trên website cho từng đợt khai giảng;</li>
      <li>Các ưu đãi không cộng dồn, trừ khi chương trình ghi rõ khác;</li>
      <li>
        Học viên đã hoàn tất thanh toán được giữ nguyên mức học phí đã xác nhận, kể cả khi giá niêm yết thay đổi
        sau đó.
      </li>
    </ul>

    <h2>3. Thay đổi giá và sai sót hiển thị</h2>
    <ul>
      <li>
        {company.brand} có quyền điều chỉnh học phí cho các đợt khai giảng sau. Mức mới chỉ áp dụng cho đơn đăng
        ký phát sinh sau thời điểm cập nhật;
      </li>
      <li>
        Tổng số tiền phải thanh toán được thông báo đầy đủ để học viên kiểm tra trước khi xác nhận đăng ký;
      </li>
      <li>
        Trường hợp giá hiển thị sai do lỗi kỹ thuật, {company.brand} liên hệ học viên để xác nhận lại. Học viên
        có quyền hủy đăng ký và được hoàn 100% số tiền đã thanh toán.
      </li>
    </ul>
  </>
);

const Payment = () => (
  <>
    <h2>1. Phương thức thanh toán</h2>
    <p>{company.brand} áp dụng các phương thức sau:</p>
    <ul>
      <li>
        <strong>Chuyển khoản ngân hàng</strong> vào tài khoản công ty:
        <ul>
          <li>Chủ tài khoản: {company.legalName}</li>
          <li>Số tài khoản: <V value={company.bank.accountNumber} label="số tài khoản" /></li>
          <li>
            Ngân hàng: <V value={company.bank.bankName} label="tên ngân hàng" /> - Chi nhánh{' '}
            <V value={company.bank.branch} label="chi nhánh" />
          </li>
          <li>Nội dung chuyển khoản: Họ tên - Số điện thoại - Tên khóa học</li>
        </ul>
      </li>
      <li>
        <strong>Thanh toán trực tiếp</strong> bằng tiền mặt hoặc quét mã QR tại văn phòng {company.address}, trong
        giờ làm việc {company.workingHours}.
      </li>
    </ul>
    <p>
      {company.brand} chỉ nhận học phí qua tài khoản mang tên công ty nêu trên. Học viên không chuyển khoản vào
      tài khoản cá nhân của bất kỳ nhân viên hay giảng viên nào.
    </p>

    <h2>2. Quy trình thanh toán</h2>
    <ol>
      <li>Học viên chọn khóa học và gửi đăng ký trên website.</li>
      <li>
        {company.brand} gửi xác nhận đăng ký qua email hoặc Zalo, gồm: tên khóa học, lịch khai giảng, tổng học
        phí phải thanh toán và thông tin chuyển khoản.
      </li>
      <li>
        Học viên thanh toán trong vòng {terms.holdSeatDays} kể từ khi nhận xác nhận để giữ chỗ. Quá thời hạn, chỗ
        đăng ký có thể được chuyển cho học viên khác.
      </li>
      <li>
        {company.brand} xác nhận đã nhận học phí trong vòng 24 giờ làm việc và gửi biên nhận. Giao dịch đăng ký
        hoàn tất tại thời điểm này.
      </li>
    </ol>

    <h2>3. Thanh toán một lần hoặc theo đợt</h2>
    <ul>
      <li>Các khóa có học phí dưới {terms.installmentThreshold}: thanh toán một lần trước ngày khai giảng;</li>
      <li>
        Các khóa từ {terms.installmentThreshold} trở lên: học viên có thể thanh toán 2 đợt - {terms.installmentFirst}
        {' '}khi đăng ký, phần còn lại trước buổi học thứ {terms.installmentDeadlineSession}. Số tiền và hạn từng
        đợt được ghi rõ trong xác nhận đăng ký.
      </li>
    </ul>

    <h2>4. Hóa đơn</h2>
    <p>
      {company.brand} xuất hóa đơn điện tử theo thông tin học viên cung cấp khi đăng ký. Yêu cầu xuất hóa đơn cho
      doanh nghiệp cần được gửi kèm thông tin công ty tại thời điểm thanh toán.
    </p>

    <h2>5. Xử lý sự cố thanh toán</h2>
    <ul>
      <li><strong>Chuyển khoản thiếu:</strong> {company.brand} thông báo để học viên bổ sung phần còn thiếu;</li>
      <li>
        <strong>Chuyển khoản thừa hoặc trùng:</strong> phần chênh lệch được hoàn về đúng tài khoản đã chuyển trong
        vòng 07 ngày làm việc kể từ khi xác minh;
      </li>
      <li>
        <strong>Chuyển khoản sai nội dung hoặc chưa được ghi nhận:</strong> học viên gửi ảnh chụp giao dịch qua
        Zalo {company.phone} hoặc email {company.email} để được đối soát.
      </li>
    </ul>
    <p>Phí chuyển khoản do ngân hàng của học viên thu (nếu có) do học viên chịu.</p>
  </>
);

const Conditions = () => (
  <>
    <h2>1. Đối tượng học viên</h2>
    <ul>
      <li>Học viên từ đủ 18 tuổi trở lên tự đăng ký và thanh toán;</li>
      <li>
        Học viên từ đủ 15 đến dưới 18 tuổi cần có sự đồng ý của cha mẹ hoặc người giám hộ. Người đồng ý đứng tên
        đăng ký và thanh toán.
      </li>
    </ul>

    <h2>2. Điều kiện tham gia học</h2>
    <ul>
      <li>
        Có máy tính cá nhân đáp ứng cấu hình tối thiểu được công bố ở từng khóa, và kết nối internet ổn định đối
        với lớp trực tuyến;
      </li>
      <li>Tự cài đặt phần mềm, tài khoản công cụ theo danh sách {company.brand} gửi trước ngày khai giảng;</li>
      <li>
        Các khóa nâng cao yêu cầu học viên đã có nền tảng tương ứng. Yêu cầu đầu vào được ghi tại phần mô tả của
        từng khóa.
      </li>
    </ul>

    <h2>3. Phạm vi và thời gian cung cấp</h2>
    <ul>
      <li>Lớp trực tuyến: nhận học viên trên toàn quốc;</li>
      <li>Lớp trực tiếp: chỉ tổ chức tại {company.address};</li>
      <li>
        Lịch học theo từng đợt khai giảng được công bố trên website. Dịch vụ không cung cấp theo yêu cầu tức thời.
      </li>
    </ul>

    <h2>4. Sĩ số và điều kiện mở lớp</h2>
    <ul>
      <li>
        Mỗi lớp nhóm nhận tối đa {terms.maxClassSize} học viên, lớp hỗ trợ 1-1 nhận 01 học viên mỗi suất. Khi lớp
        đủ sĩ số, đăng ký mới được chuyển sang đợt kế tiếp;
      </li>
      <li>
        Lớp nhóm được mở khi có tối thiểu {terms.minClassSize} học viên. Nếu không đủ, {company.brand} thông báo
        trước ngày khai giảng ít nhất {terms.cancelNoticeDays} ngày và học viên được chọn: chuyển sang đợt sau,
        chuyển khóa khác, hoặc nhận lại 100% học phí.
      </li>
    </ul>

    <h2>5. Quyền sử dụng tài liệu và nội dung khóa học</h2>
    <ul>
      <li>
        Tài liệu, video ghi hình buổi học, bộ prompt và file thực hành thuộc quyền sở hữu của {company.brand}, cấp
        cho học viên sử dụng cá nhân;
      </li>
      <li>Học viên không sao chép, chia sẻ, bán lại, hoặc dùng tài khoản học cho người khác;</li>
      <li>Suất học không được chuyển nhượng nếu chưa có xác nhận của {company.brand}.</li>
    </ul>

    <h2>6. Trường hợp {company.brand} từ chối hoặc ngừng cung cấp dịch vụ</h2>
    <ul>
      <li>Thông tin đăng ký không chính xác hoặc không liên hệ được để xác nhận;</li>
      <li>Học viên chưa hoàn tất học phí theo thời hạn trong xác nhận đăng ký;</li>
      <li>
        Học viên vi phạm quy định về quyền sử dụng tài liệu, hoặc có hành vi gây ảnh hưởng nghiêm trọng đến lớp
        học và học viên khác sau khi đã được nhắc nhở.
      </li>
    </ul>

    <h2>7. Giới hạn cam kết</h2>
    <p>
      {company.brand} cam kết giảng dạy đúng nội dung, thời lượng đã công bố. Kết quả học tập, thu nhập hay cơ
      hội việc làm sau khóa học phụ thuộc vào mức độ thực hành của từng học viên và không phải là cam kết bảo đảm
      của {company.brand}.
    </p>
  </>
);

const Refund = () => (
  <>
    <p>
      {company.brand} cung cấp dịch vụ đào tạo, không bán hàng hóa hữu hình, nên không áp dụng chính sách giao
      hàng và đổi trả sản phẩm. Thay vào đó là các nội dung dưới đây.
    </p>

    <h2>1. Phương thức cung cấp dịch vụ</h2>
    <ul>
      <li>
        <strong>Lớp trực tuyến:</strong> học qua phòng học trực tuyến (Zoom hoặc Google Meet) có giảng viên hướng
        dẫn trực tiếp. Đường dẫn lớp học được gửi qua email hoặc Zalo chậm nhất 01 ngày trước buổi đầu tiên;
      </li>
      <li><strong>Lớp trực tiếp:</strong> học tại {company.address};</li>
      <li>
        <strong>Lớp hỗ trợ 1-1:</strong> lịch học do học viên và giảng viên thống nhất, được xác nhận bằng văn bản
        trước khi bắt đầu;
      </li>
      <li>
        <strong>Tài liệu và bản ghi buổi học:</strong> gửi qua nhóm lớp hoặc thư mục dùng chung sau mỗi buổi. Học
        viên được tiếp tục truy cập tài liệu sau khi kết thúc khóa;
      </li>
      <li>
        <strong>Thay đổi lịch:</strong> khi cần đổi lịch hoặc đổi giảng viên, {company.brand} báo trước ít nhất 24
        giờ và bố trí buổi học bù, bảo đảm đủ số buổi đã công bố.
      </li>
    </ul>

    <h2>2. Bảo lưu, chuyển lớp, chuyển nhượng suất học</h2>
    <ul>
      <li>
        <strong>Bảo lưu:</strong> học viên được bảo lưu 01 lần, tối đa {terms.deferMonths} kể từ ngày
        {' '}{company.brand} xác nhận, và học lại từ buổi đã dừng ở đợt khai giảng kế tiếp;
      </li>
      <li>
        <strong>Chuyển lớp, chuyển khóa:</strong> được thực hiện trước buổi học thứ {terms.transferBeforeSession}.
        Phần chênh lệch học phí được thu thêm hoặc hoàn lại tương ứng;
      </li>
      <li>
        <strong>Chuyển nhượng:</strong> học viên được chuyển suất học cho người khác trước ngày khai giảng, sau
        khi thông báo và được {company.brand} xác nhận.
      </li>
    </ul>

    <h2>3. Chấm dứt dịch vụ và hoàn học phí</h2>
    <div className="policy-table-wrap">
      <table>
        <thead>
          <tr><th>Thời điểm học viên yêu cầu chấm dứt</th><th>Mức hoàn</th></tr>
        </thead>
        <tbody>
          <tr><td>Trước ngày khai giảng</td><td>{terms.refundBeforeStart} học phí đã đóng</td></tr>
          <tr><td>Sau buổi 1 và trước buổi 2</td><td>{terms.refundAfterFirst} học phí đã đóng</td></tr>
          <tr><td>Từ buổi 2 trở đi</td><td>Không hoàn học phí; học viên được bảo lưu hoặc chuyển lớp theo mục 2</td></tr>
        </tbody>
      </table>
    </div>
    <p>Học viên được hoàn 100% học phí đã đóng, không phụ thuộc thời điểm, khi:</p>
    <ul>
      <li>{company.brand} không mở lớp hoặc hủy lớp;</li>
      <li>
        {company.brand} dời ngày khai giảng quá {terms.postponeLimitDays} so với lịch công bố và học viên không
        đồng ý lịch mới;
      </li>
      <li>
        Nội dung, thời lượng giảng dạy thực tế không đúng với thông tin đã công bố mà {company.brand} không khắc
        phục được sau khi nhận phản ánh. Trường hợp khóa đã diễn ra một phần, mức hoàn được tính theo số buổi
        chưa học nếu học viên đồng ý.
      </li>
    </ul>
    <p>
      {company.brand} có quyền chấm dứt cung cấp dịch vụ trong các trường hợp nêu tại trang{' '}
      <Link to="/dieu-kien-cung-cap-dich-vu">Điều kiện cung cấp dịch vụ</Link>. Khi đó học phí của các buổi chưa
      học được hoàn lại, trừ trường hợp học viên vi phạm quy định về quyền sử dụng tài liệu.
    </p>

    <h2>4. Thủ tục và thời hạn hoàn tiền</h2>
    <ol>
      <li>
        Học viên gửi yêu cầu qua email {company.email} hoặc Zalo {company.phone}, kèm họ tên, số điện thoại đăng
        ký, tên khóa học và lý do.
      </li>
      <li>
        {company.brand} xác nhận đã nhận yêu cầu trong vòng 24 giờ làm việc và thông báo mức hoàn trong vòng 03
        ngày làm việc.
      </li>
      <li>
        Tiền hoàn được chuyển về đúng tài khoản đã thanh toán trong vòng 07 ngày làm việc kể từ khi hai bên thống
        nhất mức hoàn. Trường hợp thanh toán bằng tiền mặt, học viên cung cấp tài khoản nhận hoặc nhận trực tiếp
        tại văn phòng.
      </li>
    </ol>
    <p>Quà tặng, tài liệu ưu đãi kèm theo khóa học không quy đổi thành tiền khi hoàn học phí.</p>
  </>
);

const POLICIES = {
  '/chinh-sach-bao-mat': { title: 'Chính sách bảo mật thông tin', Body: Privacy },
  '/giai-quyet-khieu-nai': { title: 'Tiếp nhận và giải quyết phản ánh, yêu cầu, khiếu nại', Body: Complaints },
  '/chinh-sach-gia': { title: 'Chính sách giá', Body: Pricing },
  '/chinh-sach-thanh-toan': { title: 'Chính sách thanh toán', Body: Payment },
  '/dieu-kien-cung-cap-dich-vu': { title: 'Điều kiện và hạn chế trong việc cung cấp dịch vụ', Body: Conditions },
  '/chinh-sach-hoan-hoc-phi': {
    title: 'Phương thức cung cấp dịch vụ, chấm dứt dịch vụ và hoàn học phí',
    Body: Refund,
  },
};

export const policyPaths = Object.keys(POLICIES);

const PolicyPage = () => {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '');
  const policy = POLICIES[path];

  useEffect(() => {
    if (!policy) return undefined;
    const previous = document.title;
    document.title = `${policy.title} | LATIO Academy`;
    return () => {
      document.title = previous;
    };
  }, [policy]);

  if (!policy) return null;
  const { title, Body } = policy;

  return (
    <section className="policy-section">
      <div className="policy-card">
        <span className="policy-badge">CHÍNH SÁCH - LATIO ACADEMY</span>
        <h1>{title}</h1>
        <p className="policy-owner">
          Áp dụng cho website latioacademy.com do {company.legalName} vận hành.
        </p>
        <div className="policy-body">
          <Body />
        </div>
        <nav className="policy-nav" aria-label="Các chính sách khác">
          <h3>Các chính sách khác</h3>
          <ul>
            {policyLinks
              .filter((link) => link.to !== path)
              .map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default PolicyPage;
