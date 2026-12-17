import type { MultiColumnTable, ProductDetail } from "@/types/product";

const buildHighTempCompareTable = (currentId: string): MultiColumnTable => ({
  caption:
    "Bảng đối chiếu 4 mã băng keo chịu nhiệt cao & che chắn sơn (chọn theo nhiệt độ sấy và hóa chất bể mạ)",
  source:
    "Tiêu chuẩn PET / băng keo giấy nhăn công nghiệp + TDS 3M 8992/8992L",
  columns: [
    "Sản phẩm",
    "Màng nền / Hệ keo",
    "Độ dày phổ biến",
    "Dải chịu nhiệt",
    "Thế mạnh cốt lõi & lưu ý tránh nhầm",
  ],
  rows: [
    {
      productId: "pet-amber-high-temp-tape",
      highlight: currentId === "pet-amber-high-temp-tape",
      cells: [
        currentId === "pet-amber-high-temp-tape"
          ? "Băng keo chịu nhiệt PET màu trà (Hiện tại)"
          : "Băng keo chịu nhiệt PET màu trà",
        "PET màu trà + keo silicone",
        "0.05–0.08 mm",
        "Liên tục 150–180°C / Ngắn hạn 200–220°C",
        "Thay thế kinh tế cho sơn sấy, cố định cell pin & cách điện cuộn dây (không phải PI, cấm qua lò thiếc 260°C)",
      ],
    },
    {
      productId: "pet-green-high-temp-tape",
      highlight: currentId === "pet-green-high-temp-tape",
      cells: [
        currentId === "pet-green-high-temp-tape"
          ? "Băng keo chịu nhiệt PET xanh lá (Hiện tại)"
          : "Băng keo chịu nhiệt PET xanh lá",
        "PET xanh lá + keo silicone",
        "0.06–0.10 mm",
        "Liên tục 180°C / Ngắn hạn 200–220°C",
        "Chủ lực sản lượng lớn cho sơn tĩnh điện, anode hóa & mạ PCB (0.10 mm chống thấm dung dịch mặt nhám)",
      ],
    },
    {
      productId: "3m-8992",
      highlight: currentId === "3m-8992",
      cells: [
        currentId === "3m-8992" ? "3M 8992 (Hiện tại)" : "3M 8992",
        "PET xanh đậm + keo silicone",
        "0.082 mm (8992L có màng lót)",
        "-50 ~ 204°C",
        "Độ bền kéo 99.8 N/cm xé xuyên lớp sơn bột dày không đứt; chuẩn mực anode hóa hàng không/OEM",
      ],
    },
    {
      productId: "masking-tape",
      highlight: currentId === "masking-tape",
      cells: [
        currentId === "masking-tape"
          ? "Băng keo giấy nhăn che chắn (Hiện tại)"
          : "Băng keo giấy nhăn che chắn",
        "Giấy nhăn + cao su tự nhiên",
        "0.13–0.16 mm",
        "3 cấp 80°C / 120°C / 180°C",
        "Không dầu silicone chống lỗ kim sơn, bám chặt nhiều lớp sơn lỏng không bong vảy (cấm ngâm bể axit-kiềm mạ)",
      ],
    },
  ],
});

export const FUNCTIONAL_AND_FELT_DETAILS_VI: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #36 Thermal Tape
  // -------------------------------------------------------------------------
  "thermal-tape": {
    officialName:
      "Băng keo hai mặt dẫn nhiệt gốm gia cường lưới sợi thủy tinh công nghiệp (0.8–1.5 W/m·K / tùy chọn UL 94 V-0)",
    title: "Băng keo hai mặt dẫn nhiệt sợi thủy tinh công nghiệp (0.8–1.5 W/m·K)",
    lead: "Băng keo dẫn nhiệt gốm gia cường lưới sợi thủy tinh dày 0.15–0.50 mm, kết hợp cố định cơ học với dẫn nhiệt cách điện, thay thế ốc vít và keo tản nhiệt; chi phí chỉ bằng ~25–45% dòng không màng nền nhập khẩu — chủ lực cắt bế cho thanh đèn LED, phiến tản nhiệt và M.2 SSD.",
    badges: [
      "Lưới sợi thủy tinh 0.15–0.50 mm",
      "0.8–1.5 W/m·K (ASTM D5470)",
      "0.25 mm đánh thủng ≥3–5 kV",
      "Tùy chọn UL 94 V-0 không halogen",
    ],
    quickSpecs: [
      {
        label: "Độ dày phổ biến",
        value: "0.15 / 0.20 / 0.25 / 0.30 / 0.50 mm (±10%)",
      },
      {
        label: "Hệ số dẫn nhiệt (ASTM D5470)",
        value: "Tiêu chuẩn 0.8–1.0 / Dẫn nhiệt cao 1.0–1.5 W/m·K",
        sub: "Nên chọn theo nhiệt trở thực ASTM D5470 và độ thấm ướt bề mặt",
      },
      {
        label: "Nhiệt trở (0.25 mm)",
        value: "0.65–1.06 °C·in²/W (tùy cấp dẫn nhiệt)",
      },
      {
        label: "Cách điện",
        value: "0.25 mm đánh thủng ≥3–5 kV · Điện trở suất khối ≥10¹² Ω·cm",
      },
      {
        label: "Bóc tách 180° & chịu nhiệt",
        value: "10–18 N/25mm (nhôm/thép) · Liên tục -20~120°C",
        sub: "Đỉnh ngắn hạn 180°C (15–30 min)",
      },
      {
        label: "Chống cháy & môi trường",
        value: "Tùy chọn UL 94 V-0 · Không halogen IEC 61249-2-21 · Không dầu silicone",
      },
    ],
    highlightsHeading:
      "Vì sao thanh đèn LED, M.2 SSD và phiến tản nhiệt nhôm dùng số lượng lớn băng keo dẫn nhiệt sợi thủy tinh",
    highlights: [
      {
        title: "Gia cường lưới sợi thủy tinh, chịu kéo không đứt và dễ cắt bế sửa chữa",
        body: "Đứng form hơn băng keo dẫn nhiệt không màng nền nên không bị kéo giãn biến dạng, thích hợp chia cuộn tốc độ cao 5–25 mm cho thanh LED và bế đứt nửa trên tờ với hai mặt màng PET xanh/trong.",
      },
      {
        title: "Có tùy chọn thực thụ UL 94 V-0 chống cháy & không halogen không dầu silicone",
        body: "Đáp ứng tiêu chuẩn chống cháy UL 94 V-0 khắt khe cho bộ nguồn và chiếu sáng, đồng thời công thức không dầu silicone tránh bay hơi làm mờ thấu kính LED và tiếp điểm rơ-le.",
      },
      {
        title: "Chi phí chỉ ~25–45% dòng không màng nền nhập khẩu, cân bằng độ bám & nhiệt trở",
        body: "Cân đối tỷ lệ hạt gốm với độ thấm ướt keo acrylic, chỉ cần ép giữ lực ≥10–15 psi × 5–10 s là đuổi sạch vi bọt giảm nhiệt trở tiếp xúc.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn băng keo dẫn nhiệt",
    pitfalls: [
      {
        tag: "Cảnh giác thông số dẫn nhiệt ảo",
        question:
          "Vì sao không nên mua mù quáng loại quảng cáo 'dẫn nhiệt siêu cao 2.5–3.0 W/m·K'?",
        answer:
          "Khi nhồi quá nhiều bột gốm, keo nhạy áp bị khô bở mất độ thấm ướt, để lại lớp khe không khí vi mô trên mặt tiếp xúc (không khí dẫn nhiệt chỉ 0.026 W/m·K) khiến nhiệt độ máy đo thực tế còn cao hơn! Hãy căn cứ vào nhiệt trở thực đo ASTM D5470 và test đo nhiệt trực tiếp trên máy.",
        keyPoint:
          "Băng keo dẫn nhiệt sợi thủy tinh tin cậy nằm trong dải 0.8–1.5 W/m·K — xem nhiệt trở thực, không tin số ảo",
      },
      {
        tag: "Chống rão rơi cho khối tản nhiệt nặng",
        question:
          "Khối tản nhiệt nhôm nặng trên 100 g treo thẳng đứng có thể chỉ dán bằng băng keo dẫn nhiệt không?",
        answer:
          "Không khuyến nghị. Mọi băng keo dẫn nhiệt gốc acrylic đều có nguy cơ rão trượt khi chịu tải cắt ở 80–120°C dài ngày; khối tản nhiệt treo đứng nặng (>50–100 g) bắt buộc có ngàm cài hoặc ốc vít bảo hiểm cơ khí, băng keo đảm nhiệm truyền nhiệt và giảm rung.",
        keyPoint:
          "Khối tản nhiệt treo đứng nặng (>50–100 g) phải có ngàm cài / ốc vít hỗ trợ",
      },
    ],
    dieCutForms: [
      "Cuộn chia khổ chính xác 5–25 mm cho thanh LED",
      "Bế đứt nửa bỏ phế trên tờ hai mặt màng PET (xanh + trong)",
      "Tai kéo mở rộng 3–5 mm dễ bóc",
      "Khuôn ăn mòn tôi cứng chống xơ sợi thủy tinh",
    ],
    siblingIds: [
      "pet-amber-high-temp-tape",
      "pet-green-high-temp-tape",
      "masking-tape",
      "pet-protective-film",
    ],
  },

  // -------------------------------------------------------------------------
  // #37 PET Amber High-Temp Tape
  // -------------------------------------------------------------------------
  "pet-amber-high-temp-tape": {
    officialName:
      "Băng keo chịu nhiệt cao PET màu trà keo silicone (cấp 200°C, phân biệt rõ với băng keo PI Kapton)",
    title:
      "Băng keo chịu nhiệt PET màu trà (sơn sấy / cố định cell pin / cách điện cuộn dây)",
    lead: "Màng polyester màu trà hổ phách dày 0.05–0.08 mm phủ keo silicone nhạy áp: sấy 200°C trong 30 phút bóc sạch không để lại keo, điện áp đánh thủng 5–8 kV — giải pháp tối ưu chi phí cho sơn sấy ≤200°C, cố định cell pin lithium và quấn biến áp (giá chỉ bằng 25–35% băng keo PI Kapton).",
    badges: [
      "0.05 / 0.06 / 0.08 mm",
      "Liên tục 150–180°C / Ngắn hạn 200–220°C",
      "Đánh thủng ≥5–8 kV",
      "Bắt buộc lót màng fluorosilicone khi cắt bế",
    ],
    quickSpecs: [
      {
        label: "Độ dày phổ biến",
        value: "0.05 / 0.06 (chủ lực) / 0.08 mm (±0.005)",
        sub: "Tùy chọn bản PET màu trà chống tĩnh điện ESD (10⁶–10⁹ Ω/sq)",
      },
      {
        label: "Màng nền & hệ keo",
        value: "Màng BOPET màu trà bán trong + keo nhạy áp silicone",
      },
      {
        label: "Giới hạn chịu nhiệt (quan trọng)",
        value: "Liên tục 150–180°C · Ngắn hạn 200–220°C",
        sub: "Điểm nóng chảy BOPET ~250–260°C, tuyệt đối không phải PI Kapton 260°C",
      },
      {
        label: "Lực bóc tách 180°",
        value: "5.0–8.5 N/25mm (SUS, tùy độ dày)",
      },
      {
        label: "Điện áp đánh thủng",
        value: "≥4.5–8.0 kV (bản 0.06 mm đạt ≥5–6 kV)",
      },
      {
        label: "Yêu cầu bắt buộc lớp lót khi bế",
        value: "Phải ghép màng lót PET phủ fluorosilicone 50–75 μm",
        sub: "Màng lót silicone thường sẽ dính chết vĩnh viễn với keo silicone",
      },
    ],
    comparisonTable: buildHighTempCompareTable("pet-amber-high-temp-tape"),
    highlightsHeading:
      "Vì sao cell pin lithium, cách điện cuộn dây và sơn sấy 200°C chọn PET màu trà",
    highlights: [
      {
        title: "Sơn sấy và cách điện ≤200°C, giảm thẳng 65–75% chi phí vật tư",
        body: "Không cần trả giá đắt cho polyimide PI ở dải 150–200°C hoặc cố định tai cực cell pin/biến áp, vẫn bảo đảm chịu áp ≥5–8 kV và bóc sạch không keo thừa.",
      },
      {
        title: "Màu trà xuyên sáng dễ kiểm tra căn chỉnh, có bản chống tĩnh điện ESD",
        body: "Độ trong hổ phách giúp công nhân quan sát trực tiếp điểm hàn tai cực hoặc lỗ che chắn; vị trí nhạy tĩnh điện có bản ESD 10⁶–10⁹ Ω/sq.",
      },
      {
        title: "Chuẩn hóa màng lót PET fluorosilicone + tai kéo gập mép bóc trong 1 giây",
        body: "Cắt bế chấm tròn, thanh dài và miếng che chắn định hình hoàn toàn trên màng fluorosilicone 50–75 μm, loại trừ lỗi dính chết không bóc được lớp lót.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn băng keo chịu nhiệt PET màu trà",
    pitfalls: [
      {
        tag: "Lỗi dính chết lớp lót khi bế",
        question:
          "Vì sao dán băng keo chịu nhiệt keo silicone lên màng lót PET trong thường lại không bóc ra được?",
        answer:
          "Màng lót PET thông thường phủ dầu silicone nên sẽ tương hợp dính chết hoàn toàn với keo nhạy áp silicone sau vài ngày lưu kho. Toàn bộ băng keo keo silicone (PET màu trà / PET xanh lá / 3M 8992) khi cắt bế bắt buộc dùng màng lót PET phủ fluorosilicone chuyên dụng.",
        keyPoint:
          "Cắt bế băng keo gốc silicone bắt buộc dùng màng lót PET fluorosilicone",
      },
    ],
    dieCutForms: [
      "Chấm tròn / miếng định hình ghép màng lót fluorosilicone",
      "Tai kéo gập mép không dính dễ bóc",
      "Cuộn chia khổ 33 m / 66 m lõi nhựa phòng sạch",
    ],
    siblingIds: ["pet-green-high-temp-tape", "3m-8992", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #38 PET Green High-Temp Tape
  // -------------------------------------------------------------------------
  "pet-green-high-temp-tape": {
    officialName:
      "Băng keo che chắn chịu nhiệt cao BOPET xanh lá keo silicone (chủ lực sơn tĩnh điện / anode hóa / mạ PCB)",
    title:
      "Băng keo che chắn chịu nhiệt PET xanh lá (sơn tĩnh điện / mạ điện / anode hóa)",
    lead: "Băng keo polyester xanh lá độ tương phản cao dày 0.06–0.10 mm phủ keo silicone: chịu sấy 200–220°C và bể axit-kiềm mạ điện/anode hóa, bóc sạch không rách mép không để lại keo — chủ lực sản lượng lớn cho chấm tròn che lỗ ren sơn tĩnh điện và che chắn định hình.",
    badges: [
      "0.06 / 0.08 / 0.10 mm",
      "Liên tục 180°C / Ngắn hạn 200–220°C",
      "Kháng axit-kiềm mạ điện & anode hóa",
      "Màu xanh tương phản cao chống sót bóc",
    ],
    quickSpecs: [
      {
        label: "Ba cấp độ dày tùy chọn",
        value: "0.06 (mép mỏng) / 0.08 (chủ lực) / 0.10 mm (mặt nhám)",
        sub: "Nhôm đúc phun cát chống thấm dung dịch ưu tiên bản keo dày 0.10 mm",
      },
      {
        label: "Dải chịu nhiệt",
        value: "Liên tục 180°C · Ngắn hạn 200–220°C (30 min không keo thừa)",
      },
      {
        label: "Bóc tách 180° & độ bền kéo",
        value: "Bóc tách 6.5–9.0 · Độ bền kéo ≥150–200 N/25mm (bản 0.08 mm)",
      },
      {
        label: "Kháng hóa chất bể xử lý",
        value: "Chịu 10% H₂SO₄, 10% NaOH, MEK/IPA, bể anode hóa & mạ vàng hóa học ENIG",
      },
      {
        label: "Chống lỗi thị giác",
        value: "Xanh đậm độ tương phản cao giúp AOI và công nhân nhìn ra ngay, không quên bóc",
      },
      {
        label: "Nhiệt độ bóc băng tối ưu",
        value: "Ra lò sơn tĩnh điện nguội về 50–80°C bóc cho đường biên sơn sắc nét nhất",
      },
    ],
    comparisonTable: buildHighTempCompareTable("pet-green-high-temp-tape"),
    highlightsHeading:
      "Vì sao xưởng sơn tĩnh điện cơ khí, anode hóa và mạ PCB đặt bế số lượng lớn PET xanh lá",
    highlights: [
      {
        title: "Chi phí chỉ bằng 20–35% 3M 8992, phủ 90% nhu cầu che chắn sơn tĩnh điện",
        body: "Cấp chủ lực 0.08 mm dùng màng PET dai 50 μm, xé xuyên lớp sơn tĩnh điện đóng rắn không đứt vụn, tối ưu chi phí cho lô hàng lớn.",
      },
      {
        title: "Chấm tròn che lỗ ren Ø3–Ø150 mm + tai gập mép, đeo găng bóc trong 1 giây",
        body: "Cắt sẵn chấm tròn và miếng che đúng vị trí lỗ kèm tai gập không dính, cắt giảm nhân công cắt tay và tránh làm trầy lớp sơn mới.",
      },
      {
        title: "Bản keo dày 0.10 mm đặc trị thấm dung dịch trên nhôm đúc phun cát",
        body: "Kết hợp con lăn miết kín viền, ngăn hiệu quả axit-kiềm bể anode hóa, bể mạ vàng ENIG và bột sơn lọt vào bề mặt cát nhám.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn băng keo che chắn chịu nhiệt PET xanh lá",
    pitfalls: [
      {
        tag: "Kiểm soát nhiệt độ bóc băng",
        question:
          "Sau khi sấy sơn tĩnh điện, bóc băng keo xanh vào thời điểm nào ít mẻ sơn và không để lại keo nhất?",
        answer:
          "Thời điểm vàng là khi phôi ra lò nguội về trạng thái ấm 50–80°C: màng sơn còn độ dẻo nhẹ và keo hồi đàn hồi tốt nên đường biên sơn thẳng sắc nét nhất; bóc lúc quá nóng >150°C dễ dính keo, còn để nguội hẳn lớp sơn epoxy dày dễ mẻ răng cưa.",
        keyPoint: "Bóc băng khi phôi nguội về 50–80°C cho đường sơn đẹp nhất",
      },
      {
        tag: "Ranh giới nâng cấp lên 3M 8992",
        question:
          "Khi nào bắt buộc nâng cấp từ PET xanh công nghiệp lên 3M 8992 / 8992L?",
        answer:
          "Khi dự án yêu cầu chứng nhận bể anode hóa hàng không/quân sự OEM, lớp sơn epoxy đóng rắn quá dày kéo đứt băng thường (3M 8992 kéo tới 249.5 N/25mm, lực bóc 12 N/25mm), hoặc làm băng tách khuôn hấp áp lực composite — hãy nâng cấp thẳng lên 3M 8992.",
        keyPoint:
          "Chứng nhận OEM hàng không / sơn bột cực dày / tách khuôn composite → Nâng cấp 3M 8992",
        relatedProductId: "3m-8992",
        relatedProductLabel: "So sánh 3M 8992 / 8992L",
      },
    ],
    dieCutForms: [
      "Cuộn chấm tròn che lỗ ren Ø3–Ø150 mm",
      "Miếng định hình có tai gập mép không dính",
      "Bế đứt nửa trên tờ / cuộn màng lót PET fluorosilicone 50–75 μm",
    ],
    siblingIds: ["3m-8992", "pet-amber-high-temp-tape", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #39 3M 8992
  // -------------------------------------------------------------------------
  "3m-8992": {
    officialName:
      "3M™ Polyester Tape 8992 (cuộn tự cuốn không lót) / 8992L (bản cắt bế sẵn màng lót PET 3.0 mil)",
    title:
      "Băng keo che chắn chịu nhiệt PET xanh đậm keo silicone 3M 8992 / 8992L",
    lead: "Chuẩn mực che chắn chịu nhiệt hàng không và công nghiệp cao cấp của 3M: màng PET xanh đậm siêu dai dày 0.082 mm (độ bền kéo tới 99.8 N/cm, giãn dài 148%) phủ keo silicone chịu -50 ~ +204°C — chuyên cho sơn tĩnh điện khắt khe, anode hóa OEM và tách keo nhựa composite (Flashbreaker).",
    badges: [
      "PET xanh đậm keo silicone 0.082 mm",
      "Chịu nhiệt -50 ~ +204°C",
      "Kéo 99.8 N/cm / Giãn dài 148%",
      "8992L sẵn màng lót",
    ],
    quickSpecs: [
      {
        label: "Cấu trúc & độ dày",
        value: "Tổng độ dày 0.082 mm (3.2 mil)",
        sub: "Màng nền PET xanh đậm 0.052 mm + keo nhạy áp silicone",
      },
      {
        label: "8992 vs 8992L",
        value: "8992 tự cuốn không màng lót / 8992L sẵn màng PET 3 mil",
        sub: "Cắt bế khuôn định hình ưu tiên bản 8992L",
      },
      {
        label: "Dải nhiệt làm việc",
        value: "-50°C đến +204°C (-60°F đến 400°F)",
        sub: "Chịu nhiệt liên tục và sấy lò tối đa 204°C",
      },
      {
        label: "Lực bóc tách 180° trên thép",
        value: "4.8 N/cm (12.0 N/25mm / 44 oz/in)",
        sub: "Cao hơn rõ rệt PET xanh công nghiệp thường (6.5–9.0 N/25mm)",
      },
      {
        label: "Độ bền kéo xé cực đại",
        value: "Kéo 99.8 N/cm (249.5 N/25mm) · Giãn dài 148%",
        sub: "Xé xuyên lớp sơn tĩnh điện epoxy dày không đứt đoạn",
      },
      {
        label: "Chứng nhận anode hóa",
        value:
          "Lựa chọn OEM hàng đầu cho anode hóa axit boric-sulfuric / phosphoric / sulfuric / tartaric-sulfuric",
      },
    ],
    comparisonTable: buildHighTempCompareTable("3m-8992"),
    highlightsHeading:
      "Vì sao anode hóa hàng không, tách khuôn composite và sơn tĩnh điện cao cấp chỉ định 3M 8992",
    highlights: [
      {
        title: "Độ bền kéo cực đại 249.5 N/25mm + giãn dài 148%, xé xuyên sơn dày không đứt",
        body: "Đối đầu lớp sơn bột epoxy công nghiệp dày và nhựa tràn đóng rắn composite (Flashbreaker), kéo một mạch không vụn rách — loại bỏ công cạo sửa mất thời gian.",
      },
      {
        title: "Bản 8992L sẵn màng lót PET 3 mil, cắt bế khuôn không dính chết",
        body: "Cắt bế trực tiếp miếng che chắn anode hóa và sơn tĩnh điện định hình cao cấp không cần công đoạn ghép đổi màng lót, mép cắt sắc sạch không ba via.",
      },
      {
        title: "Phủ đủ 4 hệ bể anode hóa axit-kiềm OEM, kiêm nối cuộn giấy lót silicone",
        body: "Ngâm bể phay hóa học và anode hóa hàng không/quân sự không rò thấm, đồng thời làm băng keo nối cuộn chịu nhiệt trên dây chuyền giấy lót silicone.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn 3M 8992 / 8992L",
    pitfalls: [
      {
        tag: "Tối ưu chi phí cho sơn tĩnh điện phổ thông",
        question:
          "Sơn tĩnh điện cơ khí phổ thông không cần đơn giá cao của 8992 nhập khẩu, có mã thay thế không?",
        answer:
          "Nếu không có yêu cầu kiểm tra thương hiệu bắt buộc từ OEM hàng không, các đơn hàng sơn tĩnh điện, mạ điện và anode hóa phổ thông có thể chọn băng keo PET xanh lá công nghiệp 0.08 mm hoặc 0.10 mm với chi phí chỉ bằng 20–35% 8992.",
        keyPoint:
          "Tối ưu chi phí sơn tĩnh điện lô lớn → Chọn băng keo PET xanh lá công nghiệp 0.08 / 0.10 mm",
        relatedProductId: "pet-green-high-temp-tape",
        relatedProductLabel: "So sánh PET xanh lá chịu nhiệt",
      },
    ],
    dieCutForms: [
      "Cắt bế chấm tròn & miếng định hình chính xác từ 8992L",
      "Miếng che chắn anode hóa / sơn tĩnh điện có tai kéo",
      "Cuộn chia khổ 66 m",
    ],
    siblingIds: ["pet-green-high-temp-tape", "pet-amber-high-temp-tape", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #40 Masking Tape
  // -------------------------------------------------------------------------
  "masking-tape": {
    officialName:
      "Miếng dán cắt bế giấy nhăn che chắn sơn công nghiệp (3 cấp chịu nhiệt: thường 80°C / trung 120°C / cao 180°C)",
    title:
      "Miếng dán cắt bế băng keo giấy nhăn che chắn sơn (80°C / 120°C / 180°C)",
    lead: "Ba cấp chịu nhiệt khớp chuẩn từng quy trình phun sơn lỏng và sơn sấy: giấy kraft nhăn bám khóa nhiều lớp sơn không bong vảy, ôm cong tốt và hoàn toàn không chứa dầu silicone (triệt tiêu lỗi lỗ kim/mắt cá sơn) — nhận cắt bế chấm tròn, miếng vuông và lỗ định hình có tai kéo.",
    badges: [
      "3 cấp 80°C / 120°C / 180°C",
      "Không dầu silicone chống lỗ kim sơn",
      "Giấy nhăn khóa sơn không bong vảy",
      "Ôm mặt cong độ giãn 6–10%",
    ],
    quickSpecs: [
      {
        label: "Ba cấp chịu nhiệt (không dùng vượt cấp)",
        value: "Thường 60–80°C · Trung 120°C · Cao 150–180°C",
        sub: "Tham chiếu chuẩn mực: cấp trung 3M 232/tesa 4309; cấp cao 3M 501+",
      },
      {
        label: "Màng nền & hệ keo",
        value: "Giấy kraft nhăn tẩm nhựa + cao su tự nhiên liên kết ngang (100% không silicone)",
      },
      {
        label: "Tổng độ dày",
        value: "0.13–0.16 mm",
      },
      {
        label: "Bóc tách 180° & độ giãn",
        value: "4.0–8.5 N/25mm · Giãn dài 6–10% (ôm cong xuất sắc)",
      },
      {
        label: "Chống thấm sơn & không gây bẩn",
        value: "Kháng dung môi pha sơn/xylene · Khóa nhiều lớp sơn lỏng không tróc vảy",
      },
      {
        label: "Lưu ý phơi nắng UV",
        value: "Hệ cao su tự nhiên kỵ nắng trực tiếp >24–72 h; để ngoài trời lâu đổi sang hệ acrylic kháng UV",
      },
    ],
    comparisonTable: buildHighTempCompareTable("masking-tape"),
    highlightsHeading:
      "Vì sao dây chuyền phun sơn ô tô, điện tử 3C và sơn sấy cơ khí ưu tiên miếng dán giấy nhăn cắt bế",
    highlights: [
      {
        title: "Bề mặt giấy nhăn khóa chặt nhiều lớp sơn lỏng, không bong vảy làm bẩn buồng sơn",
        body: "Khác với màng PET trơn dễ làm lớp sơn khô bong từng mảng bay bụi, vân nhăn vi mô của giấy giữ chặt màng sơn lỏng giúp đường biên sắc gọn.",
      },
      {
        title: "100% không chứa dầu silicone, xóa sổ lỗi 'mắt cá / lỗ kim' khi phun sơn",
        body: "Phòng sơn không bụi cực kỵ hơi dầu silicone làm hỏng bề mặt sơn; hệ cao su tự nhiên của giấy nhăn triệt tiêu rủi ro nhiễm bẩn silicone từ gốc.",
      },
      {
        title: "Cuộn chấm tròn nhiều hàng + hút bụi khi bế, tương thích máy tách tem tự động",
        body: "Chấm tròn Ø3–Ø100 mm và miếng che cửa sổ định hình ghép giấy lót glassine 60–80g hoặc màng PET 50 μm, hút sạch bụi cắt giúp tăng gấp đôi năng suất dán che.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn miếng dán giấy nhăn che chắn",
    pitfalls: [
      {
        tag: "Giấy nhăn vs PET xanh lá",
        question:
          "Khi nào dùng giấy nhăn, khi nào bắt buộc chuyển sang băng keo chịu nhiệt PET xanh lá?",
        answer:
          "Phun sơn lỏng nhiều lớp, che chắn mặt cong và nhiệt độ ≤180°C chọn giấy nhăn; khi nhiệt sấy >180°C (như sơn tĩnh điện 200°C), phải vào lò sấy nhiều chu kỳ hoặc ngâm bể axit-kiềm mạ điện/anode hóa bắt buộc chuyển sang PET xanh lá (giấy sẽ cháy giòn hoặc thấm nước).",
        keyPoint:
          "Sơn lỏng ≤180°C chọn giấy nhăn; sơn tĩnh điện >180°C hoặc bể axit-kiềm chọn PET xanh lá",
        relatedProductId: "pet-green-high-temp-tape",
        relatedProductLabel: "So sánh PET xanh lá chịu nhiệt",
      },
      {
        tag: "Cấm nhúng trực tiếp sóng thiếc hàn sóng",
        question:
          "Giấy nhăn chịu nhiệt 180°C có nhúng trực tiếp vào bể hàn sóng PCB 260°C được không?",
        answer:
          "Không. Giấy nhăn chịu nhiệt chỉ che mặt PCB không tiếp xúc trực tiếp thiếc nóng hoặc sấy nhiệt thấp; tiếp xúc trực tiếp sóng thiếc 260°C sẽ cháy than hóa hoặc dính chết để lại keo.",
        keyPoint: "Tuyệt đối không nhúng giấy nhăn trực tiếp vào sóng thiếc 260°C",
      },
    ],
    dieCutForms: [
      "Cuộn chấm tròn nhiều hàng Ø3–Ø100 mm (dùng máy tách tem)",
      "Miếng che chắn cửa sổ phun sơn định hình",
      "Tai kéo gập mép dễ bóc",
      "Bế bỏ phế khử bụi trên giấy glassine / màng PET",
    ],
    siblingIds: ["pet-green-high-temp-tape", "pet-amber-high-temp-tape", "3m-8992"],
  },

  // -------------------------------------------------------------------------
  // #41 PET Protective Film
  // -------------------------------------------------------------------------
  "pet-protective-film": {
    officialName:
      "Chi tiết cắt bế màng bảo vệ bề mặt PET cấp công nghiệp & quang học (1/2/3 lớp · keo silicone/acrylic/PU · chống tĩnh điện hai mặt)",
    title:
      "Màng bảo vệ bề mặt PET cắt bế khuôn (dải độ dính 1–150 g · tùy chọn ESD hai mặt)",
    lead: "Phủ trọn 3 hệ keo silicone, acrylic, PU cùng cấu trúc 1/2/3 lớp và 4 dải độ dính chuẩn 1–150 g/25mm; cắt bế trong phòng sạch ISO kèm thanh khử tĩnh điện, tích hợp tai kéo liền khối hoặc tem bóc số 1/2 — bảo vệ màn hình, kính, nhựa bóng và kim loại xước không trầy xước không để lại keo.",
    badges: [
      "Cấu trúc PET 1 / 2 / 3 lớp",
      "4 cấp độ dính 1–150 g/25mm",
      "3 hệ keo Silicone / Acrylic / PU",
      "Tùy chọn ESD hai mặt <500 V",
    ],
    quickSpecs: [
      {
        label: "Cấu trúc số lớp",
        value: "1 lớp tự cuốn / 2 lớp chủ lực cắt bế / 3 lớp xuất hàng quang học",
      },
      {
        label: "Ba hệ keo lựa chọn",
        value: "Silicone (chịu 180°C thoát khí nhanh) · Acrylic (kinh tế không silicone) · PU (không bóng ma)",
        sub: "Kính phủ AF chống vân tay / OLED ưu tiên keo PU độ dính thấp chống vệt mờ",
      },
      {
        label: "Đủ dải độ dính (g/25mm)",
        value: "Siêu thấp 1–5 · Thấp 5–15 · Trung 15–50 · Cao 50–150+",
      },
      {
        label: "Quang học & độ dày màng nền",
        value: "Màng nền 0.05–0.125 mm · Truyền sáng ≥90–92% · Độ đục <1–2%",
      },
      {
        label: "Chống tĩnh điện hai mặt ESD",
        value: "Mặt keo 10⁸–10¹⁰ · Mặt lưng 10⁶–10¹¹ Ω/sq",
        sub: "Điện áp tĩnh khi bóc <100–500 V (màng thường lên tới 5–15 kV)",
      },
      {
        label: "Xác thực lão hóa 85/85",
        value: "85°C/85%RH × 72–168h không keo thừa, không vệt mờ bóng ma",
      },
    ],
    highlightsHeading:
      "Vì sao kính cover, màn hình hiển thị và chi tiết CNC chính xác chọn cắt bế màng PET phòng sạch",
    highlights: [
      {
        title: "Ba hệ keo Silicone / Acrylic / PU khớp từng bề mặt, không bóng ma không keo thừa",
        body: "Cần tự đuổi khí nhanh và chịu quy trình 180°C chọn silicone; yêu cầu tuyệt đối không silicone chọn acrylic; kính phủ AF/AR chống vệt hà hơi chọn PU độ dính thấp.",
      },
      {
        title: "Phân cấp độ dính chính xác 1–150 g, không kéo nứt cũng không bong mép",
        body: "Loại bỏ sai lầm 'dính càng cao càng tốt': kính siêu mỏng và tấm phân cực giữ 1–15 g chống nứt vỡ, vỏ nhựa mờ dùng 15–50 g, gia công cắt gọt CNC chống lọt dầu dùng 50–150+ g.",
      },
      {
        title: "Cắt bế phòng sạch + tai kéo liền khối / tem bóc số 1·2 in sẵn",
        body: "Gia công tại phòng sạch ISO Class 6/7 có thanh ion khử tĩnh điện, hỗ trợ cấu trúc 3 lớp có tem bước 1/2, lỗ định vị đồ gá và đóng túi chân không chống tĩnh điện.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn màng bảo vệ PET",
    pitfalls: [
      {
        tag: "3 lớp vs 2 lớp",
        question: "Khi nào cần đặt màng bảo vệ cấu trúc 3 lớp đắt hơn?",
        answer:
          "Bảo vệ chống trầy luân chuyển nội bộ trong xưởng chỉ cần cấu trúc 2 lớp (màng nền + keo + màng lót đáy); nhưng với màn hình/mặt kính thành phẩm giao cùng máy đến tay người tiêu dùng, bắt buộc dùng cấu trúc 3 lớp (thêm lớp màng bảo vệ trên cùng chống xước khi bế và lắp ráp, bóc bỏ lớp trên trước khi đóng hộp).",
        keyPoint:
          "Luân chuyển công đoạn chọn 2 lớp; màn hình thành phẩm xuất xưởng chọn 3 lớp (có tem bóc 1/2)",
      },
    ],
    dieCutForms: [
      "Cắt bế phòng sạch kèm thanh gió ion",
      "Tai kéo liền khối không dính",
      "Cấu trúc 3 lớp có tem bóc số 1 / 2",
      "Tờ bế có lỗ định vị đồ gá",
      "Đóng gói túi hút chân không chống tĩnh điện",
    ],
    siblingIds: ["pet-green-high-temp-tape", "pet-amber-high-temp-tape", "masking-tape"],
  },

  // -------------------------------------------------------------------------
  // #42 Oil-Absorbing Felt
  // -------------------------------------------------------------------------
  "oil-absorbing-felt": {
    officialName:
      "Bông thấm dầu cắt bế công nghiệp / Nỉ trữ dầu động cơ / Bông lọc sương dầu (PP thổi chảy / PET xuyên kim / PP xuyên kim)",
    title: "Bông thấm dầu cắt bế công nghiệp & nỉ trữ dầu động cơ",
    lead: "Định lượng 150–600 g/m², độ dày 1–5 mm cắt bế theo bản vẽ: phủ đủ hai tuyến bông PP thổi chảy kỵ nước thấm dầu gấp 12–20× và nỉ PET xuyên kim trữ dầu động cơ chịu 150°C không xù lông; hỗ trợ cắt hàn siêu âm kín mép, chống cháy UL 94 V-0 và keo mặt đáy có màng chắn chống thấm dầu.",
    badges: [
      "Hai tuyến PP thổi chảy / PET xuyên kim",
      "Hệ số thấm dầu 8–20× (ASTM F726)",
      "PET xuyên kim chịu nhiệt 120–150°C",
      "Hỗ trợ hàn siêu âm & keo màng chắn dầu",
    ],
    quickSpecs: [
      {
        label: "Hai nhóm vật liệu chủ lực",
        value: "PP thổi chảy (kỵ nước thấm dầu cao) / PET xuyên kim (trữ dầu động cơ)",
        sub: "Bên trong cơ cấu quay cấm dùng PP thổi chảy trần, bắt buộc dùng PET xuyên kim đốt lông",
      },
      {
        label: "Định lượng & độ dày",
        value: "150–600 g/m² (vòng tỷ trọng cao tới 1000+) · Dày 1.0–5.0 mm",
      },
      {
        label: "Hệ số thấm dầu (5W-30)",
        value: "PP thổi chảy 12–20× · PET xuyên kim 8–14× · PP xuyên kim 10–15×",
        sub: "Với dầu diesel nhẹ / dầu cắt gọt, hệ số cùng vật liệu giảm khoảng 35–50%",
      },
      {
        label: "Nhiệt độ làm việc liên tục",
        value: "PET xuyên kim 120–150°C · PP thổi chảy 80–100°C",
      },
      {
        label: "Kiểm soát rụng xơ lông",
        value: "PET xuyên kim đốt lông/cán phẳng cực ít xơ · PP bọc thêm lớp SMS",
      },
      {
        label: "Nguyên tắc keo mặt đáy chắn dầu",
        value: "Bản có keo bắt buộc cán màng chắn dầu PET/PE/nhôm trước rồi mới phủ keo",
      },
    ],
    highlightsHeading:
      "Vì sao vòng trữ dầu động cơ siêu nhỏ, máy nén khí và khay hứng dầu đặt bế bông thấm dầu chuyên dụng",
    highlights: [
      {
        title: "Vòng trữ dầu PET xuyên kim đốt lông/cán phẳng, chịu 150°C chống xẹp không rụng xơ",
        body: "Cấu trúc sợi xuyên kim cơ học 15–25 μm cấp dầu lâu dài không xẹp lún, không làm nghẹt bạc đạn và rãnh dầu; dập thủy lực đồng tâm chính xác dung sai ±0.2–0.5 mm.",
      },
      {
        title: "PP thổi chảy kỵ nước thấm dầu gấp 12–20×, hỗ trợ bọc SMS & hàn mép siêu âm",
        body: "Chỉ hút dầu không hút nước (hút nước <2–5%), cắt hàn siêu âm bịt mép loại bỏ hoàn toàn xơ bay — lý tưởng cho máy hút mùi, khay hứng dầu công nghiệp và tấm thấm nhỏ giọt.",
      },
      {
        title: "Cắt dao rung CNC không ép xẹp lỗ rỗng + keo mặt đáy có màng chắn chống thấm dầu",
        body: "Bông thổi chảy dày cắt bằng dao rung CNC giữ nguyên độ xốp, đóng thùng xếp phẳng (không hút chân không làm bẹp); bản có keo gắn sẵn màng chắn dầu ở đáy khóa chặt lượng dầu thấm.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn bông thấm dầu",
    pitfalls: [
      {
        tag: "Độ nhớt dầu ảnh hưởng hệ số thấm",
        question:
          "Công bố hệ số thấm dầu gấp 20 lần, vì sao dùng hút dầu diesel/dầu cắt gọt lại thấy ít hơn?",
        answer:
          "Mức 12–20× đo theo ASTM F726 chủ yếu dùng dầu nhớt 5W-30 hoặc dầu đặc; khi gặp dầu diesel độ nhớt thấp hoặc dầu cắt gọt nhẹ, hệ số thấm trên cùng vật liệu thường giảm 35–50%. Khi yêu cầu gửi mẫu hãy ghi rõ loại dầu và độ nhớt mục tiêu (như ISO VG 32/46 hoặc dầu ăn).",
        keyPoint:
          "Ghi rõ loại dầu và nhiệt độ làm việc khi hỏi mẫu để khớp chuẩn định lượng & độ dày",
      },
    ],
    dieCutForms: [
      "Vòng trữ dầu đồng tâm dập máy thủy lực chính xác",
      "Cắt dao rung CNC không ép bẹp cho bông dày",
      "Cắt hàn siêu âm kín mép (không rụng xơ)",
      "Cuộn / tờ có màng đáy chắn dầu + băng keo mặt sau",
      "Đóng thùng carton xếp phẳng chống ép xẹp",
    ],
    siblingIds: ["pu-foam", "eva-foam"],
  },
};
