import type { ProductDetail } from "@/types/product";

export const THIN_TAPES_OTHERS_DETAILS_VI: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #12 tesa 4965
  // -------------------------------------------------------------------------
  "tesa-4965": {
    officialName:
      "tesa® 4965 Original Next Gen (nâng cấp thay thế 4965 Original, thông số giữ nguyên, giảm 40% dấu chân carbon)",
    title: "Băng keo hai mặt màng PET trong lớp lót đỏ cường độ cao tesa 4965",
    lead: "Dòng băng keo màng đỏ đầu bảng của tesa dày 205 μm, chịu nhiệt ngắn hạn 200°C / dài hạn 100°C, hội tụ đầy đủ UL 969, VDA 278 VOC thấp, chống cháy đường sắt EN 45545-2 và tiếp xúc da ISO 10993 — chuẩn mực dán gioăng EPDM, linh kiện ABS ô tô và cụm pin.",
    badges: [
      "Màng PET lớp lót đỏ 205 μm",
      "Ngắn hạn 200°C / Dài hạn 100°C",
      "VOC thấp / EN 45545-2",
      "Chủ lực cho EPDM",
    ],
    quickSpecs: [
      {
        label: "Tổng độ dày (không gồm lớp lót)",
        value: "205 μm (0.205 mm / 8.1 mils)",
        sub: "Màng PET trong 90% PCR tái chế + acrylic tăng dính",
      },
      {
        label: "Lớp lót đặc trưng",
        value: "Màng MOPP màu đỏ PV0 (80 μm)",
        sub: "Tùy chọn giấy glassine nâu PV1/PV2, giấy tráng phủ trắng PV4",
      },
      {
        label: "Dải chịu nhiệt",
        value: "Ngắn hạn 200°C / Dài hạn 100°C / Tối thiểu -40°C",
      },
      {
        label: "Lực bóc tách 14 ngày (N/cm)",
        value: "PC 14.0 / PVC 13.0 / SUS 11.8",
        sub: "PP 7.9 / PE 6.9 / PET 9.5 N/cm",
      },
      {
        label: "Chịu thời tiết & chất hóa dẻo",
        value: "Kháng ẩm Very Good · Kháng chất hóa dẻo/UV/hóa chất Good",
        sub: "Độ bền trượt tĩnh 23°C & 40°C đều Very Good",
      },
      {
        label: "Hệ thống chứng nhận",
        value:
          "UL 969 (MH 18055) · VDA 278 VOC thấp · EN 45545-2 đường sắt · ISO 10993 tiếp xúc da",
      },
    ],
    highlightsHeading:
      "Vì sao gioăng EPDM, dự án VOC thấp trên ô tô và đường sắt chỉ định tesa 4965",
    highlights: [
      {
        title: "Bộ chứng nhận hàng đầu ngành, vượt qua tiêu chuẩn ô tô/đường sắt/y tế",
        body: "Sở hữu đồng thời UL 969, VDA 278 VOC thấp, chống cháy đường sắt EN 45545-2 (2R1+HL3), tiếp xúc da ISO 10993 và chứng nhận Airbus, thuận lợi khi đánh giá nhà máy khách hàng lớn.",
      },
      {
        title: "Lớp màng PET chắn dầu dày 205 μm + keo tăng dính, chủ lực cán EPDM",
        body: "Tài liệu xếp dán tự dính gioăng cao su/EPDM là ứng dụng cốt lõi; kháng chất hóa dẻo mức Good cùng chịu nhiệt dài hạn 100°C giảm rõ rệt nguy cơ bong do tiết dầu.",
      },
      {
        title: "Dính ngay độ bám ban đầu cao, chịu quy trình ngắn hạn tới 200°C",
        body: "Đạt lực bóc tách ban đầu cao trên PC, PVC, ABS, PP, PE và kim loại; màng đỏ PV0 dễ bóc bằng tay, còn bế khuôn tròn tốc độ cao có thể chuyển sang bản lớp lót giấy PV1 / PV4.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu tesa 4965",
    pitfalls: [
      {
        tag: "4965 vs 3M 9495LE",
        question: "Giữa tesa 4965 và 3M 9495LE nên chọn mã nào?",
        answer:
          "4965 dày hơn (205 vs 170 μm), chịu nhiệt ngắn hạn cao hơn (200 vs 149°C), có sẵn VDA 278 VOC thấp, chống cháy đường sắt và kháng chất hóa dẻo mức Good — ưu thế cho EPDM, ô tô và đường sắt; 3M 9495LE vượt trội về lực bóc tách trên PP (13.7 N/cm) và điện áp đánh thủng 7.1 kV.",
        keyPoint:
          "EPDM/VOC thấp/đường sắt chọn tesa 4965; bám PP cực mạnh & chịu áp 7.1 kV chọn 3M 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "So sánh 3M 9495LE",
      },
      {
        tag: "Chọn lớp lót chống dính",
        question: "Bế khuôn tròn tốc độ cao có bắt buộc dùng màng đỏ PV0 không?",
        answer:
          "Màng đỏ PV0 (MOPP 80 μm) rất dễ nhận diện và khó rách khi công nhân bóc tay; nếu gặp chi tiết định hình siêu nhỏ bế khuôn tròn tốc độ cao sợ màng bật lệch vị trí, có thể đặt bản lớp lót giấy glassine PV1/PV2 hoặc giấy tráng phủ trắng PV4.",
        keyPoint:
          "Bóc tay trên chuyền chọn màng đỏ PV0; bế tròn chính xác tốc độ cao chọn lớp lót giấy PV1 / PV4",
      },
    ],
    dieCutForms: [
      "Cán keo cuộn cho gioăng kín EPDM",
      "Cắt bế khuôn chi tiết nội thất ô tô / pin",
      "Tai kéo dễ bóc màng đỏ",
      "Bế đứt nửa bỏ phế trên tờ / cuộn",
    ],
  },

  // -------------------------------------------------------------------------
  // #13 tesa 4972
  // -------------------------------------------------------------------------
  "tesa-4972": {
    officialName: "tesa® 4972 — 48 µm double-sided transparent PET film tape",
    title:
      "Băng keo hai mặt màng PET trong suốt siêu mỏng 48 μm tesa 4972",
    lead: "Băng keo hai mặt màng PET trong suốt siêu mỏng chỉ 48 μm (0.048 mm) phủ keo acrylic tăng dính — đạt lực bóc cao (thép 9.6 / PVC 9.4 N/cm), chịu nhiệt 200°C ngắn hạn / 100°C dài hạn và chứng nhận UL 969 (MH18055) cho phim phản quang LCD, tem nhãn kim loại/nhựa và linh kiện điện tử khe hở hẹp.",
    badges: [
      "Màng PET siêu mỏng 48 μm",
      "200°C Ngắn hạn / 100°C Dài hạn",
      "Thép 9.6 / PVC 9.4 N/cm",
      "UL 969 (MH18055)",
    ],
    quickSpecs: [
      {
        label: "Cấu trúc & độ dày",
        value: "48 μm (0.048 mm / 1.9 mils) màng PET trong suốt",
        sub: "Keo acrylic tăng dính trên lớp nền polyester mỏng",
      },
      {
        label: "Lớp lót chống dính",
        value: "Glassine nâu PV20 (71 μm) / Giấy phủ PE trắng PV43 (122 μm)",
        sub: "Có thêm tùy chọn PV0 glassine nâu, MOPP đỏ PV6 (80 μm) & PET trong PV52 (75 μm)",
      },
      {
        label: "Chịu nhiệt & trượt tĩnh",
        value: "Ngắn hạn 200°C / Dài hạn 100°C",
        sub: "Độ bền trượt tĩnh ở 23°C & 40°C đều đạt mức Good",
      },
      {
        label: "Lực bóc tách 14 ngày (N/cm)",
        value: "Thép 9.6 / PVC 9.4 / PC 8.6",
        sub: "Al 7.7 / PS 7.1 / PET 7.0 / ABS 6.5 / PP 4.8 / PE 3.5 N/cm",
      },
      {
        label: "Cơ tính & kháng môi trường",
        value: "Độ bền kéo 20 N/cm · Độ giãn 50% · Tack & Kháng ẩm Very Good",
        sub: "Kháng UV, hóa chất & chất hóa dẻo đều đạt mức Good",
      },
      {
        label: "Chứng nhận tiêu chuẩn",
        value: "UL 969 Marking & Labeling System (File MH18055)",
      },
    ],
    highlightsHeading:
      "Vì sao phim phản quang LCD, tem nhãn và thiết bị siêu mỏng chọn tesa 4972",
    highlights: [
      {
        title: "Độ dày chỉ 48 μm nhưng lực dính cao (thép 9.6 / PC 8.6 N/cm)",
        body: "Với tổng dày 0.048 mm và độ dính tức thì mức Very Good, tesa 4972 cố định phim quang học LCD và khung vỏ mỏng phẳng khít mà không làm cộm khe lắp ráp.",
      },
      {
        title: "Chịu nhiệt 200°C/100°C, kháng ẩm Very Good & bế khuôn PET sắc nét",
        body: "Lớp nền PET bền kéo 20 N/cm giúp bế cuộn tròn/phẳng và lột bỏ phế liệu cực gọn, chống ẩm và lão hóa ổn định lâu dài.",
      },
      {
        title: "Đạt chuẩn UL 969 (MH18055) với đa dạng liner cho gia công tự động",
        body: "Đáp ứng tiêu chuẩn nhãn/tem xuất khẩu UL 969 (MH18055), hỗ trợ nhiều tùy chọn liner từ giấy glassine, giấy phủ PE đến màng MOPP đỏ và PET.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu tesa 4972",
    pitfalls: [
      {
        tag: "Giới hạn độ dày siêu mỏng 48 μm",
        question:
          "Có dùng tesa 4972 dán xốp PU lỗ hở, EVA thô hoặc gioăng EPDM được không?",
        answer:
          "Không. Ở tổng độ dày 48 μm (gồm cả lõi PET), lớp keo mỗi mặt quá mỏng để thấm ướt lỗ xốp thô hoặc chịu lực hồi của EPDM. Hãy chuyển sang dòng chị em dày 205 μm là tesa 4965 hoặc 3M 9495LE.",
        keyPoint: "Xốp, EPDM & bề mặt nhám → Đổi sang tesa 4965 hoặc 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "Xem tesa 4965",
      },
      {
        tag: "Giới hạn hàn reflow 260°C & nhựa LSE",
        question:
          "tesa 4972 có chịu được lò hàn reflow 260°C hoặc dán vỏ nhựa PP/PE chịu lực nặng không?",
        answer:
          "Không. 4972 chỉ chịu ngắn hạn tối đa 200°C (dài hạn 100°C), chưa đủ cho reflow 260°C; lực lột 14 ngày trên PP/PE ở mức vừa (4.8 / 3.5 N/cm). Dán FPC qua lò 260°C hãy chọn tesa 8853; dán vỏ PP/PE chịu tải hãy chọn 3M 9495LE.",
        keyPoint: "Reflow 260°C → tesa 8853 · Vỏ PP/PE → 3M 9495LE",
        relatedProductId: "tesa-8853",
        relatedProductLabel: "Xem tesa 8853",
      },
    ],
    dieCutForms: [
      "Bế phim phản quang LCD & màng Mylar siêu mỏng",
      "Keo mặt sau tem nhãn kim loại/nhựa chuẩn UL 969",
      "Nối màng mỏng & viền màn hình hẹp chính xác",
    ],
  },

  // -------------------------------------------------------------------------
  // #15 tesa 8853
  // -------------------------------------------------------------------------
  "tesa-8853": {
    officialName: "tesa® 8853 PV41 / PV40 — 50 µm translucent non-woven tape",
    title:
      "Băng keo hai mặt không dệt siêu mỏng 50 μm chịu hàn reflow 260°C tesa 8853",
    lead: "Thiết kế chuyên biệt cho mạch mềm FPC đi qua quy trình hàn reflow không chì: băng keo không dệt siêu mỏng 50 μm với lớp lót giấy glassine chịu nhiệt bóc sạch không để lại keo sau khi qua lò, bám rất tốt trên thanh gia cường PI và phim Mylar PET.",
    badges: [
      "Không dệt siêu mỏng 50 μm",
      "Chịu hàn reflow không chì 260°C",
      "Bế chính xác cực ít tràn keo",
      "Tuân thủ RoHS",
    ],
    quickSpecs: [
      {
        label: "Tổng độ dày (không gồm lớp lót)",
        value: "50 μm (0.050 mm / 1.97 mils)",
        sub: "Vải không dệt siêu mỏng + acrylic tăng dính chịu nhiệt cao",
      },
      {
        label: "Lớp lót chịu nhiệt cao",
        value: "Giấy glassine trắng chịu nhiệt PV41 (86 μm / 100g)",
        sub: "Qua lò 260°C vẫn bóc nhẹ không dính keo thừa",
      },
      {
        label: "Chịu nhiệt hàn reflow",
        value: "Tối đa 260°C (quy trình hàn reflow không chì)",
      },
      {
        label: "Lực bóc tách 14 ngày (N/cm)",
        value: "PC 6.9 / SUS 6.5 / PI 6.0 / PET 5.4",
        sub: "Tối ưu cho nền polyimide PI của mạch FPC",
      },
      {
        label: "Hiệu năng cắt bế khuôn",
        value: "Cực ít tràn keo · Ít xơ mép · Độ bền kéo cao",
      },
      {
        label: "Chịu thời tiết & môi trường",
        value: "Kháng UV & kháng ẩm Very Good · Tuân thủ RoHS",
      },
    ],
    highlightsHeading:
      "Vì sao mạch mềm FPC qua lò hàn reflow ưu tiên tesa 8853",
    highlights: [
      {
        title: "Chịu hàn reflow không chì 260°C, lớp lót không cháy giòn dễ bóc",
        body: "Giấy glassine chịu nhiệt PV41 sau khi đi qua biểu đồ nhiệt lò SMT không bị giòn kẹt, bóc sạch không để lại keo, bảo đảm tỷ lệ đạt của công đoạn lắp ráp phía sau.",
      },
      {
        title: "Siêu mỏng 50 μm cực ít tràn keo, bám chắc trên PI và PET",
        body: "Số liệu đạt 6.0 N/cm trên PI (polyimide) và 5.4 N/cm trên PET; cắt bế chi tiết định hình siêu nhỏ không tràn keo, không xù mép.",
      },
      {
        title: "Kháng ẩm và kháng UV đều Very Good, vận hành điện tử bền bỉ",
        body: "Đáp ứng yêu cầu định vị độ tin cậy cao trong không gian siêu mỏng của điện tử tiêu dùng, cụm camera và thiết bị đeo thông minh.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu tesa 8853",
    pitfalls: [
      {
        tag: "8853 vs 8854",
        question:
          "Cùng chịu 260°C, khi nào nên chọn bản tăng dày tesa 8854?",
        answer:
          "Khi khe lắp ráp cực hẹp và hai mặt nhẵn chọn 8853 (50 μm); nếu bề mặt hơi nhám, cần lực bóc tách cao hơn (9.4–10.0 N/cm), hoặc cần dán kèm xốp lỗ mịn/nỉ thì nâng cấp lên tesa 8854 (100 μm).",
        keyPoint:
          "Cần lực bóc cao hơn hoặc dán xốp/nỉ → Nâng cấp tesa 8854 (100 μm)",
        relatedProductId: "tesa-8854",
        relatedProductLabel: "So sánh tesa 8854",
      },
      {
        tag: "Phương án PET không qua lò reflow",
        question:
          "Không cần qua lò hàn 260°C, muốn dùng keo nền PET chống giãn chịu nhiệt thì chọn gì?",
        answer:
          "Nếu không qua lò reflow, có thể chọn tesa 4972 (màng PET trong suốt siêu mỏng 48 μm, ngắn hạn 200°C / dài hạn 100°C, đạt UL 969) cho bảng tên và Mylar chống giãn tốt.",
        keyPoint:
          "PET 48 μm chống giãn (không qua lò 260°C) → Chọn tesa 4972",
        relatedProductId: "tesa-4972",
        relatedProductLabel: "So sánh tesa 4972",
      },
    ],
    dieCutForms: [
      "Cắt bế khuôn keo mặt sau thanh gia cường FPC",
      "Miếng keo định vị qua lò SMT",
      "Chi tiết nhỏ định hình chính xác không tràn keo",
      "Bế đứt nửa bỏ phế trên cuộn / tờ",
    ],
  },

  // -------------------------------------------------------------------------
  // #16 tesa 8854
  // -------------------------------------------------------------------------
  "tesa-8854": {
    officialName:
      "tesa® 8854 — 100 µm double sided translucent non-woven tape",
    title:
      "Băng keo hai mặt không dệt 100 μm chịu hàn reflow tesa 8854",
    lead: "Phiên bản dày gấp đôi của tesa 8853, cùng chịu hàn reflow không chì 260°C và dài hạn 80°C, lực bóc tách tăng vọt lên 9.4–10.0 N/cm — đáp ứng cả cố định FPC lẫn cắt bế xốp lỗ mịn/nỉ điện tử.",
    badges: [
      "Không dệt 100 μm",
      "Ngắn hạn 260°C / Dài hạn 80°C",
      "PC 10.0 / SUS 9.4 N/cm",
      "Chuyên dụng dán xốp & nỉ",
    ],
    quickSpecs: [
      {
        label: "Tổng độ dày (không gồm lớp lót)",
        value: "100 μm (0.100 mm / 3.94 mils)",
        sub: "Dày gấp đôi tesa 8853, ôm bề mặt tốt hơn",
      },
      {
        label: "Lớp lót chịu nhiệt cao",
        value: "Giấy glassine trắng chịu nhiệt cao (71 μm)",
        sub: "Dễ bóc sạch không dính keo sau khi qua hàn reflow",
      },
      {
        label: "Khả năng chịu nhiệt",
        value: "Ngắn hạn / reflow 260°C · Dài hạn 80°C",
        sub: "Chịu nhiệt 80°C dài hạn / 260°C hàn chảy",
      },
      {
        label: "Lực bóc tách 14 ngày (N/cm)",
        value: "PC 10.0 / Kính 9.8 / SUS 9.4 / ABS 8.2",
        sub: "Trên PE chỉ 3.8 N/cm (không khuyên dùng cho PE chưa xử lý)",
      },
      {
        label: "Chịu thời tiết & độ dính ban đầu",
        value: "Độ dính ban đầu / Kháng UV / Kháng ẩm Very Good",
        sub: "Trượt tĩnh 23°C Good · Kháng chất hóa dẻo Medium",
      },
      {
        label: "Ứng dụng tiêu biểu",
        value: "Cố định FPC · Đệm xốp PU/EVA lỗ mịn điện tử · Nỉ / mút tiêu âm",
      },
    ],
    highlightsHeading:
      "Vì sao xốp điện tử chính xác, nỉ và FPC tăng dày chọn tesa 8854",
    highlights: [
      {
        title: "Định lượng keo 100 μm tăng gấp đôi, lực bóc tách đạt 9.4–10.0 N/cm",
        body: "So với 8853 (50 μm) mang lại độ thấm ướt dồi dào hơn, xử lý thoải mái bề mặt kim loại hơi nhám, kính, vỏ PC và đệm điện tử lỗ mịn.",
      },
      {
        title: "Chuyên dụng cho cố định xốp và nỉ",
        body: "Độ dính ban đầu Very Good — phù hợp mút chắn bụi loa, mút âm học siêu nhỏ, nỉ và đệm EVA điện tử khống chế độ dày 100 μm.",
      },
      {
        title: "Tương thích hàn reflow 260°C và môi trường nhiệt dài hạn 80°C",
        body: "Giấy lót glassine trắng chịu nhiệt 71 μm dễ bóc sạch không để lại keo sau khi qua lò, giảm tỷ lệ sửa lỗi trên dây chuyền SMT.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu tesa 8854",
    pitfalls: [
      {
        tag: "Giới hạn với PE và EPDM",
        question:
          "8854 ghi dùng được cho xốp, vậy xốp PE và EPDM có dán được không?",
        answer:
          "Không đánh đồng được. TDS 8854 đo lực bóc trên PE chỉ 3.4/3.8 N/cm và kháng chất hóa dẻo chỉ mức Medium, do đó chỉ khuyên dùng cho xốp PU/EVA lỗ mịn; xốp PE hãy đổi sang 3M 9495LE / 9472LE, còn EPDM đổi sang tesa 4965.",
        keyPoint:
          "Xốp PE chọn 3M 9495LE / 9472LE; EPDM chọn tesa 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "Xem 3M 9495LE",
      },
    ],
    dieCutForms: [
      "Keo mặt sau FPC qua lò reflow",
      "Cán mỏng cắt bế khuôn xốp lỗ mịn / nỉ",
      "Miếng cắt bế bỏ phế chính xác",
    ],
  },

  // -------------------------------------------------------------------------
  // #17 DIC 8800CH
  // -------------------------------------------------------------------------
  "dic-8800ch": {
    officialName: "DIC DAITAC® #8800CH (bản hai lớp lót #8800CHW)",
    title:
      "Băng keo hai mặt không dệt cường lực có thể bóc tái chế DIC 8800CH",
    lead: "Băng keo hai mặt đầu bảng của DIC dày 145 μm dành cho tháo dỡ tái chế và sửa chữa: độ bền kéo dọc/ngang đạt 32 / 31 N/20mm bóc không đứt, sau lão hóa ẩm nhiệt 60°C/90%RH × 7 ngày vẫn bóc nguyên dải không để lại keo, đạt chứng nhận UL 969.",
    badges: [
      "Không dệt cường lực 145 μm",
      "Kéo dọc/ngang 32/31 N/20mm",
      "Lão hóa 60°C/90%RH không để lại keo",
      "UL 969 (MH12834)",
    ],
    quickSpecs: [
      {
        label: "Tổng độ dày (không gồm lớp lót)",
        value: "145 μm (0.145 mm)",
        sub: "Vải không dệt cellulose cường lực trắng + acrylic",
      },
      {
        label: "Lớp lót chống dính",
        value: "Giấy lót in chữ DIC #8800CH",
        sub: "Tùy chọn bản hai lớp lót #8800CHW",
      },
      {
        label: "Lực bóc tách 180° (1h)",
        value: "SUS/ABS/HIPS 15.2 · PET 15.0 · PP 13.0",
        sub: "Đơn vị N/20mm (tương đương ~6.5–7.6 N/cm)",
      },
      {
        label: "Độ bền kéo xé dọc/ngang",
        value: "MD 32 / TD 31 N/20mm",
        sub: "Gần như đẳng hướng, bóc nguyên dải không đứt đoạn",
      },
      {
        label: "Thử nghiệm bóc sửa sau ẩm nhiệt",
        value: "Sau 60°C/90%RH×7d trên SUS/ABS không để lại keo",
        sub: "Trượt tĩnh 40°C/1kg <1 mm/hr",
      },
      {
        label: "Chứng nhận tuân thủ",
        value: "UL 969 (MH12834) · RoHS 10 chất",
        sub: "Lưu ý: không phải mã chuyên không halogen / VOC thấp",
      },
    ],
    highlightsHeading:
      "Vì sao máy in văn phòng OA và điện gia dụng yêu cầu tháo tái chế chọn DIC 8800CH",
    highlights: [
      {
        title: "Độ bền kéo cân bằng MD 32 / TD 31 N/20mm, bóc nguyên dải không rách",
        body: "Băng keo không dệt thường dễ tước sợi đứt giấy khi bóc; màng nền cường lực gần đẳng hướng của 8800CH cho phép lột gọn nguyên miếng mút hay tấm cách điện.",
      },
      {
        title: "Không để lại keo sau 7 ngày lão hóa ẩm nhiệt 60°C/90%RH",
        body: "Thiết kế tối ưu cho quy chuẩn tháo dỡ tái chế WEEE EU trên thiết bị gia dụng/máy in và bảo hành sửa chữa, giảm tối đa công làm sạch keo thừa.",
      },
      {
        title: "Lực bóc tách đồng đều trên inox xước, ABS, PET và PP",
        body: "Độ dày mỏng 145 μm chịu kéo tốt, có sẵn bản hai lớp lót khổ rộng 1,060 mm (#8800CHW) tiện cắt bế lồng ghép định hình.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu DIC 8800CH",
    pitfalls: [
      {
        tag: "8800CH vs tesa 4965",
        question:
          "Khi nào chọn keo bóc sạch DIC 8800CH và khi nào chọn keo dán cố định chịu nhiệt tesa 4965?",
        answer:
          "Chọn DIC 8800CH (145 μm, UL 969) khi cần tháo dỡ tái chế WEEE hoặc bảo trì không sót keo. Chọn tesa 4965 lõi PET đỏ khi cần dán cố định chịu nhiệt cao (200°C/100°C), báo cáo VDA 278 VOC thấp hoặc chặn dầu EPDM.",
        keyPoint:
          "Cần bóc sửa sạch → DIC 8800CH; Dán cố định chịu nhiệt / VOC thấp / EPDM → tesa 4965",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "So sánh tesa 4965",
      },
    ],
    dieCutForms: [
      "Keo mặt sau đệm mút máy in OA",
      "Cắt bế khuôn nắp che / Mylar cần bảo trì",
      "Cắt bế định hình bản hai lớp lót (8800CHW)",
    ],
  },

  // -------------------------------------------------------------------------
  // #18 Crown 511
  // -------------------------------------------------------------------------
  "crown-ds511": {
    officialName: "Crown High-Strength Double Coated Tissue Tape DS511 (Series 5)",
    title: "Băng keo hai mặt giấy tissue mỏng độ dính cao Crown DS511 (Series 5)",
    lead: "Mã băng keo giấy tissue mỏng 120 μm sản lượng lớn tối ưu chi phí: chịu nhiệt dài hạn 80°C (ngắn hạn 100°C), lực bám dính ≥13 N/25mm, chống bật mép chống cong vênh — chuyên cho công tắc màng, tem nhãn, phim Mylar và cắt bế xốp mỏng.",
    badges: [
      "Giấy tissue mỏng 120 ± 5 μm",
      "Dài hạn 80°C / Ngắn hạn 100°C",
      "Lực bám ≥13 N/25mm",
      "Chủ lực bế mỏng tối ưu chi phí",
    ],
    quickSpecs: [
      {
        label: "Độ dày lớp sử dụng",
        value: "120 ± 5 μm (0.120 mm)",
        sub: "Giấy tissue bán trong + keo acrylic gốc dầu",
      },
      {
        label: "Khả năng chịu nhiệt",
        value: "Dài hạn 80°C / Ngắn hạn 100°C",
        sub: "Trên 80–100°C hoặc dán nhựa LSE hãy nâng cấp lên Crown 613",
      },
      {
        label: "Độ bám dính",
        value: "≥ 13 N/25mm (khoảng ≥ 5.2 N/cm)",
      },
      {
        label: "Độ dính ban đầu & giữ tải",
        value: "Lăn bi ≤100 mm · Giữ tải ≥24 h (1 kg)",
      },
      {
        label: "Lớp lót & gia công bế",
        value: "Giấy glassine / lót 2 mặt silicon · Bế sạch không tràn keo",
      },
      {
        label: "Ứng dụng tiêu biểu",
        value: "Công tắc màng, tem gia dụng/điện tử, phim Mylar, xốp EVA/PU mỏng",
      },
    ],
    highlightsHeading:
      "Vì sao công tắc màng, tem nhãn và cắt bế mỏng sản lượng lớn chọn Crown 511",
    highlights: [
      {
        title: "Độ dày mỏng 120 μm, giữ bề mặt phẳng gọn và chống bật mép",
        body: "Mỏng hơn 40 μm so với dòng 160 μm Series 6, phù hợp công tắc màng, tem kim loại mỏng và tấm cách điện Mylar mà vẫn bám chắc trên mép cong.",
      },
      {
        title: "Keo acrylic gốc dầu bám nhanh, bế không tràn keo và bóc phế gọn",
        body: "Lăn bi ≤100 mm, giữ tải ≥24 h — bám ổn định trên kim loại, nhựa ABS, giấy, da và xốp EVA/PU mỏng lỗ mịn, dễ bóc phế tốc độ cao.",
      },
      {
        title: "Chất lượng đồng đều, sẵn kho cuộn mẹ giao hàng linh hoạt",
        body: "Luôn sẵn kho cuộn mẹ khổ rộng, đáp ứng chia cuộn cán keo nhanh, bế đứt nửa bỏ phế trên tờ và làm mép dễ bóc với chi phí tối ưu.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu Crown 511",
    pitfalls: [
      {
        tag: "511 vs 613",
        question:
          "Gặp vị trí nóng 100–120°C, cần lớp keo dày bù khe hở hoặc dán vỏ nhựa PP/PE thì dùng 511 được không?",
        answer:
          "Không. Crown 511 dày 120 μm, chịu nhiệt dài hạn 80°C và không phải dòng chuyên LSE. Gặp nhiệt độ 80–120°C, cần lớp keo 160 μm cho xốp thô hoặc bề mặt năng lượng thấp PP/PE, hãy nâng cấp lên Crown 613 (160 μm, 120°C, tương thích LSE).",
        keyPoint: "Nhiệt trung-cao / keo dày 160 μm / PP·PE → Nâng cấp Crown 613",
        relatedProductId: "crown-ds613",
        relatedProductLabel: "Xem Crown 613",
      },
      {
        tag: "Dự án xuất khẩu yêu cầu chứng nhận UL",
        question:
          "Khách hàng Âu Mỹ bắt buộc bản vẽ phải có số hồ sơ UL 969 thì chọn mã nào?",
        answer:
          "Crown 511 chưa công bố mã hồ sơ UL 969; nếu khách cuối bắt buộc số UL 969, hãy chuyển sang DIC 8800CH (không dệt 145 μm, UL 969), tesa 4972 (PET 48 μm, UL 969) hoặc tesa 4965.",
        keyPoint: "Bắt buộc UL 969 → Chọn DIC 8800CH, tesa 4972 hoặc tesa 4965",
        relatedProductId: "dic-8800ch",
        relatedProductLabel: "Xem DIC 8800CH",
      },
    ],
    dieCutForms: [
      "Keo mặt sau công tắc màng & tem nhãn",
      "Cán keo xốp EVA/PU mỏng & phim Mylar",
      "Bế đứt nửa cuộn hoặc tờ chấm tròn / miếng vuông",
    ],
  },

  // -------------------------------------------------------------------------
  // #19 Crown DS613
  // -------------------------------------------------------------------------
  "crown-ds613": {
    officialName:
      "Crown High-Strength Double Coated Tissue Tape DS613 (Series 6 — tương thích LSE)",
    title:
      "Băng keo hai mặt giấy tissue chịu nhiệt 120°C tương thích LSE Crown DS613 (Series 6)",
    lead: "Mã băng keo giấy tissue cao cấp dày 160 μm: nâng mức chịu nhiệt lên 120°C và công bố phù hợp bề mặt năng lượng thấp LSE — cân bằng độ bám chắc, chịu nhiệt và tối ưu chi phí thay thế hàng nhập khẩu.",
    badges: [
      "Giấy tissue 160 ± 5 μm",
      "Chịu nhiệt 120°C",
      "Tương thích bề mặt LSE",
      "Giải pháp thay thế trung-cao cấp",
    ],
    quickSpecs: [
      {
        label: "Độ dày lớp sử dụng",
        value: "160 ± 5 μm (0.160 mm)",
        sub: "Giấy tissue bán trong + keo acrylic chịu nhiệt LSE",
      },
      {
        label: "Khả năng chịu nhiệt",
        value: "120°C",
        sub: "Cao hơn Series 5 tới 40°C, phủ trọn cấp 105°C của giấy cá",
      },
      {
        label: "Độ bám dính",
        value: "≥ 15 N/25mm (≥ 6.0 N/cm)",
      },
      {
        label: "Độ dính ban đầu & giữ tải",
        value: "Lăn bi ≤100 mm · Giữ tải ≥24 h",
      },
      {
        label: "Khả năng bám bề mặt",
        value: "Tương thích bề mặt năng lượng thấp LSE",
        sub: "Giải pháp tối ưu chi phí cho vỏ PP/PE và xốp PE",
      },
      {
        label: "Quy cách giao hàng",
        value:
          "Cắt bế khuôn / Cán keo xốp & giấy cá / Bế đứt nửa bỏ phế trên cuộn & tờ",
      },
    ],
    highlightsHeading:
      "Vì sao ứng dụng nhiệt trung-cao và tối ưu chi phí LSE chọn Crown 613",
    highlights: [
      {
        title: "Chịu nhiệt 120°C phủ trọn giấy cá 105°C và khu vực nóng điện gia dụng",
        body: "Cao hơn 40°C ở mức chịu nhiệt dài hạn so với 511 (và dày hơn ở mức 160 μm), đáp ứng tự tin pack pin, bộ nguồn adapter, vùng quanh động cơ và linh kiện sinh nhiệt gia dụng.",
      },
      {
        title: "Tương thích LSE, tối ưu chi phí dán PP/PE & xốp PE",
        body: "Khi ngân sách chưa cho phép dùng toàn bộ 3M 9495LE, Crown 613 là phương án thay thế LSE rất phổ biến tại nhà máy (khuyến nghị test mẫu lực bóc tách trước khi sản xuất hàng loạt).",
      },
      {
        title: "Dùng làm keo chân đế silicone kinh tế sau khi xử lý primer silicone",
        body: "Kết hợp chịu nhiệt 120°C và chống cong vênh, phối hợp chất xử lý bề mặt silicone giúp hạ rõ rệt đơn giá tổng thể của chân đế silicone chống trượt.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn mã & đối chiếu Crown 613",
    pitfalls: [
      {
        tag: "Giới hạn tiết dầu EPDM",
        question:
          "Crown 613 tương thích LSE thì có dùng dán gioăng EPDM ngoài trời được không?",
        answer:
          "Không khuyến nghị. 613 dùng màng nền giấy tissue không có màng PET chắn dầu, gặp cao su EPDM chứa dầu hóa dẻo lão hóa nhiệt lâu ngày dễ thấm mềm keo. Với EPDM hãy chuyển sang tesa 4965 hoặc 3M 9495LE có màng chắn PET.",
        keyPoint: "Xốp EPDM → Chuyển sang tesa 4965 hoặc 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "Xem tesa 4965",
      },
    ],
    dieCutForms: [
      "Cán keo cắt bế xốp / giấy cá / Mylar",
      "Bế đứt nửa bỏ phế trên cuộn / tờ",
      "Tai kéo mở rộng dễ bóc",
    ],
  },
};
