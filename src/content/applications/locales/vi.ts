import type { ApplicationLocaleBundle } from "@/content/applications/locales/en";

export const APPLICATIONS_LOCALE_VI: ApplicationLocaleBundle = {
  "battery-pack-insulation": {
    seoTitle: "Giải pháp cắt bế cách điện pin EV & nguồn điện | Minsheng",
    seoDescription:
      "Cắt bế giấy cách điện Fish Paper 18650/21700, màng Mylar 13 kV, băng PET hổ phách 200°C, xốp EVA/PE & keo 3M 9495LE cho khay pin PP. Mẫu miễn phí.",
    shortLabel: "Pin & Nguồn điện",
    title: "Giải pháp cắt bế cách điện Pack pin EV & Bộ nguồn xung",
    lead: "Cung cấp vòng cách điện cực dương 18650/21700 chống thủng tia lửa hàn, tấm chắn 3D Mylar 13 kV, băng keo 300LSE dán khung pin nhựa PP và đệm xốp EVA/PE cắt bế theo bản vẽ CAD.",
    badges: [
      "Fish Paper 4–6 kV · Mylar ~13 kV",
      "Tùy chọn chống cháy UL 94 V-0 / VTM-0",
      "Keo 300LSE cho khung nhựa PP",
      "Cuộn bế vòng pin 18650/21700",
    ],
    boundariesHeading: "Giới hạn kỹ thuật cốt lõi cho Pack pin & Bộ nguồn",
    boundaries: [
      {
        label: "Điện áp đánh thủng",
        value: "4–6 kV / ~13 kV",
        note: "Fish Paper 0.25 mm đạt 4–6 kV; Mylar BOPET 0.125 mm đạt ~13 kV ở điều kiện khô.",
      },
      {
        label: "Cấp chịu nhiệt & ẩm",
        value: "105°C / 130°C",
        note: "Fish Paper đạt Class A 105°C; Mylar đạt IEC Class B 130°C với độ hút ẩm <0.6%.",
      },
      {
        label: "Kiểm soát Clo cho pin",
        value: "≤500 mg/kg",
        note: "Giấy sợi lưu hóa cấp pin giới hạn hàm lượng Clo giúp chống ăn mòn cực niken/đồng.",
      },
      {
        label: "Bám dính khung pin PP",
        value: "Hệ keo 300LSE",
        note: "Khung PP năng lượng bề mặt thấp cần 3M 9495LE (cách điện 7.1 kV) hoặc Crown DS613.",
      },
    ],
    matrixHeading: "Bảng chọn vật liệu theo từng vị trí pin & bộ nguồn",
    matrixLead:
      "Đối chiếu yêu cầu cách điện cao áp, chống đâm thủng mối hàn, bề mặt nhựa PP/kim loại và độ ẩm vận hành.",
    matrixColumns: [
      "Vị trí lắp ráp",
      "Yêu cầu kỹ thuật chính",
      "Mã vật liệu đề xuất",
      "Quy cách bế & hệ keo ghép",
    ],
    matrixRows: [
      {
        position: "Vòng cách điện cực dương cell 18650 / 21700",
        requirement: "Chống thủng xỉ hàn điểm, chịu hồ quang 75–125 s, dán máy tự động",
        recommendedModel: "Giấy cách điện Fish Paper",
        productId: "fish-paper",
        backingOrForm: "0.20–0.25 mm ghép keo 1 mặt, cuộn giấy glassine ≥80 g",
      },
      {
        position: "Dán tấm cách điện lên khung nhựa PP",
        requirement: "Chống bong mép trên nhựa LSE PP/PE, cách điện 7.1 kV",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "Màng PET 0.17 mm hệ keo 300LSE cán ghép sẵn lên Fish Paper",
      },
      {
        position: "Tấm chắn gập 3D trong nguồn xung / Adapter",
        requirement: "Đánh thủng ~13 kV, hút ẩm <0.6%, cấp nhiệt B 130°C",
        recommendedModel: "Màng cách điện Mylar (BOPET)",
        productId: "mylar-pet-film",
        backingOrForm: "0.125–0.25 mm FR-PET (VTM-0 / V-0), ép nếp cong bán kính 0.7–1.0 mm",
      },
      {
        position: "Quấn bó cell pin & cách điện cuộn dây ≤200°C",
        requirement: "Bóc sạch sau sấy ≤200°C, cách điện ≥4.5–8.0 kV, tối ưu chi phí",
        recommendedModel: "Băng keo PET hổ phách chịu nhiệt",
        productId: "pet-amber-high-temp-tape",
        backingOrForm: "0.05–0.08 mm keo silicone trên lớp lót PET phủ fluorosilicone",
      },
      {
        position: "Đệm nén giữa các cell & chống rung mô-đun",
        requirement: "Xốp ô kín hấp thụ xung lực, tùy chọn chống cháy UL 94 V-0",
        recommendedModel: "Xốp EVA / Xốp PE",
        productId: "eva-foam",
        backingOrForm: "Bế đứt rời: xốp EVA ghép 3M 9448A; xốp PE (IXPE) ghép keo LSE 3M 9495LE",
      },
      {
        position: "Cố định tản nhiệt kim loại & vỏ nguồn nóng",
        requirement: "Chịu nhiệt liên tục 149°C (ngắn hạn 204°C), cách điện 2,200 V",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "Keo chuyển 200MP 0.06 mm cán ghép Mylar hoặc tấm kim loại",
      },
    ],
    pitfallsHeading: "3 sai lầm tốn kém khi chọn vật liệu cách điện pin",
    pitfalls: [
      {
        title: "Chỉ kiểm tra keo bám Fish Paper mà quên bề mặt khung PP đối diện",
        detail:
          "Fish Paper dễ bám (>45 mN/m), nhưng khung giữ pin bằng nhựa PP có năng lượng bề mặt rất thấp khiến keo giấy thường tự bong mép. Khi dán vào nhựa PP/PE bắt buộc dùng 3M 9495LE hoặc Crown DS613.",
      },
      {
        title: "Bỏ qua độ ẩm bảo quản của giấy Fish Paper",
        detail:
          "Trên 70% RH giấy dễ cong vênh và giảm mạnh điện trở; dưới 25% RH gấp vuông góc dễ nứt gãy. Cần giữ ẩm bảo quản 40–60% RH, hoặc chuyển sang Mylar BOPET cho môi trường ẩm >10 kV.",
      },
      {
        title: "Nhầm băng PET hổ phách 200°C với băng Kapton PI 260°C",
        detail:
          "PET hổ phách rẻ hơn PI 65–75% khi bó cell hoặc sấy ≤200°C, nhưng màng BOPET chảy mềm ở 250–260°C — không được đưa qua bể hàn sóng hoặc lò reflow 260°C.",
      },
    ],
    faqsHeading: "Hỏi đáp về gia công cách điện pin & nguồn",
    faqs: [
      {
        question: "Có thể cấp vòng Fish Paper 18650 / 21700 dạng cuộn cho máy dán tự động không?",
        answer:
          "Có. Chúng tôi bế bằng khuôn tôi cứng hoặc khuôn liên hoàn trên lớp lót glassine ≥80 g chống đứt, quấn cuộn đúng bước bế và đường kính lõi của máy dán vòng pin.",
      },
      {
        question: "Xưởng có sẵn vật liệu chống cháy chuẩn UL 94 V-0 / VTM-0 không?",
        answer:
          "Có. Chúng tôi cung cấp tùy chọn Fish Paper UL 94 V-0 (≥0.20 mm), Mylar FR-PET không halogen (VTM-0 cho 0.05–0.20 mm / V-0 cho ≥0.25 mm) và xốp EVA/PE chống cháy.",
      },
      {
        question: "Làm sao để tấm Mylar gập 3D chữ L/U không bị đánh thủng hi-pot tại nếp gấp?",
        answer:
          "Mylar dày 0.188–0.35 mm không được khía bằng dao cắt sắc; chúng tôi dùng dao ép nếp đầu tròn R 0.7–1.0 mm để uốn 90°–180° không rạn nứt lớp cách điện.",
      },
    ],
    ctaHeading: "Gửi bản vẽ CAD pack pin hoặc bộ nguồn để nhận mẫu miễn phí",
    ctaSubtitle:
      "Cho chúng tôi biết mức điện áp yêu cầu, vật liệu vỏ nhựa/kim loại và bước cuộn máy dán — gửi mẫu trong 3–5 ngày.",
  },

  "electronics-cushioning-fpc": {
    seoTitle: "Xốp đệm điện tử, chân đế silicon & băng FPC 260°C | Minsheng",
    seoDescription:
      "Cắt bế xốp EVA/PU, chân đế silicon xử lý Primer/keo AB, băng FPC chịu reflow 260°C tesa 8853/8854, tesa 4972 & màng bảo vệ PET. Mẫu miễn phí.",
    shortLabel: "Điện tử 3C & FPC",
    title: "Giải pháp đệm xốp điện tử, FPC Reflow 260°C & Bảo vệ bề mặt",
    lead: "Cắt bế dung sai chặt cho điện thoại, loa âm thanh và thiết bị IoT: đệm xốp PU/EVA hồi phục êm, chân đế silicon chống trượt bám chắc, băng keo FPC chịu hàn thiếc không chì 260°C và màng bảo vệ PET ít cặn keo.",
    badges: [
      "tesa 8853/8854 chịu reflow 260°C",
      "48 μm tesa 4972 siêu mỏng",
      "Primer silicon & keo AB sẵn sàng",
      "Màng PET lực dính 1–150 g",
    ],
    boundariesHeading: "4 giới hạn kỹ thuật trong lắp ráp điện tử nhỏ gọn",
    boundaries: [
      {
        label: "Ngưỡng hàn reflow FPC",
        value: "260°C không chì",
        note: "tesa 8853 (50 μm) và 8854 (100 μm) dùng lớp lót glassine chịu nhiệt, bóc sạch trong dải nhiệt reflow 260°C định mức.",
      },
      {
        label: "Khe hở siêu mỏng",
        value: "48–50 μm",
        note: "tesa 4972 (PET 48 μm) và tesa 8853 giữ viền LCD và màn hình phẳng khít.",
      },
      {
        label: "Năng lượng bề mặt silicon",
        value: "20–24 mN/m",
        note: "Keo acrylic thường sẽ bong khỏi silicon chưa xử lý; cần Primer chuyên dụng hoặc keo AB silicon.",
      },
      {
        label: "Lực dính màng bảo vệ",
        value: "1–150 g/25mm",
        note: "4 cấp lực dính trên nền Silicone, Acrylic và PU giúp kính phủ AF không bị ố bóng mờ.",
      },
    ],
    matrixHeading: "Bảng chọn vật liệu theo từng cụm linh kiện điện tử",
    matrixLead:
      "Đối chiếu khe hở lắp ráp, nhiệt độ hàn reflow, lực nén an toàn màn hình và yêu cầu chống tĩnh điện.",
    matrixColumns: [
      "Cụm linh kiện / Vị trí",
      "Yêu cầu kỹ thuật",
      "Mã vật liệu đề xuất",
      "Quy cách gia công & ghép keo",
    ],
    matrixRows: [
      {
        position: "Dán tấm gia cường FPC qua lò SMT",
        requirement: "Chịu reflow 260°C, 50 μm siêu mỏng, không tràn keo mép nhỏ",
        recommendedModel: "tesa 8853",
        productId: "tesa-8853",
        backingOrForm: "Vải không dệt 50 μm trên lớp lót glassine chịu nhiệt PV41",
      },
      {
        position: "FPC cần lực bóc cao / Xốp nỉ chịu reflow",
        requirement: "Qua lò 260°C và cần độ bám bóc 9.4–10.0 N/cm",
        recommendedModel: "tesa 8854",
        productId: "tesa-8854",
        backingOrForm: "Vải không dệt 100 μm trên glassine chịu nhiệt 71 μm",
      },
      {
        position: "Lưới chắn bụi loa/mic & xốp tiêu âm",
        requirement: "Thoáng khí lọc bụi & tiêu âm 10–80 PPI (tỷ trọng 18–80 kg/m³)",
        recommendedModel: "Xốp PU đàn hồi",
        productId: "pu-foam",
        backingOrForm: "Chỉ ghép băng keo có lớp nền như 3M 9448A hoặc DIC 8800CH (tránh thấm lỗ xốp)",
      },
      {
        position: "Đệm pin, khung máy & chống sốc va đập",
        requirement: "Xốp ô kín giảm chấn (38°–70° Shore C, tùy chọn ESD / UL 94 HF-1)",
        recommendedModel: "Xốp EVA",
        productId: "eva-foam",
        backingOrForm: "Dạng trơn hoặc ghép keo (chọn EVA ESD vĩnh viễn, tránh loại hồng di cư)",
      },
      {
        position: "Chân đế silicon chống trượt & đệm phím",
        requirement: "Độ bám ma sát cao, bền nén và keo lưng không tự bong",
        recommendedModel: "Đệm cao su silicon",
        productId: "silicone-pad",
        backingOrForm: "Xử lý Primer silicon + 3M 9448A / 9495LE / 468MP, hoặc keo AB silicon",
      },
      {
        position: "Phim phản quang LCD & dán viền hẹp",
        requirement: "Độ dày tổng 48 μm chống giãn, bám thép 9.6 N/cm, đạt UL 969",
        recommendedModel: "tesa 4972",
        productId: "tesa-4972",
        backingOrForm: "Màng PET trong 0.048 mm bế tấm hoặc cuộn demi",
      },
      {
        position: "Bảo vệ kính màn hình & vỏ kim loại gia công",
        requirement: "Hạn chế tối đa bóng mờ sau 85°C/85%RH, tùy chọn ESD hai mặt <500 V",
        recommendedModel: "Màng bảo vệ PET",
        productId: "pet-protective-film",
        backingOrForm: "Cấu trúc 2 lớp nội bộ hoặc 3 lớp kèm nhãn bóc 1/2 & tai kéo",
      },
      {
        position: "Ghép keo xốp & bảng tên điện tử thông dụng",
        requirement: "Độ dính ban đầu cao, ổn định kích thước khi cắt bế hàng loạt",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "Keo giấy lụa 0.15 mm (có phiên bản đen cản sáng 9448AB)",
      },
    ],
    pitfallsHeading: "3 lỗi kỹ thuật thường gặp khi bế phụ kiện điện tử",
    pitfalls: [
      {
        title: "Dùng 3M Primer 94 hoặc K520 làm lớp lót dán cao su silicon",
        detail:
          "Primer 94 và K520 chỉ dành cho nhựa và cao su EPDM, hoàn toàn không có tác dụng trên silicon lưu hóa. Bắt buộc phải xử lý bằng Primer chuyên dụng cho silicon hoặc ghép keo AB silicon.",
      },
      {
        title: "Đưa băng 48 μm tesa 4972 lên xốp thô hoặc qua lò reflow 260°C",
        detail:
          "Với độ dày tổng 48 μm, lớp keo mỏng không lấp kín lỗ rỗng của xốp và giới hạn nhiệt ngắn hạn chỉ đạt 200°C. Dùng tesa 8853/8854 cho reflow 260°C và 3M 9448A / tesa 4965 cho xốp.",
      },
      {
        title: "Dán màng silicone lực cao lên kính phủ AF hoặc giao hàng chỉ dùng màng 2 lớp",
        detail:
          "Kính có lớp phủ chống bám vân tay AF nên chọn màng PU lực dính thấp để tránh để lại vệt mờ. Nếu màng bảo vệ đi cùng màn hình đến tay người dùng cuối, hãy chọn loại 3 lớp kèm tem 1/2.",
      },
    ],
    faqsHeading: "Hỏi đáp về bế linh kiện điện tử & FPC",
    faqs: [
      {
        question: "Xưởng có làm tai kéo không dính keo cho màng bảo vệ và gioăng siêu nhỏ không?",
        answer:
          "Có. Chúng tôi bế sẵn tai kéo vát góc, mép gập không dính, xẻ rãnh lớp lót hoặc tem bóc 1/2 giúp công nhân mang bao tay tháo lắp nhanh gọn.",
      },
      {
        question: "Có sẵn keo hai mặt màu đen cản sáng cho cụm đèn LED / màn hình không?",
        answer:
          "Có. Mã 3M 9448AB là phiên bản lõi đen cản sáng của 9448A, có thể kết hợp với Mylar đen mờ hoặc xốp PU/EVA đen bế nguyên khối.",
      },
      {
        question: "Làm sao hạn chế tĩnh điện hút bụi lên đệm silicon và màng PET?",
        answer:
          "Theo yêu cầu, chúng tôi dán phủ màng bảo vệ ESD lên mặt thẩm mỹ của đệm silicon trước khi bế và đóng gói màng PET chống tĩnh điện trong túi kín.",
      },
    ],
    ctaHeading: "Gửi file DXF/CAD để nhận bộ mẫu thử điện tử trong 3–5 ngày",
    ctaSubtitle:
      "Chia sẻ khe hở lắp ráp, nhiệt độ lò hàn reflow và loại nhựa/kính cần dán để kỹ sư tư vấn chính xác.",
  },

  "automotive-outdoor-sealing": {
    seoTitle: "Gioăng xốp EPDM, PE & keo ngoài trời/ô tô VHB | Minsheng",
    seoDescription:
      "Cắt bế gioăng xốp EPDM kháng UV/ozon, xốp PE ô kín, tesa 4965 ít VOC, 3M 9495LE dán nhựa PP/PE/EPDM & 3M VHB đen/xám. Mẫu miễn phí.",
    shortLabel: "Ô tô & Ngoài trời",
    title: "Giải pháp làm kín ngoài trời, nội thất ô tô & kết cấu chịu lực",
    lead: "Cung cấp gioăng xốp EPDM và IXPE ô kín chống tia UV, mưa nắng ngoài trời kết hợp băng keo tesa 4965 đạt chuẩn ít VOC VDA 278, 3M 9495LE bám mạnh trên nhựa PP/EPDM và dòng keo kết cấu 3M VHB.",
    badges: [
      "EPDM kháng UV/Ozon · PE ô kín",
      "tesa 4965 chuẩn ít VOC VDA 278",
      "3M 9495LE bám nhựa PP/PE/EPDM",
      "3M VHB Đen / Xám / Trong suốt",
    ],
    boundariesHeading: "4 giới hạn môi trường cho xe cộ & tủ thiết bị ngoài trời",
    boundaries: [
      {
        label: "Kháng UV & Ozon ngoài trời",
        value: "-40 đến +120°C",
        note: "Xốp EPDM ô kín thực thụ chống UV, ozon và mưa dài hạn tới 120°C (ngắn hạn 130–150°C).",
      },
      {
        label: "Chuẩn ít VOC & Cháy đường sắt",
        value: "VDA 278 / EN 45545-2",
        note: "tesa 4965 đạt chứng nhận VDA 278 và EN 45545-2, đồng thời kháng dầu hóa dẻo tốt.",
      },
      {
        label: "Lực bóc trên nhựa LSE PP",
        value: "13.7 N/cm trên PP",
        note: "3M 9495LE (hệ keo 300LSE) bám mạnh trên PP, PE chưa xử lý, sơn tĩnh điện (và EPDM ít dầu; với EPDM nhiều dầu vẫn ưu tiên tesa 4965).",
      },
      {
        label: "Dán kết cấu bù giãn nở",
        value: "VHB Acrylic ô kín",
        note: "3M VHB Đen và Xám hấp thụ rung chấn và bù giãn nở nhiệt giữa kim loại với nhựa/kính.",
      },
    ],
    matrixHeading: "Bảng chọn vật liệu làm kín ô tô & thiết bị ngoài trời",
    matrixLead:
      "Kết hợp đúng loại xốp kháng thời tiết và băng keo màng PET chặn di cư dầu hóa dẻo hoặc dán nhựa LSE.",
    matrixColumns: [
      "Vị trí lắp đặt",
      "Thách thức môi trường",
      "Mã vật liệu đề xuất",
      "Ghi chú ghép keo & bế khung",
    ],
    matrixRows: [
      {
        position: "Gioăng khung cửa tủ điện, đèn & trạm sạc ngoài trời",
        requirement: "Chống nước mưa, tia UV, ozon & phục hồi nén lâu dài",
        recommendedModel: "Xốp EPDM ô kín",
        productId: "epdm-foam",
        backingOrForm: "Bế nguyên khung có ghép màng keo tesa 4965 (hoặc 3M 9495LE cho EPDM ít dầu)",
      },
      {
        position: "Đệm chống thấm nước & cách âm khoang xe",
        requirement: "Cấu trúc ô kín IXPE/XPE ngăn ẩm, giữ chuẩn kích thước khi bế",
        recommendedModel: "Xốp PE (IXPE/XPE)",
        productId: "pe-foam",
        backingOrForm: "Ghép sẵn 1–2 mặt keo LSE 3M 9495LE hoặc tesa 4965",
      },
      {
        position: "Ghép lưng gioăng EPDM & ốp trang trí ít VOC",
        requirement: "Đạt VDA 278 Low VOC, kháng dầu hóa dẻo, chịu 200°C ngắn hạn",
        recommendedModel: "tesa 4965",
        productId: "tesa-4965",
        backingOrForm: "Lớp lót màng đỏ PV0 dễ bóc tay hoặc giấy PV1/PV4 cho bế tròn",
      },
      {
        position: "Chi tiết nhựa PP/PE chưa xử lý & bề mặt sơn bột",
        requirement: "Lực bóc 13.7 N/cm trên PP, chịu nhiệt liên tục 93°C",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "Lõi PET 0.17 mm chống giãn, cắt cuộn hẹp hoặc cán ghép bế",
      },
      {
        position: "Dán nẹp sơn tĩnh điện, gá đỡ & vỏ sơn ngoài trời",
        requirement: "Dòng 5952 siêu đàn hồi bám tốt trên sơn bột nhám và nhựa sơn",
        recommendedModel: "3M VHB Đen",
        productId: "3m-vhb-black",
        backingOrForm: "Băng keo VHB dòng 5952 (149°C ngắn / 93°C dài) kèm tai kéo dễ bóc",
      },
      {
        position: "Ron PVC mềm, đường sắt & thanh tăng cứng",
        requirement: "Dòng 4941 kháng di cư chất hóa dẻo, đạt chuẩn EN 45545",
        recommendedModel: "3M VHB Xám",
        productId: "3m-vhb-gray",
        backingOrForm: "Dải hoặc vòng đệm VHB dòng 4941 gia công sạch mép",
      },
      {
        position: "Dán gương chống ẩm, nẹp nhẹ & bề mặt cong (≤70–80°C)",
        requirement: "Lõi xốp PE dẻo bám tốt cho gương nội thất/tủ tắm và nẹp nhẹ (không tải kết cấu)",
        recommendedModel: "tesa 4952 / 3M 1600T",
        productId: "tesa-4952",
        backingOrForm: "Băng keo xốp PE hai mặt bế biên dạng (tesa 4952 đạt chuẩn LGA)",
      },
    ],
    pitfallsHeading: "3 sai lầm phổ biến ở ứng dụng ngoài trời & ô tô",
    pitfalls: [
      {
        title: "Dùng xốp EVA hoặc PU thông thường để làm gioăng ngoài trời",
        detail:
          "EVA thường bị giòn nứt dưới tia UV còn PU ô hở thấm nước như bọt biển. Làm kín IP ngoài trời bắt buộc phải chọn xốp EPDM hoặc xốp PE liên kết ngang IXPE/XPE.",
      },
      {
        title: "Dán keo giấy lụa thông thường trực tiếp lên cao su EPDM",
        detail:
          "Chất hóa dẻo từ cao su EPDM sẽ ngấm làm mềm keo giấy lụa khiến gioăng tự bung sau vài tháng. Luôn dùng băng keo có lõi màng PET ngăn thấm dầu như tesa 4965 hoặc 3M 9495LE.",
      },
      {
        title: "Dán keo acrylic thường lên vỏ nhựa PP hoặc bề mặt sơn bột nhám",
        detail:
          "Nhựa PP chưa xử lý và sơn tĩnh điện nhám làm giảm mạnh độ bám của keo 200MP thường. Hãy dùng 3M 9495LE cho khe mỏng hoặc 3M VHB khi cần dán kết cấu lấp khe.",
      },
    ],
    faqsHeading: "Hỏi đáp về gioăng ngoài trời & keo kết cấu ô tô",
    faqs: [
      {
        question: "Giữa tesa 4965 và 3M 9495LE, khi nào chọn mã nào cho EPDM và nhựa ô tô?",
        answer:
          "Chọn tesa 4965 khi cần chuẩn ít VOC VDA 278, chuẩn chống cháy EN 45545-2 hoặc ghép gioăng EPDM kháng dầu hóa dẻo. Chọn 3M 9495LE khi cần lực bám cao trên nhựa PP/PE kèm nền PET chống giãn.",
      },
      {
        question: "Làm sao để gioăng khung EPDM cỡ lớn không bị kéo giãn sai kích thước khi bế?",
        answer:
          "Chúng tôi cán ghép sẵn màng keo lõi PET (tesa 4965 hoặc 3M 9495LE) lên tấm EPDM trước khi dập bế, giúp cố định khung mềm và giữ chuẩn dung sai lắp ráp.",
      },
      {
        question: "Thời gian làm mẫu và giao hàng cho đệm VHB và gioăng EPDM là bao lâu?",
        answer:
          "Mẫu cắt thử gửi đi trong 3–5 ngày và đơn hàng sản xuất tiêu chuẩn hoàn thành giao tại xưởng Thâm Quyến trong vòng 7 ngày.",
      },
    ],
    ctaHeading: "Gửi bản vẽ khung làm kín để nhận bộ mẫu EPDM, VHB & LSE",
    ctaSubtitle:
      "Cho chúng tôi biết nhiệt độ ngoài trời và bề mặt nhựa/sơn tĩnh điện cần dán — gửi mẫu trong 3–5 ngày.",
  },

  "led-thermal-nameplate-masking": {
    seoTitle: "Keo tản nhiệt LED, tem nhãn & che sơn tĩnh điện | Minsheng",
    seoDescription:
      "Cắt bế băng keo tản nhiệt sợi thủy tinh 0.8–1.5 W/m·K, keo tem nhãn 3M 467MP/468MP, 3M 8992 & PET xanh che sơn tĩnh điện, băng giấy crepe không silicon.",
    shortLabel: "LED & Che sơn",
    title: "Keo tản nhiệt thanh LED, dán tem nhãn & che chắn sơn nhiệt độ cao",
    lead: "Giải pháp trọn gói cho dây chuyền đèn LED, bảng tên kim loại/nhựa và xưởng sơn tĩnh điện – xi mạ anode: từ cuộn tản nhiệt xẻ khổ hẹp 5–25 mm đến chấm tròn che lỗ sơn chịu nhiệt 200–220°C kèm tai kéo dễ bóc.",
    badges: [
      "Tản nhiệt 0.8–1.5 W/m·K (V-0)",
      "3M 467MP / 468MP (149°C)",
      "PET xanh & 3M 8992 chịu Anode",
      "Chấm giấy Crepe không silicon",
    ],
    boundariesHeading: "4 giới hạn kỹ thuật trong lắp LED, tem nhãn & che sơn",
    boundaries: [
      {
        label: "Dải dẫn nhiệt sợi thủy tinh",
        value: "0.8–1.5 W/m·K",
        note: "Lưới sợi thủy tinh chống rách khi tháo sửa; 0.25 mm cách điện ≥3–5 kV, tùy chọn không silicon & V-0.",
      },
      {
        label: "Ngưỡng dày 200MP",
        value: "0.06 vs 0.13 mm",
        note: "3M 467MP cho nhôm anodized phẳng; kim loại xước hoặc dập nổi cần 3M 468MP dày gấp đôi.",
      },
      {
        label: "Lò sấy sơn & bể xi mạ",
        value: "200–220°C / 204°C",
        note: "PET xanh lá (0.06–0.10 mm) và 3M 8992L chịu lò sơn bột và bể axit/kiềm anode không lem màu.",
      },
      {
        label: "An toàn buồng phun sơn",
        value: "Không chứa silicon",
        note: "Băng giấy nhăn 3 cấp nhiệt (80/120/180°C) khóa màng sơn ướt, không gây rỗ mắt cá.",
      },
    ],
    matrixHeading: "Bảng chọn vật liệu cho đèn LED, tem nhãn & buồng sơn",
    matrixLead:
      "Chọn độ trở nhiệt, độ dày lớp keo bù nhám và hóa chất che chắn phù hợp nhiệt độ lò sấy và bể hóa chất.",
    matrixColumns: [
      "Công đoạn / Ứng dụng",
      "Yêu cầu kỹ thuật chính",
      "Mã vật liệu đề xuất",
      "Quy cách & lưu ý gia công",
    ],
    matrixRows: [
      {
        position: "Thanh LED & Tản nhiệt nhôm / SSD",
        requirement: "Dẫn nhiệt + cách điện ≥3–5 kV + không bay hơi silicon làm mờ chóa LED",
        recommendedModel: "Băng keo hai mặt tản nhiệt",
        productId: "thermal-tape",
        backingOrForm: "Cuộn xẻ 5–25 mm cho thanh LED hoặc tấm PET kép có tai kéo",
      },
      {
        position: "Tem nhãn nhôm phẳng / Thép không gỉ",
        requirement: "Chịu nhiệt 149°C liên tục (204°C ngắn), bế cạnh sắc nét",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "Keo chuyển 200MP 0.06 mm trên giấy kraft tráng PE 58#",
      },
      {
        position: "Tem kim loại phay xước & dập nổi",
        requirement: "Keo dày gấp đôi lấp khe nhám & chịu đánh thủng 4,500 V",
        recommendedModel: "3M 468MP",
        productId: "3m-468mp",
        backingOrForm: "Keo chuyển 200MP 0.13 mm cán ghép tấm trước khi dập hình",
      },
      {
        position: "Tem nhãn thông dụng & bàn phím màng",
        requirement: "Độ dính ban đầu cao, ổn định kích thước khi bế tấm",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "Băng giấy lụa 0.15 mm dạng tờ hoặc cuộn bế demi",
      },
      {
        position: "Che lỗ ốc sơn tĩnh điện & bể Anode",
        requirement: "Sấy 200–220°C + ngâm bể axit/kiềm + màu xanh dễ kiểm tra",
        recommendedModel: "Băng keo PET xanh chịu nhiệt",
        productId: "pet-green-high-temp-tape",
        backingOrForm: "0.08–0.10 mm trên lớp lót fluorosilicone kèm tai gập không dính keo",
      },
      {
        position: "Sơn epoxy dày & bể Anode chuẩn OEM",
        requirement: "Lực kéo đứt 99.8 N/cm (249.5 N/25mm) xuyên qua lớp sơn bột dày không đứt băng",
        recommendedModel: "3M 8992 / 8992L",
        productId: "3m-8992",
        backingOrForm: "Mã 8992L 0.082 mm có sẵn lớp lót PET từ hãng 3M để bế chuẩn",
      },
      {
        position: "Buồng phun sơn lỏng nhiều lớp (≤180°C)",
        requirement: "Không silicon tránh mắt cá, ôm cong bề mặt & giữ lớp sơn không bong vảy",
        recommendedModel: "Chấm che sơn giấy Crepe",
        productId: "masking-tape",
        backingOrForm: "Cuộn chấm Ø3–Ø100 mm nhiều hàng cho máy cấp nhãn (80/120/180°C)",
      },
      {
        position: "Tem nhãn trên vỏ nhựa nhám PP/PE",
        requirement: "Keo 300LSE dày 0.132 mm thấm ướt tốt bề mặt nhựa sần LSE",
        recommendedModel: "3M 9472LE",
        productId: "3m-9472le",
        backingOrForm: "Keo chuyển không cốt 300LSE dày 0.132 mm",
      },
    ],
    pitfallsHeading: "3 sai lầm phổ biến ở keo tản nhiệt, tem nhãn & che sơn",
    pitfalls: [
      {
        title: "Tin vào mức 2.5–3.0 W/m·K thổi phồng hoặc treo tản nhiệt >100 g không kẹp cơ khí",
        detail:
          "Nạp bột gốm quá mức khiến bề mặt keo khô và bẫy bọt khí (không khí dẫn nhiệt chỉ 0.026 W/m·K). Hãy đánh giá bằng trở nhiệt ASTM D5470 và luôn dùng ngàm/vít cho tản nhiệt đứng >50–100 g.",
      },
      {
        title: "Bế keo PET silicone trên lớp lót silicone thường hoặc ngâm giấy Crepe vào bể mạ",
        detail:
          "PET xanh và 3M 8992 dùng keo silicone nên bắt buộc bế trên lớp lót fluorosilicone để không bị dính chết. Ngược lại, băng giấy nhăn chỉ dùng phun sơn khô ≤180°C, không ngâm bể hóa chất.",
      },
      {
        title: "Bóc băng sơn tĩnh điện khi quá nguội hoặc quá nóng (>150°C)",
        detail:
          "Thời điểm bóc đẹp nhất cho PET xanh sau lò sơn bột là lúc chi tiết còn ấm 50–80°C — đường cắt sơn sắc nét và keo nhả sạch không để lại cặn.",
      },
    ],
    faqsHeading: "Hỏi đáp về keo LED, tem nhãn & bế che sơn",
    faqs: [
      {
        question: "Sơn tĩnh điện phần cứng thông thường nên dùng PET xanh hay bắt buộc dùng 3M 8992?",
        answer:
          "Nếu khách hàng đầu cuối không bắt buộc chỉ định thương hiệu 3M hoặc lớp epoxy quá dày, mã PET xanh 0.08–0.10 mm của chúng tôi đáp ứng phần lớn nhu cầu sơn bột và bể xi mạ thông thường với chi phí vật tư thấp hơn đáng kể.",
      },
      {
        question: "Xưởng có cắt cuộn hẹp 5–25 mm cho thanh LED hoặc bế tấm có tai kéo không?",
        answer:
          "Có. Chúng tôi xẻ khổ chính xác 5–25 mm cho dây chuyền thanh LED và dập khuôn bế tấm PET hai mặt kèm tai kéo 3–5 mm.",
      },
      {
        question: "Dán tem kim loại lên vỏ nhựa PP nhám có dùng 3M 467MP / 468MP được không?",
        answer:
          "Hệ keo 200MP của 467MP/468MP tối ưu cho kim loại và nhựa năng lượng cao; với vỏ nhựa PP/PE sần hãy đổi sang 3M 9472LE (0.132 mm 300LSE) hoặc 3M 9495LE.",
      },
    ],
    ctaHeading: "Gửi kích thước thanh LED, tem nhãn hoặc đường kính lỗ che sơn",
    ctaSubtitle:
      "Cho chúng tôi biết nhiệt độ lò sấy, bề mặt vật liệu và dạng đóng gói mong muốn để nhận mẫu miễn phí trong 3–5 ngày.",
  },
};
