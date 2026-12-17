import type { ProductDetail } from "@/types/product";

export const SUBSTRATES_DETAILS_VI: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #23 EVA Foam
  // -------------------------------------------------------------------------
  "eva-foam": {
    officialName:
      "Chi tiết cắt bế khuôn xốp EVA liên kết ngang hóa học ô kín (38°–70° / chống cháy / chống tĩnh điện / dẫn điện)",
    title: "Đệm xốp EVA cắt bế khuôn",
    lead: "Cung cấp đủ mọi quy cách: không keo, cán keo một mặt và cán keo hai mặt; gia công độ dày và độ cứng theo bản vẽ — ứng dụng rộng rãi cho đệm giảm chấn điện tử, chân đế gia dụng, cách chấn pack pin và khay lót công nghiệp.",
    badges: [
      "38° / 45° / 60° / 70° Shore C",
      "Ô kín chống ẩm >95%",
      "Tùy chọn UL 94 HF-1 / V-0",
      "Tùy chọn chống tĩnh điện / dẫn điện",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Cán keo một mặt",
      "Cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo một mặt / Cán keo hai mặt",
        sub: "Hỗ trợ cán keo toàn mặt, dán keo định vị cục bộ và khoét rỗng định hình",
      },
      {
        label: "Các cấp độ cứng phổ biến",
        value: "38° / 45° / 60° / 70° Shore C",
        sub: "Có thêm dòng đàn hồi cao 25°–40° biến dạng nén dư thấp (<10%)",
      },
      {
        label: "Độ dày & màu sắc",
        value: "Tiêu chuẩn 0.5–10 mm (xẻ cuộn)",
        sub: "Sẵn màu đen / trắng, phối màu theo lô; ≤3 mm dung sai ±0.15–0.3 mm",
      },
      {
        label: "Nhiệt độ làm việc liên tục",
        value: "-40 ~ +70°C (ngắn hạn +80°C)",
        sub: "Trên 80°C dễ mềm và co rút; kín nhiệt cao hãy chuyển EPDM hoặc silicone",
      },
      {
        label: "Chống cháy & chống tĩnh điện",
        value: "Tiêu chuẩn HBF / tùy chọn UL 94 HF-1, V-0",
        sub: "Chống tĩnh điện 10⁶–10⁹ Ω (vĩnh viễn) / dẫn điện carbon đen 10³–10⁵ Ω",
      },
      {
        label: "Hình thức giao hàng",
        value:
          "Miếng tròn, vuông, thanh dài, vòng đệm, định hình có lỗ; bế đứt nửa trên tờ / cuộn / miếng rời",
      },
    ],
    highlightsHeading:
      "Vì sao dây chuyền điện tử, gia dụng và pack pin chuộng đệm EVA cắt bế theo yêu cầu",
    highlights: [
      {
        title: "Đủ dải độ cứng và tỷ trọng, khớp chính xác lực đệm yêu cầu",
        body: "Từ 38° giảm chấn êm ái đến 70° chân đế chịu lực mật độ cao; dòng EVA đàn hồi cao khống chế biến dạng nén dư dưới 10%, chịu ép dài ngày không xẹp lún.",
      },
      {
        title: "Chuyển đổi linh hoạt không keo / một mặt / hai mặt theo công đoạn lắp ráp",
        body: "Khay lót bao bì và tấm đệm rãnh chọn miếng trần không keo; chân đế chống trượt và đệm chống va chọn cán keo một mặt; cố định giảm chấn hai chiều chọn cán keo hai mặt nguyên cuộn rồi bế chuẩn xác.",
      },
      {
        title: "Kiểm soát hồi phồng sau xẻ tấm và góc dao bế, loại bỏ mép lõm thắt eo",
        body: "Để xốp nghỉ hồi kích thước 12–24 h sau xẻ tấm rồi mới cán keo cắt bế; hàng dày dùng dao lưỡi mỏng vát dài hoặc dao rung CNC bảo đảm mép cắt sắc nét, dung sai ổn định.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Năng lượng bề mặt (~34–38 mN/m) & ưu tiên cán keo lên mặt xẻ",
        body: "Lớp da ép khuôn thường giàu mạch PE và còn chất tách khuôn nên độ thấm ướt thấp hơn (~32–35 mN/m); mặt đã gọt da xẻ lát dễ bám keo hơn mặt da bóng. Khuyên dùng băng keo hai mặt acrylic biến tính dày ≥0.10–0.16 mm có màng nền giấy tissue hoặc PET.",
      },
      {
        title: "Cảnh báo di trú phụ gia trên EVA chống tĩnh điện có keo",
        body: "Tuyệt đối không dán keo acrylic thường trực tiếp lên EVA chống tĩnh điện màu hồng dạng amin di trú (chất hoạt động bề mặt tiết ra sau vài tuần sẽ làm bong nguyên miếng); nhu cầu ESD có keo bắt buộc chỉ định EVA chống tĩnh điện polymer vĩnh viễn.",
      },
      {
        title: "Chống thắt eo và co rút kích thước khi cắt bế hàng dày",
        body: "Sau khi xẻ lát phải để EVA hồi ổn định 12–24 h trước khi cán keo; độ dày >5 mm dập khuôn dao thường dễ lõm mép giữa, cần đổi dao vát dài lưỡi mỏng 30°–35° + đệm đẩy cứng, dày 8–10 mm có thể cắt dao rung CNC.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn xốp EVA",
    pitfalls: [
      {
        tag: "Giới hạn nhiệt độ",
        question:
          "Xốp EVA có dùng cho ngoài trời phơi nắng hoặc làm kín tủ máy trên 90°C được không?",
        answer:
          "Không khuyến nghị. EVA tiêu chuẩn giới hạn làm việc liên tục khoảng 70°C (ngắn hạn 80°C), trên 80°C dễ mềm và co nhiệt, khả năng kháng ozone/UV cũng hạn chế. Với gioăng cửa ngoài trời hoặc chịu nhiệt 80–120°C hãy đổi sang xốp EPDM, nhiệt cao hơn nữa chọn đệm silicone.",
        keyPoint: "Kín ngoài trời / chịu nhiệt cao → Đổi xốp EPDM hoặc đệm silicone",
        relatedProductId: "epdm-foam",
        relatedProductLabel: "Xem xốp EPDM",
      },
      {
        tag: "Chống nước siêu mỏng",
        question:
          "Cần gioăng chống nước chính xác siêu mỏng 0.2–0.5 mm, EVA làm được không?",
        answer:
          "Giới hạn xẻ mỏng của EVA thường ở 0.5–1.0 mm, quá mỏng sẽ yếu lực và lỗ xốp thô. Gioăng chống nước IP67/IP68 siêu mỏng 0.15–0.5 mm cho điện tử tiêu dùng nên chọn thẳng xốp PE liên kết ngang chiếu xạ chùm tia điện tử (IXPE).",
        keyPoint: "Chống nước siêu mỏng 0.15–0.5 mm → Đổi xốp PE (IXPE)",
        relatedProductId: "pe-foam",
        relatedProductLabel: "Xem xốp PE",
      },
      {
        tag: "Chọn keo mặt sau",
        question: "Cán keo cho EVA nên chọn băng keo giấy tissue hay màng PET?",
        answer:
          "Dán lên vỏ kim loại/ABS năng lượng bề mặt cao thì 3M 9448A, Crown 511/613 tối ưu chi phí nhất; nếu dán lên vỏ PP/PE/sơn tĩnh điện hoặc thanh xốp dài sợ kéo giãn khi dán, bắt buộc dùng 3M 9495LE hoặc tesa 4965 có màng nền PET.",
        keyPoint:
          "Mặt thường chọn 9448A / Crown; LSE hoặc chống giãn chọn 9495LE / 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "Xem 3M 9495LE",
      },
    ],
    dieCutForms: [
      "Miếng trần cắt bế không keo",
      "Bế đứt nửa bỏ phế cán keo một / hai mặt",
      "Miếng tròn / vuông / đệm giảm chấn định hình",
      "Khung kín có lỗ / thanh dài dạng cuộn",
      "Cắt dao rung CNC cho hàng dày",
      "Mép lót chống dính mở rộng dễ bóc",
    ],
    ctaHeading:
      "Gửi miễn phí bộ mẫu độ cứng EVA & mẫu cắt bế khuôn có keo",
    ctaSubtitle:
      "Cho biết độ cứng (38°–70°), độ dày, nhu cầu chống cháy/chống tĩnh điện và quy cách keo (không keo / một mặt / hai mặt), chúng tôi chọn hệ keo phù hợp và gửi mẫu miễn phí.",
  },

  // -------------------------------------------------------------------------
  // #24 PE Foam (XPE / IXPE)
  // -------------------------------------------------------------------------
  "pe-foam": {
    officialName:
      "Chi tiết cắt bế khuôn xốp polyethylene ô kín liên kết ngang (IXPE chiếu xạ chùm tia điện tử / XPE liên kết ngang hóa học)",
    title: "Xốp PE (IXPE / XPE ô kín chống nước liên kết ngang)",
    lead: "Cung cấp đủ quy cách không keo, cán keo một mặt và hai mặt; độ hút nước cực thấp (<0.01 g/cm²), phủ trọn từ khung kín chống nước IP67/IP68 điện tử siêu mỏng 0.15 mm đến đệm cách nhiệt giảm chấn HVAC/ô tô dày 10 mm.",
    badges: [
      "IXPE 0.15–10 mm / XPE 2–10 mm",
      "Tỷ lệ nở 5–30 lần (25–200 kg/m³)",
      "Hút nước <0.01 g/cm²",
      "Tùy chọn UL 94 HF-1 / ESD",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Cán keo một mặt",
      "Cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo một mặt / Cán keo hai mặt",
      },
      {
        label: "Hai dòng công nghệ chính",
        value: "IXPE (chùm tia điện tử lỗ siêu mịn) / XPE (liên kết hóa học)",
        sub: "IXPE mỏng tới 0.15 mm chống nước chính xác; XPE 2–10 mm cách nhiệt kinh tế",
      },
      {
        label: "Tỷ lệ nở phổ biến",
        value: "5× / 10× / 15× / 20× / 30×",
        sub: "Tỷ trọng 25–230 kg/m³, độ cứng 15°–70° Shore C",
      },
      {
        label: "Chống nước & chịu nhiệt",
        value: "Hút nước 24h <0.002–0.01 g/cm²",
        sub: "Chịu nhiệt liên tục -40 ~ +80/100°C (IXPE chịu cao hơn)",
      },
      {
        label: "Đặc tính năng lượng bề mặt",
        value: "Năng lượng bề mặt thấp LSE điển hình (~31 mN/m)",
        sub: "Phối hợp chuyên dụng hệ keo acrylic biến tính LSE hoặc xử lý corona trực tuyến",
      },
      {
        label: "Chống cháy & chống tĩnh điện",
        value: "UL 94 HBF / tùy chọn UL 94 HF-1, FMVSS 302, ESD",
      },
    ],
    highlightsHeading:
      "Vì sao khung chống nước điện tử tiêu dùng và cách nhiệt HVAC/ô tô chọn xốp PE (IXPE / XPE)",
    highlights: [
      {
        title: "IXPE lỗ siêu mịn chiếu xạ điện tử, mỏng tới 0.15 mm chuẩn chống nước",
        body: "Cấu trúc ô kín mịn 0.05–0.20 mm không mùi hóa chất; dòng tỷ trọng cao 5× hút nước 24h chỉ <0.002 g/cm², đáp ứng làm kín IP67/IP68 cho điện thoại, thiết bị đeo và cảm biến.",
      },
      {
        title: "XPE liên kết ngang hóa học cách nhiệt kinh tế, dày 2–10 mm giảm chấn cách nhiệt",
        body: "Hệ số dẫn nhiệt thấp tới 0.035–0.065 W/(m·K), dùng rộng rãi cho ống gió điều hòa ô tô, tấm cách nhiệt HVAC và vỏ tủ công nghiệp.",
      },
      {
        title: "Công nghệ cán keo vi lực căng + màng nền PET, triệt tiêu méo lỗ ovan sau bế",
        body: "Khắc phục nhược điểm dễ giãn dọc của cuộn IXPE bằng xả cuộn lực căng cực nhỏ, ghép băng keo LSE có màng PET và để nghỉ 24 h trước khi bế tinh, giữ chặt dung sai khung viền hẹp.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Vật liệu năng lượng bề mặt thấp LSE điển hình (~31 mN/m)",
        body: "Xốp PE chưa xử lý là bề mặt polyolefin không phân cực; keo acrylic thuần thông thường (như 3M 467MP/9448A) thấm ướt kém, dễ bong nguyên miếng khi bóc giấy lót hoặc sau lão hóa.",
      },
      {
        title: "Hai giải pháp kỹ thuật cán keo đáng tin cậy",
        body: "① Dùng trực tiếp hệ keo acrylic biến tính chuyên LSE (3M 9495LE / 9472LE / 9471LE, tesa 4965, Crown 613); ② Xử lý corona trực tuyến (≥38–42 mN/m) hoặc xử lý ngọn lửa trên cuộn IXPE và cán keo ngay trong vòng 24–72 giờ.",
      },
      {
        title: "Điểm nghẽn hàng đầu khi cắt bế khuôn: chống giãn và co hồi biến dạng",
        body: "Lực căng lớn khi cán sẽ kéo dài IXPE theo chiều dọc, sau khi bế co lại 1–3% làm lỗ tròn biến thành bầu dục. Nhà máy phải xả cuộn lực căng nhỏ, ưu tiên băng keo có màng nền PET và ủ nghỉ 24 h trước khi bế tinh; khung chống nước 0.15–0.5 mm bế đứt nửa trên màng lót PET 50–75 μm.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn xốp PE",
    pitfalls: [
      {
        tag: "Băng keo xốp thành phẩm vs gia công từ xốp nền",
        question:
          "Khi nào chọn sẵn băng keo hai mặt xốp PE thành phẩm (3M 1600T / tesa 4952), khi nào đặt gia công từ xốp PE?",
        answer:
          "Nếu cần độ dày phổ thông 0.8–1.15 mm để dán nẹp, gắn gương thì dùng sẵn 3M 1600T hoặc tesa 4952 nhanh gọn nhất; nếu cần khung chống nước siêu mỏng 0.15–0.5 mm, đệm cách nhiệt dày 3–10 mm, bản không keo/keo một mặt hoặc chỉ định tỷ lệ nở riêng thì gia công cắt bế từ xốp PE.",
        keyPoint:
          "Dán treo hai mặt phổ thông chọn 1600T / 4952; tùy biến độ dày/một mặt keo chọn xốp PE cắt bế",
        relatedProductId: "3m-1600t",
        relatedProductLabel: "So sánh thành phẩm 3M 1600T",
      },
      {
        tag: "Phối keo cho khung chống nước siêu mỏng",
        question:
          "Khung chống nước IXPE siêu mỏng 0.2 mm phối keo nào ít tăng độ dày nhất?",
        answer:
          "Với IXPE nhẵn 0.15–0.5 mm quá khắt khe tổng độ dày có thể dùng 3M 9471LE không màng nền 58 μm; nhưng nếu khung viền hẹp sợ bị kéo giãn khi lắp ráp, rất nên chọn 3M 9495LE dày 170 μm có màng PET chống giãn.",
        keyPoint:
          "Khống chế độ dày tối đa chọn 9471LE; khung hẹp chống giãn chọn 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "Xem 3M 9495LE",
      },
    ],
    dieCutForms: [
      "Khung kín chống nước IP67 siêu mỏng 0.15–0.5 mm",
      "Bế đứt nửa bỏ phế không keo / keo một & hai mặt",
      "Cuộn cán keo vi lực căng chống co rút",
      "Đệm cách nhiệt định hình HVAC / ô tô",
      "Băng mang màng lót PET 50–75 μm",
    ],
  },

  // -------------------------------------------------------------------------
  // #25 PU Foam (Non-PORON)
  // -------------------------------------------------------------------------
  "pu-foam": {
    officialName:
      "Chi tiết cắt bế khuôn mút polyurethane công nghiệp lỗ hở / mút lưới lọc thông thoáng / mút tỷ trọng cao (không bao gồm PORON)",
    title: "Xốp PU / Mút công nghiệp cắt bế khuôn (chắn bụi / tiêu âm / lọc khí)",
    lead: "Cung cấp đủ quy cách không keo, cán keo một mặt và hai mặt; phủ trọn mút lỗ hở polyether/polyester, mút lưới lọc 10–80 PPI và mút tỷ trọng cao 45–80 kg/m³, tùy chọn chống cháy UL 94 HF-1 và dẫn điện chống tĩnh điện (lưu ý: không bao gồm PORON).",
    badges: [
      "Tỷ trọng 18–80 kg/m³",
      "Mút lưới lọc 10–80 PPI",
      "Tiêu âm NRC 0.40–0.85",
      "Chuyên phối keo có màng nền chống thấm",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Cán keo một mặt",
      "Cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo một mặt / Cán keo hai mặt",
      },
      {
        label: "Phân loại vật liệu",
        value: "Hệ polyether (kháng thủy phân) / Hệ polyester (lỗ mịn kháng dầu)",
        sub: "Lưu ý rõ: không bao gồm polyurethane vi lỗ PORON",
      },
      {
        label: "Mật độ lỗ & lưu lượng gió",
        value: "Mút lưới lọc 10 / 20 / 30 / 45 / 60 / 80 PPI",
        sub: "Độ thoáng khí 25.5 (10 PPI) ~ 6.5 (80 PPI) cfm",
      },
      {
        label: "Tiêu âm & chịu nhiệt",
        value: "NRC 0.40–0.85 · Chịu nhiệt liên tục -40 ~ +90/100°C",
      },
      {
        label: "Cấp chống cháy",
        value: "Tùy chọn UL 94 HF-1 / UL 900 / FMVSS 302",
      },
      {
        label: "Giới hạn keo mặt sau",
        value:
          "Chỉ phối 9 mã băng keo có màng nền tissue/PET chống thấm keo",
        sub: "Tuyệt đối không dùng băng keo chuyển lớp không màng nền (467MP/9471LE/9472LE)",
      },
    ],
    highlightsHeading:
      "Vì sao lọc bụi, tiêu âm âm học và đệm thùng máy chọn mút PU cắt bế theo yêu cầu",
    highlights: [
      {
        title: "Mút lưới lọc thông thoáng 10–80 PPI, độ rỗng 97% lọc bụi lưu lượng lớn",
        body: "Xử lý phá màng vách ô bằng nhiệt/hóa chất giúp kiểm soát chuẩn mật độ lỗ PPI và lưu lượng gió cfm — chuyên cho quạt máy chủ, máy chiếu và cửa hút gió gia dụng.",
      },
      {
        title: "Chuyên phối băng keo có màng nền chống thấm + quy trình cán ép nhẹ",
        body: "Tuyển chọn 9 mã keo có màng nền như DIC 8800CH, tesa 4965, 3M 9448A/9495LE; trục ép chỉ nén 10–15% để không làm bẹp lỗ mút.",
      },
      {
        title: "Dao bế góc sắc thấp / dao rung CNC, triệt tiêu sập mép rụng vụn",
        body: "Hàng mỏng (1–5 mm) dùng dao bén góc 20°–30° + đệm đẩy cứng, hàng dày (5–10 mm) cắt dao rung CNC kèm hệ thống hút bụi khử tĩnh điện tránh mạt mút dính mặt keo.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Cơ chế thấm xuyên keo trên mút lỗ hở (Strike-Through)",
        body: "Bản thân polymer PU có năng lượng bề mặt ~38–43 mN/m, nhưng diện tích tiếp xúc thực của mút lỗ hở chỉ chiếm 5%–25% diện tích danh định. Cấm dùng keo chuyển lớp không màng nền (467MP / 468MP / 9471LE / 9472LE) vì keo sẽ chui vào lỗ rỗng gây bong hoặc thấm bẩn mặt kia.",
      },
      {
        title: "Chặn thấm bằng màng nền + cán tiếp xúc lực nhẹ",
        body: "Bắt buộc dùng băng keo hai mặt dày có độ dính ban đầu cao cùng màng nền giấy tissue, không dệt hoặc PET để tạo lớp chắn vật lý và khóa giãn; chỉnh trục ép nhẹ (nén 10–15%) tránh ép xẹp cấu trúc ô.",
      },
      {
        title: "Khuyến nghị ghi chú bản vẽ cho mút lọc bụi",
        body: "Khi gửi bản vẽ hỏi giá mút lưới lọc bụi, nên ghi rõ mật độ PPI, lưu lượng gió mục tiêu (cfm), hệ polyether/polyester và nhu cầu chống cháy UL 94 HF-1 hay viền keo định vị.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn xốp PU",
    pitfalls: [
      {
        tag: "Mủn bột trong môi trường ẩm nhiệt",
        question:
          "Vì sao mút dùng sau 2 năm bị bết dính và rã thành bột (mủn hóa)?",
        answer:
          "Thường do dùng nhầm mút PU hệ polyester trong môi trường ẩm hoặc đọng sương gây thủy phân nhóm este. Mọi ứng dụng gặp hơi ẩm, ngưng tụ nóng lạnh hoặc khí hậu ven biển bắt buộc chọn PU hệ polyether kháng thủy phân, hoặc nâng cấp lên xốp ô kín EVA / EPDM.",
        keyPoint: "Môi trường ẩm nhiệt → Chọn PU polyether hoặc xốp ô kín",
      },
      {
        tag: "Gợi ý mã keo tối ưu nhất cho mút PU",
        question:
          "Cán keo cho mút PU mã nào bám chắc nhất mà sau này vẫn bóc sửa sạch keo?",
        answer:
          "Nếu cần bóc sạch nguyên tấm không rách để tái chế hoặc bảo trì, chọn DIC 8800CH đạt chuẩn UL 969; yêu cầu VOC thấp và bền trượt ô tô chọn tesa 4965; dán lên vỏ PP/sơn tĩnh điện chọn 3M 9495LE có màng chắn PET.",
        keyPoint:
          "Bóc sửa chuẩn mực chọn DIC 8800CH · VOC thấp chọn tesa 4965 · Vỏ LSE chọn 3M 9495LE",
        relatedProductId: "dic-8800ch",
        relatedProductLabel: "Xem DIC 8800CH",
      },
    ],
    dieCutForms: [
      "Mút chắn bụi loa / micro",
      "Mút lọc bụi quạt 10–80 PPI",
      "Đệm mút tiêu âm giảm ồn (keo một/hai mặt)",
      "Cắt dao rung CNC cho hàng dày",
      "Dán keo viền cục bộ (không bịt vùng thoáng khí)",
    ],
  },

  // -------------------------------------------------------------------------
  // #26 EPDM Foam
  // -------------------------------------------------------------------------
  "epdm-foam": {
    officialName:
      "Gioăng đệm xốp cao su EPDM ô kín / bán ô kín (ASTM D1056 2A1–2A5)",
    title: "Gioăng xốp cao su EPDM làm kín chịu thời tiết",
    lead: "Cung cấp đủ quy cách không keo, cán keo một mặt và hai mặt; chịu nhiệt ngoài trời -40~120°C, kháng ozone, tia UV và chống thấm xuất sắc (>10 năm ngoài trời không nứt rạn) — chuyên cho pack pin xe điện, tủ viễn thông/lưu trữ năng lượng ngoài trời, cửa ô tô và tủ điện công nghiệp.",
    badges: [
      "ASTM D1056 2A1–2A5",
      "Chịu nhiệt liên tục -40 ~ +120°C",
      "Kháng UV/ozone >10 năm",
      "Chuyên phối keo màng PET chắn dầu",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Cán keo một mặt",
      "Cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo một mặt / Cán keo hai mặt",
      },
      {
        label: "Cấp độ cứng & lực nén",
        value: "ASTM D1056 2A1 (mềm) đến 2A5 (cứng)",
        sub: "Tải nén 25% từ 14–172 kPa, tỷ trọng 65–350 kg/m³",
      },
      {
        label: "Dải độ dày",
        value: "Tiêu chuẩn 1.0–10 mm (xẻ cuộn)",
      },
      {
        label: "Dải nhiệt rộng & bền ngoài trời",
        value: "-40 ~ +120°C (tức thời 130–150°C)",
        sub: "Kháng ozone ASTM D1171 72h không nứt, tuổi thọ ngoài trời >10 năm",
      },
      {
        label: "Chống nước & chống cháy",
        value: "Hút nước chân không ô kín ≤5% (điển hình 1–3%)",
        sub: "Tùy chọn hỗn hợp EPDM/CR chống cháy đạt UL 94 HF-1 / V-0",
      },
      {
        label: "Giới hạn kháng hóa chất",
        value: "Chịu nước / hơi nước / axit kiềm; không chịu dầu khoáng, nhiên liệu và dung môi thơm",
      },
    ],
    highlightsHeading:
      "Vì sao tủ lưu trữ năng lượng ngoài trời, pack pin xe điện và cửa ô tô ưu tiên xốp EPDM",
    highlights: [
      {
        title: "Chủ lực chịu thời tiết ngoài trời thực thụ, kháng UV ozone >10 năm không nứt",
        body: "Mạch chính EPDM bão hòa không ngại nắng gắt, mưa axit, ozone và chu kỳ nóng lạnh -40~120°C — thay thế hoàn hảo EVA và mút thường vốn nhanh lão hóa ngoài trời.",
      },
      {
        title: "Đầy đủ dòng ô kín 2A1–2A5 và bán ô kín lực đóng cửa cực nhẹ",
        body: "Làm kín tủ ngoài trời IP65–IP67 chọn ô kín 2A2/2A3; cửa xe/pack pin cần lực ép đóng cực nhẹ và kín nước khi nén 50–70% chọn EPDM bán ô kín.",
      },
      {
        title: "Gọt da hai mặt + cán không lực căng bằng keo màng chắn PET, chống co bong",
        body: "Làm sạch bột talc và hiện tượng nở sáp trước khi cán, cán không lực căng với tesa 4965 có màng chắn dầu và ủ ổn định 24 h trước khi bế tinh, giữ chuẩn kích thước khung gioăng dài.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Năng lượng bề mặt cực thấp (~22–30 mN/m) + tiết dầu hóa dẻo",
        body: "Dầu parafin hóa dẻo và sáp chống lão hóa tiếp tục di trú ra bề mặt khi lão hóa nhiệt 60–85°C, phá hủy làm nhão keo giấy tissue không màng chắn hoặc hệ 200MP dẫn đến bong trễ.",
      },
      {
        title: "Nguyên tắc vàng chọn keo cho EPDM",
        body: "Bắt buộc dùng băng keo có màng chắn đặc (PET) và kháng chất hóa dẻo hoặc chuyên LSE: ưu tiên số 1 tesa 4965 (chuyên EPDM), kế đến EPDM ít dầu/lưu hóa peroxide có thể dùng 3M 9495LE / 9472LE (phải test lão hóa 70–85°C×168h).",
      },
      {
        title: "Gọt da chống nở sáp & cắt hàng dày không vát mép",
        body: "Trước khi cán keo phải xác nhận đã gọt da hai mặt hoặc làm sạch lớp nở sáp; gioăng dày >8 mm khuyến nghị cắt dao rung CNC hoặc tia nước để loại bỏ vát mép do ép khuôn dao.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn xốp EPDM",
    pitfalls: [
      {
        tag: "Cấm dùng trong môi trường dầu",
        question:
          "Gioăng EPDM có tiếp xúc được với dầu máy, dầu diesel hay mỡ bôi trơn không?",
        answer:
          "Tuyệt đối không! EPDM cực bền với nước, hơi nước và axit kiềm nhưng hoàn toàn không chịu dầu khoáng, nhiên liệu và dung môi thơm — tiếp xúc sẽ trương nở hỏng ngay. Môi trường có dầu hãy đổi sang silicone, FKM hoặc NBR.",
        keyPoint: "EPDM không chịu dầu khoáng/nhiên liệu → Cấm dùng nơi tiếp xúc dầu",
      },
      {
        tag: "Test lão hóa nhiệt cho keo mặt sau",
        question:
          "Vì sao gioăng EPDM có keo kéo ở nhiệt độ phòng rất chắc nhưng vào xe phơi nắng hè lại bung sạch?",
        answer:
          "Đó chính là hiện tượng di trú dầu hóa dẻo khi gặp nhiệt. Keo giấy tissue thường dính ban đầu tốt ở nhiệt phòng nhưng sau vài ngày nướng 60–85°C dầu tiết ra sẽ phá hủy lớp keo. Bắt buộc ưu tiên tesa 4965 màng đỏ PET chắn dầu và test lão hóa 70–85°C.",
        keyPoint: "Keo cho EPDM ưu tiên tesa 4965 (màng đỏ PET chắn dầu)",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "Xem tesa 4965",
      },
    ],
    dieCutForms: [
      "Khung gioăng kín IP65–IP67 tủ lưu trữ năng lượng / viễn thông",
      "Đệm làm kín chống cháy pack pin xe điện",
      "Gioăng kín chịu thời tiết cửa / đèn ô tô",
      "Bế đứt nửa bỏ phế keo màng chắn một / hai mặt",
      "Cắt dao rung CNC / tia nước không vát mép hàng dày",
    ],
  },

  // -------------------------------------------------------------------------
  // #27 Silicone Pad
  // -------------------------------------------------------------------------
  "silicone-pad": {
    officialName:
      "Tấm và chân đế cao su silicone lưu hóa đặc (VMQ lưu hóa peroxide / platinum / UL 94 V-0)",
    title: "Đệm silicone / Chân đế chống trượt & gioăng chịu nhiệt cao su silicone",
    lead: "Cung cấp miếng trần không keo và bản cán keo một/hai mặt sau xử lý bằng chất xử lý silicone chuyên dụng (hỗ trợ đặt hàng keo AB silicone không cần primer theo yêu cầu); độ cứng Shore A 30°–70°, chịu nhiệt -60~200°C, tùy chọn cấp thực phẩm FDA/LFGB và chống cháy UL 94 V-0.",
    badges: [
      "Shore A 30°–70° (chủ lực 40°/50°/60°)",
      "Chịu nhiệt -60 ~ +200°C",
      "Tùy chọn cấp thực phẩm FDA / LFGB",
      "Tùy chọn chống cháy UL 94 V-0",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Xử lý primer silicone + cán keo một mặt",
      "Xử lý primer silicone + cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo có primer silicone / Đặt keo AB silicone theo yêu cầu",
      },
      {
        label: "Độ cứng tiêu chuẩn",
        value: "Shore A 30°–70° (sẵn kho 40° / 50° / 60°)",
      },
      {
        label: "Độ dày & dung sai",
        value: "0.3–10.0 mm (cuộn cán mỏng ±0.05–0.15 mm)",
      },
      {
        label: "Dải nhiệt cực rộng",
        value: "-60 ~ +200°C (tức thời +230–250°C)",
      },
      {
        label: "Cách điện",
        value:
          "Cường độ điện môi 18–25 kV/mm · Điện trở suất khối 10¹⁴–10¹⁵ Ω·cm",
      },
      {
        label: "Giới hạn năng lượng bề mặt",
        value: "20–24 mN/m · Không thể dán thẳng mọi loại keo acrylic",
        sub: "Bắt buộc xử lý bằng chất xử lý silicone chuyên dụng hoặc đặt keo AB silicone",
      },
    ],
    highlightsHeading:
      "Vì sao chân đế chống trượt, gioăng nhiệt cao và đệm thực phẩm chọn silicone lưu hóa chuyên nghiệp",
    highlights: [
      {
        title: "Dải nhiệt cực rộng -60 ~ +200°C cùng cách điện 18–25 kV/mm",
        body: "Không cứng giòn ở nhiệt âm, biến dạng nén dư ở 200°C vẫn thấp ở mức 9–18% — đáp ứng hoàn hảo khoang nóng gia dụng, pin năng lượng mới và làm kín nguồn cao áp.",
      },
      {
        title: "Hai tuyến cung ứng: lưu hóa thứ cấp peroxide & cấp thực phẩm platinum FDA",
        body: "Cấp công nghiệp sấy lưu hóa thứ cấp 200°C×2–4 h khử mùi và ổn định kích thước; ứng dụng thực phẩm/y tế cấp dòng lưu hóa platinum không mùi ít chiết tách (FDA 21 CFR 177.2600 / LFGB).",
      },
      {
        title: "Quy trình keo chống bong hoàn thiện + phủ màng chống bụi & khuôn ăn mòn",
        body: "Cung cấp đồng thời giải pháp tối ưu chi phí (chất xử lý organosilane + 7 mã acrylic chủ lực) và giải pháp cao cấp (keo AB silicone không primer); mặt ngoại quan phủ màng bảo vệ chống tĩnh điện trước khi bế để không bám bụi.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title:
          "Quy trình 1: Chất xử lý silicone chuyên dụng + băng keo acrylic (chủ lực sản lượng lớn tối ưu chi phí)",
        body: "Tẩy dầu bằng IPA/n-heptane → quét chất xử lý organosilane / nhựa silicone chuyên dụng chờ khô 3–10 min → cán ép trục nhiệt 50–60°C với 3M 9495LE / 9448A / tesa 4965 / Crown 613... → ủ 24–72 h, kéo thử rách thân silicone chứ không bong mặt keo.",
      },
      {
        title: "Quy trình 2: Đặt gia công băng keo hai mặt AB silicone không cần primer",
        body: "Với yêu cầu zero VOC, loại trừ sai số quét primer hoặc làm việc dài hạn >150°C, nhà máy đặt mua băng keo AB chuyên dụng (một mặt keo silicone + một mặt keo acrylic, đi kèm màng lót fluorosilicone chống dính chết).",
      },
      {
        title: "Chống bám bụi và chống vát mép khi cắt bế khuôn",
        body: "Silicone rất dễ tích tĩnh điện hút bụi, nên phủ màng bảo vệ chống tĩnh điện lên mặt ngoại quan trước khi bế; silicone đặc ≥2.0 mm nên dùng khuôn ăn mòn độ cứng cao hoặc khuôn khắc CNC để giảm vát mép, đồng thời xác nhận tấm gốc đã lưu hóa thứ cấp.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi dán keo & chọn đệm silicone",
    pitfalls: [
      {
        tag: "Dùng nhầm primer",
        question:
          "Quét 3M Primer 94 hoặc K520 lên đệm silicone rồi dán băng keo hai mặt có được không?",
        answer:
          "Hoàn toàn không có tác dụng! 3M Primer 94 và K520 chỉ dành cho nhựa PP/PE và cao su EPDM, không tạo cầu nối hóa học với khung siloxane của silicone. Bắt buộc dùng chất xử lý bề mặt organosilane/nhựa silicone chuyên dụng cho silicone.",
        keyPoint:
          "Primer 94 / K520 vô hiệu trên silicone — bắt buộc dùng primer chuyên dụng cho silicone",
      },
      {
        tag: "Phối keo chịu nhiệt cho đệm silicone",
        question:
          "Bản thân đệm silicone chịu 200°C, sau khi cán keo cả miếng có chịu được 200°C không?",
        answer:
          "Không! Giới hạn nhiệt của thành phẩm có keo bị quyết định bởi lớp băng keo (ví dụ 9448A dài hạn 70°C, 9495LE 93°C, tesa 4965 100°C, 467MP/468MP 149°C). Nếu làm việc liên tục >150°C, hãy đổi sang lắp ngàm không keo hoặc đặt băng keo AB gốc silicone toàn phần.",
        keyPoint:
          "Mức chịu nhiệt quyết định bởi lớp keo; dưới 150°C ưu tiên primer silicone + 467MP/468MP",
        relatedProductId: "3m-468mp",
        relatedProductLabel: "Xem 3M 468MP (dài hạn 149°C)",
      },
    ],
    dieCutForms: [
      "Chân đế silicone chống trượt (tròn / vuông / bán cầu ép khuôn)",
      "Bế đứt nửa bỏ phế sau xử lý primer một / hai mặt keo",
      "Đệm ngoại quan phủ màng bảo vệ chống tĩnh điện",
      "Đệm làm kín chống cháy UL 94 V-0 cho pin / nguồn",
      "Gioăng cấp thực phẩm FDA lưu hóa platinum",
    ],
  },

  // -------------------------------------------------------------------------
  // #28 Fish Paper
  // -------------------------------------------------------------------------
  "fish-paper": {
    officialName:
      "Giấy sợi lưu hóa cách điện cấp điện / Giấy cá (Fishpaper · IEC 60667 / ASTM D710)",
    title: "Tấm cách điện giấy cá (đệm cực dương pin lithium & vách ngăn pack pin)",
    lead: "Cung cấp đủ quy cách không keo, cán keo một mặt và hai mặt; sẵn kho độ dày 0.13–0.50 mm, cấp chịu nhiệt UL Class A 105°C, độ dày 0.25 mm chịu đánh thủng 4–6 kV, tùy chọn chống cháy UL 94 V-0 và cấp pin ít clo — chống đâm thủng ba via mối hàn điểm.",
    badges: [
      "Sẵn kho nhiều độ dày 0.13–0.50 mm",
      "0.25 mm đánh thủng 4–6 kV",
      "UL Class A 105°C",
      "Tùy chọn UL 94 V-0 & cuộn dán tự động",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Cán keo một mặt",
      "Cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo một mặt / Cán keo hai mặt",
        sub: "Hỗ trợ cuộn chuyên dụng máy dán vòng cách điện tự động cell 18650/21700",
      },
      {
        label: "Độ dày phổ biến",
        value: "0.13 / 0.18 / 0.20 / 0.25 / 0.30 / 0.35 / 0.50 mm",
        sub: "≤0.30 mm dung sai ±0.03–0.05 mm",
      },
      {
        label: "Màu sắc & chống cháy",
        value: "Xanh ngọc chủ lực / Xám đậm / Trắng ngà / Đen",
        sub: "Tiêu chuẩn UL 94 HB; pack pin tùy chọn UL 94 V-0 (≥0.20 mm)",
      },
      {
        label: "Điện áp đánh thủng (khô)",
        value: "0.20 mm: 3–5 kV · 0.25 mm: 4–6 kV",
        sub: "Kháng hồ quang 75–125 s · CTI 400–599 V (PLC 1)",
      },
      {
        label: "Cấp chịu nhiệt",
        value: "UL Class A (105°C) · Ngắn hạn 120°C",
      },
      {
        label: "Kiểm soát ion clo",
        value: "≤500 mg/kg cấp pin ít clo (chống ăn mòn thanh niken/đồng)",
      },
    ],
    highlightsHeading:
      "Vì sao pack pin lithium động lực và tấm cách điện nguồn ưu tiên giấy cá",
    highlights: [
      {
        title: "Cấu trúc sợi lưu hóa đặc chắc, chống đâm thủng ba via mối hàn điểm",
        body: "So với màng nhựa thường dễ bị gai mối hàn chọc thủng gây chập mạch, giấy cá kết hợp độ dai cao và khả năng kháng hồ quang 75–125 s — chuẩn mực vòng đệm cực dương cell 18650/21700.",
      },
      {
        title: "Năng lượng bề mặt phân cực cao (>45 mN/m), tương thích trọn bộ 16 mã keo mỏng",
        body: "Từ cuộn dán vòng cực dương tự động phủ keo kinh tế đến ghép 3M 9495MP (7.8 kV) / 9495LE (7.1 kV dán vỏ pin PP) đều cán chắc ổn định.",
      },
      {
        title: "Khuôn bế tròn độ cứng cao / khuôn dập kim loại + giấy lót glassine chống đứt dây",
        body: "Vòng đệm 18650/21700 sản lượng lớn dùng giấy lót glassine ≥80g hoặc màng PET, tương thích mượt máy dán tự động tốc độ cao không đứt băng không lệch lỗ.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Cực dễ cán keo (>45–50 mN/m), tương thích cả 16 mã keo mỏng",
        body: "Bề mặt cellulose phân cực thân thiện toàn bộ 16 mã keo acrylic trong danh mục (cần siêu mỏng 48 μm đạt UL 969 chọn tesa 4972). Pack pin UL V-0 nên phối keo UL không halogen.",
      },
      {
        title: "Quy chuẩn bảo quản chống ẩm (40–60% RH)",
        body: "Trên 70% RH giấy nở cong vênh và điện trở cách điện tụt 2–3 bậc; dưới 25% RH quá khô dễ gãy khi bẻ gập. Thành phẩm phải bọc túi chống ẩm bảo quản tại 15–30°C, 40–60% RH.",
      },
      {
        title: "Khuôn chịu mài mòn & cấn gập xuôi chiều sợi",
        body: "Giấy cá cứng làm mòn nhanh khuôn dao thường, lô lớn cần dùng khuôn bế tròn độ cứng cao hoặc khuôn dập kim loại; đường cấn bẻ 90° cần bố trí song song chiều dọc sợi (MD) tránh nứt gãy.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn giấy cá cách điện",
    pitfalls: [
      {
        tag: "Cách điện môi trường ẩm vs phim Mylar",
        question:
          "Môi trường ẩm cao dài ngày hoặc cần điện áp chịu đựng >10 kV nên chọn giấy cá hay phim Mylar?",
        answer:
          "Chọn phim Mylar (BOPET). Giấy cá hút ẩm làm sụt điện trở suất khối và chịu nhiệt liên tục tối đa 105°C; trong khi phim Mylar hút nước 24h <0.6%, cấp Class B 130°C và độ dày 0.125 mm đánh thủng tới 13 kV — vượt trội cho nguồn xung ẩm cao áp cao.",
        keyPoint: "Chống ẩm cao áp / cách điện 130°C → Nâng cấp phim Mylar (BOPET)",
        relatedProductId: "mylar-pet-film",
        relatedProductLabel: "So sánh phim Mylar (BOPET)",
      },
      {
        tag: "Dán lên khung vỏ pin nhựa PP",
        question:
          "Giấy cá dán lên khay giá đỡ pin bằng nhựa PP hay bị bong mép thì xử lý sao?",
        answer:
          "Mặt giấy cá không kén keo, nhưng mặt đối diện là nhựa PP năng lượng bề mặt thấp! Bắt buộc dùng 3M 9495LE (kèm điện áp đánh thủng 7.1 kV), 3M 9472LE hoặc Crown 613 chịu 120°C.",
        keyPoint:
          "Giấy cá dán vỏ nhựa PP → Chọn 3M 9495LE / 9472LE / Crown 613",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "Xem 3M 9495LE",
      },
    ],
    dieCutForms: [
      "Cuộn vòng cách điện dán tự động cell 18650 / 21700",
      "Tấm vách ngăn cách điện pack pin túi / lăng trụ",
      "Bế đứt nửa bỏ phế trên tờ keo một / hai mặt",
      "Tấm chắn cách điện cấn gập xuôi thớ",
      "Chi tiết chống cháy UL 94 V-0 theo bản vẽ",
    ],
  },

  // -------------------------------------------------------------------------
  // #29 Mylar PET Film (BOPET)
  // -------------------------------------------------------------------------
  "mylar-pet-film": {
    officialName:
      "Màng cách điện polyester kéo giãn hai chiều BOPET (trong suốt / trắng sữa / đen mờ / chống cháy không halogen FR-PET VTM-0)",
    title:
      "Phim Mylar (BOPET trong / trắng sữa / đen mờ / chống cháy UL 94 VTM-0)",
    lead: "Cung cấp đủ quy cách không keo, cán keo một/hai mặt và hộp cách điện cấn bẻ gập 3D; sẵn kho độ dày 0.05–0.35 mm, chuẩn IEC Class B 130°C, 0.125 mm chịu đánh thủng 13 kV, hầu như không hút ẩm, tương thích trọn bộ 16 mã keo mỏng.",
    badges: [
      "Đủ độ dày 0.05–0.35 mm",
      "0.125 mm đánh thủng ~13 kV",
      "IEC Class B 130°C",
      "Tùy chọn FR-PET VTM-0 không halogen",
    ],
    supplyModes: [
      "Miếng trần không keo",
      "Cán keo một mặt",
      "Cán keo hai mặt",
    ],
    quickSpecs: [
      {
        label: "Quy cách cung cấp",
        value: "Không keo / Cán keo một mặt / Cán keo hai mặt / Hộp bẻ gập 3D",
      },
      {
        label: "Bốn dòng sản phẩm chính",
        value:
          "Trong suốt · Trắng sữa/mờ · Đen mờ cách điện · Chống cháy không halogen FR-PET",
        sub: "Dòng chống cháy đạt UL 94 VTM-0 (0.05–0.20) / V-0 (≥0.25)",
      },
      {
        label: "Độ dày tiêu chuẩn",
        value: "0.050 / 0.075 / 0.100 / 0.125 / 0.188 / 0.250 / 0.350 mm",
      },
      {
        label: "Điện áp đánh thủng xoay chiều",
        value: "0.05 mm 7–8 kV · 0.125 mm 13 kV · 0.25 mm 19 kV",
      },
      {
        label: "Chịu nhiệt & chống ẩm",
        value: "Class B 130°C (-40~130/150°C) · Hút nước <0.6%",
      },
      {
        label: "Độ tương thích keo mặt sau",
        value: "Năng lượng bề mặt cao (42–44 mN/m) · Hợp cả 16 mã keo mỏng",
        sub: "Chọn mã keo phụ thuộc hoàn toàn vào vỏ dán đối diện và nhiệt độ làm việc",
      },
    ],
    highlightsHeading:
      "Vì sao nguồn xung, bộ sạc và động cơ máy biến áp ưu tiên phim cách điện Mylar",
    highlights: [
      {
        title: "0.125 mm đánh thủng tới 13 kV, chống ẩm cực kỳ ổn định",
        body: "Độ hút nước 24h dưới 0.6%, điện trở suất khối đạt 10¹⁶–10¹⁸ Ω·cm — vượt qua mọi bài kiểm tra an toàn chịu áp cao trong vận chuyển đường biển ẩm và nguồn xung.",
      },
      {
        title: "Dao cấn đầu tròn tạo hình chụp cách điện 3D chữ L/U chuẩn xác",
        body: "Dùng dao cấn bo tròn R 0.7–1.0 mm hoặc cấn đứt nét để tạo hình hộp cách điện bẻ gập 90°–180°, đồng thời kiểm thử chịu áp ngay trên nếp gập ở mẫu đầu tiên.",
      },
      {
        title: "Tương thích cả 16 mã keo mỏng, tự do phối keo theo vỏ máy đối diện",
        body: "Bề mặt nhóm este phân cực đạt 42–44 mN/m, hỗ trợ dán keo toàn mặt hoặc cục bộ phần tai gài, khớp chính xác từ vỏ kim loại, nhựa PP đến bẻ gập mặt cong.",
      },
    ],
    surfaceEnergyNotes: [
      {
        title: "Nền dán lý tưởng (42–44 mN/m), hợp toàn bộ 16 mã keo mỏng",
        body: "Lựa chọn mã keo phụ thuộc hoàn toàn vào vật liệu vỏ đối diện và nhiệt độ: dán kim loại chịu nhiệt chọn 3M 467MP / 9495MP; dán vỏ PP/sơn tĩnh điện chọn 3M 9495LE / 9472LE; PET siêu mỏng 48 μm chọn tesa 4972; hàn reflow 260°C chọn tesa 8853; chống bật mép sau bẻ gập chọn 3M 9495LE / tesa 4965. Mặt mờ nhám nên dùng keo dày ≥50 μm.",
      },
      {
        title: "Quy trình cấn gập 3D chống đánh thủng điện",
        body: "Mylar dày 0.188–0.35 mm tuyệt đối không dùng dao bén cấn gập (làm đứt rách bề mặt gây rò đánh thủng); bắt buộc dùng dao cấn đầu tròn (R 0.7–1.0 mm) và kiểm chứng chịu áp tại đường gập.",
      },
      {
        title: "Khuôn độ cứng cao & khử tĩnh điện chống dính bụi",
        body: "Mylar trắng sữa TiO₂ và bản chống cháy dày khá mài dao; sản lượng >50,000 chiếc cần dùng khuôn khắc/ăn mòn độ cứng cao hoặc khuôn dập liên hoàn kim loại kèm thanh ion thổi chống hút bụi dính tờ.",
      },
    ],
    pitfallsHeading: "Tránh sai sót khi chọn & phối keo cho phim Mylar",
    pitfalls: [
      {
        tag: "Bật mép sau bẻ gập",
        question:
          "Tấm Mylar bẻ chữ L/U dán lên vỏ máy vài ngày sau hay bị bật góc thì khắc phục sao?",
        answer:
          "Màng PET sau bẻ gập luôn tạo lực đàn hồi bật ngược, băng keo giấy tissue thường khó giữ lâu. Keo mặt sau cho Mylar bẻ gập ưu tiên băng keo màng PET chịu cắt cao như 3M 9495LE hoặc tesa 4965 để chống giãn và chống hở mép.",
        keyPoint:
          "Chống bật góc sau bẻ gập → Chọn lõi PET 3M 9495LE hoặc tesa 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "Xem 3M 9495LE",
      },
      {
        tag: "Dán điện tử chính xác 0.10 mm",
        question:
          "Trong điện thoại / adapter cần băng keo màng PET trong chống giãn, lực bóc cao cho Mylar thì chọn mã nào?",
        answer:
          "Nếu không qua hàn reflow 260°C, hãy chọn màng PET trong suốt siêu mỏng 48 μm tesa 4972 (200°C ngắn hạn / 100°C dài hạn, UL 969) cho đường bế sắc gọn; nếu cần qua lò hàn 260°C chuyển sang tesa 8853 (50 μm).",
        keyPoint:
          "PET 48 μm không qua lò → tesa 4972; hàn reflow 260°C → tesa 8853",
        relatedProductId: "tesa-4972",
        relatedProductLabel: "Xem tesa 4972",
      },
    ],
    dieCutForms: [
      "Chụp cách điện cấn bẻ gập 3D cho nguồn xung",
      "Tấm lót cách điện adapter / PCB (dán keo cục bộ)",
      "Tấm chống cháy không halogen UL 94 VTM-0",
      "Phim Mylar đen mờ chắn sáng quang học",
      "Đệm nhiều lỗ sản lượng lớn dập khuôn kim loại liên hoàn",
    ],
  },
};
