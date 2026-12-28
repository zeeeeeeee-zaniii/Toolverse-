// Vietnamese body sections for the trust + guide pages (trustPages.ts).
// Hand-translated, same facts and structure as the English source:
// owner Zainab Fatima, analytics/fonts/currency/local-storage
// disclosures unchanged. Lazy-loaded by TrustPage; the prerender
// imports it statically and asserts completeness at build time.
import {
  TRUST_CONTACT_EMAIL,
  TRUST_INSTAGRAM,
  type TrustPageSlug,
  type TrustSection,
} from './trustPages';

export const TRUST_SECTIONS_VI: Record<TrustPageSlug, TrustSection[]> = {
  privacy: [
    {
      heading: 'Bản tóm tắt ngắn',
      body: [
        'ToolKoraHub được Zainab Fatima xây dựng và vận hành. Các công cụ trên trang này chạy trong trình duyệt của chính bạn: khi bạn ghép PDF, nén ảnh hoặc đếm từ, công việc đó diễn ra trên thiết bị của bạn và tệp hoặc văn bản bạn nhập không được tải lên máy chủ của chúng tôi.',
        'Điều đó không có nghĩa là trình duyệt của bạn không thực hiện yêu cầu mạng nào. Tải bất kỳ trang web nào, kể cả trang này, đều liên hệ với các máy chủ. Các phần dưới đây nêu tên mọi bên thứ ba liên quan để bạn tự đánh giá thay vì tin một khẩu hiệu.',
      ],
    },
    {
      heading: 'Những gì chúng tôi không thu thập',
      body: [
        'Không có tài khoản người dùng, nên chúng tôi không giữ tên, mật khẩu hay hồ sơ của khách truy cập. Chúng tôi không nhận các tệp hoặc văn bản bạn xử lý bằng công cụ, và không bán dữ liệu cá nhân cho bất kỳ ai.',
      ],
    },
    {
      heading: 'Phân tích (Google)',
      body: [
        'Chúng tôi dùng Google Analytics qua Google Tag Manager để xem mức sử dụng tổng hợp — ví dụ có bao nhiêu người đã truy cập và công cụ nào phổ biến — để biết cần cải thiện điều gì. Google có thể đặt cookie và xử lý địa chỉ IP cùng thông tin thiết bị của bạn theo chính sách quyền riêng tư của riêng họ. Phân tích không bao giờ nhận nội dung tệp của bạn hoặc văn bản bạn gõ vào công cụ.',
        'Bạn có thể chặn việc này bằng cài đặt trình duyệt, trình chặn nội dung, hoặc công cụ từ chối của chính Google; mọi công cụ vẫn hoạt động khi không có nó.',
      ],
    },
    {
      heading: 'Phông chữ (Google Fonts)',
      body: [
        'Phông chữ của trang được tải từ Google Fonts, nghĩa là trình duyệt của bạn liên hệ với máy chủ phông chữ của Google và Google thấy địa chỉ IP của bạn trong yêu cầu đó. Không có dữ liệu nhập vào công cụ nào được gửi cùng yêu cầu phông chữ.',
      ],
    },
    {
      heading: 'Tỷ giá tiền tệ',
      body: [
        'Các công cụ chuyển đổi tiền tệ lấy tỷ giá công khai từ open.er-api.com. Chỉ yêu cầu tỷ giá rời khỏi thiết bị của bạn; số tiền bạn chuyển đổi ở lại trong trình duyệt.',
      ],
    },
    {
      heading: 'Lưu trữ trên thiết bị của bạn',
      body: [
        'Trang lưu các tùy chọn nhỏ trong bộ nhớ cục bộ của trình duyệt: ngôn ngữ, giao diện sáng/tối, công cụ đã lưu và dùng gần đây, cùng danh sách công cụ được lưu đệm để trang tải nhanh hơn và có thể hoạt động ngoại tuyến sau lần truy cập đầu. Những thứ này ở lại trên thiết bị của bạn, không được gửi cho chúng tôi, và bạn có thể xóa bất cứ lúc nào trong cài đặt dữ liệu trang của trình duyệt.',
      ],
    },
    {
      heading: 'Lưu trữ trang',
      body: [
        'Trang được lưu trữ trên Cloudflare Pages. Như mọi nhà cung cấp lưu trữ, Cloudflare xử lý dữ liệu yêu cầu cơ bản (địa chỉ IP, loại trình duyệt, trang được yêu cầu) để phục vụ trang và bảo vệ khỏi lạm dụng, theo chính sách quyền riêng tư của riêng họ.',
      ],
    },
    {
      heading: 'Trẻ em',
      body: [
        'ToolKoraHub là trang tiện ích cho đối tượng phổ thông và không hướng đến trẻ em. Chúng tôi không cố ý thu thập thông tin cá nhân từ trẻ em; khi không có tài khoản và không có tải lên, trẻ em không có gì để gửi cho chúng tôi.',
      ],
    },
    {
      heading: 'Quyền của bạn và liên hệ',
      body: [
        `Zainab Fatima là người chịu trách nhiệm về trang này. Với mọi câu hỏi về quyền riêng tư, hoặc để hỏi dữ liệu nào tồn tại về bạn (trên thực tế: chỉ phân tích tổng hợp), hãy gửi email tới ${TRUST_CONTACT_EMAIL} hoặc nhắn tin cho @buildwithzainab_ trên Instagram. Nếu chính sách này thay đổi, phiên bản mới sẽ được đăng trên trang này.`,
      ],
    },
  ],
  about: [
    {
      heading: 'Ai xây dựng trang này',
      body: [
        'ToolKoraHub được Zainab Fatima, nhà phát triển trang web và tác nhân AI, xây dựng và duy trì. Bạn có thể xem công việc của cô ấy và nhắn tin cho cô ấy trên Instagram tại @buildwithzainab_.',
      ],
    },
    {
      heading: 'Vì sao nó tồn tại',
      body: [
        'Các công việc tệp hằng ngày — thu nhỏ ảnh cho biểu mẫu trực tuyến, ghép PDF, tạo hóa đơn, tính zakat — thường có nghĩa là tải tài liệu cá nhân lên máy chủ của người lạ, tạo tài khoản, hoặc gặp tường trả phí. ToolKoraHub làm những việc này ngay trong trình duyệt của bạn: miễn phí, không cần đăng nhập, và tệp của bạn ở lại trên thiết bị.',
        'Tiếng Urdu được ưu tiên, với hỗ trợ đầy đủ viết từ phải sang trái, bên cạnh tiếng Anh và các ngôn ngữ khác, cùng các công cụ riêng cho Pakistan như kích thước ảnh biểu mẫu cho NADRA, FPSC và PPSC, máy tính zakat và hóa đơn điện, và định dạng CNIC.',
      ],
    },
    {
      heading: 'Giới hạn trung thực',
      body: [
        'Đây là một trang trẻ, được xây dựng độc lập. Một số công cụ đơn giản hơn các lựa chọn thương mại lớn, một số phiên bản ngôn ngữ được dịch máy và vẫn đang cải thiện, và kết quả máy tính là ước tính — luôn xác nhận con số quan trọng với nguồn chính thức. Khi một công cụ không thể làm tốt điều gì trong trình duyệt, chúng tôi thà bỏ qua còn hơn làm giả.',
      ],
    },
    {
      heading: 'Khả năng tiếp cận',
      body: [
        'Chúng tôi hướng tới các điều khiển dùng được bằng bàn phím, độ tương phản dễ đọc ở giao diện sáng và tối, và đánh dấu ngôn ngữ/hướng chính xác cho tiếng Urdu và các ngôn ngữ phải-sang-trái khác. Nếu điều gì khó dùng với công nghệ hỗ trợ, hãy cho chúng tôi biết ở trang liên hệ và chúng tôi sẽ coi đó là lỗi.',
      ],
    },
  ],
  terms: [
    {
      heading: 'Miễn phí sử dụng',
      body: [
        'Các công cụ ToolKoraHub miễn phí cho công việc cá nhân và thương mại, không cần tài khoản. Tệp và tài liệu bạn tạo bằng công cụ là của bạn.',
      ],
    },
    {
      heading: 'Cung cấp nguyên trạng',
      body: [
        'Các công cụ được cung cấp “nguyên trạng”, không bảo đảm dưới bất kỳ hình thức nào. Chúng tôi cố gắng giữ chúng chính xác và khả dụng, nhưng không thể bảo đảm mọi kết quả đều không lỗi hoặc trang luôn truy cập được. Hãy giữ bản sao của riêng bạn đối với các tệp gốc quan trọng trước khi chỉnh sửa.',
      ],
    },
    {
      heading: 'Máy tính và ước tính',
      body: [
        'Kết quả máy tính — gồm thuế, zakat, hóa đơn điện, vay, sức khỏe và điểm trung bình xét tuyển — là ước tính dựa trên giá trị bạn nhập và quy tắc tích hợp trong mỗi công cụ. Thuế suất và quy tắc chính thức thay đổi. Với quyết định về tiền bạc, sức khỏe, pháp lý hoặc tuyển sinh, hãy xác nhận con số với cơ quan chính thức hoặc chuyên gia đủ trình độ trước khi hành động.',
      ],
    },
    {
      heading: 'Trách nhiệm của bạn',
      body: [
        'Chỉ xử lý tệp và nội dung bạn có quyền sử dụng. Không dùng công cụ để vi phạm pháp luật, xâm phạm quyền của người khác, hoặc cố gắng phá vỡ hay truy cập trái phép trang hoặc khu vực quản trị của nó.',
      ],
    },
    {
      heading: 'Chữ ký và tài liệu',
      body: [
        'Chỉnh sửa PDF (ghép, tách, ghi chú) có thể làm mất hiệu lực chữ ký số hiện có và có thể loại bỏ dấu trang, trường biểu mẫu hoặc tệp đính kèm. Hãy kiểm tra kết quả trước khi nộp ở bất kỳ nơi chính thức nào.',
      ],
    },
    {
      heading: 'Thay đổi',
      body: [
        'Công cụ và các điều khoản này có thể thay đổi khi trang được cải thiện. Phiên bản hiện tại trên trang này là phiên bản áp dụng.',
      ],
    },
  ],
  contact: [
    {
      heading: 'Liên hệ',
      body: [
        `ToolKoraHub do Zainab Fatima vận hành. Email: ${TRUST_CONTACT_EMAIL}. Instagram: @buildwithzainab_ (${TRUST_INSTAGRAM}).`,
        'Báo lỗi hữu ích nhất khi có tên công cụ, thiết bị/trình duyệt của bạn, và điều bạn mong đợi so với điều đã xảy ra. Xin đừng bao giờ gửi email mật khẩu, OTP, số CNIC hoặc tài liệu riêng tư — chúng tôi không bao giờ cần chúng để sửa công cụ.',
      ],
    },
    {
      heading: 'Yêu cầu công cụ',
      body: [
        'Nếu thiếu một công cụ bạn cần, hãy nói nó nên làm công việc gì. Các yêu cầu giúp nhiều người, đặc biệt là công việc tiếng Urdu và biểu mẫu Pakistan, được đưa lên đầu hàng đợi.',
      ],
    },
  ],
  dmca: [
    {
      heading: 'Không lưu trữ nội dung tải lên của người dùng',
      body: [
        'Các công cụ ToolKoraHub xử lý tệp trong trình duyệt của khách truy cập. Chúng tôi không lưu trữ, giữ hay đăng tệp người dùng tải lên, nên không có nội dung người dùng trên máy chủ của chúng tôi để gỡ bỏ.',
      ],
    },
    {
      heading: 'Báo cáo quan ngại',
      body: [
        `Nếu bạn tin rằng tài liệu trên chính trang này (văn bản, hình ảnh hoặc mã) xâm phạm bản quyền của bạn, hãy gửi email tới ${TRUST_CONTACT_EMAIL} kèm: tên và liên hệ của bạn, xác định tác phẩm, URL trang chính xác, và tuyên bố rằng bạn tin một cách thiện chí việc sử dụng không được phép. Chúng tôi sẽ xem xét và trả lời, và gỡ bỏ hoặc sửa tài liệu khi khiếu nại hợp lệ.`,
        'Tên ToolKoraHub, logo và nội dung trang thuộc về Zainab Fatima trừ khi có ghi khác. Các thư viện mã nguồn mở trang sử dụng vẫn thuộc giấy phép riêng của chúng.',
      ],
    },
  ],
  'privacy-proof': [
    {
      heading: 'Kiểm tra trong 1 phút',
      body: [
        'Mở bất kỳ công cụ tệp nào, ví dụ Trình ghép PDF hoặc Trình nén ảnh. Nhấn F12 (hoặc nhấp chuột phải, Kiểm tra) và mở thẻ Mạng. Xóa nó, rồi chọn một tệp và chạy công cụ.',
        'Bạn sẽ thấy trang, phông chữ và các yêu cầu phân tích đã tải trang, nhưng không có yêu cầu nào mang tệp của bạn. Kết quả được tạo trong trang và tải xuống từ chính trình duyệt của bạn.',
        'Kiểm tra mạnh hơn: tải công cụ một lần, bật chế độ máy bay và chạy lại. Các công cụ không cần dữ liệu trực tiếp vẫn hoạt động vì công việc là cục bộ. Công cụ tiền tệ là ngoại lệ: chúng lấy tỷ giá công khai, không bao giờ lấy số tiền của bạn.',
      ],
    },
    {
      heading: 'Những gì vẫn rời khỏi thiết bị của bạn',
      body: [
        'Danh sách trung thực: Google Analytics (lượt truy cập tổng hợp), Google Fonts, yêu cầu tỷ giá và dữ liệu yêu cầu lưu trữ thông thường. Tất cả đều được nêu trong Chính sách quyền riêng tư. Nội dung tệp và văn bản công cụ của bạn không thuộc bất kỳ phần nào trong đó.',
      ],
    },
  ],
  'guide-form-photo-sizes': [
    {
      heading: 'Yêu cầu phổ biến',
      body: [
        'Biểu mẫu trực tuyến ở Pakistan thường yêu cầu ảnh JPG nhỏ. Giới hạn điển hình mọi người gặp: hồ sơ PPSC dưới khoảng 25KB, FPSC dưới khoảng 30KB, ảnh hộ chiếu/DGIP khoảng 35x45mm và dưới khoảng 20KB, ảnh thẻ kiểu NADRA khoảng 350x467 pixel, và chữ ký khoảng 10-20KB.',
        'Các giới hạn này thay đổi và mỗi cổng thông tin là thẩm quyền cuối cùng. Luôn đọc kích thước ghi trên biểu mẫu bạn đang điền, rồi tạo ảnh đúng số KB đó.',
      ],
    },
    {
      heading: 'Tạo trong một phút',
      body: [
        'Mở Trung tâm ảnh biểu mẫu, chọn công cụ KB chính xác cho giới hạn của bạn (20KB, 50KB, 100KB), chọn ảnh và tải kết quả xuống. Ảnh được xử lý trong trình duyệt và không được tải lên, điều quan trọng với ảnh CNIC và hộ chiếu.',
        'Mẹo: dùng nền trơn, nhìn thẳng vào máy ảnh, tránh bóng và bộ lọc, và kiểm tra kích thước tệp đã tải xuống trước khi nộp. Nếu cổng thông tin từ chối, hãy thử kích thước KB nhỏ hơn tiếp theo.',
      ],
    },
  ],
  'guide-urdu-tools': [
    {
      heading: 'Bắt đầu tại đây',
      body: [
        'Với bài luận và bài tập, Bộ đếm từ đếm từ và ký tự tiếng Urdu khi bạn gõ. Bộ chuyển đổi Urdu La-tinh sang Urdu biến văn bản Urdu La-tinh thành chữ Urdu. Bảng gõ Urdu cung cấp bàn phím Urdu trên màn hình khi thiết bị của bạn không có.',
        'Với biểu mẫu và séc, Rupee bằng chữ (Urdu) viết số tiền bằng chữ Urdu. Bộ chuyển đổi lịch Hijri chuyển giữa ngày Hijri và Gregorian. Máy tính zakat, hóa đơn điện và thuế điện thoại PTA bao quát các phép tính phổ biến ở Pakistan.',
        'Mọi thứ đều miễn phí, không cần đăng nhập, và văn bản của bạn ở lại trong trình duyệt. Chuyển ngôn ngữ trang sang tiếng Urdu để có giao diện phải-sang-trái đầy đủ.',
      ],
    },
  ],
  'guide-bijli-bill-slab': [
    {
      heading: 'Bậc thang: giá tăng theo bước',
      body: [
        'Điện sinh hoạt ở Pakistan được tính theo bậc: khối đơn vị đầu tiên (ví dụ đến 100) có một giá mỗi đơn vị, khối tiếp theo (101-200) cao hơn, rồi 201-300, 301-400 và cao hơn nữa. Vì các đơn vị sau tốn hơn, gấp đôi số đơn vị làm phí năng lượng tăng hơn gấp đôi.',
        'Trên phí năng lượng còn có phí cố định, điều chỉnh giá nhiên liệu, điều chỉnh biểu giá hàng quý, thuế điện, GST và các khoản thu khác. Những khoản này thay đổi theo tháng và công ty (LESCO, K-Electric, IESCO, MEPCO và các công ty khác), đó là lý do hai hộ với cùng số đơn vị có thể nhận hóa đơn khác nhau.',
      ],
    },
    {
      heading: 'Được bảo vệ hay không: mốc 200 đơn vị',
      body: [
        'Người tiêu dùng ở mức 200 đơn vị trở xuống trong vài tháng liên tiếp được coi là được bảo vệ và bị tính giá thấp hơn. Vượt quá 200, bạn có thể mất trạng thái đó, nên hóa đơn tiếp theo bị tính theo giá không được bảo vệ — đây là cú nhảy mọi người nhận thấy khi 201 đơn vị tốn hơn nhiều so với 199.',
        'Tiết kiệm thực tế bắt nguồn từ cấu trúc: giữ mức dùng hàng tháng dưới ranh giới bậc bạn đang gần, chuyển tải nặng (bàn ủi, máy bơm nước, điều hòa) ra khỏi cùng kỳ tính tiền khi có thể, và đọc đồng hồ gần ngày đọc để số đọc ước tính không đẩy bạn qua ranh giới.',
      ],
    },
    {
      heading: 'Ước tính trước khi hóa đơn đến',
      body: [
        'Dùng Máy tính hóa đơn điện Pakistan trên ToolKoraHub: nhập số đơn vị để xem ước tính theo bậc và hiểu bạn thuộc bậc nào. Đây là ước tính để lập kế hoạch — máy tính dùng biểu giá sinh hoạt S.R.O. 279(I)/2026 (12 tháng 2 năm 2026, kiểm tra lần cuối 2026-12-27), biểu giá được NEPRA và chính phủ sửa đổi, và số tiền phải trả luôn là số in trên hóa đơn chính thức của bạn.',
      ],
    },
  ],
  'guide-zakat-calculation': [
    {
      heading: 'Ba câu hỏi',
      body: [
        'Tính zakat trả lời ba câu hỏi: (1) Tài sản chịu zakat của tôi là gì? (2) Nó có đạt nisab không? (3) Một năm âm lịch đã trôi qua trong khi nó ở mức nisab trở lên chưa? Nếu tất cả là có, zakat là 2,5% của số tiền ròng.',
        'Tài sản chịu zakat thường gồm tiền mặt, số dư ngân hàng, vàng, bạc, hàng hóa/tồn kho để bán, và tiền người khác nợ bạn mà bạn dự kiến thu hồi được. Nhà, xe và đồ dùng cá nhân không được tính. Nợ đến hạn được trừ đi.',
      ],
    },
    {
      heading: 'Nisab: thước đo vàng hay bạc',
      body: [
        'Ngưỡng nisab thường được đo bằng giá trị của 87,48 gam vàng hoặc 612,36 gam bạc. Vì bạc rẻ hơn, nisab bạc thấp hơn nhiều, và nhiều học giả khuyên dùng nó để nhiều tài sản được thanh lọc hơn và nhiều hơn đến với người cần; những người khác dùng thước đo vàng. Lựa chọn này thay đổi việc zakat có phải nộp hay không đối với số tiền nhỏ hơn, vì vậy hãy theo hướng dẫn bạn tin tưởng.',
        'Định giá vàng và bạc theo giá thị trường hôm nay vào ngày zakat của bạn. Với trang sức, thực hành khác nhau giữa các trường phái, đặc biệt với món đồ dùng cá nhân thường xuyên.',
      ],
    },
    {
      heading: 'Ví dụ đã tính và công cụ',
      body: [
        'Ví dụ: tiền mặt và ngân hàng Rs 400.000, vàng trị giá Rs 600.000, hàng hóa Rs 200.000, nợ đến hạn Rs 100.000. Ròng = Rs 1.100.000. Nếu số đó trên nisab của bạn, zakat = 2,5% của 1.100.000 = Rs 27.500.',
        'Máy tính Zakat Pakistan trên ToolKoraHub làm phép tính này cho bạn trong trình duyệt. Đó là máy tính, không phải fatwa: với lương hưu, định giá tồn kho kinh doanh, hoặc tài sản gia đình chung, hãy xác nhận với học giả đủ trình độ.',
      ],
    },
  ],
  'guide-pdf-for-online-forms': [
    {
      heading: 'Thứ tự trước, kích thước sau',
      body: [
        'Cổng thông tin thường yêu cầu một PDF chứa nhiều tài liệu. Đặt chúng theo thứ tự quảng cáo liệt kê (thường là CNIC, trang ảnh, chứng chỉ học vấn, kinh nghiệm), ghép chúng, rồi mới nén. Nén từng tệp riêng trước lãng phí chất lượng và làm kích thước cuối khó đoán.',
        'Dùng Trình ghép PDF trên ToolKoraHub, rồi mở tệp đã ghép và kiểm tra mọi trang đều có, thẳng và đọc được trước khi thu nhỏ.',
      ],
    },
    {
      heading: 'Giới hạn KB chính xác',
      body: [
        'Nếu cổng thông tin nói dưới 500KB, hãy nhắm thấp hơn giới hạn một chút, không đúng ngay giới hạn, vì cổng thông tin đo kilobyte hơi khác nhau. Các công cụ kích thước chính xác (Nén PDF xuống 100KB, 200KB, 500KB, 1MB) tự động tìm chất lượng. Trang quét nén kém hơn nhiều so với PDF văn bản; bản quét mờ bị ép xuống 100KB có thể trở nên không đọc được và khiến hồ sơ bị từ chối, vì vậy hãy quét lại dưới ánh sáng tốt thay vì ép bản quét xấu.',
        'Nén kích thước chính xác có thể raster hóa trang, loại bỏ văn bản chọn được và hiệu lực chữ ký số. Giữ PDF đã ghép gốc; chỉ nộp bản đã nén.',
      ],
    },
    {
      heading: 'Kiểm tra cuối trước khi nộp',
      body: [
        'Mở đúng tệp bạn sẽ tải lên. Kiểm tra trang đầu và trang cuối, phóng to 100% ở văn bản nhỏ nhất, xác nhận tên tệp đơn giản (tên của bạn và tài liệu, không ký tự đặc biệt), và giữ bản sao của những gì bạn đã nộp kèm ngày.',
      ],
    },
  ],
  'guide-marla-kanal-acre': [
    {
      heading: 'Các quan hệ cố định',
      body: [
        'Quan hệ giữa các đơn vị không thay đổi: 1 kanal = 20 marla, 1 acre = 8 kanal = 160 marla, và 1 murabba (square) = 25 acre ở phần lớn Punjab. Vì vậy 10 marla là nửa kanal, và 2 kanal là một phần tư acre.',
      ],
    },
    {
      heading: 'Marla nào? 272,25 hay 225 foot vuông',
      body: [
        'Marla tiêu chuẩn dùng trong hồ sơ đất đai là 272,25 foot vuông (30,25 yard vuông), khiến 1 kanal = 5.445 foot vuông và 1 acre = 43.560 foot vuông. Một số khu dân cư và lô đất đô thị cũ dùng marla 225 foot vuông (25 yard vuông), khiến kanal của họ là 4.500 foot vuông. Chênh lệch khoảng 17%, đủ để thay đổi đàm phán giá, vì vậy luôn hỏi người bán và sổ đăng ký dùng marla nào và xác nhận với tài liệu fard/đăng ký.',
      ],
    },
    {
      heading: 'Ví dụ đã tính',
      body: [
        'Lô 5 marla theo marla tiêu chuẩn là 5 x 272,25 = 1.361,25 foot vuông. Lô 1 kanal là 20 marla = 5.445 foot vuông. Đất 3 kanal 10 marla là 70 marla, tức 70/160 = 0,4375 acre.',
        'Bộ chuyển đổi Marla Kanal Acre trên ToolKoraHub làm phép tính này ngay lập tức. Nó chuyển đổi đơn vị; nó không xác minh quyền sở hữu, ranh giới hay tiêu chuẩn marla trong một sổ đăng ký cụ thể.',
      ],
    },
  ],
  'guide-salary-tax-pakistan': [
    {
      heading: 'Bậc áp dụng cho lương năm',
      body: [
        'Thuế lương được tính trên tổng lương chịu thuế hàng năm, không phải từng tháng. Mỗi bậc chỉ đánh thuế thu nhập trong đó: bậc đầu có thể bị đánh 0%, bậc tiếp theo một tỷ lệ nhỏ, và bậc cao hơn với thuế suất cao hơn. Vì vậy thuế suất hiệu quả của bạn thấp hơn thuế suất bậc cao nhất áp dụng cho rupee cuối cùng.',
        'Người sử dụng lao động ước tính lương năm của bạn, tính thuế năm, và khấu trừ khoảng một phần mười hai mỗi tháng. Tiền thưởng, truy lĩnh, tăng lương giữa năm hoặc vào/ra giữa năm làm thay đổi ước tính, nên một tháng có thể hiện khoản khấu trừ lớn hơn để quyết toán chênh lệch.',
      ],
    },
    {
      heading: 'Điều gì được tính, điều gì giảm thuế',
      body: [
        'Lương cơ bản và hầu hết phụ cấp tiền mặt chịu thuế. Một số phụ cấp và phúc lợi có miễn trừ cụ thể hoặc cách xử lý giảm theo Pháp lệnh Thuế thu nhập, và quỹ dự phòng được phê duyệt, lương hưu và một số tín dụng đầu tư/quyên góp có thể giảm nghĩa vụ cuối cùng khi được yêu cầu đúng trong tờ khai. Tình trạng người nộp hay không nộp chủ yếu ảnh hưởng thuế suất khấu trừ trên nhiều giao dịch khác; với lương, tính theo bậc là cốt lõi.',
      ],
    },
    {
      heading: 'Ước tính, rồi xác minh',
      body: [
        'Máy tính Thuế lương Pakistan trên ToolKoraHub ước tính khấu trừ hàng tháng từ lương tháng của bạn bằng các bậc lương năm tài chính 2026-27 (Đạo luật Tài chính 2026, kiểm tra lần cuối 2026-12-27). Các bậc được sửa trong ngân sách, vì vậy hãy coi kết quả là ước tính lập kế hoạch và xác minh với phiếu lương cùng bảng bậc FBR cho năm thuế liên quan. Hướng dẫn này là thông tin chung, không phải tư vấn thuế cho trường hợp cụ thể của bạn.',
      ],
    },
  ],
  'guide-invoice-for-freelancers': [
    {
      heading: 'Năm điều mọi hóa đơn cần',
      body: [
        'Hóa đơn chuyên nghiệp gồm: tên hoặc tên doanh nghiệp và liên hệ của bạn, tên khách hàng, số hóa đơn duy nhất, ngày phát hành và ngày đến hạn thanh toán, và danh sách chi tiết công việc với số lượng, đơn giá và số tiền cho mỗi dòng. Thêm tổng cộng, mọi thuế hoặc giảm giá thành dòng riêng, và hướng dẫn thanh toán rõ ràng (ngân hàng, ví hoặc liên kết thanh toán). Thiếu hướng dẫn thanh toán là lý do phổ biến nhất khiến công việc đã xong bị trả chậm.',
        'Đánh số hóa đơn theo thứ tự (ví dụ INV-001, INV-002) và không bao giờ dùng lại số, kể cả với hóa đơn đã hủy. Số thứ tự giúp hồ sơ, khai thuế và theo dõi khách hàng dễ kiểm tra.',
      ],
    },
    {
      heading: 'Ngày đến hạn, đặt cọc và thanh toán chậm',
      body: [
        'Ghi ngày đến hạn là ngày lịch, không chỉ “Net 30”, để không tranh cãi về khi đồng hồ bắt đầu chạy. Với khách hàng mới, đặt cọc 50% trước khi bắt đầu công việc là thực hành bình thường cho freelancer ở Pakistan và bảo vệ cả hai bên. Nếu thanh toán chậm, gửi lời nhắc lịch sự kèm hóa đơn đính kèm lại; hầu hết thanh toán chậm là quên, không phải từ chối.',
      ],
    },
    {
      heading: 'Tạo miễn phí trong trình duyệt',
      body: [
        'Trung tâm tạo hóa đơn trên ToolKoraHub tập hợp các công cụ hóa đơn, biên lai và báo giá chạy trong trình duyệt không cần đăng nhập và không tải lên, nên tên khách hàng và số tiền ở lại trên thiết bị của bạn. Kiểm tra tổng cộng, dòng thuế và chi tiết ngân hàng một lần trước khi gửi, và giữ bản sao mọi hóa đơn bạn phát hành. Hướng dẫn này là thông tin chung, không phải tư vấn thuế hay pháp lý; xác nhận cách xử lý thuế cho thu nhập của bạn với hướng dẫn FBR hoặc kế toán.',
      ],
    },
  ],
};
