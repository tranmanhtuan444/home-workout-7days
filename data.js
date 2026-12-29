// Dữ liệu giáo án tập luyện tại nhà 7 ngày cho nam giới thể trạng trung bình
// Dụng cụ chính: Bộ bảng chống đẩy đa dụng 4 màu (Xanh dương, Đỏ, Vàng, Xanh lá)

const BOARD_COLORS = {
  blue: {
    id: 'blue',
    name: 'Xanh dương',
    muscle: 'Ngực (Chest)',
    hex: '#3b82f6',
    bg: 'rgba(59, 130, 246, 0.14)',
    border: 'rgba(59, 130, 246, 0.45)',
    tip: 'Đặt tay cầm vào khe màu xanh dương. Góc mở rộng kích thích ngực ngoài, góc hẹp hơn nhấn ngực giữa.'
  },
  red: {
    id: 'red',
    name: 'Đỏ',
    muscle: 'Vai (Shoulders)',
    hex: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.14)',
    border: 'rgba(239, 68, 68, 0.45)',
    tip: 'Đặt tay cầm vào khe màu đỏ (góc xoay hướng chéo). Siết vai và tránh nhún vai sát tai.'
  },
  yellow: {
    id: 'yellow',
    name: 'Vàng',
    muscle: 'Lưng (Back)',
    hex: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.45)',
    tip: 'Đặt tay cầm vào khe màu vàng (cầm dọc/chéo lưng). Tập trung ép bả vai và giữ lõi chắc chắn.'
  },
  green: {
    id: 'green',
    name: 'Xanh lá',
    muscle: 'Tay sau (Triceps)',
    hex: '#22c55e',
    bg: 'rgba(34, 197, 94, 0.14)',
    border: 'rgba(34, 197, 94, 0.45)',
    tip: 'Đặt tay cầm vào khe màu xanh lá (cầm sát thân). Khuỷu tay khép dọc sườn để cô lập tay sau.'
  },
  bodyweight: {
    id: 'bodyweight',
    name: 'Trọng lượng cơ thể',
    muscle: 'Đa nhóm cơ',
    hex: '#a855f7',
    bg: 'rgba(168, 85, 247, 0.14)',
    border: 'rgba(168, 85, 247, 0.45)',
    tip: 'Không cần cắm tay cầm hoặc tận dụng cạnh bảng/ghế/khăn tắm tại nhà để tăng hiệu quả.'
  },
  kegel: {
    id: 'kegel',
    name: 'Kegel',
    muscle: 'Cơ sàn chậu',
    hex: '#14b8a6',
    bg: 'rgba(20, 184, 166, 0.14)',
    border: 'rgba(20, 184, 166, 0.45)',
    tip: 'Thở đều, không nín thở, không gồng mông hay đùi trong. Tập trung nâng giữ nhẹ nhàng cơ sàn chậu.'
  },
  recovery: {
    id: 'recovery',
    name: 'Phục hồi',
    muscle: 'Giãn cơ & Linh hoạt',
    hex: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.45)',
    tip: 'Kéo giãn ở ngưỡng căng dễ chịu, thở chậm sâu bằng mũi và thả lỏng vai cổ.'
  }
};

const WORKOUT_PLAN = [
  {
    day: 1,
    shortLabel: 'Ngày 1',
    weekday: 'Thứ 2',
    title: 'Ngực & Tay sau',
    subtitle: 'Push A — Xây nền tảng sức đẩy & độ dày thân trên',
    muscles: ['Ngực', 'Tay sau', 'Kegel'],
    boardFocus: ['blue', 'green'],
    duration: '35–40 phút',
    intensity: 'Trung bình',
    calories: '~220 kcal',
    summary: 'Tập trung tối đa vào bảng đẩy đa dụng với 2 khe màu Xanh dương (Ngực) và Xanh lá (Tay sau). Giữ thân người thẳng từ đầu tới gót chân.',
    kegelConfig: {
      title: 'Kegel Cơ bản — Nhận diện & Siết giữ',
      protocolText: 'Siết giữ 3s • Thả lỏng 3s • 10 lần/hiệp',
      rounds: 3,
      repsPerRound: 10,
      holdSec: 3,
      releaseSec: 3,
      pattern: 'steady'
    },
    exercises: [
      {
        id: 'd1-e1',
        name: 'Khởi động khớp vai, cổ tay & lồng ngực',
        category: 'warmup',
        tag: 'Khởi động',
        colorKey: 'recovery',
        sets: '1 vòng',
        reps: '5 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Xoay cổ tay, khuỷu tay, khớp vai mỗi hướng 15 vòng.',
          'Đánh tay mở ngực chéo trước thân 20 lần.',
          'Chống tay tường hít thở sâu, 10 nhịp đẩy bả vai (wall scapular push-up).'
        ],
        tip: 'Không bỏ qua khởi động cổ tay trước khi cầm tay cầm bảng đẩy.'
      },
      {
        id: 'd1-e2',
        name: 'Chống đẩy bảng góc Xanh dương (Rộng)',
        category: 'main',
        tag: 'Ngực ngoài',
        colorKey: 'blue',
        sets: '4 hiệp',
        reps: '10–12 lần',
        rest: '75s',
        restSec: 75,
        steps: [
          'Cắm 2 tay cầm vào cặp khe Xanh dương ngoài cùng.',
          'Siết bụng, mông thẳng hàng. Hạ ngực xuống chậm (2 giây) gần chạm mặt bảng.',
          'Đẩy mạnh lên, thở ra ở pha đẩy lên và siết ngực 1 giây trên đỉnh.'
        ],
        tip: 'Nếu mới bắt đầu chưa đủ 10 cái, hạ gối chạm sàn (Knee Push-up) nhưng giữ lưng thẳng.'
      },
      {
        id: 'd1-e3',
        name: 'Chống đẩy bảng góc Xanh dương (Hẹp / Trong)',
        category: 'main',
        tag: 'Ngực giữa',
        colorKey: 'blue',
        sets: '3 hiệp',
        reps: '8–10 lần',
        rest: '75s',
        restSec: 75,
        steps: [
          'Chuyển tay cầm vào cặp khe Xanh dương phía trong để nhấn sâu rãnh ngực.',
          'Khuỷu tay mở góc khoảng 45 độ so với thân, tránh bè ngang 90 độ.',
          'Hít vào khi hạ xuống, thở ra mạnh khi đẩy lên.'
        ],
        tip: 'Cảm nhận lực ép vào giữa ngực thay vì dồn hết lên khớp vai.'
      },
      {
        id: 'd1-e4',
        name: 'Chống đẩy bảng góc Xanh lá (Tay sau)',
        category: 'main',
        tag: 'Tay sau',
        colorKey: 'green',
        sets: '3 hiệp',
        reps: '8–10 lần',
        rest: '75s',
        restSec: 75,
        steps: [
          'Cắm tay cầm vào khe Xanh lá song song, sát chiều rộng vai.',
          'Khép chặt khuỷu tay dọc theo hai bên sườn khi hạ thân người.',
          'Đẩy thẳng tay lên gần khóa khớp, siết bắp tay sau.'
        ],
        tip: 'Động tác này nặng hơn chống đẩy thường — ưu tiên đúng form hơn số lượng.'
      },
      {
        id: 'd1-e5',
        name: 'Chống đẩy hạ chậm lệch tâm (Tempo 3-1-1)',
        category: 'main',
        tag: 'Ngực & Kiểm soát',
        colorKey: 'blue',
        sets: '2 hiệp',
        reps: '8 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Giữ tay cầm ở khe Xanh dương trung bình.',
          'Đếm thầm 3 giây khi hạ ngực xuống, dừng giữ đáy 1 giây sát mặt bảng.',
          'Đẩy bùng nổ lên trong 1 giây.'
        ],
        tip: 'Tăng áp lực cơ học (time under tension) giúp ngực phát triển đều rõ nét hơn.'
      },
      {
        id: 'd1-e6',
        name: 'Chống đẩy ngược ghế (Chair Triceps Dips)',
        category: 'main',
        tag: 'Tay sau',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '10–12 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Đặt hai tay lên mép ghế chắc chắn hoặc cạnh giường cứng.',
          'Gối co 90 độ (dễ) hoặc duỗi thẳng chân (khó), lưng trượt sát mép ghế.',
          'Hạ mông đến khi khuỷu tay gập ~90 độ rồi đẩy thẳng lên.'
        ],
        tip: 'Không hạ quá sâu gây đau khớp vai trước.'
      },
      {
        id: 'd1-e7',
        name: 'Bài Kegel Ngày 1: Làm quen & Siết giữ cơ bản',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '3 hiệp',
        reps: '10 lần (giữ 3s / thả 3s)',
        rest: '45s',
        restSec: 45,
        steps: [
          'Nằm ngửa gập gối hoặc ngồi thẳng lưng, thả lỏng toàn bộ đùi, bụng, mông.',
          'Co nhẹ cơ sàn chậu (như đang nhịn đi tiểu nhẹ / kéo nâng vùng đáy chậu lên trong), giữ 3 giây.',
          'Thả lỏng hoàn toàn 3 giây trước khi lặp lại. Nhấn nút "Mở bộ đếm Kegel" bên cạnh để tập theo nhịp!'
        ],
        tip: 'Tuyệt đối không nín thở. Đảm bảo cơ bụng vẫn mềm và hít thở tự nhiên.'
      }
    ]
  },
  {
    day: 2,
    shortLabel: 'Ngày 2',
    weekday: 'Thứ 3',
    title: 'Lưng & Tay trước',
    subtitle: 'Pull & Posture — Cân bằng vai gù, mở rộng tấm lưng',
    muscles: ['Lưng', 'Tay trước', 'Kegel'],
    boardFocus: ['yellow'],
    duration: '35–40 phút',
    intensity: 'Trung bình',
    calories: '~200 kcal',
    summary: 'Kết hợp khe Vàng trên bảng đẩy để kích hoạt bả vai/lưng trên cùng các bài kéo bằng khăn và trọng lượng cơ thể để phát triển lưng & tay trước cân đối với ngày đẩy.',
    kegelConfig: {
      title: 'Kegel Sức bền — Tăng giữ lên 5 giây',
      protocolText: 'Siết giữ 5s • Thả lỏng 5s • 10 lần/hiệp',
      rounds: 3,
      repsPerRound: 10,
      holdSec: 5,
      releaseSec: 5,
      pattern: 'steady'
    },
    exercises: [
      {
        id: 'd2-e1',
        name: 'Khởi động cột sống & mở bả vai (Arm Circles + Cat-Cow)',
        category: 'warmup',
        tag: 'Khởi động',
        colorKey: 'recovery',
        sets: '1 vòng',
        reps: '5 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Tư thế Mèo-Bò (Cat-Cow) 12 nhịp chậm kéo giãn cột sống.',
          'Kéo ép hai bả vai ra sau giữ 2 giây × 15 lần.',
          'Xoay cổ tay và vai để chuẩn bị cho tư thế chống tay cầm.'
        ],
        tip: 'Chủ động cảm nhận hai xương bả vai khép lại ở giữa lưng.'
      },
      {
        id: 'd2-e2',
        name: 'Chống đẩy bảng góc Vàng (Ép lưng trên & Vai sau)',
        category: 'main',
        tag: 'Lưng & Vai sau',
        colorKey: 'yellow',
        sets: '3 hiệp',
        reps: '10–12 lần',
        rest: '70s',
        restSec: 70,
        steps: [
          'Cắm tay cầm vào cặp khe màu Vàng trên bảng.',
          'Khi hạ người xuống, chủ động kéo bả vai lại gần nhau và mở ngực.',
          'Đẩy lên giữ lưng phẳng, cảm nhận độ ổn định của vai sau và lưng giữa.'
        ],
        tip: 'Chú ý kiểm soát nhịp chậm 2 giây xuống – 1 giây giữ – 1 giây lên.'
      },
      {
        id: 'd2-e3',
        name: 'Đẩy bả vai trên tay cầm (Scapular Push-up)',
        category: 'main',
        tag: 'Cơ răng cưa & Lưng',
        colorKey: 'yellow',
        sets: '3 hiệp',
        reps: '12–15 lần',
        rest: '45s',
        restSec: 45,
        steps: [
          'Vào tư thế Plank cao cầm tay nắm khe Vàng, khuỷu tay duỗi thẳng suốt bài.',
          'Thả lồng ngực tụt nhẹ để hai bả vai khép lại phía sau.',
          'Đẩy mạnh sàn để lưng trên hơi vồng nhẹ và hai bả vai tách xa.'
        ],
        tip: 'Bài cực tốt để chữa vai gù và bảo vệ khớp vai khi tập nặng.'
      },
      {
        id: 'd2-e4',
        name: 'Kéo lưng với khăn tắm dưới sàn (Floor Towel Pulldown)',
        category: 'main',
        tag: 'Cơ xô (Lats)',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '12–15 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Nằm úp trên thảm, hai tay cầm căng hai đầu khăn tắm duỗi qua đầu.',
          'Nhấc nhẹ ngực khỏi sàn, kéo căng khăn và kéo khuỷu tay sát về phía hông.',
          'Siết mạnh lưng giữa và xô trong 2 giây rồi từ từ duỗi lại.'
        ],
        tip: 'Luôn kéo căng khăn sang hai bên như muốn xé rách khăn để tăng lực cơ lưng.'
      },
      {
        id: 'd2-e5',
        name: 'Siêu nhân giữ lưng dưới (Superman Hold)',
        category: 'main',
        tag: 'Lưng dưới & Mông',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '30 giây giữ',
        rest: '45s',
        restSec: 45,
        steps: [
          'Nằm úp, tay duỗi thẳng phía trước, chân duỗi thẳng.',
          'Siết mông và lưng dưới để nhấc cả ngực lẫn đùi lên khỏi sàn.',
          'Mắt nhìn xuống thảm để cổ thẳng tự nhiên, thở đều suốt 30 giây.'
        ],
        tip: 'Nếu đau thắt lưng, hạ thấp biên độ hoặc nâng từng cặp tay chân chéo.'
      },
      {
        id: 'd2-e6',
        name: 'Cuốn bắp tay trước bằng khăn kháng lực tự tạo (Isometric Towel Curl)',
        category: 'main',
        tag: 'Tay trước (Biceps)',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '10 lần/bên (hoặc 12s giữ)',
        rest: '50s',
        restSec: 50,
        steps: [
          'Móc 1 chiếc khăn tắm dài dưới lòng bàn chân hoặc dưới đùi khi ngồi.',
          'Tay cầm 2 đầu khăn, kéo ngược lên trong khi chân ghì tạo lực kháng phù hợp.',
          'Giữ góc khuỷu tay ~90 độ siết tay trước 3–4 giây mỗi rep hoặc kéo chậm có kiểm soát.'
        ],
        tip: 'Có thể thay bằng 2 chai nước 1.5L–2L hoặc balo đựng sách để tập Dumbbell Curl.'
      },
      {
        id: 'd2-e7',
        name: 'Bài Kegel Ngày 2: Tăng sức bền sàn chậu (5s)',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '3 hiệp',
        reps: '10 lần (giữ 5s / thả 5s)',
        rest: '45s',
        restSec: 45,
        steps: [
          'Ngồi thẳng lưng trên ghế hoặc nằm ngửa thoải mái.',
          'Siết giữ cơ sàn chậu ổn định trong đủ 5 giây, không siết ngắt quãng.',
          'Thả lỏng hoàn toàn 5 giây rồi thực hiện nhịp tiếp theo.'
        ],
        tip: 'Khi quen, hãy thử thực hiện 1 hiệp ở tư thế đứng thẳng để tăng tính ứng dụng.'
      }
    ]
  },
  {
    day: 3,
    shortLabel: 'Ngày 3',
    weekday: 'Thứ 4',
    title: 'Chân & Mông',
    subtitle: 'Lower Body — Kích thích hormone tự nhiên & thân dưới cân đối',
    muscles: ['Chân', 'Mông', 'Kegel'],
    boardFocus: [],
    duration: '35–45 phút',
    intensity: 'Trung bình – Khá',
    calories: '~280 kcal',
    summary: 'Không để bị "trên to dưới nhỏ". Hôm nay dùng trọng lượng cơ thể và tận dụng cạnh bảng đẩy làm bệ kê gót (Heel-Elevated Squat) để cô lập cơ đùi trước hiệu quả hơn.',
    kegelConfig: {
      title: 'Kegel Phối hợp — Quick Flicks (Nhịp nhanh)',
      protocolText: 'Siết nhanh 1s • Thả 1s • 12 lần/hiệp',
      rounds: 3,
      repsPerRound: 12,
      holdSec: 1,
      releaseSec: 1,
      pattern: 'quick'
    },
    exercises: [
      {
        id: 'd3-e1',
        name: 'Khởi động hông, khớp gối & cổ chân',
        category: 'warmup',
        tag: 'Khởi động',
        colorKey: 'recovery',
        sets: '1 vòng',
        reps: '5 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Xoay hông mỗi chiều 15 vòng, xoay khớp gối nhẹ 15 vòng.',
          'Đá chân trước/ngang (Leg Swings) mỗi bên 12 cái.',
          'Thực hiện 10 cái Squat chậm không gồng để làm ấm khớp.'
        ],
        tip: 'Giữ trọng tâm giữa bàn chân khi khởi động gối.'
      },
      {
        id: 'd3-e2',
        name: 'Squat kê gót (Heel-Elevated Squat trên mép bảng)',
        category: 'main',
        tag: 'Đùi trước & Mông',
        colorKey: 'bodyweight',
        sets: '4 hiệp',
        reps: '15 lần',
        rest: '75s',
        restSec: 75,
        steps: [
          'Đặt gót chân lên cạnh phẳng của bảng đẩy (hoặc quyển sách dày ~2–3cm) để giữ lưng thẳng hơn.',
          'Hạ mông xuống sâu đến khi đùi song song hoặc thấp hơn sàn, gối mở theo hướng mũi chân.',
          'Đạp gót đứng thẳng lên và siết nhẹ cơ mông.'
        ],
        tip: 'Kiểm tra bảng đặt chắc chắn trên sàn không bị trượt trước khi bước lên.'
      },
      {
        id: 'd3-e3',
        name: 'Bước lùi chùng chân (Reverse Lunge)',
        category: 'main',
        tag: 'Đùi trước & Mông',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '10 lần/chân',
        rest: '60s',
        restSec: 60,
        steps: [
          'Đứng thẳng, bước 1 chân dài về phía sau và hạ gối sau gần chạm thảm.',
          'Gối chân trước tạo góc ~90 độ, không đổ người quá nhiều về trước.',
          'Đạp chân trước đứng về vị trí cũ rồi đổi chân.'
        ],
        tip: 'Bước lùi giúp bảo vệ khớp gối tốt hơn bước tới trước.'
      },
      {
        id: 'd3-e4',
        name: 'Nâng hông siết mông (Glute Bridge)',
        category: 'main',
        tag: 'Mông & Đùi sau',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '15 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Nằm ngửa, co gối, gót chân cách mông khoảng 1 gang tay.',
          'Ấn gót nâng hông lên cao cho tới khi vai – hông – gối tạo thành đường thẳng.',
          'Siết chặt mông 2 giây trên đỉnh rồi hạ xuống có kiểm soát.'
        ],
        tip: 'Tránh ưỡn quá mức làm cong thắt lưng; lực chính phải nằm ở cơ mông.'
      },
      {
        id: 'd3-e5',
        name: 'Bulgarian Split Squat (Chân sau kê ghế/giường)',
        category: 'main',
        tag: 'Đùi & Mông chuyên sâu',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '8–10 lần/chân',
        rest: '75s',
        restSec: 75,
        steps: [
          'Đứng quay lưng lại ghế thấp/giường, đặt mu bàn chân sau lên mặt ghế.',
          'Hạ trọng tâm thẳng xuống đến khi đùi chân trước song song với sàn.',
          'Đẩy gót chân trước đứng lên. Hoàn thành đủ 1 chân rồi mới đổi bên.'
        ],
        tip: 'Bài rất "phê" cho nam giới tập tại nhà; nếu mất thăng bằng hãy đứng cạnh tường vịn nhẹ tay.'
      },
      {
        id: 'd3-e6',
        name: 'Nhón bắp chân & Ngồi tựa tường (Calf Raise + Wall Sit)',
        category: 'main',
        tag: 'Bắp chân & Sức bền',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '20 lần nhón + 35s Wall Sit',
        rest: '60s',
        restSec: 60,
        steps: [
          'Nhón cao gót tối đa, giữ 1 giây trên đỉnh rồi hạ chậm 20 lần.',
          'Ngay sau đó dựa lưng vào tường, hạ đùi song song sàn giữ tĩnh 35 giây.',
          'Thở đều và cảm nhận đùi trước nóng rực.'
        ],
        tip: 'Nếu nhón trên mặt phẳng dễ, kê mũi chân lên cạnh bậc cửa để tăng biên độ.'
      },
      {
        id: 'd3-e7',
        name: 'Bài Kegel Ngày 3: Phản xạ nhanh (Quick Flicks)',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '3 hiệp',
        reps: '12 lần (siết 1s / thả 1s)',
        rest: '40s',
        restSec: 40,
        steps: [
          'Siết nhanh và dứt khoát cơ sàn chậu trong 1 giây.',
          'Thả lỏng ngay lập tức 1 giây cho cơ nghỉ hoàn toàn.',
          'Lặp lại liên tục 12 lần mỗi hiệp để rèn luyện phản xạ cơ bắp.'
        ],
        tip: 'Tập Quick Flicks hỗ trợ phản xạ kiểm soát cơ sàn chậu cực tốt khi kết hợp với ngày tập chân.'
      }
    ]
  },
  {
    day: 4,
    shortLabel: 'Ngày 4',
    weekday: 'Thứ 5',
    title: 'Vai & Cơ Bụng (Core)',
    subtitle: 'Shoulders & Abs — Tạo khung vai rộng chữ V & bụng săn chắc',
    muscles: ['Vai', 'Bụng/Core', 'Kegel'],
    boardFocus: ['red'],
    duration: '35–40 phút',
    intensity: 'Trung bình',
    calories: '~230 kcal',
    summary: 'Sử dụng khe màu Đỏ của bảng chống đẩy để đánh vào nhóm cơ vai (đặc biệt là Pike Push-up), kết hợp chuỗi bài siết lõi (Core) ngay trên tay cầm giúp cổ tay an toàn hơn.',
    kegelConfig: {
      title: 'Kegel Kim tự tháp (Tập bền bậc trung)',
      protocolText: 'Siết giữ 4s • Thả lỏng 4s • 12 lần/hiệp',
      rounds: 3,
      repsPerRound: 12,
      holdSec: 4,
      releaseSec: 4,
      pattern: 'steady'
    },
    exercises: [
      {
        id: 'd4-e1',
        name: 'Khởi động xoay vai, cổ tay & lườn',
        category: 'warmup',
        tag: 'Khởi động',
        colorKey: 'recovery',
        sets: '1 vòng',
        reps: '5 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Xoay vai vòng nhỏ rồi vòng lớn mỗi hướng 15 vòng.',
          'Căng giãn vai ngang (Cross-body stretch) 20 giây mỗi tay.',
          'Nghiêng lườn qua lại 16 lần làm ấm vùng eo.'
        ],
        tip: 'Khớp vai rất nhạy cảm — dành đủ 5 phút trước khi vào Pike Push-up.'
      },
      {
        id: 'd4-e2',
        name: 'Chống đẩy chữ V (Pike Push-up) trên khe Đỏ',
        category: 'main',
        tag: 'Vai trước & Vai giữa',
        colorKey: 'red',
        sets: '3 hiệp',
        reps: '8–10 lần',
        rest: '80s',
        restSec: 80,
        steps: [
          'Cắm tay cầm khe Đỏ, đẩy mông cao lên trần tạo hình chữ V ngược.',
          'Hạ đỉnh đầu tiến chéo nhẹ về phía trước tay cầm (tạo tam giác với hai tay).',
          'Đẩy mạnh bằng vai trở lại vị trí chữ V.'
        ],
        tip: 'Gối có thể hơi chùng nếu đùi sau căng; tập trung trọng lượng dồn lên đôi vai.'
      },
      {
        id: 'd4-e3',
        name: 'Chống đẩy bảng góc Đỏ (Nhấn vai)',
        category: 'main',
        tag: 'Vai & Ngực trên',
        colorKey: 'red',
        sets: '3 hiệp',
        reps: '10–12 lần',
        rest: '70s',
        restSec: 70,
        steps: [
          'Giữ tay cầm ở khe màu Đỏ, thân người thẳng như chống đẩy tiêu chuẩn.',
          'Hạ chậm để vai trước nhận áp lực rõ ràng.',
          'Đẩy lên giữ cổ dài tự nhiên, không rụt vai về gần tai.'
        ],
        tip: 'Hạ chậm giúp tối ưu kích thích mà không cần phải kê chân quá cao.'
      },
      {
        id: 'd4-e4',
        name: 'Plank cao trên tay cầm bảng đẩy',
        category: 'main',
        tag: 'Cơ lõi toàn diện',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '45 giây',
        rest: '45s',
        restSec: 45,
        steps: [
          'Cầm tay cầm bảng đẩy ở khe rộng bằng vai.',
          'Cuộn nhẹ xương chậu (siết mông + rút rốn lên), không võng thắt lưng.',
          'Giữ hơi thở đều, mắt nhìn thẳng giữa 2 tay cầm.'
        ],
        tip: 'Nếu thắt lưng bị võng, hãy dừng sớm hơn 5 giây để ưu tiên đúng form.'
      },
      {
        id: 'd4-e5',
        name: 'Leo núi (Mountain Climbers) trên tay cầm',
        category: 'main',
        tag: 'Bụng & Tim mạch',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '30 giây',
        rest: '45s',
        restSec: 45,
        steps: [
          'Từ tư thế Plank cao cầm tay nắm bảng, lần lượt kéo gối phải rồi gối trái về sát ngực.',
          'Giữ hông thấp ổn định, không nhấp nhô lên xuống.',
          'Tăng tốc độ vừa phải nhưng vẫn kiểm soát hơi thở.'
        ],
        tip: 'Cầm tay nắm bảng đẩy giúp cổ tay thẳng tự nhiên, đỡ mỏi gấp đôi so với chống bàn tay xuống sàn.'
      },
      {
        id: 'd4-e6',
        name: 'Nâng chân bụng dưới (Leg Raise) & Plank nghiêng',
        category: 'main',
        tag: 'Bụng dưới & Liên sườn',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '12 lần nâng chân + 25s Side Plank/bên',
        rest: '50s',
        restSec: 50,
        steps: [
          'Nằm ngửa, ép sát thắt lưng xuống thảm, nâng 2 chân thẳng lên 90° rồi hạ gần chạm sàn.',
          'Xoay người tập Plank nghiêng tựa khuỷu tay mỗi bên 25 giây.',
          'Siết chặt cơ chéo bụng trong suốt thời gian giữ.'
        ],
        tip: 'Đặt hai bàn tay dưới hông nếu cảm thấy lưng dưới dễ bị hở khỏi thảm.'
      },
      {
        id: 'd4-e7',
        name: 'Bài Kegel Ngày 4: Nhịp bền ổn định (4s)',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '3 hiệp',
        reps: '12 lần (giữ 4s / thả 4s)',
        rest: '40s',
        restSec: 40,
        steps: [
          'Ngồi hoặc đứng thẳng lưng, vai thả lỏng.',
          'Siết nâng cơ sàn chậu giữ đều 4 giây kết hợp thở ra chậm.',
          'Hít vào bằng bụng và thả lỏng hoàn toàn trong 4 giây.'
        ],
        tip: 'Hôm nay là ngày tập Core — tuyệt đối phân biệt giữa siết cơ bụng trên và siết cơ sàn chậu.'
      }
    ]
  },
  {
    day: 5,
    shortLabel: 'Ngày 5',
    weekday: 'Thứ 6',
    title: 'Ngực & Vai (Upper Body)',
    subtitle: 'Push B — Hoàn thiện ngực trên, ngực dưới & vai sau',
    muscles: ['Ngực', 'Vai', 'Kegel'],
    boardFocus: ['blue', 'red'],
    duration: '35–40 phút',
    intensity: 'Trung bình – Khá',
    calories: '~240 kcal',
    summary: 'Phiên bản hoàn thiện góc độ: kết hợp thay đổi độ cao chân/tay để đánh đều Ngực trên (Decline) và Ngực dưới (Incline) bằng cặp khe Xanh dương & Đỏ.',
    kegelConfig: {
      title: 'Kegel Sức bền nâng cao — Giữ 7 giây',
      protocolText: 'Siết giữ 7s • Thả lỏng 5s • 8 lần/hiệp',
      rounds: 3,
      repsPerRound: 8,
      holdSec: 7,
      releaseSec: 5,
      pattern: 'steady'
    },
    exercises: [
      {
        id: 'd5-e1',
        name: 'Khởi động động khớp vai & lồng ngực',
        category: 'warmup',
        tag: 'Khởi động',
        colorKey: 'recovery',
        sets: '1 vòng',
        reps: '5 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Xoay cổ tay, cánh tay trước sau 20 vòng.',
          'Tập tư thế mở ngực chữ T - Y đứng thẳng 15 lần.',
          'Chống đẩy nhẹ trên tường 12 cái để bơm máu vào cơ ngực.'
        ],
        tip: 'Làm nóng kỹ giúp biên độ chống đẩy chân cao (Decline) an toàn hơn.'
      },
      {
        id: 'd5-e2',
        name: 'Chống đẩy chân cao (Decline) khe Xanh dương',
        category: 'main',
        tag: 'Ngực trên',
        colorKey: 'blue',
        sets: '3 hiệp',
        reps: '8–10 lần',
        rest: '80s',
        restSec: 80,
        steps: [
          'Đặt mũi chân lên ghế thấp hoặc mép giường (~30–40cm), hai tay cầm khe Xanh dương.',
          'Giữ toàn thân thẳng tắp, hạ phần ngực trên sát tay cầm.',
          'Đẩy mạnh lên và siết chặt vùng ngực trên gần xương quai xanh.'
        ],
        tip: 'Ghế càng cao càng nặng — chọn độ cao vừa sức để hoàn thành đủ 8–10 rep sạch.'
      },
      {
        id: 'd5-e3',
        name: 'Chống đẩy tiêu chuẩn khe Xanh dương (Rộng)',
        category: 'main',
        tag: 'Ngực toàn diện',
        colorKey: 'blue',
        sets: '3 hiệp',
        reps: '12 lần',
        rest: '70s',
        restSec: 70,
        steps: [
          'Trở lại mặt phẳng, cắm tay cầm khe Xanh dương ngoài.',
          'Hạ ngực sâu qua mặt bàn tay để tận dụng tối đa độ sâu tay cầm bảng đẩy.',
          'Đẩy lên đều, không ngưng nghỉ quá lâu trên đỉnh.'
        ],
        tip: 'Nếu đã khỏe, có thể thêm 1–2 rep so với Ngày 1 để tạo quá tải tăng tiến.'
      },
      {
        id: 'd5-e4',
        name: 'Chống đẩy bảng góc Đỏ (Vai trước & giữa)',
        category: 'main',
        tag: 'Vai tròn',
        colorKey: 'red',
        sets: '3 hiệp',
        reps: '10 lần',
        rest: '70s',
        restSec: 70,
        steps: [
          'Đổi sang cặp khe màu Đỏ trên bảng.',
          'Thực hiện nhịp 2s xuống – 1s lên, cảm nhận áp lực chuyển lên vai.',
          'Cố gắng giữ cổ tay thẳng và không xoay rung.'
        ],
        tip: 'Hít thở nhịp nhàng để giữ năng lượng cho 2 bài cuối.'
      },
      {
        id: 'd5-e5',
        name: 'Chống đẩy tay cao (Incline) khe Xanh dương',
        category: 'main',
        tag: 'Ngực dưới (Burnout)',
        colorKey: 'blue',
        sets: '3 hiệp',
        reps: '12–15 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Đặt cả bảng hoặc tay cầm lên bề mặt ghế cao chắc chắn (không trơn trượt).',
          'Hạ ngực thấp về phía tay cầm rồi đẩy thẳng nhanh có kiểm soát.',
          'Đây là bài ép cạn lực ngực cuối buổi rất an toàn.'
        ],
        tip: 'Đảm bảo ghế tựa sát tường để không bị trượt khi đẩy.'
      },
      {
        id: 'd5-e6',
        name: 'Tư thế Y-T-W nằm úp (Vai sau & Chống gù)',
        category: 'main',
        tag: 'Vai sau & Lưng trên',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '10 lần mỗi chữ',
        rest: '50s',
        restSec: 50,
        steps: [
          'Nằm úp trên thảm, nhấc tay thành hình chữ Y (ngón cái hướng lên) giữ 1s.',
          'Chuyển sang chữ T ngang vai giữ 1s.',
          'Cuối cùng thu khuỷu thành chữ W ép chặt 2 bả vai giữ 2s.'
        ],
        tip: 'Cân bằng vai sau giúp đôi vai nam giới trông tròn, đầy đặn từ góc nhìn nghiêng.'
      },
      {
        id: 'd5-e7',
        name: 'Bài Kegel Ngày 5: Sức bền nâng cao (7s)',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '3 hiệp',
        reps: '8 lần (giữ 7s / thả 5s)',
        rest: '45s',
        restSec: 45,
        steps: [
          'Tập ở tư thế ngồi thẳng hoặc đứng (nếu đã quen ở tư thế nằm).',
          'Siết nhẹ nhưng giữ chắc trong trọn vẹn 7 giây, giữ nhịp thở êm.',
          'Thả lỏng hoàn toàn 5 giây trước khi vào lần giữ mới.'
        ],
        tip: 'Nếu thấy mỏi sau 5 giây đầu, giảm tạm xuống 5s rồi tăng dần ở tuần sau.'
      }
    ]
  },
  {
    day: 6,
    shortLabel: 'Ngày 6',
    weekday: 'Thứ 7',
    title: 'Tay & Cơ bụng (Arms & Abs)',
    subtitle: 'Chi tiết thân trên — Tay sau, Tay trước & Eo săn chắc',
    muscles: ['Tay sau', 'Tay trước', 'Core', 'Kegel'],
    boardFocus: ['green', 'yellow'],
    duration: '35–40 phút',
    intensity: 'Trung bình',
    calories: '~210 kcal',
    summary: 'Hoàn thiện vẻ săn chắc cho đôi tay bằng khe Xanh lá (tay sau) và khe Vàng (ổn định lưng-tay), kết hợp bài cuốn tay trước và xoắn eo.',
    kegelConfig: {
      title: 'Kegel Nâng cao — Siết giữ 8 giây',
      protocolText: 'Siết giữ 8s • Thả lỏng 6s • 6 lần/hiệp',
      rounds: 3,
      repsPerRound: 6,
      holdSec: 8,
      releaseSec: 6,
      pattern: 'steady'
    },
    exercises: [
      {
        id: 'd6-e1',
        name: 'Khởi động cổ tay, khuỷu tay & xoay eo',
        category: 'warmup',
        tag: 'Khởi động',
        colorKey: 'recovery',
        sets: '1 vòng',
        reps: '4 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Xoay cổ tay và cẳng tay 20 vòng mỗi hướng.',
          'Duỗi giãn tay sau sau đầu 20s mỗi bên.',
          'Xoay vặn nhẹ cột sống đứng thẳng 16 nhịp.'
        ],
        tip: 'Làm ấm khuỷu tay thật kỹ trước bài chống đẩy hẹp tay.'
      },
      {
        id: 'd6-e2',
        name: 'Chống đẩy bảng góc Xanh lá (Cô lập Tay sau)',
        category: 'main',
        tag: 'Tay sau (Triceps)',
        colorKey: 'green',
        sets: '4 hiệp',
        reps: '10–12 lần',
        rest: '70s',
        restSec: 70,
        steps: [
          'Cắm tay cầm khe Xanh lá, ép khuỷu tay sát sườn suốt quá trình lên xuống.',
          'Hạ ngực gần sát tay cầm, dừng 0.5s rồi đẩy bùng nổ lên.',
          'Cảm nhận mặt sau cánh tay nóng và căng.'
        ],
        tip: 'Đây là "vũ khí" mạnh nhất trên bảng đẩy cho cánh tay săn chắc.'
      },
      {
        id: 'd6-e3',
        name: 'Chair Triceps Dips (Siết sâu tay sau)',
        category: 'main',
        tag: 'Tay sau',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '12 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Tay chống mép ghế chắc chắn, giữ thân gần mép ghế.',
          'Hạ người kiểm soát đến khi bắp tay trên song song mặt sàn.',
          'Đẩy mạnh lên và gồng cứng tay sau.'
        ],
        tip: 'Có thể đặt chân xa hơn một chút so với Ngày 1 để tăng độ khó.'
      },
      {
        id: 'd6-e4',
        name: 'Chống đẩy bảng góc Vàng (Tay & Ổn định vai sau)',
        category: 'main',
        tag: 'Tay & Lưng trên',
        colorKey: 'yellow',
        sets: '3 hiệp',
        reps: '10 lần',
        rest: '60s',
        restSec: 60,
        steps: [
          'Cắm tay cầm khe Vàng để đổi góc độ cơ và giữ lưng không bị mỏi lệch.',
          'Giữ bụng siết chặt và thực hiện chậm rãi, ép bả vai ở đáy.',
          'Đẩy lên đều, không khóa cứng giật cục.'
        ],
        tip: 'Phối hợp đều giữa đẩy và ổn định bả vai giúp khớp tay bền hơn.'
      },
      {
        id: 'd6-e5',
        name: 'Hammer Curl (Cuốn tay trước bằng chai nước / khăn)',
        category: 'main',
        tag: 'Tay trước & Cẳng tay',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '12 lần/tay',
        rest: '50s',
        restSec: 50,
        steps: [
          'Cầm 2 chai nước lớn (1.5L–2L), balo sách hoặc khăn kháng lực tự tạo.',
          'Lòng bàn tay hướng vào nhau (Hammer grip), giữ cố định khuỷu tay sát hông.',
          'Cuốn lên siết đỉnh 1 giây, hạ chậm 2 giây.'
        ],
        tip: 'Kiểu cầm trung tính (Hammer) giúp bắp tay và cẳng tay nam giới trông dày dặn hơn.'
      },
      {
        id: 'd6-e6',
        name: 'Gập bụng đạp xe (Bicycle Crunch) & Hollow Hold',
        category: 'main',
        tag: 'Bụng & Cơ liên sườn',
        colorKey: 'bodyweight',
        sets: '3 hiệp',
        reps: '20 lần đạp xe + 25s Hollow Hold',
        rest: '50s',
        restSec: 50,
        steps: [
          'Xoay vai đưa khuỷu tay phải hướng gần gối trái rồi đổi bên luân phiên, đủ 20 nhịp.',
          'Chuyển sang nằm ngửa, ép sát thắt lưng xuống sàn, nhấc nhẹ vai và chân tạo hình cánh cung (Hollow) giữ 25s.',
          'Đừng giật cổ bằng tay — chỉ đỡ nhẹ sau gáy.'
        ],
        tip: 'Chậm lại để bụng siết sâu hơn thay vì vung chân thật nhanh.'
      },
      {
        id: 'd6-e7',
        name: 'Bài Kegel Ngày 6: Siết giữ dài (8s)',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '3 hiệp',
        reps: '6 lần (giữ 8s / thả 6s)',
        rest: '45s',
        restSec: 45,
        steps: [
          'Thư giãn vai, quai hàm và cơ đùi trước khi bắt đầu.',
          'Siết nhẹ và nâng dần cơ sàn chậu giữ chắc 8 giây, hít thở bình thường.',
          'Thả lỏng hoàn toàn 6 giây — giai đoạn thả lỏng quan trọng ngang giai đoạn siết.'
        ],
        tip: 'Sau 6 ngày đều đặn bạn sẽ cảm nhận rõ khả năng kiểm soát cơ sàn chậu tốt hơn nhiều!'
      }
    ]
  },
  {
    day: 7,
    shortLabel: 'Ngày 7',
    weekday: 'Chủ nhật',
    title: 'Phục hồi & Kegel Chuyên sâu',
    subtitle: 'Active Recovery — Giãn cơ, giải tỏa đau mỏi & tái tạo năng lượng',
    muscles: ['Giãn cơ', 'Phục hồi', 'Kegel'],
    boardFocus: [],
    duration: '25–35 phút',
    intensity: 'Nhẹ nhàng',
    calories: '~120 kcal',
    summary: 'Cơ bắp phát triển khi nghỉ ngơi! Hôm nay không đẩy tạ/chống đẩy nặng mà tập trung đi bộ nhẹ, kéo giãn nhóm cơ đã tập suốt 6 ngày qua và thả lỏng sâu cơ sàn chậu.',
    kegelConfig: {
      title: 'Kegel Chuyên sâu & Hơi thở bụng (10s)',
      protocolText: 'Siết giữ 10s • Thả lỏng sâu 6s • 6 lần/hiệp',
      rounds: 2,
      repsPerRound: 6,
      holdSec: 10,
      releaseSec: 6,
      pattern: 'steady'
    },
    exercises: [
      {
        id: 'd7-e1',
        name: 'Đi bộ nhẹ nhàng / Đạp xe thư giãn',
        category: 'warmup',
        tag: 'Lưu thông máu',
        colorKey: 'recovery',
        sets: '1 buổi',
        reps: '20–30 phút',
        rest: '0s',
        restSec: 0,
        steps: [
          'Đi bộ tốc độ thoải mái ngoài trời hoặc trong nhà.',
          'Vung tay tự nhiên, hít sâu bằng mũi và thở chậm bằng miệng.',
          'Mục tiêu đưa nhịp tim nhẹ nhàng giúp đẩy nhanh quá trình phục hồi cơ.'
        ],
        tip: 'Giúp giảm hẳn tình trạng ê ẩm cơ (DOMS) trước khi bước vào tuần mới.'
      },
      {
        id: 'd7-e2',
        name: 'Giãn cơ ngực & vai mở (Doorway Chest Stretch)',
        category: 'main',
        tag: 'Giãn ngực & Vai',
        colorKey: 'recovery',
        sets: '2 hiệp',
        reps: '30 giây/bên',
        rest: '20s',
        restSec: 20,
        steps: [
          'Đứng cạnh khung cửa, đặt cẳng tay tựa vào thành cửa ngang vai.',
          'Bước nhẹ chân trước qua khỏi cửa cho đến khi thấy cơ ngực căng dễ chịu.',
          'Giữ thở sâu 30 giây rồi đổi bên.'
        ],
        tip: 'Rất cần thiết cho người tập chống đẩy nhiều và ngồi máy tính.'
      },
      {
        id: 'd7-e3',
        name: 'Chuỗi linh hoạt cột sống (Cat-Cow + Child’s Pose)',
        category: 'main',
        tag: 'Giãn lưng & Thư giãn',
        colorKey: 'recovery',
        sets: '2 hiệp',
        reps: '10 nhịp Cat-Cow + 45s Em bé',
        rest: '20s',
        restSec: 20,
        steps: [
          'Chậm rãi võng và gù lưng nhịp nhàng theo hơi thở 10 lần.',
          'Sau đó ngồi lùi mông về gót chân, vươn dài hai tay phía trước (Child’s Pose) 45 giây.',
          'Thả lỏng hoàn toàn vùng thắt lưng, vai và cổ.'
        ],
        tip: 'Tập trung thở căng vào phần lưng sau.'
      },
      {
        id: 'd7-e4',
        name: 'Giãn cơ gập hông & đùi sau (Hip Flexor & Hamstring)',
        category: 'main',
        tag: 'Giãn thân dưới',
        colorKey: 'recovery',
        sets: '2 hiệp',
        reps: '30 giây/bên',
        rest: '20s',
        restSec: 20,
        steps: [
          'Quỳ 1 gối (Lunge thấp), đẩy nhẹ hông về trước để giãn cơ gập hông 30 giây.',
          'Duỗi thẳng chân trước hướng mũi chân lên trời, cúi nhẹ ngực giữ lưng thẳng giãn đùi sau 30 giây.',
          'Lặp lại với chân còn lại.'
        ],
        tip: 'Giãn hông thường xuyên giúp biên độ Squat sâu hơn và tư thế đứng đẹp hơn.'
      },
      {
        id: 'd7-e5',
        name: 'Bài Kegel Ngày 7: Siết sâu 10s & Reverse Kegel',
        category: 'kegel',
        tag: 'Sàn chậu',
        colorKey: 'kegel',
        sets: '2 hiệp',
        reps: '6 lần (giữ 10s / thả 6s) + 2 phút thở thả lỏng',
        rest: '45s',
        restSec: 45,
        steps: [
          'Thực hiện 2 hiệp giữ sâu 10s – thả 6s theo bộ đếm nhịp.',
          'Sau khi hoàn thành, hít sâu bằng bụng dưới để cơ sàn chậu phình thả mềm tự nhiên (Reverse Kegel) trong 2 phút.',
          'Reverse Kegel giúp tránh tình trạng cơ sàn chậu bị căng cứng quá mức.'
        ],
        tip: 'Kết thúc tuần đầu tiên! Bạn có thể bấm "Bắt đầu tuần mới" khi hoàn thành đủ 7 ngày.'
      }
    ]
  }
];
