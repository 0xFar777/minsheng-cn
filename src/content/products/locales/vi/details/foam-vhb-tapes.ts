import type { MultiColumnTable, ProductDetail } from "@/types/product";

const COMPARE_VHB_CLEAR: MultiColumnTable = {
  caption:
    "Đối chiếu dòng băng keo 3M VHB Trong Suốt (4905 vs 4910 · Acrylic đặc không bọt)",
  source:
    "3M VHB Specialty Master TDS (2020) & 4910 US TDS (Oct 2025 2366536O)",
  columns: [
    "Mã sản phẩm",
    "Tổng độ dày",
    "Bóc 90° SUS / Kéo trực diện / Trượt động",
    "Lớp lót chống dính",
    "Nhiệt độ / Chứng nhận",
    "Khe hở & định vị ứng dụng",
  ],
  rows: [
    {
      cells: [
        "3M VHB 4905",
        "0.5 mm (20 mil)",
        "21 N/cm / 690 kPa / 480 kPa",
        "Màng PE đỏ 0.13 mm (chữ trắng)",
        "Ngắn 149°C / Dài 93°C · UL 746C",
        "Khung kính siêu mỏng, chi tiết quang học nhỏ & mặt che màn hình",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4910 (Chủ lực)",
        "1.0 mm (40 mil)",
        "26 N/cm / 690 kPa / 480 kPa",
        "Màng PE đỏ 0.13 mm (chữ trắng)",
        "Ngắn 149°C / Dài 93°C · UL 746C",
        "Vách kính kiến trúc, kệ mica PMMA & hộp đèn chịu lực tàng hình",
      ],
    },
  ],
};

const COMPARE_VHB_WHITE: MultiColumnTable = {
  caption:
    "Đối chiếu dòng băng keo 3M VHB Màu Trắng Cứng (4920 / 4930 / 4950 · 800 kg/m³)",
  source: "3M VHB Specialty Master TDS (2020) & 4930 / 4950 TDS (2024)",
  columns: [
    "Mã sản phẩm",
    "Tổng độ dày",
    "Bóc 90° SUS / Kéo trực diện / Trượt động",
    "Lớp lót chống dính",
    "Nhiệt độ / Chứng nhận",
    "Khe hở & định vị ứng dụng",
  ],
  rows: [
    {
      cells: [
        "3M VHB 4920",
        "0.4 mm (15 mil)",
        "26 N/cm / 1,100 kPa / —",
        "Giấy DK trắng 0.08 mm",
        "Ngắn 149°C / Dài 93°C · UL 746C",
        "Khe siêu hẹp cho tem kim loại & chi tiết chính xác cấu hình mỏng",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4930 (Mỏng siêu bền)",
        "0.6 mm (25 mil)",
        "35 N/cm / 1,100 kPa / 690 kPa",
        "Giấy DK / màng đỏ F",
        "Ngắn 149°C / Dài 93°C · NASA low-outgassing",
        "Viền màn hình hẹp & khoang quang học cần độ cứng cao (không phải 0.4 mm)",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4950 (Chủ lực đa dụng)",
        "1.1 mm (45 mil)",
        "44 N/cm / 970 kPa / 550 kPa",
        "Giấy DK trắng 0.08 mm",
        "Ngắn 149°C / Dài 93°C · WVTR 14",
        "Gân tăng cứng kim loại, thay đinh tán mối hàn & biển hiệu kín nước ngoài trời",
      ],
    },
  ],
};

const COMPARE_VHB_GRAY: MultiColumnTable = {
  caption:
    "Đối chiếu dòng băng keo 3M VHB Màu Xám Mềm Ôm Kháng Hóa Dẻo (4926 / 4936 / 4941 / 4956 · 720 kg/m³)",
  source:
    "3M 4941 Family US TDS (Sep 2024 2366460O & 4941F Oct 2022 2369598O)",
  columns: [
    "Mã sản phẩm",
    "Tổng độ dày",
    "Bóc 90° SUS / Kéo trực diện / Trượt động",
    "Lớp lót chống dính",
    "Nhiệt độ / Chứng nhận",
    "Khe hở & định vị ứng dụng",
  ],
  rows: [
    {
      cells: [
        "3M VHB 4926",
        "0.4 mm (15 mil)",
        "25 N/cm / 660 kPa / 480 kPa",
        "Giấy DK / màng đỏ F",
        "Ngắn 149°C / Dài 93°C · Thi công ≥15°C",
        "Nẹp PVC mềm bản mỏng & thanh đùn khe hở nhỏ",
      ],
    },
    {
      cells: [
        "3M VHB 4936",
        "0.6 mm (25 mil)",
        "30 N/cm / 620 kPa / 480 kPa",
        "Giấy DK / màng đỏ F",
        "Ngắn 149°C / Dài 93°C · Thi công ≥15°C",
        "Nhôm định hình khe vừa, nẹp sơn & gioăng PVC mềm đàn hồi",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4941 (Chủ lực)",
        "1.1 mm (45 mil)",
        "39 N/cm / 590 kPa / 480 kPa",
        "Giấy DK / 4941F màng đỏ",
        "UL 746C/879 · EN 45545 · GREENGUARD",
        "Mã chủ lực kháng di trú hóa dẻo cho cửa kính, đường sắt & PVC mềm",
      ],
    },
    {
      cells: [
        "3M VHB 4956",
        "1.6 mm (62 mil)",
        "39 N/cm / 585 kPa / 480 kPa",
        "Giấy DK / màng đỏ F",
        "Ngắn 149°C / Dài 93°C · Thi công ≥15°C",
        "Rãnh sâu lấp khe lớn cho gioăng PVC mềm & bề mặt đa vật liệu vênh nhẹ",
      ],
    },
  ],
};

const COMPARE_VHB_BLACK: MultiColumnTable = {
  caption:
    "Đối chiếu dòng băng keo 3M VHB Màu Đen Siêu Mềm Ôm Sơn Tĩnh Điện (5915 / 5925 / 5952 / 5962 · 590 kg/m³)",
  source:
    "3M 5952 Family US TDS (Sep 2024 2366487O / Oct 2022 2369604O)",
  columns: [
    "Mã sản phẩm",
    "Tổng độ dày",
    "Bóc 90° SUS / Kéo trực diện / Trượt động",
    "Lớp lót chống dính",
    "Nhiệt độ / Chứng nhận",
    "Khe hở & định vị ứng dụng",
  ],
  rows: [
    {
      cells: [
        "3M VHB 5915",
        "0.4 mm (16 mil)",
        "25 N/cm / 620 kPa / 620 kPa",
        "Màng PE đỏ / giấy 5915P",
        "Ngắn 149°C / Dài 93°C · Thi công ≥10°C",
        "Nắp kim loại sơn tĩnh điện khe siêu hẹp, viền đen camera / màn hình",
      ],
    },
    {
      cells: [
        "3M VHB 5925",
        "0.6 mm (25 mil)",
        "30 N/cm / 620 kPa / 620 kPa",
        "Màng PE đỏ / giấy 5925P",
        "Ngắn 149°C / Dài 93°C · Thi công ≥10°C",
        "Tem kim loại sơn tĩnh điện khe vừa, nẹp đen & nhựa MSE/LSE",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 5952 (Chủ lực)",
        "1.1 mm (45 mil)",
        "39 N/cm / 480 kPa / 550 kPa",
        "Màng PE đỏ / giấy PCK 5952P",
        "UL 746C/879 · EN 45545 · Dài hạn 93°C",
        "Vỏ tủ sơn tĩnh điện, giá đỡ radar ADAS & khe kết cấu ẩn màu đen",
      ],
    },
    {
      cells: [
        "3M VHB 5962",
        "1.6 mm (62 mil)",
        "39 N/cm / 480 kPa / 550 kPa",
        "Màng PE đỏ / giấy 5962P",
        "Ngắn 149°C / Dài 93°C · Thi công ≥10°C",
        "Sơn tĩnh điện nhám sần thô, bậc mối hàn & khe dung sai lớn",
      ],
    },
  ],
};

const buildFoamTapesCompareTable = (currentId: string): MultiColumnTable => ({
  caption: "Bảng đối chiếu 3 mã băng keo hai mặt lõi xốp thành phẩm",
  source:
    "TDS tesa 4952 / 3M 1600T / 3M 4026",
  columns: [
    "Mã sản phẩm",
    "Loại lõi xốp",
    "Tổng độ dày",
    "Chịu nhiệt ngắn hạn / dài hạn",
    "Môi trường áp dụng",
    "Định vị cốt lõi",
  ],
  rows: [
    {
      productId: "tesa-4952",
      highlight: currentId === "tesa-4952",
      cells: [
        currentId === "tesa-4952" ? "tesa 4952 (Hiện tại)" : "tesa 4952",
        "Xốp PE ô kín (trắng)",
        "1.15 mm",
        "80°C / 80°C",
        "Ngoài trời kháng nước/UV",
        "Chứng nhận LGA gắn gương, nẹp xây dựng ngoài trời",
      ],
    },
    {
      productId: "3m-1600t",
      highlight: currentId === "3m-1600t",
      cells: [
        currentId === "3m-1600t" ? "3M 1600T (Hiện tại)" : "3M 1600T",
        "Xốp PE ô kín (trắng/xám)",
        "1.1 mm / 0.8 mm",
        "82°C / 70°C",
        "Trong nhà & ngoài trời đa dụng",
        "Tối ưu chi phí cho móc treo, tem nhãn & đệm giảm chấn",
      ],
    },
    {
      productId: "3m-4026",
      highlight: currentId === "3m-4026",
      cells: [
        currentId === "3m-4026" ? "3M 4026 (Hiện tại)" : "3M 4026",
        "Xốp PU lỗ hở (trắng ngà)",
        "1.6 mm",
        "193°C / 104°C",
        "Chỉ trong nhà hoặc có che chắn",
        "Treo thẳng đứng tải nặng chịu nhiệt & cắt trượt cao",
      ],
    },
  ],
});

const VHB_PROCESS_NOTES = [
  {
    title: "Làm sạch bề mặt & cán ép tiêu chuẩn (3M VHB Design Guide)",
    body: "Lau tẩy dầu bằng hỗn hợp cồn IPA/nước tỷ lệ 50:50 (hoặc 70:30); sau khi dán phải cán ép lực ≥15 psi (100 kPa) để keo thấm ướt tối đa bề mặt.",
  },
  {
    title: "Đường cong phát triển lực bám ở nhiệt độ phòng",
    body: "20 phút đạt ~50% → 1 giờ ~74% (nếu sấy ≥66°C trong 1 giờ đạt ~100%) → 24 giờ ~90% → 72 giờ đạt 100%.",
  },
  {
    title: "Tải tĩnh kinh nghiệm & hấp thụ giãn nở nhiệt",
    body: "Tải tĩnh tham khảo khoảng 57 cm²/kg (4 in²/lb); tải động tham khảo 85 kPa; theo phương trượt cắt có thể hấp thụ chuyển vị giãn nở nhiệt tới 3 lần độ dày băng keo.",
  },
] as const;

export const FOAM_VHB_TAPES_DETAILS_VI: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #11 tesa 4952
  // -------------------------------------------------------------------------
  "tesa-4952": {
    officialName:
      "tesa® 4952 — 1150 µm / 45.3 mils double sided PE foam tape",
    title: "Băng keo hai mặt xốp PE ô kín trắng 1.15 mm tesa 4952",
    lead: "Chủ lực ngoài trời của tesa cho gắn gương và nẹp trang trí: xốp PE ô kín 1.15 mm đạt chứng nhận gắn gương nội thất LGA và tiếp xúc da ISO 10993, dán lên kim loại, kính, ABS, PC đạt ngay giới hạn xé rách lõi xốp.",
    badges: [
      "Xốp PE ô kín 1.15 mm",
      "Chịu nhiệt ngắn/dài hạn đều 80°C",
      "Chứng nhận gắn gương LGA",
      "Ngoài trời kháng nước & UV",
    ],
    quickSpecs: [
      {
        label: "Cấu trúc & độ dày",
        value: "1.15 mm (1150 μm) xốp PE ô kín màu trắng",
        sub: "Keo acrylic biến tính tăng dính kháng cắt trượt (thành phẩm)",
      },
      {
        label: "Lớp lót chống dính",
        value: "Giấy glassine màu nâu (70 μm / 80 g/m²)",
      },
      {
        label: "Khả năng chịu nhiệt",
        value: "Ngắn hạn 80°C / Dài hạn 80°C",
        sub: "Chịu nhiệt dài hạn cao hơn mức 70°C của 3M 1600T",
      },
      {
        label: "Lực bóc tách 14 ngày (N/cm)",
        value: "SUS / Al / ABS / PC / PVC đều 8.0",
        sub: "Đạt mức xé rách lõi xốp trên inox, nhôm, ABS, PC và PVC",
      },
      {
        label: "Cơ tính & chịu thời tiết",
        value: "Độ bền kéo 10 N/cm · Giãn dài 200% · Kháng ẩm Very Good",
        sub: "Trượt tĩnh 23°C & 40°C Good · Kháng UV Good",
      },
      {
        label: "Chứng nhận uy tín",
        value: "Chứng nhận gắn gương nội thất LGA · Tiếp xúc da ISO 10993-5/-10",
      },
    ],
    comparisonTable: buildFoamTapesCompareTable("tesa-4952"),
    highlightsHeading:
      "Vì sao gương phòng tắm, nẹp xây dựng và biển hiệu ngoài trời chọn tesa 4952",
    highlights: [
      {
        title: "Đạt chứng nhận gắn gương LGA của Đức, chịu tải bền bỉ trong phòng tắm ẩm",
        body: "Kháng ẩm mức Very Good; trên kính, inox, nhôm và nhựa cứng đều kéo tới xé rách lõi xốp cả ở thử nghiệm ban đầu lẫn sau 14 ngày.",
      },
      {
        title: "Lõi xốp PE ô kín mềm dẻo 1.15 mm bù giãn nở nhiệt giữa vật liệu khác loại",
        body: "Độ giãn dài 200% hấp thụ sai số lắp ráp và rung động giữa kim loại/kính/nhựa, chịu nhiệt dài hạn 80°C phủ rộng ứng dụng nẹp ngoài trời.",
      },
      {
        title: "Tích hợp chứng nhận tiếp xúc da ISO 10993, mở rộng sang nội thất & thiết bị đeo",
        body: "Lớp lót giấy glassine nâu 70 μm thuận lợi cắt bế đệm định hình, thanh lắp đặt và miếng rời có tai kéo dễ bóc.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu tesa 4952",
    pitfalls: [
      {
        tag: "4952 vs 3M 1600T",
        question:
          "Cả tesa 4952 và 3M 1600T đều là băng keo xốp PE trắng 1.1 mm, chọn mã nào?",
        answer:
          "4952 chịu nhiệt dài hạn 80°C (cao hơn 70°C của 1600T) và có chứng nhận gắn gương LGA + ISO 10993, tối ưu cho gương xuất khẩu và dự án thẩm định tiêu chuẩn Đức; 1600T tối ưu chi phí hơn và có thêm bản mỏng 0.8 mm cùng màu xám 1600TG.",
        keyPoint:
          "Cần chứng nhận gắn gương/80°C chọn tesa 4952; tối ưu chi phí/0.8 mm hoặc màu xám chọn 3M 1600T",
        relatedProductId: "3m-1600t",
        relatedProductLabel: "So sánh 3M 1600T",
      },
      {
        tag: "Giới hạn tải nặng & bề mặt PE",
        question:
          "tesa 4952 có dùng cho kết cấu chịu tải nặng >80°C hoặc dán vỏ nhựa PE chưa xử lý không?",
        answer:
          "Không. 4952 giới hạn nhiệt tối đa 80°C và lực bóc trên PE chỉ 2.7–2.8 N/cm. Kết cấu chịu tải ngoài trời hoặc >80°C hãy nâng cấp lên dòng 3M VHB Màu Trắng (4950) hoặc Màu Đen (5952).",
        keyPoint:
          "Kết cấu tải nặng / >80°C → Nâng cấp 3M VHB Màu Trắng / Đen",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "Xem dòng 3M VHB Màu Trắng (4950)",
      },
    ],
    dieCutForms: [
      "Thanh lắp đặt gương",
      "Đệm giảm chấn làm kín định hình",
      "Cuộn chia khổ chính xác",
      "Cắt bế miếng rời có tai kéo dễ bóc",
    ],
    siblingIds: ["3m-1600t", "3m-4026"],
  },

  // -------------------------------------------------------------------------
  // #30 3M 1600T
  // -------------------------------------------------------------------------
  "3m-1600t": {
    officialName:
      "3M™ Double Coated Polyethylene Foam Tape 1600T / 1600TG (xám) / 1600T-08",
    title:
      "Băng keo hai mặt xốp PE ô kín 3M 1600T (trắng 1600T / xám 1600TG)",
    lead: "Băng keo hai mặt xốp PE ô kín đa dụng trong nhà & ngoài trời sản lượng lớn nhất tại nhà máy: độ dày danh định 1.1 mm (có bản mỏng 0.8 mm 1600T-08), ô kín chống nước giảm chấn, tối ưu chi phí cho tem nhãn, móc treo, nẹp nội thất và đệm giảm rung gia dụng.",
    badges: [
      "Xốp PE ô kín 1.1 mm / 0.8 mm",
      "Trắng 1600T / Xám 1600TG",
      "Ngắn hạn 82°C / Dài hạn 70°C",
      "RoHS / Không chủ ý thêm PFAS",
    ],
    quickSpecs: [
      {
        label: "Độ dày danh định & màu sắc",
        value: "1.1 mm (trắng 1600T / xám 1600TG)",
        sub: "Bản mỏng 1600T-08 dày 0.8 mm (trắng)",
      },
      {
        label: "Lõi xốp & tỷ trọng",
        value: "Xốp PE ô kín · 112 kg/m³",
        sub: "Bản chỉnh lý Châu Á-TBD 1600T-10 là 128 kg/m³",
      },
      {
        label: "Lớp lót chống dính",
        value: "Giấy glassine trắng 0.07 mm",
        sub: "In chữ xanh nhạt 3M PE FOAM (bản 08 in xanh lá)",
      },
      {
        label: "Chịu nhiệt ngắn hạn / dài hạn",
        value: "Ngắn hạn 82°C / Dài hạn 70°C",
        sub: "Thi công tối thiểu 10°C (lý tưởng 21–38°C)",
      },
      {
        label: "Lực bóc tách & kéo cắt",
        value: "90° SUS 4–5 kg/in · Kéo trực diện 32 kg/in²",
        sub: "Trượt động 30 kg/in² · Tải tĩnh khuyến nghị ≤2 kg/in²",
      },
      {
        label: "Tuân thủ & hạn sử dụng",
        value: "EU RoHS 2 · Không chủ ý thêm PFAS · Hạn sử dụng 12 tháng",
      },
    ],
    comparisonTable: buildFoamTapesCompareTable("3m-1600t"),
    highlightsHeading:
      "Vì sao tem nhãn, móc treo và nẹp trang trí gia dụng dùng số lượng lớn 3M 1600T",
    highlights: [
      {
        title: "Lõi xốp PE ô kín chống nước, cân bằng lấp khe giảm chấn và chi phí",
        body: "Tiết kiệm chi phí rõ rệt so với VHB toàn acrylic nhưng vẫn giữ khả năng chống ẩm ô kín, bù sai số bề mặt gồ ghề và giảm rung êm ái.",
      },
      {
        title: "Sẵn hai màu trắng / xám cùng hai độ dày 1.1 / 0.8 mm",
        body: "Mặt nạ gia dụng sáng màu dùng 1600T trắng, khe tối màu dùng 1600TG xám, khe lắp hẹp chuyển ngay bản mỏng 0.8 mm 1600T-08.",
      },
      {
        title: "Cuộn mẹ khổ lớn 1200 mm, chia cuộn và cắt bế khuôn linh hoạt",
        body: "Đáp ứng nhanh từ cuộn bản hẹp 5 mm đến chấm tròn/miếng vuông bế đứt nửa bỏ phế trên tờ kèm tai kéo dễ bóc một hoặc hai mặt.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu 3M 1600T",
    pitfalls: [
      {
        tag: "1600T vs VHB",
        question:
          "1600T có thay được ốc vít để cố định kết cấu kim loại nặng ngoài trời không?",
        answer:
          "Không! 1600T dùng lõi xốp PE, giới hạn nhiệt dài hạn chỉ 70°C và trượt tĩnh ở 70°C chỉ đạt 200 g (khuyến nghị tải tĩnh ≤2 kg/in²), chỉ thích hợp nẹp, móc treo và tem tải nhẹ-trung. Kết cấu chịu tải ngoài trời, >80°C hoặc sơn tĩnh điện phải nâng cấp lên dòng 3M VHB Màu Trắng (4950) hoặc Màu Đen (5952).",
        keyPoint:
          "Kết cấu chịu tải nặng / >80°C → Nâng cấp 3M VHB Màu Trắng / Đen",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "Xem dòng 3M VHB Màu Trắng (4950)",
      },
      {
        tag: "Hạn sử dụng 12 tháng",
        question: "Hạn lưu kho của 1600T có phải 24 tháng không?",
        answer:
          "Không. TDS 3M ghi rõ hạn sử dụng của 1600T là 12 tháng kể từ ngày nhận hàng (ngắn hơn mức 24 tháng của VHB), cần dự trữ hợp lý và xuất kho FIFO.",
        keyPoint: "Hạn sử dụng của 1600T là 12 tháng, quản lý theo FIFO",
      },
    ],
    dieCutForms: [
      "Cắt bế khuôn đệm định hình / chấm tròn / miếng vuông",
      "Chia cuộn theo mọi khổ rộng yêu cầu",
      "Bế đứt nửa bỏ phế trên tờ",
      "Miếng rời có tai kéo dễ bóc",
    ],
    siblingIds: ["tesa-4952", "3m-4026"],
  },

  // -------------------------------------------------------------------------
  // #31 3M 4026
  // -------------------------------------------------------------------------
  "3m-4026": {
    officialName: "3M™ Double Coated Urethane Foam Tape 4026",
    title:
      "Băng keo hai mặt xốp PU lỗ hở chịu nhiệt & cắt trượt cao 1.6 mm 3M 4026",
    lead: "Trang bị hệ keo acrylic chịu nhiệt & cắt trượt cao 3M 100: chịu nhiệt ngắn hạn 193°C / dài hạn 104°C, độ bền trượt tĩnh ở 23°C đạt 2,000 g và ở 93°C vẫn đạt 750 g — thiết kế chuyên cho treo thẳng đứng chịu nhiệt trong nhà và biển kim loại.",
    badges: [
      "Xốp PU lỗ hở 1.6 mm",
      "Ngắn hạn 193°C / Dài hạn 104°C",
      "Trượt tĩnh 93°C đạt 750 g",
      "Chỉ dùng trong nhà hoặc có che chắn",
    ],
    quickSpecs: [
      {
        label: "Cấu trúc & độ dày",
        value: "1.6 mm (1/16 in) xốp PU lỗ hở",
        sub: "Tỷ trọng 290 kg/m³ · Keo acrylic chịu nhiệt 3M 100",
      },
      {
        label: "Lớp lót chống dính",
        value: "Giấy kraft mật độ cao DK 0.08 mm in caro xanh lá",
      },
      {
        label: "Chịu nhiệt ngắn hạn / dài hạn",
        value: "Ngắn hạn 193°C / Dài hạn 104°C",
        sub: "Uốn lạnh -30°C không nứt; thi công ≥10°C",
      },
      {
        label: "Độ bền trượt tĩnh cực cao",
        value: "23°C 2,000 g · 66°C 1,000 g · 93°C 750 g",
        sub: "Trượt tĩnh 0.5 in² trong 100 h; kéo trực diện chữ T 275 kPa",
      },
      {
        label: "Điện học & dẫn nhiệt",
        value: "Điện môi 8–12 V/μm · Dẫn nhiệt 0.062 W/m·K",
      },
      {
        label: "Giới hạn môi trường",
        value: "Cấu trúc lỗ hở không chống nước · Cấm phơi nắng mưa ngoài trời",
        sub: "Gặp nắng UV có thể ngả vàng nhẹ nhưng không giảm lực bám cơ học",
      },
    ],
    comparisonTable: buildFoamTapesCompareTable("3m-4026"),
    highlightsHeading:
      "Vì sao treo thẳng đứng chịu nhiệt trong nhà và biển kim loại ưu tiên 3M 4026",
    highlights: [
      {
        title: "Chịu nhiệt ngắn hạn 193°C / dài hạn 104°C, vượt xa băng keo xốp PE thường",
        body: "Băng keo xốp PE (1600T/4952) dừng ở 70–82°C, còn 4026 nhờ keo 3M 100 dễ dàng chịu nguồn nhiệt ngắn hạn gần 200°C và vận hành dài hạn 104°C.",
      },
      {
        title: "Trượt tĩnh 23°C đạt 2,000 g / 93°C đạt 750 g, treo thẳng đứng không xệ",
        body: "Lõi polyurethane lỗ hở tỷ trọng cao 290 kg/m³ rất cứng cáp, phù hợp cố định tải nặng cho biển kim loại trong nhà, tấm tiêu âm, kẹp dây tủ điện và giá treo tường.",
      },
      {
        title: "Giấy lót DK caro xanh lá cứng phẳng, cắt bế bỏ phế dễ bóc",
        body: "Hỗ trợ cắt khối vuông/thanh dài tiêu chuẩn và miếng treo rời có giấy lót kéo dài dễ bóc hai mặt cho lắp đặt nhanh không khoan vít.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu 3M 4026",
    pitfalls: [
      {
        tag: "Nhầm lẫn khả năng chống nước",
        question:
          "4026 nhìn dày dặn, có dùng làm gioăng kín nước cho đèn hoặc tủ ngoài trời được không?",
        answer:
          "Tuyệt đối không! 4026 là xốp lỗ hở, gặp nước sẽ hút thấm xuyên qua. Làm kín nước chịu tải ngoài trời hãy chuyển sang dòng 3M VHB Màu Trắng 4950 ô kín (WVTR thấp tới 14 g/m²·24h) hoặc Màu Đen 5952.",
        keyPoint: "Kín nước chịu tải ngoài trời → Chuyển 3M VHB Màu Trắng / Đen ô kín",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "Xem dòng 3M VHB Màu Trắng (4950)",
      },
    ],
    dieCutForms: [
      "Cắt bế khuôn khối vuông / thanh dài tiêu chuẩn",
      "Miếng treo rời có giấy lót mở rộng dễ bóc",
      "Đệm giảm chấn chịu nhiệt định hình",
    ],
    siblingIds: ["tesa-4952", "3m-1600t"],
  },

  // -------------------------------------------------------------------------
  // #32 Dòng 3M VHB Trong Suốt (4905 / 4910)
  // -------------------------------------------------------------------------
  "3m-vhb-clear": {
    officialName:
      "3M™ VHB™ Clear Series — 4905 (0.5 mm) / 4910 (1.0 mm) Băng keo kết cấu acrylic đặc trong suốt",
    title: "Dòng 3M VHB Trong Suốt (4905 / 4910 · 0.5 / 1.0 mm Kết cấu tàng hình)",
    lead: "Hệ băng keo kết cấu lõi acrylic đặc trong suốt không bọt khí gồm 0.5 mm (4905) và 1.0 mm (4910), chịu nhiệt dài hạn 93°C / ngắn hạn 149°C, chứng nhận UL 746C — chuyên dụng dán kết cấu vĩnh viễn tàng hình trên kính, mica PMMA, hộp đèn PC và chi tiết xuyên sáng.",
    badges: [
      "4905 (0.5 mm) / 4910 (1.0 mm)",
      "960 kg/m³ độ trong cao không bọt",
      "Kéo trực diện 690 kPa / Trượt 480 kPa",
      "UL 746C / Kháng UV",
    ],
    quickSpecs: [
      {
        label: "Độ dày & mã đại diện",
        value: "0.5 mm (4905) / 1.0 mm (4910) ±10%",
        sub: "0.5 mm cho viền siêu hẹp; 1.0 mm chủ lực chịu tải kết cấu",
      },
      {
        label: "Lõi keo & tỷ trọng",
        value: "Acrylic đặc trong suốt (không lỗ bọt)",
        sub: "Tỷ trọng 960 kg/m³ · Độ trong cấp quang học",
      },
      {
        label: "Màng lót chống dính",
        value: "Màng PE đỏ in chữ dày 0.13 mm (5 mil)",
        sub: "Màng PE đỏ in chữ trắng 3M VHB; cắt bế lót màng PET chống bụi",
      },
      {
        label: "Chịu nhiệt & nhiệt độ dán",
        value: "Ngắn hạn 149°C / Dài hạn 93°C · Thi công ≥10°C",
        sub: "Chịu tia UV ngoài trời không ố vàng hay phấn hóa",
      },
      {
        label: "Cơ tính sau 72h",
        value: "Kéo trực diện 690 kPa · Trượt động 480 kPa · Bóc 21 / 26 N/cm",
        sub: "4905 bóc 21 N/cm · 4910 bóc 26 N/cm · Trượt tĩnh RT 1,000 g",
      },
      {
        label: "Điện học & chứng nhận",
        value: "Điện môi 25 V/μm · Dẫn nhiệt 0.16 W/m·K · UL 746C",
        sub: "Dài cuộn 32.9 m · Hạn sử dụng 24 tháng",
      },
    ],
    comparisonTable: COMPARE_VHB_CLEAR,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Vì sao vách kính, mica trong suốt và kết cấu dẫn sáng chọn dòng VHB Trong Suốt",
    highlights: [
      {
        title: "Lõi acrylic đặc trong suốt 960 kg/m³, tàng hình không đục bọt",
        body: "Loại bỏ hoàn toàn đường keo trắng của băng keo lõi xốp, giữ độ xuyên sáng mượt mà khi dán kính, kệ trưng bày mica và tấm dẫn sáng, đồng thời kháng UV ngoài trời.",
      },
      {
        title: "Đủ hai cỡ dày 0.5 mm (4905) & 1.0 mm (4910) cho khe hẹp lẫn khe tiêu chuẩn",
        body: "Khung quang học và mặt kính cảm ứng mỏng chọn 0.5 mm 4905; vách kính kiến trúc và hộp đèn chịu lực chọn 1.0 mm 4910, cùng đạt kéo trực diện 690 kPa và UL 746C.",
      },
      {
        title: "Cường độ điện môi cao 25 V/μm, cắt bế khung quang học sạch sẽ",
        body: "Cắt bế khung keo viền và chi tiết định hình trong suốt kèm giấy ngăn PET chống bụi, vượt xa băng keo gel nano dễ rão nhiệt.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu dòng 3M VHB Trong Suốt",
    pitfalls: [
      {
        tag: "VHB Trong Suốt vs Băng keo nano",
        question:
          "VHB 4905/4910 trong suốt và băng keo nano trong suốt khác nhau thế nào?",
        answer:
          "VHB Trong Suốt là keo kết cấu vĩnh viễn công nghiệp (dài hạn 93°C, kháng UV chống nước ngoài trời, không rửa tái dán); băng keo nano là gel tháo lắp trong nhà rửa nước được (giới hạn 60–80°C, không chịu tải ngoài trời). Kết cấu vĩnh viễn bắt buộc chọn VHB 4905/4910.",
        keyPoint:
          "Kết cấu vĩnh viễn ngoài trời chọn VHB Trong Suốt; dán tháo lắp trong nhà chọn băng keo nano",
        relatedProductId: "nano-gel-tape",
        relatedProductLabel: "So sánh băng keo nano",
      },
      {
        tag: "Kỹ thuật đuổi bọt khí khi dán trong suốt",
        question: "Làm sao dán kính/mica mà không bị đọng bọt khí giữa mối dán?",
        answer:
          "Keo đặc trong suốt rất dễ lộ bọt khí. Tẩy dầu bằng IPA/nước 50:50 trước khi dán, sau đó đặt nghiêng từ một đầu và dùng con lăn cứng miết đuổi khí một chiều với áp lực ≥15 psi.",
        keyPoint: "Miết con lăn một chiều đuổi khí + cán ép áp lực ≥15 psi",
      },
    ],
    dieCutForms: [
      "Khung keo viền chữ nhật trong suốt 4905/4910",
      "Miếng kết cấu định hình cho mica / đèn chiếu sáng",
      "Chia cuộn chính xác",
      "Đóng gói ngăn màng PET trong chống bụi",
    ],
    siblingIds: ["3m-vhb-white", "3m-vhb-gray", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #33 Dòng 3M VHB Màu Trắng (4920 / 4930 / 4950)
  // -------------------------------------------------------------------------
  "3m-vhb-white": {
    officialName:
      "3M™ VHB™ White Series — 4920 (0.4 mm) / 4930 (0.6 mm) / 4950 (1.1 mm) Băng keo xốp cứng kết cấu",
    title: "Dòng 3M VHB Màu Trắng (4920 / 4930 / 4950 · 0.4–1.1 mm Xốp cứng cường độ cao)",
    lead: "Hệ băng keo xốp acrylic ô kín cứng màu trắng tỷ trọng 800 kg/m³ gồm ba cỡ dày 0.4 mm (4920), 0.6 mm (4930) và 1.1 mm (4950). Lực bóc tách tới 44 N/cm, kéo trực diện 1,100 kPa, độ thấm hơi nước chỉ 14 g/m²·24h kèm chuẩn thoát khí thấp NASA và UL 746C / UL 879.",
    badges: [
      "4920 (0.4) / 4930 (0.6) / 4950 (1.1)",
      "Xốp trắng cứng 800 kg/m³",
      "Bóc tới 44 N/cm / Kéo 1,100 kPa",
      "Thoát khí thấp NASA / UL 746C",
    ],
    quickSpecs: [
      {
        label: "Ba cỡ dày & mã đại diện",
        value: "0.4 mm (4920) / 0.6 mm (4930) / 1.1 mm (4950)",
        sub: "Thông số chuẩn 3M: 4930 dày 0.6 mm (25 mil); 4920 dày 0.4 mm",
      },
      {
        label: "Lõi keo & tỷ trọng",
        value: "Xốp acrylic ô kín cứng màu trắng · 800 kg/m³",
        sub: "Acrylic đa dụng cho bề mặt năng lượng cao HSE (kim loại, kính)",
      },
      {
        label: "Lớp lót chống dính",
        value: "Giấy DK trắng 0.08 mm (bản đuôi F dùng màng đỏ 0.13 mm)",
        sub: "Giấy kraft mật độ cao cắt bế bỏ phế sắc nét",
      },
      {
        label: "Chịu nhiệt & nhiệt độ dán",
        value: "Ngắn hạn 149°C / Dài hạn 93°C · Thi công ≥10°C",
        sub: "Chứng nhận UL 746C trên kính/nhôm/thép mạ kẽm tới 120°C",
      },
      {
        label: "Cơ tính đỉnh 72h",
        value: "Bóc 26–44 N/cm · Kéo 970–1,100 kPa · Trượt 550–690 kPa",
        sub: "4930 kéo cao nhất (1,100 kPa); 4950 bóc cao nhất (44 N/cm) & tĩnh 1,500 g",
      },
      {
        label: "Thoát khí & chắn ẩm",
        value: "NASA %VCM 0.01% (4930) · WVTR 14 g/m²·24h (4950)",
        sub: "Hạn sử dụng 24 tháng",
      },
    ],
    comparisonTable: COMPARE_VHB_WHITE,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Vì sao gân tăng cứng kim loại, biển hiệu ngoài trời, viền màn hình & thiết bị quang học chọn dòng VHB Màu Trắng",
    highlights: [
      {
        title: "Ba cỡ dày 0.4 / 0.6 / 1.1 mm phủ trọn từ khe siêu hẹp đến tải nặng ngoài trời",
        body: "Khung màn hình và quang học khe hẹp chọn 4920/4930 (kéo trực diện tới 1,100 kPa); gân tăng cứng tủ máy và biển hiệu thay đinh tán chọn 1.1 mm 4950 (bóc tới 44 N/cm).",
      },
      {
        title: "Chắn hơi ẩm WVTR chỉ 14 g/m²·24h & đạt chuẩn thoát khí thấp NASA (%VCM 0.01%)",
        body: "4950 hoàn thành đồng thời chịu lực kết cấu và làm kín chống nước; 4930 không sinh sương mờ trên ống kính quang học hay khoang kín hàng không.",
      },
      {
        title: "Giấy lót DK trắng cứng phẳng, lý tưởng cho cắt bế khung viền hẹp",
        body: "Độ cứng giấy 0.08 mm cao (cuộn 4930 dài tới 65.8 m), giao hàng nhanh khung viền hẹp, thanh dài tăng cứng và miếng bế bỏ phế có tai kéo.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu dòng 3M VHB Màu Trắng",
    pitfalls: [
      {
        tag: "Sơn tĩnh điện & sai số độ phẳng",
        question:
          "VHB Màu Trắng 4920/4930/4950 có dán trực tiếp lên bề mặt sơn tĩnh điện hoặc kim loại gợn sóng không?",
        answer:
          "Rủi ro hở keo cao. Dòng trắng 800 kg/m³ cứng và thiết kế cho kim loại trần/kính phẳng; sơn tĩnh điện nhám mịn hoặc mặt vênh cần chuyển sang dòng Màu Đen 5952 siêu mềm ôm.",
        keyPoint: "Sơn tĩnh điện hoặc bề mặt vênh → Chuyển dòng 3M VHB Màu Đen (5952)",
        relatedProductId: "3m-vhb-black",
        relatedProductLabel: "So sánh dòng 3M VHB Màu Đen (5952)",
      },
      {
        tag: "Cảnh báo PVC mềm",
        question: "VHB Màu Trắng có dán được thanh đùn hay gioăng PVC mềm không?",
        answer:
          "Không khuyến nghị. Keo acrylic đa dụng sẽ bị hóa dẻo từ PVC mềm làm nhão bong. Dán PVC mềm bắt buộc chuyển sang dòng Màu Xám 3M VHB 4941.",
        keyPoint: "PVC mềm → Bắt buộc đổi sang dòng 3M VHB Màu Xám (4941)",
        relatedProductId: "3m-vhb-gray",
        relatedProductLabel: "Xem dòng 3M VHB Màu Xám (4941)",
      },
    ],
    dieCutForms: [
      "Cắt bế khung viền hẹp chính xác 4920/4930",
      "Chia thanh dài kết cấu tăng cứng 4950",
      "Cắt bế khung keo làm kín chống nước",
      "Bế đứt nửa bỏ phế trên tờ có tai kéo",
    ],
    siblingIds: ["3m-vhb-clear", "3m-vhb-gray", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #34 Dòng 3M VHB Màu Xám (4926 / 4936 / 4941 / 4956)
  // -------------------------------------------------------------------------
  "3m-vhb-gray": {
    officialName:
      "3M™ VHB™ Gray Series — 4926 (0.4 mm) / 4936 (0.6 mm) / 4941 (1.1 mm) / 4956 (1.6 mm) Băng keo xám mềm ôm kháng hóa dẻo",
    title:
      "Dòng 3M VHB Màu Xám (4926 / 4936 / 4941 / 4956 · 0.4–1.6 mm Kháng chất hóa dẻo PVC mềm)",
    lead: "Dòng duy nhất trong 4 hệ màu VHB được xác nhận kháng di trú chất hóa dẻo của PVC mềm: xốp xám mềm ôm tỷ trọng 720 kg/m³ đủ 4 cỡ dày 0.4 / 0.6 / 1.1 / 1.6 mm, đạt chứng nhận UL 746C, UL 879, môi trường GREENGUARD Gold và đường sắt EN 45545.",
    badges: [
      "4926 / 4936 / 4941 / 4956 (0.4–1.6 mm)",
      "Chuyên trị chất hóa dẻo PVC mềm",
      "Nhiệt độ thi công tối thiểu 15°C",
      "GREENGUARD Gold / EN 45545",
    ],
    quickSpecs: [
      {
        label: "Bốn cỡ dày & mã đại diện",
        value: "0.4 (4926) / 0.6 (4936) / 1.1 (4941) / 1.6 mm (4956)",
        sub: "Cùng hệ keo kháng chất hóa dẻo, chọn độ dày theo khe hở lắp ráp",
      },
      {
        label: "Lõi keo & tỷ trọng",
        value: "Xốp acrylic ô kín màu xám mềm ôm · 720 kg/m³",
        sub: "Mềm ôm hơn bản trắng 800 kg/m³, bù dung sai lắp ghép nhẹ",
      },
      {
        label: "Thế mạnh cốt lõi",
        value: "Acrylic đa dụng · Kháng di trú chất hóa dẻo PVC mềm",
        sub: "Hệ màu duy nhất trong 4 dòng VHB chuyên kháng PVC mềm",
      },
      {
        label: "Lớp lót chống dính",
        value: "Giấy DK trắng (bản đuôi F dùng màng PE đỏ 0.13 mm)",
        sub: "Dài cuộn 32.9 m · Hạn sử dụng 24 tháng",
      },
      {
        label: "Chịu nhiệt & ngưỡng nhiệt thi công",
        value: "Ngắn hạn 149°C / Dài hạn 93°C · Thi công tối thiểu 15°C",
        sub: "Lưu ý: ngưỡng 15°C cao hơn mức 10°C của 3 hệ màu còn lại",
      },
      {
        label: "Cơ tính 72h & chứng nhận",
        value: "4941 Bóc 39 N/cm · Kéo 590 kPa · Trượt 480 kPa",
        sub: "UL 746C · UL 879 · GREENGUARD Gold · EN 45545",
      },
    ],
    comparisonTable: COMPARE_VHB_GRAY,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Vì sao thanh đùn PVC mềm, nhôm cửa sổ và dự án đường sắt chọn dòng VHB Màu Xám",
    highlights: [
      {
        title: "Kháng di trú chất hóa dẻo PVC mềm, chấm dứt nhão bong về sau",
        body: "VHB thường (kể cả Trắng 4950 và Đen 5952) đều bị chất hóa dẻo từ PVC mềm tiết ra phá hỏng lớp keo; hệ Xám 4926–4956 là giải pháp chuyên biệt cho nẹp viền, thanh đùn và gioăng PVC mềm.",
      },
      {
        title: "Đủ 4 độ dày 0.4–1.6 mm cùng lõi xốp xám 720 kg/m³ mềm ôm",
        body: "Khe mỏng nẹp trang trí chọn 0.4/0.6 mm (4926/4936), thanh đùn tiêu chuẩn chọn 1.1 mm (4941), rãnh sâu dung sai lớn nâng lên 1.6 mm (4956).",
      },
      {
        title: "Đạt chuẩn phát thải thấp UL GREENGUARD Gold & đường sắt EN 45545",
        body: "Đáp ứng tiêu chuẩn công trình xanh trong nhà, thiết bị y tế và quy phạm an toàn cháy khói nội thất tàu hỏa/metro.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu dòng 3M VHB Màu Xám",
    pitfalls: [
      {
        tag: "Màu Xám vs Màu Đen",
        question:
          "Dán PVC mềm có thể dùng dòng Màu Đen 5952 mềm ôm hơn để thay thế không?",
        answer:
          "Tuyệt đối không! Dòng Đen 5952 không dùng cho PVC mềm có chất hóa dẻo. Gặp PVC mềm bắt buộc dùng dòng Xám 4926/4936/4941/4956; còn sơn tĩnh điện và nhựa cứng MSE/LSE mới chọn dòng Đen.",
        keyPoint: "PVC mềm bắt buộc chọn dòng Xám (4941); sơn tĩnh điện chọn dòng Đen (5952)",
        relatedProductId: "3m-vhb-black",
        relatedProductLabel: "So sánh dòng 3M VHB Màu Đen (5952)",
      },
    ],
    dieCutForms: [
      "Thanh dài dán thanh đùn 4926/4936/4941/4956",
      "Chi tiết cắt bế kết cấu làm kín cửa sổ & đường sắt",
      "Miếng bế bỏ phế bản lót giấy trắng",
      "Cuộn bản màng đỏ dòng F",
    ],
    siblingIds: ["3m-vhb-clear", "3m-vhb-white", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #35 Dòng 3M VHB Màu Đen (5915 / 5925 / 5952 / 5962)
  // -------------------------------------------------------------------------
  "3m-vhb-black": {
    officialName:
      "3M™ VHB™ Black Series — 5915 (0.4 mm) / 5925 (0.6 mm) / 5952 (1.1 mm) / 5962 (1.6 mm) Băng keo đen siêu mềm ôm sơn tĩnh điện",
    title:
      "Dòng 3M VHB Màu Đen (5915 / 5925 / 5952 / 5962 · 0.4–1.6 mm Chuyên sơn tĩnh điện)",
    lead: "Hệ băng keo VHB acrylic biến tính màu đen siêu mềm ôm tỷ trọng 590 kg/m³ gồm 4 độ dày 0.4 / 0.6 / 1.1 / 1.6 mm — thấm ướt chắc hầu hết bề mặt sơn tĩnh điện, nhựa MSE/LSE (ABS/PC/nylon) và khe dán ẩn tối màu mà không cần primer.",
    badges: [
      "5915 / 5925 / 5952 / 5962 (0.4–1.6 mm)",
      "Số 1 cho sơn tĩnh điện & nhựa MSE/LSE",
      "Chịu nhiệt dài hạn 93°C",
      "UL 746C / EN 45545",
    ],
    quickSpecs: [
      {
        label: "Bốn cỡ dày & mã đại diện",
        value: "0.4 (5915) / 0.6 (5925) / 1.1 (5952) / 1.6 mm (5962)",
        sub: "Chọn độ dày theo độ nhám hạt sơn tĩnh điện & dung sai kim loại tấm",
      },
      {
        label: "Lõi keo & tỷ trọng",
        value: "Xốp acrylic biến tính màu đen siêu mềm ôm · 590 kg/m³",
        sub: "5915 là 690 kg/m³ · Mềm nhất trong 4 dòng VHB, lấp kín vân sơn nhám",
      },
      {
        label: "Thế mạnh cốt lõi",
        value: "Chi tiết sơn tĩnh điện / sơn sấy / nhựa năng lượng trung-thấp",
        sub: "Không khuyến nghị cho PVC mềm có chất hóa dẻo",
      },
      {
        label: "Lớp lót chống dính",
        value: "Màng PE đỏ 0.13 mm (cắt bế chọn bản lót giấy trắng P)",
        sub: "5915P / 5925P / 5952P / 5962P hỗ trợ bế đứt nửa bỏ phế trên tờ",
      },
      {
        label: "Chịu nhiệt & thi công",
        value: "Ngắn hạn 149°C / Dài hạn 93°C · Thi công ≥10°C",
        sub: "Đáp ứng tiêu chuẩn nhiệt công nghiệp dòng 3M 5952 mới nhất",
      },
      {
        label: "Cơ tính 72h (5952)",
        value: "Bóc 39 N/cm · Kéo 480 kPa · Trượt 550 kPa",
        sub: "Trượt tĩnh 23°C 1,000 g / 93°C 250 g · EN 45545 / UL 746C",
      },
    ],
    comparisonTable: COMPARE_VHB_BLACK,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading:
      "Vì sao kim loại tấm sơn tĩnh điện, khung đen ô tô và nhựa MSE/LSE chọn dòng VHB Màu Đen",
    highlights: [
      {
        title: "Chinh phục bề mặt sơn tĩnh điện nhám mờ không cần primer",
        body: "Lõi xốp siêu mềm 590 kg/m³ cùng keo biến tính thấm sâu vào hạt cát nhám sơn tĩnh điện và nhựa ABS/PC/nylon, tiết kiệm chi phí primer.",
      },
      {
        title: "Đủ 4 cỡ dày 0.4–1.6 mm cho viền siêu mảnh lẫn mối hàn sần thô",
        body: "Viền camera/màn hình mỏng chọn 0.4/0.6 mm (5915/5925), vỏ tủ tiêu chuẩn chọn 1.1 mm (5952), sơn sần thô hoặc khe hở lớn nâng lên 1.6 mm (5962).",
      },
      {
        title: "Đường keo đen ẩn hoàn mỹ + giải pháp cắt bế lót giấy trắng dòng P",
        body: "Loại bỏ mép keo trắng lộ cạnh vỏ tối màu, đạt EN 45545; cắt bế số lượng lớn có thể dùng bản giấy PCK trắng dòng P khắc phục màng PE đỏ khó bế đứt nửa.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu dòng 3M VHB Màu Đen",
    pitfalls: [
      {
        tag: "Dán sau sơn tĩnh điện ≠ Đưa vào lò sấy sơn",
        question:
          "Dòng Đen 5952 có thể dán kim loại trước rồi đưa vào lò sấy sơn tĩnh điện 200°C không?",
        answer:
          "Không! 5915–5962 thiết kế cho bề mặt vỏ đã sơn tĩnh điện đóng rắn xong (chịu nhiệt ngắn hạn tối đa 149°C), không phải băng keo đi qua lò sấy sơn 200°C.",
        keyPoint: "Dòng Đen dùng để dán lên chi tiết sau khi đã sơn tĩnh điện hoàn tất",
      },
      {
        tag: "Vùng cấm PVC mềm",
        question:
          "Gioăng PVC mềm màu đen có dùng VHB Màu Đen 5952 để dán được không?",
        answer:
          "Không. Dòng Đen 5952 không kháng di trú chất hóa dẻo PVC mềm — dán PVC mềm bắt buộc chuyển sang dòng Màu Xám 3M VHB 4941.",
        keyPoint: "PVC mềm bắt buộc đổi sang dòng 3M VHB Màu Xám (4941)",
        relatedProductId: "3m-vhb-gray",
        relatedProductLabel: "Xem dòng 3M VHB Màu Xám (4941)",
      },
    ],
    dieCutForms: [
      "Vòng keo kết cấu khung đen 5915–5962",
      "Keo mặt sau giá đỡ camera / radar ô tô",
      "Thanh lắp đặt kim loại tấm sơn tĩnh điện",
      "Cắt bế khuôn trên tờ bản lót giấy dòng P",
    ],
    siblingIds: ["3m-vhb-clear", "3m-vhb-white", "3m-vhb-gray"],
  },

  // -------------------------------------------------------------------------
  // #37 Nano Gel Tape
  // -------------------------------------------------------------------------
  "nano-gel-tape": {
    officialName:
      "Băng keo gel hai mặt trong suốt rửa nước không để lại vết (acrylic đặc / PU mềm / có lõi PET chống giãn)",
    title: "Miếng dán cắt bế băng keo gel nano trong suốt (rửa nước tái sử dụng)",
    lead: "Băng keo gel tháo lắp độ trong cao dày 0.5–3.0 mm, độ truyền sáng ≥90%, rửa nước phơi khô phục hồi 75–95% độ dính để dán lại nhiều lần; tháo sạch không keo thừa trên kính, mica, kim loại và gạch men nhẵn trong nhà.",
    badges: [
      "0.5 / 1.0 / 2.0 / 3.0 mm",
      "Độ truyền sáng ≥90–92%",
      "Rửa nước tái dán không keo thừa",
      "Tùy chọn lõi PET chống giãn biến dạng",
    ],
    quickSpecs: [
      {
        label: "Ba dòng vật liệu chính",
        value: "Acrylic đặc (chủ lực) / PU mềm / Có lõi PET",
        sub: "Thanh mảnh/vòng nhỏ khuyến nghị thêm lõi PET 12–25 μm chống giãn",
      },
      {
        label: "Độ dày tiêu chuẩn",
        value: "0.5 / 1.0 / 2.0 / 3.0 mm (±0.05–0.12)",
      },
      {
        label: "Độ truyền sáng & độ đục",
        value: "Truyền sáng ≥90–92% · Độ đục ≤2.0–3.5% (1.0 mm)",
      },
      {
        label: "Lực bóc tách 180°",
        value: "Acrylic 15–30 N/25mm · PU mềm 6–12 N/25mm",
      },
      {
        label: "Nhiệt độ làm việc liên tục",
        value: "Acrylic -10 ~ +80°C · PU mềm -10 ~ +60°C",
        sub: "Nhiệt cao hoặc tải nặng ngoài trời dễ rão chảy nguội",
      },
      {
        label: "Số lần rửa nước tái dán",
        value: "Acrylic 3–10+ lần · PU mềm 10–30+ lần",
      },
    ],
    highlightsHeading:
      "Vì sao trưng bày sản phẩm, đồ gá chống trượt và miếng dán gia dụng không vết chọn cắt bế keo nano",
    highlights: [
      {
        title: "Hai mặt màng lót PET chênh lực + tai kéo lớn, chấm dứt khó bóc tự dính",
        body: "Khắc phục nhược điểm tràn keo dính bết của gel dày ≥1.0 mm bằng cấu hình chuẩn màng PET bóc nhẹ 50 μm + bóc nặng 75–100 μm và tai kéo mở rộng 2–5 mm, người dùng cuối bóc dán chỉ trong 1 giây.",
      },
      {
        title: "Tùy chọn lõi PET chống giãn 12–25 μm giúp cắt bế khung mảnh chuẩn kích thước",
        body: "Gel thuần khi bế khung hẹp hay vòng nhỏ dễ kéo giãn biến dạng; thêm khung xương PET trong suốt vừa giữ thẩm mỹ xuyên sáng vừa khóa chuẩn dung sai khuôn.",
      },
      {
        title: "Hai tuyến gia công: acrylic bám mạnh & PU mềm rửa nước nhiều lần",
        body: "Trưng bày vật nặng và miếng dán cố định chọn acrylic đặc; tấm chống trượt táp-lô điện thoại và đồ gá kính quang học chọn gel PU mềm tái dán tới 30 lần.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn & cắt bế băng keo nano",
    pitfalls: [
      {
        tag: "Thay thế chịu thời tiết ngoài trời",
        question:
          "Biển hiệu ngoài trời hoặc phụ kiện ngoại thất ô tô có dùng băng keo nano trong suốt được không?",
        answer:
          "Không. Dưới tia UV, mưa và nắng nóng >60°C ngoài trời, keo nano sẽ bị rão chảy nguội và rơi rụng. Dán kết cấu trong suốt vĩnh viễn ngoài trời hãy nâng cấp lên dòng 3M VHB Trong Suốt (4905 / 4910).",
        keyPoint: "Kết cấu trong suốt vĩnh viễn ngoài trời → Nâng cấp dòng 3M VHB Trong Suốt",
        relatedProductId: "3m-vhb-clear",
        relatedProductLabel: "Xem dòng 3M VHB Trong Suốt",
      },
    ],
    dieCutForms: [
      "Bế đứt nửa bỏ phế trên tờ (màng lót PET chênh lực)",
      "Miếng rời phủ hai mặt tai kéo siêu lớn",
      "Bế dạng cuộn khoảng cách lớn cho bản 0.5–1.0 mm",
      "Đóng gói tấm ngăn chống dính chống bụi",
    ],
    siblingIds: ["3m-vhb-clear", "3m-1600t"],
  },
};
