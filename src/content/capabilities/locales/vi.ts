import type { CapabilitiesPageContent } from "@/types/site-pages";

export const CAPABILITIES_VI: CapabilitiesPageContent = {
  eyebrow: "Năng lực gia công & Xưởng sản xuất",
  heading: "Cắt bế, Cán ghép keo, Chia cuộn & Kiểm tra khép kín tại xưởng",
  lead: "Hoạt động 15 năm tại Bảo An, Thâm Quyến với 10 máy gia công chính xác, 5 dây chuyền tự động và công suất 800,000 sản phẩm/ngày. Từ cuộn mẹ nguyên bản đến thành phẩm cắt bế hoàn thiện đều thực hiện trực tiếp tại xưởng, không qua trung gian hay gia công thuê ngoài.",
  badges: [
    "Xưởng Bảo An 15 năm",
    "10 máy · 5 dây chuyền tự động",
    "800,000 SP/ngày",
    "Làm mẫu 3–5 ngày",
  ],
  processesLabel: "01 / Thực tế dây chuyền sản xuất",
  processesHeading: "Ghi hình thực tế dây chuyền tại xưởng Thâm Quyến",
  processesLead:
    "Video vận hành thực tế hằng ngày tại nhà xưởng — máy cắt bế tự động, dây chuyền chạy liên tục và nhịp độ sản xuất trực tiếp.",
  videoPendingLabel: "Video thực tế dây chuyền đang cập nhật",
  processes: [
    { id: "line-01", title: "Dây chuyền thực tế 01" },
    { id: "line-02", title: "Dây chuyền thực tế 02" },
    { id: "line-03", title: "Dây chuyền thực tế 03" },
    { id: "line-04", title: "Dây chuyền thực tế 04" },
  ],
  deliveryLabel: "02 / Quy cách đóng gói & bàn giao",
  deliveryHeading: "Chọn đúng định dạng phù hợp nhịp độ dây chuyền của bạn",
  deliveryLead:
    "Thao tác dán tay, máy tách tem bán tự động hay đầu gắp SMT đòi hỏi hướng bế và độ cứng lớp lót khác nhau — hãy cho chúng tôi biết quy trình lắp ráp khi yêu cầu mẫu.",
  deliveryColumns: [
    "Định dạng bàn giao",
    "Phù hợp nhất cho",
    "Chi tiết gia công",
    "Thời gian giao hàng",
  ],
  deliveryRows: [
    {
      format: "Cuộn bế demi (Roll)",
      bestFor: "Máy tách băng keo bán tự động, gắp SMT, dây chuyền liên tục",
      details: "Giữ lớp lót liên tục đã lọc sạch biên thừa, khoảng cách bước bế đồng đều",
      leadTime: "Mẫu 3–5 ngày · Đại trà ≤7 ngày",
    },
    {
      format: "Tấm bế có tai kéo (Sheet)",
      bestFor: "Lắp ráp điện tử thủ công, bóc màng bảo vệ sạch mép, bộ kít đóng gói",
      details: "Xếp nhiều chi tiết trên 1 tấm, kèm tai kéo vát hoặc xẻ đường bóc lớp lót",
      leadTime: "Mẫu 3–5 ngày · Đại trà ≤7 ngày",
    },
    {
      format: "Chi tiết bế đứt rời (Loose)",
      bestFor: "Đệm xốp dày EVA/PE/PU/EPDM, chân đế silicon, chi tiết gấp 3D Mylar",
      details: "Cắt đứt hoàn toàn từng chi tiết, dạng không keo hoặc ghép sẵn 1–2 mặt keo",
      leadTime: "Mẫu 3–5 ngày · Đại trà ≤7 ngày",
    },
    {
      format: "Cuộn xẻ khổ hẹp (Slit Roll)",
      bestFor: "Dán viền hẹp, quấn cell pin/cuộn dây, che chắn mép sơn",
      details: "Xẻ khổ hẹp chính xác trực tiếp từ cuộn jumbo nguyên bản",
      leadTime: "Mẫu 3–5 ngày · Đại trà ≤7 ngày",
    },
  ],
  workflowLabel: "03 / Quy trình khép kín 6 bước",
  workflowHeading: "Từ cuộn vật liệu gốc đến kiện hàng sẵn sàng xuất khẩu",
  workflowSteps: [
    {
      step: "01 · Kiểm tra bản vẽ & vật liệu",
      detail: "Đối chiếu file CAD/DXF/PDF, năng lượng bề mặt và giới hạn nhiệt trước khi làm khuôn.",
    },
    {
      step: "02 · Xuất cuộn mẹ tại kho",
      detail: "Xuất trực tiếp cuộn jumbo 3M, tesa, DIC, Crown và vật liệu nền tại kho Thâm Quyến.",
    },
    {
      step: "03 · Cán ghép & chia cuộn",
      detail: "Cán ghép đa trục (xử lý Primer với silicon khi cần) và chia đúng khổ rộng.",
    },
    {
      step: "04 · Bế khuôn & ép nếp",
      detail: "Bế demi, bế đứt hoặc ép nếp gấp 3D trên 10 máy gia công và 5 dây chuyền.",
    },
    {
      step: "05 · Lọc biên & gửi mẫu 3–5 ngày",
      detail: "Tách phế liệu kiểm tra mép cắt, gửi mẫu thực tế miễn phí để khách test thực nghiệm.",
    },
    {
      step: "06 · Kiểm đếm & giao hàng",
      detail: "Bọc màng co, dán nhãn thùng và xuất hàng EXW / FOB Thâm Quyến / DDP Đông Nam Á trong 7 ngày.",
    },
  ],
  galleryLabel: "04 / Ảnh thực tế tại xưởng",
  galleryHeading: "16 ảnh chụp thực tế phân xưởng, máy móc, QC và kho cuộn mẹ",
  galleryLead:
    "Hình ảnh chụp trực tiếp tại xưởng Shenzhen Minsheng Technology — nhấn vào từng ảnh để xem phóng to.",
  faqsLabel: "05 / Câu hỏi về gia công & đặt hàng",
  faqsHeading: "Thông tin cần biết về bản vẽ, ghép keo và tiến độ",
  faqs: [
    {
      question: "Xưởng nhận định dạng bản vẽ nào để báo giá và làm khuôn bế?",
      answer:
        "Chúng tôi nhận bản vẽ kỹ thuật CAD (DWG/DXF) hoặc PDF; nếu chưa có file vẽ, Quý khách có thể gửi mẫu thực tế hoặc kích thước đo tay để đội kỹ thuật đối chiếu và làm mẫu xác nhận.",
    },
    {
      question: "Các công đoạn cán keo, chia cuộn và cắt bế có làm hoàn toàn tại xưởng không?",
      answer:
        "Có. Toàn bộ khâu nhập cuộn gốc, cán ghép đa trục, chia cuộn, cắt bế, lọc biên, kiểm đếm và đóng gói đều thực hiện trực tiếp tại xưởng ở Bảo An, Thâm Quyến, không thuê gia công ngoài.",
    },
    {
      question: "Có thể đặt xốp hoặc đệm silicon ghép sẵn băng keo 3M / tesa và bế theo hình không?",
      answer:
        "Có. Xốp EVA, PE (IXPE/XPE), PU, EPDM, giấy Fish Paper và màng Mylar đều có thể ghép sẵn keo 1 hoặc 2 mặt theo mã chỉ định; riêng cao su silicon cần quét Primer chuyên dụng trước khi ghép keo hoặc dùng keo AB silicon.",
    },
    {
      question: "Thời gian làm mẫu, sản xuất hàng loạt và chi phí mẫu tính như thế nào?",
      answer:
        "Làm mẫu 3–5 ngày, đơn hàng tiêu chuẩn giao trong 7 ngày. Mẫu thử hoàn toàn miễn phí; Quý khách thanh toán cước chuyển phát quốc tế (tài khoản DHL/FedEx/UPS hoặc thanh toán trước) và được khấu trừ đủ vào đơn hàng loạt đặt trong vòng 90 ngày.",
    },
  ],
  ctaLabel: "Sẵn sàng đánh giá bản vẽ",
  ctaHeading: "Gửi bản vẽ CAD hoặc thông số vật liệu để nhận báo giá từ xưởng",
  ctaSubtitle:
    "Cung cấp vật liệu, kích thước, nhiệt độ làm việc và định dạng bàn giao (cuộn/tờ/rời) để nhận tư vấn chọn keo và mẫu thử miễn phí.",
  ctaPrimary: "Đến trang Liên hệ & Mẫu miễn phí",
  ctaSecondary: "Xem tất cả sản phẩm",
};
