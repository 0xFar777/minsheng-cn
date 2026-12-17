import type { GuideDetail } from "@/types/guide";

export const GUIDES_BATCH2_VI: Record<string, GuideDetail> = {
  "3m-9471le-vs-9472le": {
    seoTitle: "So sánh 3M 9471LE vs 9472LE 300LSE (2 vs 5 mil) | Minsheng",
    seoDescription:
      "Đối chiếu 3M 9471LE (0.058 mm) và 9472LE (0.132 mm) dán nhựa PP/PE, sơn tĩnh điện: lực bóc 72h, lực cắt GMW14892 & lưu ý bế khuôn.",
    title: "So sánh 3M 9471LE vs 9472LE: Chọn keo chuyển lớp 300LSE 2 mil hay 5 mil?",
    lead: "3M 9471LE (0.058 mm) và 3M 9472LE (0.132 mm) sử dụng cùng hệ keo acrylic biến tính cho nhựa năng lượng bề mặt thấp 300LSE (149°C ngắn hạn / 93°C liên tục) và dùng chung lớp lót in chữ xanh '3M 300LSE' — nhưng tăng độ dày keo từ 2 mil lên 5 mil giúp lực bóc 72h trên PP và sơn sần tăng gần gấp đôi.",
    readingMinutes: 4,
    badges: [
      "Keo 300LSE không nền",
      "0.058 mm vs 0.132 mm",
      "Nhựa PP / PE / Sơn phủ",
      "UL 969 · FDA 175.105",
    ],
    verdictHeading: "Kết luận chọn mã nhanh trong 30 giây",
    verdictItems: [
      {
        scenario: "Vỏ PP/ABS nhẵn, tem mỏng & khe hở lắp ráp siêu hẹp",
        recommendation: "Chọn 3M 9471LE (2 mil / 0.058 mm)",
        reason:
          "Đạt 7.5 N/cm trên PP chỉ sau 15 phút (8.1 N/cm sau 72 h) và 8.6 N/cm trên ABS, gần như không tăng chiều dày và lột phế lỗ nhỏ sạch.",
        productId: "3m-9471le",
      },
      {
        scenario: "Nhựa PP/PE tạo sần, sơn tĩnh điện nhám, kim loại dính dầu nhẹ & ghép xốp",
        recommendation: "Chọn 3M 9472LE (5 mil / 0.132 mm)",
        reason:
          "Lượng keo dày hơn gấp 2.2 lần thấm kín bề mặt nhám, nâng lực bóc 72h lên 14.9 N/cm trên PP & 15.3 N/cm trên SUS kèm chuẩn ẩm GMW14892.",
        productId: "3m-9472le",
      },
      {
        scenario: "Khung viền mảnh cỡ lớn chống kéo giãn hoặc cần cách điện 7,100 V",
        recommendation: "Nâng lên 3M 9495LE (có màng nền PET)",
        reason:
          "Chèn màng PET 0.5 mil trong tổng dày 0.17 mm giúp chi tiết lớn không biến dạng khi bóc tay và chịu đánh thủng điện áp 7,100 V.",
        productId: "3m-9495le",
      },
      {
        scenario: "Kim loại/kính năng lượng cao chạy liên tục trên 93°C (tới 149–204°C)",
        recommendation: "Đổi sang 3M 468MP (keo 200MP)",
        reason:
          "300LSE giới hạn liên tục ở 93°C; với thép không gỉ hoặc nhôm anot hóa quanh mức 149°C, keo 200MP giữ lực cắt nhiệt tốt hơn.",
        productId: "3m-468mp",
      },
    ],
    comparisonTable: {
      caption: "Bảng đối chiếu thông số 3M 9471LE, 9472LE và 9495LE",
      source: "Tổng hợp từ TDS 3M 300LSE (đo sau 72h, GMW14892 / UL 969)",
      columns: [
        "Mã keo",
        "Độ dày & Cấu trúc",
        "Nhiệt độ (Ngắn / Dài)",
        "Lực bóc PP 72h",
        "Lực bóc SUS 72h",
        "Thế mạnh chính",
      ],
      rows: [
        {
          productId: "3m-9471le",
          cells: [
            "3M 9471LE",
            "0.058 mm (2.3 mil) không nền",
            "149°C / 93°C",
            "8.1 N/cm (90°)",
            "8.2 N/cm (90°)",
            "Siêu mỏng, bám PP nhanh 15 phút, chi tiết tinh xảo",
          ],
        },
        {
          productId: "3m-9472le",
          cells: [
            "3M 9472LE",
            "0.132 mm (5.2 mil) không nền",
            "149°C / 93°C",
            "14.9 N/cm (90°)",
            "15.3 N/cm (90°)",
            "PP sần, sơn phủ, nam châm NdFeB, GMW14892 & không halogen",
          ],
        },
        {
          productId: "3m-9495le",
          cells: [
            "3M 9495LE",
            "0.17 mm (nền PET 0.5 mil)",
            "149°C / 93°C",
            "13.7 N/cm (180°)",
            "9.9 N/cm (180°)",
            "Không giãn khung lớn, cách điện 7,100 V, cán xốp PU",
          ],
        },
      ],
    },
    sections: [
      {
        id: "peel-gap",
        heading: "1. Vì sao 9472LE (5 mil) tăng gần gấp đôi lực bóc trên PP & sơn phủ?",
        paragraphs: [
          "Nhựa năng lượng bề mặt thấp (PP, HDPE) và thép sơn tĩnh điện nhám vốn khó thấm ướt keo. Với bề mặt có vân nhám hoặc vết lõm nhẹ, lớp keo mỏng 0.058 mm (9471LE) khó chạm hết đáy vân, làm giảm diện tích tiếp xúc thực.",
          "Lớp keo dày 0.132 mm của 3M 9472LE chảy dẻo điền đầy các khe nhám vi mô và lớp dầu gia công mỏng, đẩy lực bóc 90° sau 72h từ 8.1 N/cm lên 14.9 N/cm trên PP và 15.3 N/cm trên SUS. Trong bài thử GMW14892, 9472LE đạt 15.11 N/cm (180° PP) và giữ 14.17 N/cm sau 144 giờ ủ sương ẩm.",
        ],
      },
      {
        id: "liner-trap",
        heading: "2. 3 lỗi dễ gặp khi nhập hàng & gia công cắt bế",
        paragraphs: [
          "Thứ nhất, 9471LE (lót 0.102 mm) và 9472LE (lót 0.107 mm) dùng chung lớp giấy kraft PCK màu vàng nâu in chữ xanh '3M 300LSE' giống hệt nhau — không thể phân biệt bằng mắt thường mà bắt buộc đo micrometer độ dày keo.",
          "Thứ hai, dòng 300LSE (đuôi LE) hoàn toàn khác keo 300 thường (9471/9472 không LE). Thứ ba, không cán keo không nền 9471LE hoặc 9472LE trực tiếp lên bọt biển PU ô hở vì keo thuần sẽ bị hút rỗng theo thời gian — hãy dùng 3M 9495LE có màng PET chắn.",
        ],
        bullets: [
          "Nhiệt độ dán tối thiểu ≥10°C; dải làm việc định mức -40°C đến +93°C liên tục (149°C đỉnh ngắn).",
          "Dùng 3M 9472LE khi gắn nam châm loa NdFeB hoặc xốp EPDM/PE lên vỏ nhựa sần.",
        ],
      },
      {
        id: "when-9495le",
        heading: "3. Khi nào keo không nền cần nâng lên màng PET 3M 9495LE?",
        paragraphs: [
          "Các khung viền loa hẹp hoặc nhiều lỗ khoét lớn cắt từ keo thuần 9472LE rất dễ bị kéo giãn biến dạng khi công nhân bóc khỏi giấy lót. Nâng lên 3M 9495LE dày 0.17 mm giúp giữ cứng biên dạng nhờ lõi PET 0.5 mil đồng thời bổ sung khả năng cách điện 7,100 V.",
        ],
      },
    ],
    faqs: [
      {
        question: "Giấy lót 9471LE và 9472LE in giống hệt nhau, kiểm soát QC thế nào?",
        answer:
          "Bóc tách lớp lót nâu (~0.105 mm) và đo trực tiếp phần keo thuần: 9471LE dày khoảng 0.058 mm còn 9472LE dày khoảng 0.132 mm (gấp hơn hai lần).",
      },
      {
        question: "9471LE / 9472LE có dán được bề mặt dính dầu gia công nhẹ không?",
        answer:
          "Có. Hệ keo 300LSE chịu được dầu nhẹ và ngâm nước 100 giờ theo TDS của 3M, tuy nhiên lau sạch dầu mỡ dày bằng cồn IPA vẫn cho biên độ an toàn cao nhất.",
      },
      {
        question: "Khi nào không nên dùng 300LSE mà chuyển sang 200MP (467MP/468MP)?",
        answer:
          "Khi dán kim loại, kính hoặc PC/ABS chịu nhiệt liên tục từ 95°C đến 149°C (ngắn hạn 204°C), dòng 200MP chịu nhiệt và chống trượt tốt hơn 300LSE.",
      },
    ],
    ctaHeading: "Nhận bộ mẫu thử 3M 9471LE, 9472LE & 9495LE dán kiểm tra thực tế",
    ctaSubtitle:
      "Gửi vật liệu vỏ PP/PE hoặc file CAD — xưởng gửi miễn phí bộ mẫu đối chiếu trong 3–5 ngày.",
  },

  "high-temp-masking-tapes-guide": {
    seoTitle: "Chọn băng keo chịu nhiệt: PET Silicone vs Giấy | Minsheng",
    seoDescription:
      "So sánh băng keo PET hổ phách, PET xanh, 3M 8992/8992L và băng keo giấy nhăn 80–220°C cho sơn tĩnh điện, anodize và mạ PCB.",
    title: "Băng keo che chắn chịu nhiệt: PET hổ phách, PET xanh, 3M 8992 vs Giấy nhăn",
    lead: "Sơn tĩnh điện 200°C, buồng sấy sơn ướt 80–180°C và bể anodize axit/kiềm đòi hỏi vật liệu nền và hệ keo hoàn toàn khác nhau: dùng băng keo giấy quá 180°C sẽ cháy keo, còn đưa băng keo PET silicone vào phòng sơn nước sẽ gây lỗi mắt cá trên màng sơn.",
    readingMinutes: 5,
    badges: [
      "Mức chịu nhiệt 80–220°C",
      "Sơn tĩnh điện & Anodize",
      "Silicone vs Không Silicone",
      "Bế chấm tròn & định hình",
    ],
    verdictHeading: "Kết luận chọn mã nhanh trong 30 giây",
    verdictItems: [
      {
        scenario: "Sơn tĩnh điện 180–220°C × 30 phút, mạ PCB & bể anodize axit/kiềm",
        recommendation: "Chọn băng keo PET xanh chịu nhiệt (0.06–0.10 mm)",
        reason:
          "Kháng 10% H₂SO₄ / NaOH, chịu lò 200–220°C bóc sạch không keo; bề mặt nhôm đúc nhám chọn bản 0.10 mm chống lem bột sơn, màu xanh đậm dễ kiểm soát AOI.",
        productId: "pet-green-high-temp-tape",
      },
      {
        scenario: "Anodize chuẩn OEM & lột lớp sơn epoxy dày không đứt màng",
        recommendation: "Chọn 3M 8992 / Bản có lót 8992L (0.082 mm)",
        reason:
          "Chịu -50°C đến +204°C với lực kéo đứt cực cao 99.8 N/cm (độ giãn 148%); bế chấm tròn chính xác cần đặt mã 8992L có sẵn màng lót PET 3.0 mil.",
        productId: "3m-8992",
      },
      {
        scenario: "Sấy ≤200°C, quấn cuộn biến áp & cách điện tiết kiệm chi phí",
        recommendation: "Chọn PET hổ phách chịu nhiệt (4.5–8.0 kV)",
        reason:
          "Giá chỉ bằng 25–35% băng keo PI Kapton cho nhu cầu ≤200°C (lưu ý: BOPET nóng chảy ~250–260°C, không thay thế PI qua lò hàn 260°C).",
        productId: "pet-amber-high-temp-tape",
      },
      {
        scenario: "Phòng sơn ướt 80–180°C uốn cong & ngăn ngừa lỗi mắt cá",
        recommendation: "Chọn băng keo giấy nhăn không silicone",
        reason:
          "Giấy crepe tẩm nhựa kết hợp cao su tự nhiên liên kết chéo — công thức không silicone, giãn 6–10% ôm sát đường cong và giữ lớp sơn không bong vảy.",
        productId: "masking-tape",
      },
    ],
    comparisonTable: {
      caption: "Đối chiếu thông số các dòng băng keo che chắn & cách điện chịu nhiệt",
      source: "Tổng hợp từ thông số PET silicone công nghiệp, TDS 3M 8992 và phân cấp giấy nhăn",
      columns: [
        "Sản phẩm",
        "Nền & Hệ keo",
        "Độ dày",
        "Ngưỡng chịu nhiệt",
        "Điểm nổi bật hóa/cơ",
        "Ứng dụng chính",
      ],
      rows: [
        {
          productId: "pet-green-high-temp-tape",
          cells: [
            "PET xanh chịu nhiệt",
            "BOPET xanh + Keo Silicone",
            "0.06 / 0.08 / 0.10 mm",
            "180°C liên tục / 200–220°C",
            "Kháng 10% H₂SO₄ / NaOH; kéo ≥150–200 N/25mm",
            "Chấm che lỗ sơn tĩnh điện, anodize, mạ vàng ENIG",
          ],
        },
        {
          productId: "3m-8992",
          cells: [
            "3M 8992 / 8992L",
            "PET xanh đậm + Silicone",
            "0.082 mm (3.2 mil)",
            "-50°C đến +204°C",
            "Kéo đứt 99.8 N/cm; giãn 148%",
            "Sơn bột epoxy dày, anodize công nghiệp/OEM",
          ],
        },
        {
          productId: "pet-amber-high-temp-tape",
          cells: [
            "PET hổ phách chịu nhiệt",
            "BOPET hổ phách + Silicone",
            "0.05 / 0.06 / 0.08 mm",
            "150–180°C / 200–220°C",
            "Cách điện ≥4.5–8.0 kV (tiết kiệm hơn PI)",
            "Sấy ≤200°C, cố định cell pin & cuộn dây (không chạy 260°C)",
          ],
        },
        {
          productId: "masking-tape",
          cells: [
            "Giấy nhăn bế định hình",
            "Giấy Crepe + Cao su tự nhiên",
            "0.13–0.16 mm",
            "3 cấp: 80 / 120 / 180°C",
            "Không silicone; giãn 6–10%",
            "Buồng sơn lỏng uốn cong, chống lỗi mắt cá",
          ],
        },
      ],
    },
    sections: [
      {
        id: "bopet-limit",
        heading: "1. Giới hạn nhiệt sống còn: BOPET (≤220°C) không phải PI Kapton (260°C)",
        paragraphs: [
          "Băng keo PET hổ phách nhìn gần rất giống băng keo polyimide (PI Kapton) nên dễ bị nhầm khi đưa vào lò reflow không chì 260°C hoặc hàn sóng. Dù BOPET hổ phách và xanh tháo sạch sau chu kỳ 200–220°C × 30 phút với chi phí chỉ bằng 25–35% PI, màng BOPET sẽ chảy mềm quanh mốc 250–260°C.",
          "Ở các dây chuyền nướng 204°C hoặc bể anodize đòi hỏi kéo rách lớp sơn epoxy dày mà không bị đứt màng giữa chừng, hãy nâng lên 3M 8992 / 8992L với độ bền kéo 99.8 N/cm và độ giãn 148%.",
        ],
      },
      {
        id: "silicone-vs-paint",
        heading: "2. Sơn ướt vs Sơn tĩnh điện: Quy tắc tránh lỗi mắt cá (Silicone)",
        paragraphs: [
          "Keo silicone giúp PET chịu được 200°C không để lại keo chết, nhưng chỉ một lượng nhỏ phân tử silicone phát tán trong phòng sơn lỏng sẽ tạo vết lõm 'mắt cá' trên bề mặt sơn ướt.",
          "Với buồng sơn ướt 60–180°C, cần chọn băng keo giấy nhăn không chứa silicone đúng cấp nhiệt (80°C / 120°C / 180°C) — kết cấu nhăn giữ chặt sơn nhiều lớp không bong vụn và bám tốt trên đường cong, chỉ lưu ý không phơi nắng UV ngoài trời quá 24–72 giờ.",
        ],
        bullets: [
          "Với sơn tĩnh điện dùng PET xanh/hổ phách, nên bóc ấm ở 50–80°C ngay sau lò để đường sơn sắc nét nhất.",
          "Trên vỏ nhôm đúc nhám cát, chọn PET xanh 0.10 mm phủ keo dày để ngăn bột sơn chui mép.",
        ],
      },
      {
        id: "diecut-liners",
        heading: "3. Cắt bế băng keo silicone phải ghép màng lót Fluorosilicone",
        paragraphs: [
          "Giấy và màng PET thông thường đều phủ lớp chống dính silicone — nếu ghép keo silicone lên đó chúng sẽ dính chết hoàn toàn. Tại xưởng Minh Thịnh, PET hổ phách và PET xanh được ghép lên màng lót PET phủ fluorosilicone 50–75 μm trước khi bế, còn với 3M 8992 xưởng nhập mã 8992L có sẵn lót PET 3.0 mil từ nhà máy.",
        ],
      },
    ],
    faqs: [
      {
        question: "Băng keo PET hổ phách có chịu được lò hàn reflow 260°C không?",
        answer:
          "Không. Màng BOPET chảy ở ~250–260°C; dòng này chỉ dùng tối đa 150–180°C liên tục / 200–220°C ngắn hạn (30 phút). Hãy liên hệ nếu cần băng keo PI Kapton cho lò 260°C.",
      },
      {
        question: "Vì sao phải đặt 3M 8992L thay vì 3M 8992 khi gia công chấm tròn?",
        answer:
          "3M 8992 là cuộn tự dính không giấy lót. Mã 3M 8992L có cấu trúc keo/màng giống hệt nhưng được nhà máy 3M ghép sẵn màng lót PET 3.0 mil để bế khuôn chính xác.",
      },
      {
        question: "Sơn phun lỏng 180°C có dùng tạm PET xanh hoặc PET hổ phách được không?",
        answer:
          "Không nên. Cả PET xanh và PET hổ phách đều dùng keo silicone dễ gây lỗi rỗ mắt cá cho sơn lỏng. Hãy chọn giấy nhăn không silicone cấp 180°C.",
      },
    ],
    ctaHeading: "Đặt mẫu chấm tròn & miếng che chịu nhiệt cắt bế miễn phí",
    ctaSubtitle:
      "Gửi đường kính lỗ ren, biểu đồ nhiệt sấy hoặc quy trình mạ — xưởng gửi mẫu màng lót fluorosilicone hoặc giấy nhăn sau 3–5 ngày.",
  },

  "foam-double-sided-tapes-comparison": {
    seoTitle: "So sánh 3M 1600T, tesa 4952 & 3M 4026 Băng keo xốp | Minsheng",
    seoDescription:
      "So sánh băng keo xốp PE ô kín 3M 1600T, tesa 4952 (chuẩn LGA) và xốp PU 3M 4026 chịu nhiệt 193°C cùng dòng cường lực 3M VHB.",
    title: "3M 1600T vs tesa 4952 vs 3M 4026: Băng keo xốp PE ô kín vs xốp PU chịu nhiệt",
    lead: "Nhìn bề ngoài khá giống nhau nhưng băng keo hai mặt lõi xốp chia làm hai nhánh rõ rệt: 3M 1600T và tesa 4952 dùng lõi xốp PE ô kín chống nước (tối đa 70–80°C), còn 3M 4026 dùng xốp PU ô hở cùng keo chịu nhiệt 3M 100 đạt 193°C ngắn hạn và lực cắt 750 g tại 93°C — nhưng không dùng cho môi trường nước hay ngoài trời.",
    readingMinutes: 4,
    badges: [
      "Xốp PE vs Xốp PU vs VHB",
      "70–80°C vs 104°C / 193°C",
      "Chứng nhận LGA (tesa 4952)",
      "Chống nước vs Chỉ trong nhà",
    ],
    verdictHeading: "Kết luận chọn mã nhanh trong 30 giây",
    verdictItems: [
      {
        scenario: "Gắn nẹp điện máy, móc treo, biển hiệu trong nhà/ngoài trời (≤70°C)",
        recommendation: "Chọn 3M 1600T / 1600TG / 1600T-08",
        reason:
          "Xốp PE ô kín chống nước (trắng/xám 1.1 mm hoặc mỏng 0.8 mm -08), đạt RoHS & không cố ý bổ sung PFAS, tải tĩnh thiết kế ≤2 kg/in².",
        productId: "3m-1600t",
      },
      {
        scenario: "Dán gương nhà tắm, phụ kiện nội thất ẩm & chạy liên tục 80°C",
        recommendation: "Chọn tesa 4952 (Xốp PE trắng 1.15 mm)",
        reason:
          "Đạt chứng nhận LGA Đức cho dán gương môi trường ẩm và ISO 10993-5/-10 tiếp xúc da; lực bóc 14 ngày đạt 8.0 N/cm (xé rách lõi xốp).",
        productId: "tesa-4952",
      },
      {
        scenario: "Treo tải nặng thẳng đứng trong nhà gần nguồn nhiệt (104°C / 193°C)",
        recommendation: "Chọn 3M 4026 (Xốp PU ô hở 1.6 mm)",
        reason:
          "Lõi xốp PU mật độ cao 290 kg/m³ + keo 100 chịu cắt 2,000 g @ 23°C và 750 g @ 93°C — chỉ dùng ở nơi khô ráo trong nhà.",
        productId: "3m-4026",
      },
      {
        scenario: "Liên kết kết cấu ngoài trời lâu dài vượt ngưỡng băng xốp",
        recommendation: "Nâng cấp lên băng keo cường lực 3M VHB",
        reason:
          "Lõi xốp acrylic ô kín đồng nhất đàn hồi nhớt cho độ bền thời tiết, kháng UV và chịu tải kết cấu cao hơn hẳn lõi PE/PU.",
        productId: "3m-vhb-white",
      },
    ],
    comparisonTable: {
      caption: "Đối chiếu kỹ thuật các dòng băng keo xốp hai mặt & 3M VHB",
      source: "Tổng hợp từ TDS chính thức của 3M 1600T, tesa 4952, 3M 4026 và 3M VHB (theo đơn vị đo của từng TDS)",
      columns: [
        "Mã sản phẩm",
        "Lõi xốp & Độ dày",
        "Nhiệt độ (Ngắn / Dài)",
        "Chỉ số bóc / lực cắt",
        "Kháng ẩm & Nước",
        "Điểm nổi bật chính",
      ],
      rows: [
        {
          productId: "3m-1600t",
          cells: [
            "3M 1600T / TG / -08",
            "PE ô kín · 1.1 mm / 0.8 mm",
            "82°C / 70°C",
            "90° SUS 4–5 kg/in; tải tĩnh ≤2 kg/in²",
            "Ô kín chống nước",
            "Bản trắng/xám/mỏng 0.8 mm, tối ưu chi phí",
          ],
        },
        {
          productId: "tesa-4952",
          cells: [
            "tesa 4952",
            "PE ô kín · 1.15 mm",
            "80°C / 80°C",
            "14 ngày 8.0 N/cm (rách lõi xốp)",
            "Chống ẩm Rất Tốt; UV Tốt",
            "Chứng nhận LGA dán gương + ISO 10993-5/-10",
          ],
        },
        {
          productId: "3m-4026",
          cells: [
            "3M 4026",
            "PU ô hở · 1.6 mm (290 kg/m³)",
            "193°C / 104°C",
            "23°C 2,000 g · 93°C 750 g",
            "KHÔNG chống nước (ô hở)",
            "Keo 3M 100 giữ treo dọc nhiệt cao không trượt",
          ],
        },
        {
          productId: "3m-vhb-white",
          cells: [
            "3M VHB các hệ màu (0.4–1.6 mm)",
            "Acrylic ô kín · 0.4–1.6 mm",
            "149°C / 93°C",
            "Chịu cắt kết cấu động cao",
            "Ô kín chống nước & kháng UV",
            "Gắn kính, nhôm & biển hiệu kết cấu vĩnh viễn",
          ],
        },
      ],
    },
    sections: [
      {
        id: "pe-vs-pu",
        heading: "1. Khác biệt cốt lõi giữa Xốp PE ô kín (1600T/4952) và Xốp PU ô hở (4026)",
        paragraphs: [
          "Lõi PE ô kín trong 3M 1600T và tesa 4952 ngăn nước xâm nhập, bù khe hở cong vênh nhẹ và giảm rung cho nẹp thiết bị gia dụng. Nhược điểm của nhựa PE là bắt đầu mềm dẻo trên ngưỡng 70–80°C.",
          "3M 4026 chuyển sang lõi bọt PU mật độ cao 290 kg/m³ kết hợp keo 3M 100 để vươn lên ngưỡng 104°C liên tục / 193°C ngắn hạn, giữ chắc 750 g lực cắt ngay ở 93°C. Tuy nhiên do lỗ xốp PU thông nhau (open-cell), 4026 không chịu được mưa tạt hay đọng nước ngưng tụ.",
        ],
      },
      {
        id: "1600t-vs-4952",
        heading: "2. 3M 1600T vs tesa 4952: Khi nào cần nâng lên tesa 4952?",
        paragraphs: [
          "Với móc treo, tem nhãn hay nẹp điện tử thông thường, 3M 1600T đáp ứng gọn nhẹ với 3 lựa chọn 1.1 mm trắng (1600T), 1.1 mm xám (1600TG — giấu viền cho vỏ máy tối màu) và 0.8 mm mỏng (1600T-08). Luôn giữ tải tĩnh thiết kế ≤2 kg/in² và dán ở nhiệt độ ≥10°C.",
          "Chọn tesa 4952 khi cần chịu nhiệt liên tục 80°C (cao hơn 70°C của 1600T), lắp gương nhà tắm/tủ ẩm đạt chuẩn LGA Đức, cần hồ sơ ISO 10993-5/-10 hoặc ưu tiên độ bền chống trượt dài hạn.",
        ],
      },
      {
        id: "when-vhb",
        heading: "3. Khi nào nên chuyển thẳng sang 3M VHB?",
        paragraphs: [
          "Băng keo xốp PE/PU có cấu trúc 3 lớp nên điểm yếu luôn nằm ở bề mặt nối giữa keo và lõi xốp. Với tải trọng gió ngoài trời, mặt dựng kính nhôm hay biến thiên nhiệt lớn kèm độ ẩm cao, hãy chuyển sang khối acrylic đồng nhất ô kín của 3M VHB.",
        ],
      },
    ],
    faqs: [
      {
        question: "3M 4026 chịu nhiệt tới 193°C, có dán bảng hiệu ngoài trời được không?",
        answer:
          "Không. 3M 4026 có lõi PU ô hở không chống thấm nước, nước mưa sẽ ngấm vào lõi xốp và phá hỏng mối dán. Ngoài trời hãy chọn tesa 4952, 3M 1600T (tải nhẹ) hoặc 3M VHB.",
      },
      {
        question: "1600T, 1600TG và 1600T-08 khác nhau thế nào?",
        answer:
          "1600T (màu trắng) và 1600TG (màu xám giấu mép dán trên vỏ đen) cùng dày 1.1 mm; bản 1600T-08 dày 0.8 mm màu trắng cho khe hẹp hơn.",
      },
      {
        question: "Cả ba mã băng keo xốp này có cắt bế theo bản vẽ được không?",
        answer:
          "Có. Xưởng nhận bế cả dạng cuộn demi lột sẵn rìa lẫn cắt rời từng miếng theo bản vẽ CAD cho cả xốp PE và PU 1.6 mm.",
      },
    ],
    ctaHeading: "Nhận miễn phí bộ mẫu đối chiếu 1600T, tesa 4952, 4026 & VHB",
    ctaSubtitle:
      "Cho biết tải trọng, môi trường ẩm trong/ngoài trời và nhiệt độ làm việc — xưởng gửi mẫu test sau 3–5 ngày.",
  },

  "die-cut-cad-drawing-delivery-guide": {
    seoTitle: "Hướng dẫn bản vẽ CAD, dung sai & bàn giao bế khuôn | Minsheng",
    seoDescription:
      "Cách chuẩn bị file CAD/DXF 1:1 và chọn bàn giao cuộn demi, tờ có tai kéo, cắt rời hay chia cuộn hẹp khi đặt mẫu bế miễn phí 3–5 ngày.",
    title: "Hướng dẫn chuẩn bị bản vẽ CAD, dung sai & 4 quy cách bàn giao hàng bế",
    lead: "Một bản vẽ CAD tỷ lệ 1:1 đúng chuẩn kèm quy cách đóng gói phù hợp sẽ loại bỏ rủi ro sai kích thước, kẹt máy cấp liệu hay công nhân khó bóc lớp lót. Gửi file thiết kế hoặc mẫu thực tế để xưởng tại Thâm Quyến làm mẫu miễn phí trong 3–5 ngày.",
    readingMinutes: 5,
    badges: [
      "CAD / DXF / PDF 1:1",
      "4 dạng bàn giao",
      "Mẫu miễn phí 3–5 ngày",
      "EXW / FOB / DDP Đông Nam Á",
    ],
    verdictHeading: "Chọn nhanh dạng bàn giao theo dây chuyền lắp ráp",
    verdictItems: [
      {
        scenario: "Máy tách tem bán tự động & đầu gắp SMT",
        recommendation: "Chọn Cuộn bế demi lột phế (Kiss-Cut Rolls)",
        reason:
          "Lớp lót liên tục giữ chi tiết theo bước cố định — cần chốt chiều ra cuộn, bước lặp, lõi giấy (thường 76 mm) và đường kính ngoài tối đa.",
        productId: "3m-467mp",
      },
      {
        scenario: "Lắp ráp thủ công ngành 3C & dán màng bảo vệ màn hình",
        recommendation: "Chọn Tờ bế demi có tai kéo / xẻ lưng",
        reason:
          "Sắp nhiều hàng trên tấm cứng kèm tai kéo không keo hoặc đường rạch lưng giúp thao tác đeo găng vẫn bóc nhanh, không chạm tay vào keo.",
        productId: "pet-protective-film",
      },
      {
        scenario: "Đệm xốp dày (≤10 mm), chân đế silicon & màng Mylar gấp 3D",
        recommendation: "Chọn Cắt rời từng miếng (Through-Cut Parts)",
        reason:
          "Hỗ trợ miếng trần hoặc cán keo 1–2 mặt và bế đường gấp; xốp mềm 5–10 mm cắt bằng dao bế cao lưỡi vát dài chống lõm cạnh.",
        productId: "eva-foam",
      },
      {
        scenario: "Dán viền hẹp, quấn cell/cuộn dây & che viền liên tục",
        recommendation: "Chọn Chia cuộn khổ hẹp theo yêu cầu",
        reason:
          "Chia trực tiếp từ cuộn mẹ 3M, tesa, DIC, Crown hoặc màng BOPET với mép cuộn phẳng đồng đều.",
        productId: "mylar-pet-film",
      },
    ],
    comparisonTable: {
      caption: "Đối chiếu 4 quy cách bàn giao hàng bế & thông số cần chốt",
      source: "Tổng hợp từ kinh nghiệm gia công tại xưởng Bảo An (Shenzhen Minsheng Technology)",
      columns: [
        "Quy cách bàn giao",
        "Phù hợp nhất cho",
        "Thông số cần gửi khi đặt",
        "Điểm kiểm soát kỹ thuật",
        "Thời gian mẫu & sản xuất",
      ],
      rows: [
        {
          productId: "3m-9448a",
          cells: [
            "Cuộn bế demi lột phế",
            "Máy cấp liệu / tách tem",
            "Chiều cuộn, bước tem, lõi 76 mm, max OD",
            "Chừa cầu nối phế ≥1.5–2 mm tránh đứt dải",
            "Mẫu 3–5 ngày · Lô ≤7 ngày",
          ],
        },
        {
          productId: "pet-protective-film",
          cells: [
            "Tờ có tai kéo / xẻ lưng",
            "Dán tay 3C, màng bảo vệ",
            "Số hàng×cột, cỡ tai kéo (3–5 mm) & vùng không keo",
            "Tai kéo khác màu tránh lột nhầm thân màng",
            "Mẫu 3–5 ngày · Lô ≤7 ngày",
          ],
        },
        {
          productId: "eva-foam",
          cells: [
            "Cắt rời từng miếng",
            "Đệm xốp ≤10 mm, cách điện 3D",
            "Cạnh ưu tiên dung sai, mặt keo, rãnh gấp",
            "Xốp >5 mm dùng dao vát dài giữ thẳng mép",
            "Mẫu 3–5 ngày · Lô ≤7 ngày",
          ],
        },
        {
          productId: "mylar-pet-film",
          cells: [
            "Cuộn chia khổ hẹp",
            "Quấn cell pin, dán khung hẹp",
            "Khổ rộng (mm), số mét/cuộn, giới hạn mối nối",
            "Kiểm soát lực căng cuộn chống xô lệch mép",
            "Mẫu 3–5 ngày · Lô ≤7 ngày",
          ],
        },
      ],
    },
    sections: [
      {
        id: "cad-prep",
        heading: "1. Quy chuẩn file CAD / PDF (hoặc gửi mẫu thực tế)",
        paragraphs: [
          "Định dạng nhanh nhất là file DWG hoặc DXF tỷ lệ 1:1 theo đơn vị mm với đường bao khép kín (closed polylines). Hãy xóa khung tên không đúng tỷ lệ, nét chồng đè và đoạn hở spline để tránh lệch đường dao.",
          "Phân tách màu/layer rõ ràng cho: ① đường cắt đứt hoàn toàn, ② đường bế demi (giữ nguyên giấy lót), ③ đường rạch lưng hoặc đường gập 3D, và ④ vùng tai kéo không keo. Nếu chưa có CAD, bản PDF ghi đủ dài×rộng×dày hoặc mẫu thật vẫn đủ cơ sở báo giá.",
        ],
      },
      {
        id: "tolerances-substrates",
        heading: "2. Dung sai thực tế theo vật liệu & 3 nguyên tắc ghép keo bắt buộc",
        paragraphs: [
          "Độ ổn định kích thước phụ thuộc độ nén của nền vật liệu: màng PET Mylar, giấy cách điện Fish Paper và băng keo có nền PET giữ dung sai chặt hơn nhiều so với bọt xốp PU ô hở hoặc EVA/EPDM dày 5–10 mm vốn đàn hồi khi dao ép xuống.",
          "Đánh dấu trực tiếp các lỗ định vị quan trọng trên bản vẽ và lưu ý 3 quy tắc kỹ thuật bắt buộc trong xưởng:",
        ],
        bullets: [
          "Băng keo hệ silicone (PET hổ phách, PET xanh, 3M 8992) bắt buộc ghép màng lót PET fluorosilicone — giấy lót silicone thường sẽ dính chết.",
          "Xốp PU ô hở phải cán băng keo có màng nền (như 3M 9448A hoặc 9495LE), không dùng keo chuyển lớp không nền.",
          "Đệm cao su silicon phải xử lý lớp lót primer chuyên dụng trước khi cán keo acrylic.",
        ],
      },
      {
        id: "sampling-terms",
        heading: "3. Chính sách mẫu miễn phí, bảo mật & điều kiện xuất khẩu",
        paragraphs: [
          "Xưởng Thâm Quyến gửi mẫu cắt bế miễn phí trong 3–5 ngày (Quý khách thanh toán cước chuyển phát DHL/FedEx/UPS hoặc qua PayPal — và được hoàn trừ toàn bộ vào đơn hàng loạt đặt trong 90 ngày).",
          "Mọi file CAD/PDF và mẫu thực tế được bảo mật nghiêm ngặt trong nội bộ xưởng. Đơn hàng tiêu chuẩn giao trong 7 ngày theo EXW/FOB Thâm Quyến hoặc DDP Đông Nam Á kèm C/O Form E, CI, Packing List và TDS/RoHS theo yêu cầu.",
        ],
      },
    ],
    faqs: [
      {
        question: "Gửi định dạng file nào để nhận báo giá và làm mẫu nhanh nhất?",
        answer:
          "File DWG hoặc DXF đường bao kín tỷ lệ 1:1 đơn vị mm cho tốc độ ra khuôn nhanh nhất; bản vẽ PDF đủ kích thước hoặc mẫu thực tế cũng được hỗ trợ đầy đủ.",
      },
      {
        question: "Độ dày xốp tối đa xưởng bế đẹp là bao nhiêu mm?",
        answer:
          "Xốp EVA, PE (IXPE/XPE), EPDM và PU hỗ trợ độ dày đến 10 mm; từ >5 mm xưởng dùng dao bế cao lưỡi vát dài 20°–35° kết hợp đệm đẩy cứng để thành cắt thẳng đứng không lõm.",
      },
      {
        question: "Có hỗ trợ tấm bế có tai kéo không keo hoặc dán keo viền rỗng giữa không?",
        answer:
          "Có. Tai kéo fingerlift không keo, đường rạch lưng giấy lót, gioăng chỉ dán keo phần viền và vật liệu ghép nhiều lớp đều gia công trực tiếp tại xưởng.",
      },
    ],
    ctaHeading: "Gửi bản vẽ CAD hoặc quy cách để nhận mẫu bế miễn phí trong 3–5 ngày",
    ctaSubtitle:
      "Chia sẻ file DWG/DXF/PDF, vật liệu mong muốn và dạng bàn giao (cuộn, tờ hoặc cắt rời) để kỹ sư xử lý ngay.",
  },
};
