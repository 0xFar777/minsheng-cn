import { GUIDES_BATCH2_VI } from "@/content/guides/locales/vi/batch2";
import type { GuideLocaleBundle } from "@/content/guides/locales/en";

export const GUIDES_LOCALE_VI: GuideLocaleBundle = {
  topicLabels: {
    comparison: "So sánh mã keo",
    bonding: "Vật liệu & Dán kết",
    converting: "Gia công bế khuôn",
  },
  guides: {
    "3m-467mp-vs-468mp": {
      seoTitle: "So sánh 3M 467MP và 468MP (2 mil vs 5 mil) | Minsheng",
      seoDescription:
        "So sánh 3M 467MP (0.06 mm) và 468MP (0.13 mm) dòng 200MP: độ bám bề mặt nhám, điện áp đánh thủng, kiểm soát tràn keo khi bế và mẫu thử miễn phí.",
      title: "3M 467MP vs 468MP: Chọn băng keo 200MP 2 mil hay 5 mil?",
      lead: "3M 467MP và 3M 468MP dùng chung hệ keo acrylic 200MP chịu nhiệt 204°C ngắn hạn / 149°C dài hạn, nhưng độ dày 0.06 mm so với 0.13 mm quyết định khả năng bám kim loại nhám, cách điện cao áp và chống tràn keo khi bế.",
      readingMinutes: 4,
      badges: [
        "Keo 200MP",
        "0.06 mm vs 0.13 mm",
        "2,200 V vs 4,500 V",
        "Kim loại & Nhựa HSE",
      ],
      verdictHeading: "Kết luận kỹ thuật trong 30 giây",
      verdictItems: [
        {
          scenario: "Tem nhãn kim loại phẳng & công tắc màng",
          recommendation: "Chọn 3M 467MP (2 mil / 0.06 mm)",
          reason:
            "Không làm dày cụm lắp ráp, tách phế liệu sạch trên khe hẹp, tối ưu chi phí cho inox phẳng, nhôm anod, PC và PET.",
          productId: "3m-467mp",
        },
        {
          scenario: "Kim loại xước, phun cát, đúc áp lực hoặc cách điện cao áp",
          recommendation: "Chọn 3M 468MP (5 mil / 0.13 mm)",
          reason:
            "Lớp keo dày gấp đôi giúp lấp đầy rãnh nhám cho lực bóc 180° trên thép 15.1 N/cm và tăng điện áp đánh thủng từ 2,200 V lên 4,500 V.",
          productId: "3m-468mp",
        },
        {
          scenario: "Khung màn hình lớn, chống giãn hoặc cách điện 7,800 V",
          recommendation: "Nâng cấp lên 3M 9495MP (có lớp nền PET)",
          reason:
            "Lõi PET 0.5 mil khóa kích thước chống kéo giãn, giảm tràn keo khi xếp chồng và đạt 7,800 V (liên tục 121°C).",
          productId: "3m-9495mp",
        },
        {
          scenario: "Vỏ nhựa PP, PE hoặc sơn tĩnh điện bề mặt sần",
          recommendation: "Chuyển sang 3M 9472LE (5 mil 300LSE)",
          reason:
            "Keo 200MP gần như không bám nhựa năng lượng bề mặt thấp. Dùng keo 300LSE 5 mil để đạt 14.9 N/cm trên nhựa PP.",
          productId: "3m-9472le",
        },
      ],
      comparisonTable: {
        caption: "Bảng so sánh thông số 3M 467MP, 468MP và 9495MP",
        source:
          "Tổng hợp từ TDS chính hãng 3M 200MP (lưu mẫu 72h trên thép SUS, ASTM D3330 / D149)",
        columns: [
          "Mã sản phẩm",
          "Cấu trúc & Độ dày",
          "Nhiệt độ (Ngắn / Dài)",
          "Lực bóc SUS 72h",
          "Điện áp đánh thủng",
          "Ứng dụng tối ưu",
        ],
        rows: [
          {
            productId: "3m-467mp",
            cells: [
              "3M 467MP",
              "0.06 mm (2.3 mil) 200MP không lớp nền",
              "204°C / 149°C",
              "90° 10.0 N/cm",
              "2,200 V",
              "Tem kim loại phẳng, công tắc màng, khe hẹp",
            ],
          },
          {
            productId: "3m-468mp",
            cells: [
              "3M 468MP",
              "0.13 mm (5.2 mil) 200MP không lớp nền",
              "204°C / 149°C",
              "180° 15.1 N/cm",
              "4,500 V",
              "Kim loại xước/đúc, mặt mờ, cách điện nguồn",
            ],
          },
          {
            productId: "3m-9495mp",
            cells: [
              "3M 9495MP",
              "0.14 mm (PET 0.5 mil + 200MP)",
              "149°C / 121°C",
              "180° 10.9 N/cm",
              "7,800 V",
              "Viền khung lớn chống tràn keo, cách điện 7.8 kV",
            ],
          },
        ],
      },
      sections: [
        {
          id: "wet-out",
          heading: "1. Độ nhám bề mặt quyết định chọn 2 mil hay 5 mil",
          paragraphs: [
            "Do dùng chung hệ keo 200MP thuần acrylic, khả năng kháng hóa chất và dung môi của 467MP và 468MP là tương đồng; độ bám ướt và lực bóc thực tế phụ thuộc vào độ dày lớp keo (2 mil hay 5 mil) so với độ nhám bề mặt. Màng 0.06 mm (2 mil) chỉ tiếp xúc đủ trên thép cuộn phẳng, PC bóng hoặc kính.",
            "Trên nhôm phun cát, tem kim loại phay xước, vỏ đúc hoặc giấy cách điện Fish Paper có thớ xơ, độ dày 0.13 mm (5 mil) của 3M 468MP giúp keo chảy lấp rãnh nhám, nâng lực bóc 180° lên 15.1 N/cm.",
          ],
          bullets: [
            "Chọn 467MP khi bề mặt phẳng mịn và yêu cầu dung sai độ dày thấp.",
            "Chọn 468MP khi dán kim loại xước, vỏ đúc hoặc mặt phủ mờ.",
          ],
        },
        {
          id: "dielectric",
          heading: "2. Cân bằng giữa cách điện cao áp và giới hạn nhiệt",
          paragraphs: [
            "Khi ghép keo 200MP với giấy Fish Paper hoặc màng Mylar trong bộ nguồn và biến tần, 468MP nâng điện áp đánh thủng từ 2,200 V lên 4,500 V (>1.3×10¹⁵ Ω) mà vẫn giữ mức chịu nhiệt 149°C liên tục / 204°C ngắn hạn.",
            "Nếu cần tới 7,800 V và khung bế lớn không giãn, hãy chọn 3M 9495MP có màng PET; lưu ý giới hạn chịu nhiệt ngắn hạn giảm từ 204°C xuống 149°C (121°C liên tục).",
          ],
        },
        {
          id: "converting",
          heading: "3. Kiểm soát tràn keo khi bế và hạn lưu kho 18 tháng",
          paragraphs: [
            "Keo 5 mil không lớp nền (468MP) mềm hơn dưới dao bế và dễ tràn mép nếu ép lực quá mạnh hoặc xếp chồng ở kho nóng. Xưởng kiểm soát lực bế nhẹ, lót giấy tách khi đóng gói phẳng và tuân thủ FIFO 18 tháng ở 21°C / 50% RH.",
            "Không cán 467MP hay 468MP lên mút xốp PU hở lỗ vì keo sẽ thấm rút vào lỗ xốp; cần dùng băng keo có lớp nền giấy hoặc PET.",
          ],
        },
      ],
      faqs: [
        {
          question: "3M 467MP hoặc 468MP có dán được nhựa PP, PE hay cao su EPDM không?",
          answer:
            "Không. Keo 200MP chỉ tối ưu cho kim loại, kính, PC và ABS (chỉ đạt 1/10 trên nhựa LSE). Với PP, PE hoặc sơn tĩnh điện, hãy chuyển sang dòng 300LSE như 3M 9471LE, 9472LE hoặc 9495LE.",
        },
        {
          question: "Khi nào nên thay 468MP bằng 3M 9495MP có nền PET?",
          answer:
            "Khi chi tiết là khung viền mảnh dễ kéo giãn lúc dán tay, cần giảm thiểu tối đa tràn keo mép khi xếp chồng, hoặc yêu cầu cách điện 7,800 V với nhiệt độ đỉnh ≤149°C.",
        },
      ],
      ctaHeading: "Nhận mẫu đối chiếu 3M 467MP & 468MP miễn phí",
      ctaSubtitle:
        "Gửi bản vẽ CAD và vật liệu nền cần dán — xưởng sẽ gửi mẫu 467MP, 468MP và 9495MP trong 3–5 ngày để bạn kiểm tra lực bóc thực tế.",
    },

    "3m-9495le-vs-tesa-4965": {
      seoTitle: "So sánh 3M 9495LE và tesa 4965 chi tiết | Minsheng",
      seoDescription:
        "So sánh 3M 9495LE (170 μm 300LSE) và tesa 4965 (205 μm lót đỏ): lực bóc PP/PE, kháng dầu EPDM, chịu nhiệt 200°C, Low VOC và chuẩn EN 45545-2.",
      title: "3M 9495LE vs tesa 4965: So sánh hai dòng băng keo PET phổ biến",
      lead: "3M 9495LE (170 μm 300LSE) và tesa 4965 (205 μm lót đỏ) là hai dòng băng keo hai mặt màng PET phổ biến nhất trong gia công bế, dán mút xốp và linh kiện ô tô — nhưng khác biệt rõ rệt về nhựa PP, gioăng EPDM và chứng nhận.",
      readingMinutes: 5,
      badges: [
        "PET 170 μm vs 205 μm",
        "PP 13.7 vs 7.9 N/cm",
        "EPDM & Low VOC",
        "UL 969 & Cách điện",
      ],
      verdictHeading: "Kết luận kỹ thuật trong 30 giây",
      verdictItems: [
        {
          scenario: "Vỏ nhựa PP/PE, sơn tĩnh điện, nam châm NdFeB & cán mút xốp",
          recommendation: "Chọn 3M 9495LE (170 μm 300LSE)",
          reason:
            "Đạt lực bóc PP tới 13.7 N/cm (72h), xuyên qua vết dầu mạ nam châm, cách điện 7,100 V và lớp keo bất đối xứng 2.8/3.4 mil rất hợp cán mút.",
          productId: "3m-9495le",
        },
        {
          scenario: "Gioăng EPDM, nội thất ô tô Low VOC & đường sắt EN 45545-2",
          recommendation: "Chọn tesa 4965 (205 μm lót đỏ)",
          reason:
            "Chịu nhiệt cao hơn (200°C ngắn / 100°C dài), kháng chất hóa dẻo và dầu EPDM tốt hơn, đầy đủ VDA 278 Low VOC, EN 45545-2 và ISO 10993.",
          productId: "tesa-4965",
        },
        {
          scenario: "Nhựa PP tạo nhám sâu hoặc đệm chống va đập nam châm",
          recommendation: "Xem xét 3M 9472LE (5 mil 300LSE không nền)",
          reason:
            "Không có màng PET cứng nên lớp keo 0.132 mm điền đầy vân nhám sâu hiệu quả hơn (14.9 N/cm trên PP).",
          productId: "3m-9472le",
        },
        {
          scenario: "Kim loại/kính liên tục >100°C (tới 121°C) & 7,800 V",
          recommendation: "Chuyển sang 3M 9495MP (200MP PET)",
          reason:
            "Bền nhiệt liên tục (121°C) và chịu điện áp (7,800 V) cao hơn cả hai mã trên khi không dán nhựa LSE.",
          productId: "3m-9495mp",
        },
      ],
      comparisonTable: {
        caption: "Bảng đối chiếu thông số 3M 9495LE và tesa 4965",
        source:
          "Tổng hợp từ TDS 3M 9495LE và tesa 4965 Original Next Gen",
        columns: ["Hạng mục", "3M 9495LE", "tesa 4965", "Ảnh hưởng kỹ thuật"],
        rows: [
          {
            productId: "3m-9495le",
            cells: [
              "Tổng độ dày (không gồm lót)",
              "170 μm (bất đối xứng 2.8 / 3.4 mil)",
              "205 μm (hai mặt đối xứng)",
              "Mặt dày của 9495LE bám mút tốt; 4965 bù khe hở lớn hơn",
            ],
          },
          {
            productId: "tesa-4965",
            cells: [
              "Lớp lót tiêu chuẩn",
              "Giấy kraft 58# (in chữ xanh 300LSE)",
              "Màng MOPP đỏ PV0 (tùy chọn giấy PV1/PV4)",
              "Lót đỏ dai khó rách khi bóc tay; lót giấy hợp bế cuộn siêu nhỏ",
            ],
          },
          {
            cells: [
              "Nhiệt độ (Ngắn / Dài)",
              "149°C / 93°C",
              "200°C / 100°C",
              "tesa 4965 qua lò sấy và khoang xe nóng tốt hơn",
            ],
          },
          {
            cells: [
              "Lực bóc trên nhựa PP",
              "13.7 N/cm (180° 72h)",
              "7.9 N/cm (14 ngày)",
              "Nhựa PP/PE thuần ưu tiên 9495LE",
            ],
          },
          {
            cells: [
              "Kháng dầu EPDM & hóa dẻo",
              "Cần thử lão hóa 70–85°C với EPDM nhiều dầu",
              "Mức Good (lựa chọn phổ biến cho gioăng EPDM)",
              "tesa 4965 kháng di chuyển dầu parafin vượt trội",
            ],
          },
          {
            cells: [
              "Chứng nhận nổi bật",
              "UL 969 · RoHS · Không Halogen · 7,100 V",
              "UL 969 · VDA 278 Low VOC · EN 45545-2 · ISO 10993",
              "4965 đáp ứng audit ô tô, đường sắt & tiếp xúc da",
            ],
          },
        ],
      },
      sections: [
        {
          id: "lse-vs-epdm",
          heading: "1. Nhựa PP/PE thuần so với cao su EPDM tiết dầu",
          paragraphs: [
            "Trên bề mặt nhựa PP và PE chưa xử lý, hệ keo 300LSE của 3M 9495LE đạt lực bóc công bố 13.7 N/cm (180° 72h) — cao hơn rõ rệt so với 7.9 N/cm (14 ngày AFERA) của tesa 4965. Lớp keo bất đối xứng (3.4 mil phía giấy lót) cũng giúp cán mút EVA/IXPE chắc mà không co rút.",
            "Ngược lại, cao su EPDM và PVC dẻo chứa dầu hóa dẻo dễ di chuyển lên bề mặt keo ở 60–85°C. Nhờ độ dày 205 μm và công thức kháng hóa dẻo, tesa 4965 giữ liên kết gioăng EPDM ổn định hơn hẳn trong lão hóa nhiệt.",
          ],
        },
        {
          id: "thermal-compliance",
          heading: "2. Chịu nhiệt 200°C và hồ sơ chứng nhận Tier-1",
          paragraphs: [
            "tesa 4965 chịu nhiệt đỉnh 200°C (liên tục 100°C) và sở hữu chứng nhận VDA 278 Low VOC cho nội thất ô tô, EN 45545-2 cho đường sắt và ISO 10993 tiếp xúc da.",
            "Nếu ứng dụng cần cách điện giữa các lớp trong bộ pin hoặc nguồn xung (laminating giấy Fish Paper / màng Mylar), 3M 9495LE có thông số đánh thủng 7,100 V cùng UL 969 và chuẩn không halogen.",
          ],
        },
        {
          id: "liner-converting",
          heading: "3. Chọn lớp lót cho dán tay hay bế cuộn tốc độ cao",
          paragraphs: [
            "Lớp màng đỏ PV0 của tesa 4965 có độ bền xé cao, khó đứt khi công nhân bóc tay các dải gioăng dài có tai cầm (fingerlift). Tuy nhiên khi bế cuộn chi tiết siêu nhỏ 3–5 mm, chuyển sang lót giấy PV1/PV4 sẽ giữ vị trí ổn định hơn.",
            "3M 9495LE mặc định dùng giấy kraft 58# cứng phẳng, tách phế liệu cực gọn cho miếng dán nam châm và chi tiết bế nhỏ.",
          ],
        },
      ],
      faqs: [
        {
          question: "Có thể dùng 3M 9495LE thay thế trực tiếp cho tesa 4965 trên xốp EPDM không?",
          answer:
            "Cần thử nghiệm lão hóa nhiệt trước. EPDM ít dầu có thể dùng 9495LE, nhưng EPDM nhiều dầu sẽ làm mềm keo ở 70–85°C. Nên chạy thử đối chứng cả hai mã ở 70–85°C × 168 giờ.",
        },
        {
          question: "Nên chọn mã nào để dán nam châm NdFeB mạ kẽm/niken?",
          answer:
            "3M 9495LE là lựa chọn tiêu chuẩn nhờ keo 300LSE bám tốt trên vết dầu mạ nhẹ và màng PET giúp tách phế liệu sạch khi bế viên nam châm nhỏ.",
        },
      ],
      ctaHeading: "Thử nghiệm đối chiếu 3M 9495LE & tesa 4965 trên mẫu thật",
      ctaSubtitle:
        "Gửi mẫu vỏ PP, gioăng EPDM hoặc nam châm của bạn — xưởng sẽ cán thử cả hai mã keo và gửi lại miễn phí để bạn kiểm tra lực bóc.",
    },

    "how-to-bond-silicone-rubber": {
      seoTitle: "Cách dán đệm cao su Silicone bền chắc | Minsheng",
      seoDescription:
        "Vì sao băng keo acrylic thường bong khỏi silicone (20–24 mN/m), vì sao Primer 94 không hiệu quả, và cách xử lý bằng primer chuyên dụng hoặc băng keo AB.",
      title: "Cách dán đệm cao su Silicone không bong: Primer chuyên dụng vs Băng keo AB",
      lead: "Cao su silicone lưu hóa có năng lượng bề mặt cực thấp (20–24 mN/m) và tiết dầu siloxane theo thời gian, khiến mọi băng keo acrylic thông thường (kể cả 3M VHB, 9448A hay 9495LE) đều bong sạch nếu dán trực tiếp.",
      readingMinutes: 5,
      badges: [
        "Bề mặt 20–24 mN/m",
        "Primer Organosilane",
        "Băng keo Silicone AB",
        "-60 đến +200°C",
      ],
      verdictHeading: "Kết luận kỹ thuật trong 30 giây",
      verdictItems: [
        {
          scenario: "Chân đế chống trượt & gioăng sản lượng lớn (≤70–149°C)",
          recommendation: "Primer chuyên dụng cho Silicone + Keo Acrylic đã kiểm chứng",
          reason:
            "Phương án tối ưu chi phí nhất: tẩy dầu -> quét primer organosilane -> cán ép nhiệt 50–60°C với 3M 9448A, 9495LE, tesa 4965 hoặc 468MP, lực bám đủ xé rách cao su silicone.",
          productId: "silicone-pad",
        },
        {
          scenario: "Làm việc liên tục >150°C hoặc cấm dùng primer / Low VOC",
          recommendation: "Băng keo hai mặt Silicone / Acrylic AB không cần primer",
          reason:
            "Mặt dán silicone dùng keo silicone thực thụ (lót màng fluorosilicone), mặt còn lại dùng keo acrylic hoặc silicone, chịu nhiệt tới 150–200°C+.",
          productId: "silicone-pad",
        },
        {
          scenario: "Cần chịu nhiệt liên tục tới 149°C trên silicone đã xử lý primer",
          recommendation: "Primer Silicone + 3M 468MP (hoặc 467MP)",
          reason:
            "Giới hạn nhiệt của cụm đệm phụ thuộc vào lớp keo: kết hợp primer với keo 200MP giúp đạt ngưỡng làm việc liên tục 149°C.",
          productId: "3m-468mp",
        },
        {
          scenario: "Chân đế thiết bị dán lên vỏ nhựa PP/PE",
          recommendation: "Primer Silicone + 3M 9495LE hoặc Crown DS613",
          reason:
            "Đảm bảo bám chắc cả hai phía: phía silicone qua primer và phía vỏ nhựa năng lượng bề mặt thấp.",
          productId: "3m-9495le",
        },
      ],
      comparisonTable: {
        caption: "So sánh hai giải pháp cán keo cho tấm & chân đế Silicone",
        source: "Tổng hợp từ kinh nghiệm cán keo & bế cao su Silicone VMQ tại xưởng",
        columns: [
          "Giải pháp",
          "Xử lý mặt Silicone",
          "Băng keo kết hợp",
          "Trần nhiệt làm việc",
          "Ứng dụng phù hợp",
        ],
        rows: [
          {
            productId: "silicone-pad",
            cells: [
              "Hướng 1A: Primer Silicone + Keo giấy",
              "Lau IPA/heptane + primer organosilane (chờ 3–10 phút)",
              "3M 9448A / Crown DS613",
              "70–120°C (theo keo)",
              "Chân đế điện tử gia dụng, đệm giảm chấn",
            ],
          },
          {
            productId: "3m-9495le",
            cells: [
              "Hướng 1B: Primer Silicone + Keo PET/LSE",
              "Primer organosilane + cán lô nhiệt 50–60°C",
              "3M 9495LE / tesa 4965",
              "93–100°C (theo keo)",
              "Vỏ nhựa PP/PE, gioăng pin & ô tô",
            ],
          },
          {
            productId: "3m-468mp",
            cells: [
              "Hướng 1C: Primer Silicone + Keo 200MP",
              "Primer organosilane + cán lô nhiệt 50–60°C",
              "3M 467MP / 3M 468MP",
              "149°C liên tục / 204°C đỉnh",
              "Thiết bị gia nhiệt, cách điện bộ nguồn",
            ],
          },
          {
            cells: [
              "Hướng 2: Băng keo Silicone AB không primer",
              "Silicone đã sấy hậu lưu hóa sạch (không quét primer)",
              "Keo AB Silicone/Acrylic (lót fluorosilicone)",
              "150–200°C+",
              "Y tế/quang học ít bay hơi, >150°C",
            ],
          },
        ],
      },
      sections: [
        {
          id: "why-primer-94-fails",
          heading: "1. Vì sao keo thường và 3M Primer 94 đều thất bại trên Silicone?",
          paragraphs: [
            "Cao su silicone có năng lượng bề mặt chỉ 20–24 mN/m (thấp hơn nhiều so với nhựa PP ~30 mN/m) và liên tục tiết phân tử siloxane trọng lượng thấp lên bề mặt, hoạt động như lớp chống dính khiến keo acrylic bong tróc sạch.",
            "Sai lầm phổ biến nhất là quét 3M Primer 94 hoặc K520 lên đệm silicone. Các loại primer này chỉ dành cho nhựa polyolefin (PP/PE) và EPDM — chúng không thể liên kết hóa học với mạch siloxane.",
          ],
          bullets: [
            "Luôn sử dụng primer gốc organosilane / nhựa silicone chuyên dụng cho cao su VMQ.",
            "Tấm silicone lưu hóa peroxide cần được sấy hậu lưu hóa 200°C × 2–4 giờ để loại bỏ siloxane dễ bay hơi.",
          ],
        },
        {
          id: "primer-process",
          heading: "2. Hướng 1: Primer chuyên dụng + Cán nhiệt băng keo Acrylic",
          paragraphs: [
            "Đối với chân đế chống trượt và gioăng UL 94 V-0 số lượng lớn, xử lý primer chuyên dụng kết hợp 7 mã keo acrylic đã kiểm chứng (3M 9448A, 9495LE, 9472LE, 467MP, 468MP, tesa 4965, Crown DS613) là phương án phổ biến trong sản xuất.",
            "Dây chuyền thực hiện nghiêm 4 bước: tẩy dầu IPA/heptane -> phủ primer silicone và chờ bay hơi 3–10 phút -> cán ép qua trục nhiệt 50–60°C -> ủ ổn định 24–72 giờ trước khi kiểm tra xé rách cao su.",
          ],
        },
        {
          id: "ab-tape-and-temp",
          heading: "3. Hướng 2: Băng keo Silicone AB & Giới hạn nhiệt của lớp keo",
          paragraphs: [
            "Dù bản thân cao su silicone chịu -60 đến +200°C, nhiệt độ làm việc của miếng dán hoàn thiện bị giới hạn bởi lớp băng keo (ví dụ 9448A 70°C, 9495LE 93°C, 468MP 149°C). Khi vận hành liên tục >150°C hoặc không được dùng primer lỏng, hãy chuyển sang băng keo hai mặt Silicone/Acrylic AB.",
            "Do silicone rất hút bụi tĩnh điện, xưởng luôn dán thêm màng bảo vệ chống tĩnh điện (ESD) ở mặt thẩm mỹ trước khi dập bế.",
          ],
        },
      ],
      faqs: [
        {
          question: "Có thể dán trực tiếp 3M VHB hoặc 3M 9495LE lên đệm silicone không?",
          answer:
            "Không. Ngay cả VHB hay 300LSE (9495LE) cũng sẽ bong trên silicone chưa xử lý. Bắt buộc phải qua bước primer silicone chuyên dụng hoặc dùng băng keo AB có mặt keo silicone.",
        },
        {
          question: "Làm sao kiểm tra nhanh đệm silicone đã đạt độ bám chưa?",
          answer:
            "Chờ 24–72 giờ sau khi cán ép nhiệt rồi kéo bóc thử 90°: mối dán đạt chuẩn sẽ làm rách thân cao su silicone thay vì bong tróc sạch ở mặt tiếp xúc keo.",
        },
      ],
      ctaHeading: "Nhận mẫu đệm Silicone đã xử lý Primer & keo AB miễn phí",
      ctaSubtitle:
        "Cho chúng tôi biết độ cứng Shore A (30°–70°), độ dày, nhiệt độ làm việc và vật liệu vỏ lắp — xưởng sẽ gửi mẫu thực tế để bạn thử lực bóc.",
    },

    "3m-9448a-vs-9080a": {
      seoTitle: "So sánh 3M 9448A và 9080A (0.15 mm) | Minsheng",
      seoDescription:
        "So sánh băng keo giấy 3M 9448A và 9080A: lực giữ 70°C (1,284 vs 10,000+ phút), dán lạnh 4°C, bản đen 9448AB và Crown DS511/DS613.",
      title: "3M 9448A vs 9080A: So sánh băng keo giấy hai mặt 0.15 mm",
      lead: "3M 9448A và 3M 9080A cùng có độ dày giấy không dệt 0.15 mm (150 μm) và chịu nhiệt đỉnh 150°C, nhưng 9080A nâng lực giữ tĩnh ở 70°C lên 10,000+ phút và cho phép dán ở nhiệt độ thấp tới 4°C.",
      readingMinutes: 4,
      badges: [
        "Giấy Tissue 0.15 mm",
        "Trượt 70°C: 1,284 vs 10,000+",
        "Dán lạnh 4°C",
        "Bản trắng / đen 9448AB",
      ],
      verdictHeading: "Kết luận kỹ thuật trong 30 giây",
      verdictItems: [
        {
          scenario: "Tem nhãn, cán mút EVA/PU và lắp ráp ở nhiệt độ phòng",
          recommendation: "Chọn 3M 9448A (hoặc bản đen 9448AB)",
          reason:
            "Cân bằng tốt nhất giữa lực bóc SUS 14.0 N/cm và chi phí; có sẵn bản đen 9448AB cản sáng cho viền màn hình.",
          productId: "3m-9448a",
        },
        {
          scenario: "Khoang máy nóng 70–80°C, treo dọc hoặc xưởng lạnh 4°C",
          recommendation: "Nâng cấp lên 3M 9080A",
          reason:
            "Đạt 10,000+ phút giữ tĩnh ở 70°C (so với 1,284 phút của 9448A), chịu liên tục 80°C và bám tốt ngay ở 4°C.",
          productId: "3m-9080a",
        },
        {
          scenario: "Giới hạn khe hở 0.12 mm cần bám nhanh trên PP",
          recommendation: "Giảm xuống 3M 55236 (120 μm)",
          reason:
            "Mỏng hơn 20% nhưng vẫn đạt 10.0 N/cm (100 N/100mm) trên nhựa PP sau 30 phút và giữ tĩnh 10,000 phút ở nhiệt độ phòng.",
          productId: "3m-55236",
        },
        {
          scenario: "Cán mút số lượng lớn tối ưu giá hoặc chịu 120°C",
          recommendation: "Cân nhắc Crown DS511 (80°C) hoặc DS613 (120°C)",
          reason:
            "Giải pháp kinh tế cho đơn hàng không bắt buộc UL: DS511 (0.12 mm) cho mút mỏng và DS613 (0.16 mm) cho LSE 120°C.",
          productId: "crown-ds613",
        },
      ],
      comparisonTable: {
        caption: "So sánh 3M 9448A, 9080A, 55236 và Crown DS613",
        source: "Tổng hợp từ TDS 3M & Crown (ASTM D3330 / D3654)",
        columns: [
          "Mã keo",
          "Độ dày & Nền",
          "Nhiệt độ (Ngắn / Dài)",
          "Giữ tĩnh 70°C",
          "Nhiệt độ dán tối thiểu",
          "Ưu điểm chính",
        ],
        rows: [
          {
            productId: "3m-9448a",
            cells: [
              "3M 9448A / 9448AB",
              "0.15 mm giấy trắng (hoặc đen AB)",
              "150°C / 70°C",
              "1,284 phút",
              "≥10°C",
              "Mã phổ thông tối ưu giá; có bản đen 9448AB cản sáng",
            ],
          },
          {
            productId: "3m-9080a",
            cells: [
              "3M 9080A",
              "0.15 mm giấy bán trong",
              "150°C / 80°C",
              "10,000+ phút",
              "4°C",
              "Chống trượt 70°C, dán lạnh 4°C, bám LSE khá hơn",
            ],
          },
          {
            productId: "3m-55236",
            cells: [
              "3M 55236",
              "0.12 mm giấy mỏng",
              "150°C / 70°C",
              "RT 10,000 phút",
              "≥10°C",
              "Mỏng hơn 20%, lực bóc PP 30 phút 10.0 N/cm (100 N/100mm)",
            ],
          },
          {
            productId: "crown-ds613",
            cells: [
              "Crown DS613",
              "0.16 mm giấy chịu nhiệt",
              "120°C (liên tục)",
              "—",
              "≥10°C",
              "Giải pháp kinh tế 120°C cho mút xốp & nhựa LSE",
            ],
          },
        ],
      },
      sections: [
        {
          id: "shear-gap",
          heading: "1. Vì sao 9448A trượt ở 70°C còn 9080A giữ trên 10,000 phút?",
          paragraphs: [
            "Cả 9448A và 9080A đều ghi chịu nhiệt ngắn hạn 150°C, nhưng khi thử trượt tĩnh liên tục ở 70°C, 9448A chỉ đạt 1,284 phút — dễ bị xê dịch dần khi dán trong bộ nguồn nóng hoặc nẹp đứng.",
            "9080A giữ nguyên độ dày bế khuôn 0.15 mm nhưng nâng mức chịu nhiệt liên tục lên 80°C và lực giữ tĩnh 70°C lên 10,000+ phút, thay thế trực tiếp mà không phải sửa bản vẽ.",
          ],
        },
        {
          id: "cold-and-lse",
          heading: "2. Dán lạnh 4°C, bản đen 9448AB và ranh giới nhựa LSE",
          paragraphs: [
            "Đa số băng keo acrylic yêu cầu môi trường dán ≥10°C; vào mùa đông hoặc trên thiết bị làm lạnh, độ bám ban đầu giảm mạnh. 9080A dán ổn định xuống tới 4°C và bám nhanh hơn trên mút PE xử lý corona.",
            "Ngược lại, nếu cụm màn hình cần che mép keo trắng ở nhiệt độ phòng, 9448A có sẵn phiên bản nền đen 3M 9448AB.",
          ],
          bullets: [
            "Luôn kiểm tra đúng mã 9080A (0.15 mm, 150°C, hạn dùng 24 tháng) — không dùng nhầm mã 9080HL (0.160 mm, 120°C, hạn 12 tháng).",
            "Với vỏ PP/PE chưa xử lý hoặc gioăng EPDM có dầu, hãy bỏ qua băng keo giấy và chọn 3M 9495LE hoặc tesa 4965.",
          ],
        },
        {
          id: "cost-optimization",
          heading: "3. Tối ưu độ dày & chi phí: 3M 55236 vs Crown DS511 / DS613",
          paragraphs: [
            "Khi cần tiết kiệm độ dày xuống 0.12 mm, hãy chọn 3M 55236. Với dự án sản lượng lớn không yêu cầu bắt buộc thương hiệu 3M, Crown DS511 (0.12 mm / 80°C) và DS613 (0.16 mm / 120°C) cho tốc độ bế cuộn ổn định với chi phí thấp hơn.",
          ],
        },
      ],
      faqs: [
        {
          question: "3M 9080A và 3M 9080HL có thay thế trực tiếp cho nhau được không?",
          answer:
            "Không. 9080A dày 0.15 mm, chịu ngắn hạn 150°C và hạn dùng 24 tháng; 9080HL dày 0.160 mm, chỉ chịu 120°C và hạn dùng 12 tháng.",
        },
        {
          question: "9448A hoặc 9080A có dán bền trên PP/PE hay cao su EPDM không?",
          answer:
            "Không khuyến nghị. Nền giấy không chặn được dầu EPDM và dễ bong trên PP/PE khi lão hóa nhiệt — hãy chuyển sang 3M 9495LE hoặc tesa 4965.",
        },
      ],
      ctaHeading: "Nhận mẫu đối chiếu 9448A, 9080A & Crown DS613 miễn phí",
      ctaSubtitle:
        "Cho chúng tôi biết nhiệt độ làm việc và vật liệu cần dán — xưởng gửi mẫu thực tế trong 3–5 ngày để bạn kiểm tra độ giữ dính.",
    },

    "3m-vhb-selection-guide": {
      seoTitle: "Hướng dẫn chọn 3M VHB 4 hệ màu | Minsheng",
      seoDescription:
        "Phân biệt 4 hệ màu 3M VHB: Trong 4905/4910, Trắng 4920–4950, Xám 4926–4956 (chống dẻo PVC) và Đen 5915–5962 (sơn tĩnh điện).",
      title: "Cách chọn băng keo 3M VHB: Trong, Trắng, Xám và Đen (0.4–1.6 mm)",
      lead: "Chọn 3M VHB không chỉ là chọn màu sắc — mỗi hệ màu dùng mật độ lõi bọt và công thức keo khác nhau cho kính trong suốt, kim loại phẳng, PVC dẻo hoặc bề mặt sơn tĩnh điện.",
      readingMinutes: 5,
      badges: [
        "Độ dày 0.4–1.6 mm",
        "Trong / Trắng / Xám / Đen",
        "PVC dẻo vs Sơn tĩnh điện",
        "UL 746C & EN 45545",
      ],
      verdictHeading: "Kết luận chọn màu VHB trong 30 giây",
      verdictItems: [
        {
          scenario: "Kính, mica PMMA trong suốt & thanh dẫn sáng",
          recommendation: "Chọn VHB Trong (4905 / 4910 · 0.5–1.0 mm)",
          reason:
            "Acrylic đặc trong suốt 960 kg/m³ không lộ viền trắng, bền UV ngoài trời và đạt UL 746C.",
          productId: "3m-vhb-clear",
        },
        {
          scenario: "Kim loại phẳng, kính, quang học & ít bay hơi NASA",
          recommendation: "Chọn VHB Trắng (4920 / 4930 / 4950 · 0.4–1.1 mm)",
          reason:
            "Lõi cứng 800 kg/m³ cho lực bóc tới 44 N/cm, kéo đứt 1,100 kPa, chống ẩm 14 g/m²·24h và %VCM 0.01%.",
          productId: "3m-vhb-white",
        },
        {
          scenario: "Gioăng/nẹp PVC dẻo & nội thất đường sắt",
          recommendation: "Bắt buộc chọn VHB Xám (4926 / 4936 / 4941 / 4956)",
          reason:
            "Hệ duy nhất trong 4 dòng kháng chất hóa dẻo PVC dẻo (0.4–1.6 mm), đạt GREENGUARD Gold và EN 45545.",
          productId: "3m-vhb-gray",
        },
        {
          scenario: "Kim loại sơn tĩnh điện, nhựa ABS/PC/nylon & khe đen",
          recommendation: "Chọn VHB Đen (5915 / 5925 / 5952 / 5962)",
          reason:
            "Lõi cực dẻo 590 kg/m³ bám trực tiếp sơn tĩnh điện nhám và nhựa MSE/LSE không cần primer.",
          productId: "3m-vhb-black",
        },
      ],
      comparisonTable: {
        caption: "So sánh kỹ thuật 4 hệ màu băng keo 3M VHB",
        source: "Tổng hợp từ TDS chính hãng 3M VHB (72h, ASTM D3330 / D897)",
        columns: [
          "Dòng & Mã sản phẩm",
          "Độ dày (mm)",
          "Lõi & Tỷ trọng",
          "Nhiệt dán tối thiểu",
          "Đặc tính & Giới hạn đỏ",
        ],
        rows: [
          {
            productId: "3m-vhb-clear",
            cells: [
              "VHB Trong (4905 / 4910)",
              "0.5 / 1.0",
              "Acrylic đặc trong · 960 kg/m³",
              "≥10°C",
              "Trong suốt quang học, kéo 690 kPa, UL 746C",
            ],
          },
          {
            productId: "3m-vhb-white",
            cells: [
              "VHB Trắng (4920 / 4930 / 4950)",
              "0.4 / 0.6 / 1.1",
              "Xốp trắng cứng · 800 kg/m³",
              "≥10°C",
              "Lực bóc tới 44 N/cm, NASA ít thoát khí; không dùng sơn tĩnh điện/PVC dẻo",
            ],
          },
          {
            productId: "3m-vhb-gray",
            cells: [
              "VHB Xám (4926 / 4936 / 4941 / 4956)",
              "0.4 / 0.6 / 1.1 / 1.6",
              "Xốp xám mềm · 720 kg/m³",
              "≥15°C",
              "DUY NHẤT kháng chất hóa dẻo PVC dẻo; EN 45545 & GREENGUARD Gold",
            ],
          },
          {
            productId: "3m-vhb-black",
            cells: [
              "VHB Đen (5915 / 5925 / 5952 / 5962)",
              "0.4 / 0.6 / 1.1 / 1.6",
              "Xốp đen siêu bám · 590 kg/m³ (5915: 690 kg/m³)",
              "≥10°C",
              "Chuyên sơn tĩnh điện đã sấy & ABS/PC; không dùng PVC dẻo hay trước lò 200°C",
            ],
          },
        ],
      },
      sections: [
        {
          id: "substrate-matching",
          heading: "1. Chọn đúng hóa chất trước màu sắc: PVC dẻo & Sơn tĩnh điện",
          paragraphs: [
            "Hai lỗi phổ biến nhất khi chọn VHB theo màu: thứ nhất, PVC dẻo tiết chất hóa dẻo làm chảy keo trắng 4950 và đen 5952 — chỉ hệ Xám 4926–4956 mới kháng được PVC dẻo. Thứ hai, hệ Trắng cứng 4950 bám kém trên sơn tĩnh điện nhám, trong khi hệ Đen 5952 điền đầy bề mặt sơn mà không cần quét primer.",
            "Lưu ý thêm: 5915–5962 dùng để dán lên bề mặt sơn tĩnh điện ĐÃ SẤY CHÍN (chịu đỉnh 149°C), không dán trước khi cho vào lò sấy sơn 200°C.",
          ],
        },
        {
          id: "thickness-and-process",
          heading: "2. Chọn độ dày (0.4–1.6 mm) & Quy tắc ép lăn 3M VHB",
          paragraphs: [
            "VHB hấp thụ giãn nở nhiệt theo phương trượt tối đa bằng 3× độ dày băng keo: chọn 0.4–0.6 mm cho viền mỏng, 1.0–1.1 mm cho giá đỡ tiêu chuẩn và 1.6 mm cho khe hở lớn hoặc mối hàn gồ ghề.",
            "Luôn tuân thủ 3 bước: lau sạch bằng cồn IPA/nước 50:50, ép lăn ≥15 psi (100 kPa) ngay sau khi đặt và đảm bảo nhiệt độ xưởng ≥10°C (≥15°C với hệ Xám). Lực bám đạt ~50% sau 20 phút, ~74% sau 1h, ~90% sau 24h và 100% sau 72h.",
          ],
        },
        {
          id: "vhb-vs-pe-nanogel",
          heading: "3. Khi nào không cần VHB (So với 3M 1600T & Nano-Gel)",
          paragraphs: [
            "Với móc treo nhẹ trong nhà ≤70°C, băng keo xốp PE 3M 1600T tiết kiệm chi phí hơn nhiều. Ngược lại, không dùng băng keo gel nano ngoài trời nơi nắng nóng làm chảy xệ — hãy chọn VHB Trong 4905/4910.",
          ],
          bullets: [
            "Khi bế khuôn chi tiết nhỏ với VHB Đen, nên chọn bản lót giấy kraft trắng P-grade (5915P–5962P) để tách phế liệu sạch.",
            "Thiết kế tải tĩnh tham khảo: ~57 cm² cho mỗi kg; hạn lưu kho 3M VHB là 24 tháng.",
          ],
        },
      ],
      faqs: [
        {
          question: "VHB Đen 5952 có thay thế được VHB Xám 4941 trên gioăng PVC dẻo màu đen không?",
          answer:
            "Không. Dù gioăng màu đen, nếu là PVC dẻo có chất hóa dẻo thì bắt buộc phải dùng hệ Xám 4926/4936/4941/4956.",
        },
        {
          question: "Sau khi dán VHB bao lâu có thể chuyển công đoạn?",
          answer:
            "Ở nhiệt độ phòng đạt ~50% lực sau 20 phút và ~74% sau 1 giờ. Sấy 1 giờ ở ≥66°C giúp đạt ~100% lực ngay lập tức.",
        },
      ],
      ctaHeading: "Nhận bộ mẫu cắt bế 4 hệ màu 3M VHB miễn phí",
      ctaSubtitle:
        "Gửi thông số vật liệu hai mặt, khe hở (0.4–1.6 mm) và bản vẽ CAD — xưởng gia công bế đủ 4 dòng VHB lót giấy hoặc màng PE đỏ trong 3–5 ngày.",
    },

    "eva-vs-pe-vs-pu-vs-epdm-foam": {
      seoTitle: "So sánh xốp EVA, PE, PU và EPDM bế khuôn | Minsheng",
      seoDescription:
        "Phân biệt xốp EVA, PE (IXPE/XPE), bọt biển PU và EPDM về chịu nhiệt, chống nước IP67, lọc bụi, kháng UV và quy tắc cán băng keo.",
      title: "EVA vs PE vs PU vs EPDM: Hướng dẫn chọn vật liệu mút xốp bế khuôn",
      lead: "Chọn nhầm loại xốp gây co ngót ở 80°C, lọt nước IP67, mủn bọt biển PU hoặc bong keo trên EPDM. So sánh chi tiết EVA, PE (IXPE/XPE), PU và EPDM cùng các quy tắc cán băng keo hai mặt.",
      readingMinutes: 5,
      badges: [
        "EVA / IXPE / PU / EPDM",
        "Không keo hoặc cán keo",
        "IP67 / Tiêu âm / Ngoài trời",
        "Quy tắc cán keo",
      ],
      verdictHeading: "Kết luận chọn mút xốp trong 30 giây",
      verdictItems: [
        {
          scenario: "Đệm chống sốc trong nhà, chân đế thiết bị & vách pin",
          recommendation: "Chọn Xốp EVA (38°–70° Shore C)",
          reason:
            "Ô kín, đa dạng độ cứng (đàn hồi cao nén dư <10%), tùy chọn chống cháy V-0 và ESD vĩnh viễn; hợp keo 9448A hoặc 9495LE.",
          productId: "eva-foam",
        },
        {
          scenario: "Gioăng chống nước siêu mỏng 0.15–0.5 mm IP67/IP68",
          recommendation: "Chọn Xốp PE (IXPE / XPE)",
          reason:
            "IXPE lạng mỏng tới 0.15 mm hút nước <0.002 g/cm²; bắt buộc dùng keo LSE (3M 9495LE) hoặc xử lý corona.",
          productId: "pe-foam",
        },
        {
          scenario: "Lọc bụi quạt gió, tiêu âm loa & đệm nén siêu mềm",
          recommendation: "Chọn Xốp PU ô hở (10–80 PPI)",
          reason:
            "Độ rỗng 97% thoáng khí; bắt buộc dùng keo có nền (DIC 8800CH / 3M 9495LE), không dùng keo không nền.",
          productId: "pu-foam",
        },
        {
          scenario: "Gioăng tủ điện ngoài trời >10 năm UV & -40 đến +120°C",
          recommendation: "Chọn Xốp cao su EPDM (ASTM D1056 2A1–2A5)",
          reason:
            "Chịu nắng, ozone và 120°C vượt xa EVA; dùng keo nền PET kháng dầu tesa 4965 để không bị dầu cao su làm bong.",
          productId: "epdm-foam",
        },
      ],
      comparisonTable: {
        caption: "Bảng đối chiếu xốp EVA, PE (IXPE/XPE), PU và EPDM",
        source: "Tổng hợp từ kinh nghiệm gia công bế khuôn & cán keo mút xốp tại xưởng",
        columns: [
          "Loại xốp",
          "Cấu trúc & Độ dày",
          "Nhiệt liên tục",
          "Thế mạnh chính",
          "Ranh giới đỏ khi cán keo",
        ],
        rows: [
          {
            productId: "eva-foam",
            cells: [
              "Xốp EVA",
              "Ô kín · 0.5–10 mm",
              "-40 đến +70°C (đỉnh 80°C)",
              "Chống sốc, cứng 38°–70°, tối ưu chi phí",
              "Cán mặt đã lạng; tránh EVA chống tĩnh điện hồng di cư",
            ],
          },
          {
            productId: "pe-foam",
            cells: [
              "Xốp PE (IXPE / XPE)",
              "Ô kín siêu mịn · 0.15–10 mm",
              "-40 đến +80/100°C",
              "Gioăng IP67/IP68 từ 0.15 mm & cách nhiệt HVAC",
              "Năng lượng ~31 mN/m: dùng 300LSE/4965 + lực căng thấp",
            ],
          },
          {
            productId: "pu-foam",
            cells: [
              "Mút PU (không phải PORON)",
              "Ô hở · 1–10 mm (10–80 PPI)",
              "-40 đến +90/100°C (trong nhà)",
              "Lọc bụi 10–80 PPI, tiêu âm loa, rất êm",
              "CHỈ dùng keo có nền (DIC 8800CH / 3M 9495LE); CẤM 467MP/9471LE",
            ],
          },
          {
            productId: "epdm-foam",
            cells: [
              "Xốp cao su EPDM",
              "Ô kín/bán kín · 1–10 mm",
              "-40 đến +120°C",
              ">10 năm ngoài trời UV/ozone, tủ IP65–67",
              "Dùng màng PET cản dầu tesa 4965; CẤM dầu khoáng/nhiên liệu",
            ],
          },
        ],
      },
      sections: [
        {
          id: "temperature-water-airflow",
          heading: "1. Bốn vai trò riêng: Giảm chấn, Siêu mỏng chống nước, Thoáng khí, Ngoài trời",
          paragraphs: [
            "EVA đa dụng trong nhà nhưng mềm co rút trên 80°C và khó lạng dưới 0.5 mm. Khi cần gioăng IP67/IP68 siêu mỏng 0.15–0.5 mm cho điện thoại hoặc cảm biến, IXPE là lựa chọn chuẩn.",
            "Xốp PU ô hở dùng để lọc bụi (10–80 PPI) và tiêu âm micro/loa, không dùng chống nước; môi trường ẩm cần chọn PU polyether chống thủy phân. Ngoài trời nắng nóng tới 120°C bắt buộc dùng xốp cao su EPDM.",
          ],
        },
        {
          id: "adhesive-red-lines",
          heading: "2. Bốn ranh giới đỏ khi cán băng keo lên mút xốp",
          paragraphs: [
            "PU ô hở sẽ hút mất keo không lớp nền (467MP/9471LE) — luôn dùng băng keo có nền như DIC 8800CH hoặc 3M 9495LE và cán ép nhẹ 10–15%.",
            "PE (~31 mN/m) cần keo 300LSE (9495LE) và xả lực căng siêu thấp + nghỉ 24h trước khi dập để lỗ tròn không bị méo bầu dục. EPDM tiết dầu parafin ở 60–85°C làm mềm keo giấy — bắt buộc dùng màng PET tesa 4965.",
          ],
          bullets: [
            "Không dán băng keo lên EVA chống tĩnh điện màu hồng dạng phụ gia di cư vì chất hoạt động bề mặt sẽ phá hỏng lớp keo sau vài tuần.",
            "Để EVA sau lạng nghỉ 12–24h và IXPE/EPDM sau cán keo nghỉ 24h trước khi dập khuôn.",
          ],
        },
        {
          id: "thick-cutting",
          heading: "3. Cắt thẳng vách xốp dày & dạng không keo / keo viền",
          paragraphs: [
            "Chi tiết dày >5–8 mm dễ bị lõm cạnh nếu dập dao thường; xưởng dùng dao bế cao với lưỡi vát dài 20°–35° tới 10 mm để giữ thẳng thành cắt, hỗ trợ không keo, một/hai mặt keo hoặc chỉ dán keo viền để giữ thoáng vùng lọc.",
          ],
        },
      ],
      faqs: [
        {
          question: "Gioăng EPDM có dùng để làm kín dầu máy, dầu diesel hoặc mỡ bôi trơn không?",
          answer:
            "Không. EPDM kháng nước và hơi nước tốt nhưng trương nở nhanh trong dầu khoáng và nhiên liệu. Hãy dùng silicone, NBR hoặc FKM.",
        },
        {
          question: "Vì sao bọt biển PU bị chảy dính và vụn bột sau 2 năm?",
          answer:
            "Đó là hiện tượng thủy phân este do dùng PU polyester ở môi trường ẩm. Cần đổi sang PU polyether chống thủy phân hoặc dùng xốp ô kín EVA/EPDM.",
        },
      ],
      ctaHeading: "Nhận bộ mẫu 4 loại xốp EVA, IXPE, PU & EPDM miễn phí",
      ctaSubtitle:
        "Cho biết nhiệt độ, độ dày và yêu cầu làm kín — xưởng gửi kèm mẫu trần và mẫu đã cán keo 3M/tesa/DIC phù hợp.",
    },
    ...GUIDES_BATCH2_VI,
  },
};
