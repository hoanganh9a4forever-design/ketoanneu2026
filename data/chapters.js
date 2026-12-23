window.CORE_CHAPTERS = [
  {
    id: 'ch3',
    code: 'Ch 3',
    examPart: 'Part III.1 (20đ)',
    title: 'The Accounting Information System (AIS)',
    subtitle: 'Debit/Credit Rules · General Journal · T-Accounts (Posting) · Trial Balance',
    overview: 'Chương 3 là nền tảng để bạn không bao giờ ghi ngược bên Nợ/Có và ăn trọn 20 điểm vẽ T-accounts + lập Trial Balance ở Part III.',
    concepts: [
      {
        en: 'Basic & Expanded Accounting Equation',
        vi: 'Phương trình kế toán cơ bản & mở rộng. Mọi bút toán đều phải giữ cân bằng tổng Nợ (Debit) = tổng Có (Credit).',
        details: [
          'Basic: Assets = Liabilities + Stockholders’ Equity',
          'Expanded: Assets = Liabilities + Common Stock + Retained Earnings + Revenues − Expenses − Dividends',
          'Mẹo nhớ quy tắc tăng/giảm (DEAD CLIC):',
          '• Tăng bên Debit (Nợ): Dividends, Expenses, Assets (và Contra-Revenue như Sales Returns, Sales Discounts).',
          '• Tăng bên Credit (Có): Liabilities, Income/Revenues, Common Stock / Retained Earnings (và Contra-Asset như Accumulated Depreciation, Allowance for Doubtful Accounts).'
        ]
      },
      {
        en: 'Journal, Ledger, Posting & Trial Balance',
        vi: '4 bước cốt lõi của quy trình ghi sổ (Recording Process) — hay xuất hiện ngay trong dòng CLO Part III.',
        details: [
          'General Journal (Nhật ký chung): Book of original entry — ghi nghiệp vụ theo thứ tự thời gian (chronological order), thấy trọn vẹn ảnh hưởng 2 bên Nợ/Có.',
          'General Ledger (Sổ cái / T-accounts): Tập hợp tất cả các tài khoản để theo dõi số dư tích lũy của từng tài khoản riêng lẻ.',
          'Posting (Chuyển sổ): Chuyển số tiền từ Journal vào đúng bên Debit/Credit của từng T-account tương ứng.',
          'Trial Balance (Bảng cân đối thử): Liệt kê tất cả tài khoản cùng số dư cuối kỳ để chứng minh Total Debits = Total Credits (lưu ý: không phát hiện được lỗi bỏ sót nghiệp vụ hoặc ghi nhầm tên tài khoản).'
        ]
      }
    ],
    formulas: [
      {
        name: 'Expanded Accounting Equation',
        expr: 'Assets + Expenses + Dividends = Liabilities + Common Stock + Beginning RE + Revenues',
        note: 'Vế trái có Normal Balance là Debit (Nợ); vế phải có Normal Balance là Credit (Có).'
      },
      {
        name: 'Ending Balance of a T-Account (Số dư cuối kỳ chữ T)',
        expr: 'Ending Balance = | Total Debit Side − Total Credit Side | (nằm ở bên có tổng lớn hơn)',
        note: 'Luôn kiểm tra: Tài khoản loại Assets/Expenses thường dư Debit; Liabilities/Equity/Revenue thường dư Credit.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Nhập Beginning Balances vào đúng bên của T-account',
        desc: 'Đề hay cho "Cash of $450,000 and Common Stock of $980,000". Ghi Beg. 450,000 bên Debit của Cash; Beg. 980,000 bên Credit của Common Stock.'
      },
      {
        title: 'Bước 2: Post lần lượt từng bút toán từ Part II sang T-accounts',
        desc: 'Đọc từng dòng Journal ở Part II: dòng nào ghi Debit → chép vào cột trái (Dr) của tài khoản đó kèm ngày (ví dụ Nov. 8); dòng nào ghi Credit → chép vào cột phải (Cr).'
      },
      {
        title: 'Bước 3: Cộng tổng 2 bên & tính Ending Balance cho từng tài khoản',
        desc: 'Lấy tổng lớn trừ tổng nhỏ, ghi số dư cuối kỳ ở bên lớn hơn. Nếu 2 bên bằng nhau (như Accounts Receivable sau khi thu đủ tiền) thì số dư = $0.'
      },
      {
        title: 'Bước 4: Lập Trial Balance theo đúng thứ tự tài khoản chuẩn',
        desc: 'Thứ tự chuẩn: Assets (Cash, AR, Inventory...) → Liabilities (AP...) → Stockholders’ Equity (Common Stock...) → Revenues (Sales Revenue, Sales Returns & Allowances, Sales Discounts) → Expenses (COGS...).'
      }
    ],
    terms: [
      {
        en: 'Normal Balance (Số dư thông thường)',
        vi: 'Bên làm TĂNG tài khoản đó (Assets/Expenses/Dividends: Debit; Liabilities/Equity/Revenues: Credit).',
        tip: 'Contra accounts có Normal Balance NGƯỢC LẠI: Accumulated Depreciation (Cr), Allowance for Doubtful Accounts (Cr), Sales Returns & Allowances (Dr), Sales Discounts (Dr).'
      },
      {
        en: 'Selected Beginning Balances (Bẫy số dư đầu kỳ không cân)',
        vi: 'Đề NEU Part II/III thường chỉ trích 2 số dư đầu kỳ (ví dụ Cash $450k, Common Stock $980k) nên khi cộng Trial Balance tổng Dr ≠ tổng Cr đúng bằng phần chênh lệch đầu kỳ ($530k).',
        tip: 'Cách tự kiểm tra không bị sai sót: kiểm tra riêng các phát sinh trong tháng (Net Debit changes == Net Credit changes). Nếu khớp tuyệt đối nghĩa là bạn post đúng 100%!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch4',
    code: 'Ch 4',
    examPart: 'Part I (20đ) + Part II Closing',
    title: 'Accrual Accounting: Adjusting & Closing Entries',
    subtitle: 'Deferrals (Prepaid & Unearned) · Accruals (Revenue & Expense) · Closing Entries',
    overview: 'Chương 4 chiếm trọn Part I (20đ) với 5 bút toán điều chỉnh VÀ phần Closing Entries ở cuối Part II. Nắm chắc 4 nhóm Adjusting Entries là ăn chắc 20 điểm đầu tiên!',
    concepts: [
      {
        en: 'Accrual Basis vs. Cash Basis Accounting',
        vi: 'Kế toán dồn tích (Accrual — chuẩn GAAP) ghi nhận doanh thu khi đã thực hiện nghĩa vụ (Revenue Recognition) và chi phí khi phát sinh để tạo doanh thu (Expense Recognition / Matching), KHÔNG phụ thuộc lúc thu/chi tiền mặt.',
        details: [
          'Adjusting Entries KHÔNG BAO GIỜ chứa tài khoản Cash!',
          'Mỗi bút toán điều chỉnh luôn gồm 1 tài khoản Income Statement (Revenue/Expense) và 1 tài khoản Balance Sheet (Asset/Liability).'
        ]
      },
      {
        en: '4 Types of Adjusting Entries (4 Dạng Bút Toán Điều Chỉnh)',
        vi: 'Mọi câu trong Part I đều rơi vào đúng 4 dạng này:',
        details: [
          '1. Prepaid Expenses (Chi phí trả trước — Insurance, Rent, Supplies, Depreciation): Dr. Expense / Cr. Asset (hoặc Cr. Accumulated Depreciation).',
          '2. Unearned Revenues (Doanh thu nhận trước — Unearned Rent/Service): Dr. Unearned Revenue (Liability ↓) / Cr. Revenue (Revenue ↑).',
          '3. Accrued Revenues (Doanh thu dồn tích chưa xuất hóa đơn / lãi phải thu): Dr. Receivable (AR / Interest Receivable) / Cr. Revenue (Service / Interest Revenue).',
          '4. Accrued Expenses (Chi phí phát sinh chưa trả — Salaries, Utilities, Interest): Dr. Expense / Cr. Payable (Salaries Payable / Interest Payable / Accounts Payable).'
        ]
      },
      {
        en: 'Closing Entries (Bút toán khóa sổ cuối kỳ — qua Income Summary)',
        vi: 'Chỉ khóa các tài khoản tạm thời (Temporary Accounts: Revenues, Contra-Revenues, Expenses, COGS, Dividends) về 0 để chuyển sang Retained Earnings. KHÔNG khóa Permanent Accounts (Cash, AR, Inventory, AP, Common Stock...).',
        details: [
          'Bước 1: Đóng các tài khoản dư Credit (Sales Revenue) → Dr. Sales Revenue / Cr. Income Summary.',
          'Bước 2: Đóng các tài khoản dư Debit (Sales Returns & Allowances, Sales Discounts, COGS, Operating Expenses) → Dr. Income Summary / Cr. từng tài khoản đó.',
          'Bước 3: Đóng Income Summary sang Retained Earnings → Nếu lời (Net Income): Dr. Income Summary / Cr. Retained Earnings; nếu lỗ: ghi ngược lại.',
          'Bước 4 (nếu có): Đóng Dividends → Dr. Retained Earnings / Cr. Dividends.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Supplies Used (Vật tư đã sử dụng)',
        expr: 'Supplies Expense = Beginning Supplies + Purchases − Ending Supplies on hand',
        note: 'Bẫy cực phổ biến: Đề cho "still on hand" là số TỒN CUỐI KỲ, phải lấy tổng có trừ tồn cuối mới ra phần đã dùng!'
      },
      {
        name: 'Accrued Interest (Lãi dồn tích trên Note / Bond)',
        expr: 'Interest = Face Value (Principal) × Annual Interest Rate × (Months elapsed / 12)',
        note: 'Lãi suất trong đề LUÔN là lãi suất năm (annual rate), nhớ nhân số tháng (hoặc ngày/360) trong kỳ điều chỉnh.'
      },
      {
        name: 'Prepaid / Unearned Allocation (Phân bổ trả trước)',
        expr: 'Adjustment Amount = Total Prepaid (or Unearned) × (Months in THIS period / Total months covered)',
        note: 'Kiểm tra kỹ kỳ lập báo cáo của đề là MONTHLY (1 tháng) hay ANNUALLY (cả năm)!'
      },
      {
        name: 'Accrued Salaries (Lương dồn tích cuối tuần)',
        expr: 'Accrued Salaries = Daily Payroll × Number of unpaid workdays up to period-end',
        note: 'Ví dụ: trả lương thứ 6 cho tuần 5 ngày (T2–T6), ngày cuối tháng rơi vào thứ 4 → tính 3 ngày (T2, T3, T4).'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Đọc dòng đầu tiên xem kỳ báo cáo là MONTHLY hay ANNUALLY',
        desc: 'Ví dụ Danny Co. (Mock Exam) là MONTHLY → dù mua bảo hiểm 2 năm từ 1/4, tháng 7 CHỈ điều chỉnh 1 tháng (1/24), KHÔNG nhân 4 tháng!'
      },
      {
        title: 'Bước 2: Phân loại từng ý vào đúng 1 trong 4 nhóm (Prepaid / Unearned / Accrued Rev / Accrued Exp)',
        desc: 'Đọc từ khóa: "expired / used / on hand / depreciates" → Prepaid; "paid in advance / unearned" → Unearned; "completed but not yet billed" → Accrued Rev; "earned but unpaid / incurred not paid / accrued" → Accrued Exp.'
      },
      {
        title: 'Bước 3: Tính đúng số tiền của KỲ HIỆN TẠI và định khoản 1 dòng IS + 1 dòng BS',
        desc: 'Kiểm tra lại: không có Cash trong Adjusting Entries; với Depreciation luôn Cr. Accumulated Depreciation—[Asset] chứ KHÔNG Cr. trực tiếp vào Equipment/Building.'
      }
    ],
    terms: [
      {
        en: 'Monthly vs. Annually + "Appropriate adjusting entries had been recorded in previous months"',
        vi: 'Báo cáo theo tháng và các tháng trước đã điều chỉnh rồi → CHỈ tính chi phí/doanh thu của DUY NHẤT 1 tháng hiện tại.',
        tip: 'Ví dụ Mock Exam (Danny Co.): 2-year insurance $5,400 mua ngày 1/4 → tháng 7 chỉ tính $5,400 ÷ 24 = $225 (không phải × 4 tháng!).',
        isTrap: true
      },
      {
        en: 'Supplies "on hand" vs. "used / expired"',
        vi: '"On hand" = còn lại cuối kỳ (Ending Balance); "expired / used" = phần đã tiêu hao (Expense).',
        tip: 'Nếu đề cho "Insurance expired during the year $7,000" → ghi thẳng $7,000. Nếu đề cho "$420 still on hand" → phải trừ ngược: (Đầu kỳ + Mua) − $420.',
        isTrap: true
      },
      {
        en: 'Incurred and properly recorded in the previous period',
        vi: 'Chi phí đã phát sinh & ghi nhận ở kỳ trước, kỳ này chỉ chi tiền trả nợ → KHÔNG phải Expense kỳ này!',
        tip: 'Ghi Dr. Accounts Payable (hoặc Operating Expenses Payable) / Cr. Cash. Vì không phải Expense nên KHÔNG đưa vào Closing Entries!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch5',
    code: 'Ch 5',
    examPart: 'Part II (20đ)',
    title: 'Merchandising Operations (Perpetual System)',
    subtitle: 'Purchases · Freight-In · Returns & Discounts · Sales (2 Entries) · Multi-Step IS',
    overview: 'Part II (20đ) luôn cho 10–11 giao dịch của công ty thương mại dùng hệ thống kiểm kê thường xuyên (Perpetual Inventory System) + Closing Entries. Học thuộc đúng 8 mẫu bút toán bên dưới là làm trong 15 phút không sai 1 đồng!',
    concepts: [
      {
        en: 'Buyer’s Entries — Perpetual System (Bên Mua hàng)',
        vi: 'Trong Perpetual System, MỌI biến động liên quan đến giá trị hàng mua (mua hàng, phí vận chuyển mua, trả lại hàng mua, chiết khấu mua hàng) đều hạch toán THẲNG vào tài khoản Inventory!',
        details: [
          '1. Mua hàng (Purchase): Dr. Inventory / Cr. Accounts Payable (hoặc Cash).',
          '2. Phí vận chuyển hàng mua (Freight-in / FOB Shipping Point): Dr. Inventory / Cr. Cash.',
          '3. Trả lại hàng mua (Purchase Return/Allowance): Dr. Accounts Payable (hoặc Cash nếu mua tiền mặt) / Cr. Inventory.',
          '4. Thanh toán trong hạn chiết khấu (Purchase Discount, ví dụ 1/10, n/30): Dr. Accounts Payable (số nợ còn lại sau trả hàng) / Cr. Inventory (tiền chiết khấu) + Cr. Cash (tiền thực trả).'
        ]
      },
      {
        en: 'Seller’s Entries — Perpetual System (Bên Bán hàng — LUÔN 2 BÚT TOÁN!)',
        vi: 'Khi BÁN hàng hoặc KHÁCH TRẢ LẠI hàng trong Perpetual System, BẮT BUỘC phải ghi 2 bút toán song song: (a) Giá bán (Selling Price) và (b) Giá vốn (Cost).',
        details: [
          '1. Bán hàng: (a) Dr. Accounts Receivable (hoặc Cash) / Cr. Sales Revenue [giá bán]; (b) Dr. Cost of Goods Sold / Cr. Inventory [giá vốn].',
          '2. Khách trả hàng (Credit Memo / Sales Return): (a) Dr. Sales Returns and Allowances / Cr. Accounts Receivable (hoặc Cash) [giá bán]; (b) Dr. Inventory / Cr. Cost of Goods Sold [giá vốn].',
          '3. Thu tiền trong hạn chiết khấu (Sales Discount): Dr. Cash (tiền thực thu) + Dr. Sales Discounts (tiền chiết khấu) / Cr. Accounts Receivable (số nợ còn lại sau trả hàng).',
          'Lưu ý: Sales Returns & Allowances và Sales Discounts là Contra-Revenue (số dư Debit), KHÔNG ghi giảm trực tiếp vào Sales Revenue.'
        ]
      },
      {
        en: 'Multiple-Step Income Statement (Báo cáo KQKD nhiều bước)',
        vi: 'Gồm 3 mốc quan trọng: Net Sales → Gross Profit → Income from Operations → Net Income.',
        details: [
          'Net Sales = Sales Revenue − Sales Returns and Allowances − Sales Discounts',
          'Gross Profit = Net Sales − Cost of Goods Sold',
          'Income from Operations = Gross Profit − Operating Expenses',
          'Net Income = Income from Operations + Other Revenues/Gains − Other Expenses/Losses − Income Tax'
        ]
      }
    ],
    formulas: [
      {
        name: 'Net Sales & Gross Profit',
        expr: 'Net Sales = Sales Revenue − Sales Returns & Allowances − Sales Discounts\nGross Profit = Net Sales − Cost of Goods Sold',
        note: 'Gross Profit Rate = Gross Profit ÷ Net Sales; Profit Margin = Net Income ÷ Net Sales.'
      },
      {
        name: 'Discount Base after Returns (Cơ sở tính chiết khấu)',
        expr: 'Discount = (Original Invoice − Returns/Allowances) × Discount %',
        note: 'QUY TẮC VÀNG: Luôn trừ hàng trả lại TRƯỚC khi nhân % chiết khấu! KHÔNG tính chiết khấu trên Freight-in.'
      },
      {
        name: 'Periodic COGS Formula (Công thức COGS kiểm kê định kỳ — Ch 5 LO5)',
        expr: 'Net Purchases = Purchases − Purchase Returns & Allowances − Purchase Discounts\nCost of Goods Purchased = Net Purchases + Freight-in\nCOGS = Beginning Inventory + Cost of Goods Purchased − Ending Inventory',
        note: 'Liên kết trực tiếp sang Chương 6!'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Xác định mình đang là BUYER (Mua) hay SELLER (Bán)',
        desc: '"Purchased / Paid supplier / Received credit from supplier" → Buyer (tác động thẳng vào Inventory). "Sold / Issued credit memo to customer / Received from customer" → Seller (nhớ 2 bút toán + tài khoản Contra-Revenue).'
      },
      {
        title: 'Bước 2: Kiểm tra ngày thanh toán so với Credit Terms (ví dụ 2/10, n/30)',
        desc: 'Đếm số ngày = Ngày trả − Ngày hóa đơn. Nếu ≤ 10 ngày → ĐƯỢC hưởng chiết khấu! Nếu > 10 ngày → KHÔNG chiết khấu (trả/thu nguyên số nợ).'
      },
      {
        title: 'Bước 3: Kiểm tra xem trước ngày thanh toán có Return (trả hàng) không',
        desc: 'Ví dụ: Nov 20 bán $20,000 (1/10, n/30), Nov 25 khách trả $3,500 → nợ còn $16,500. Nov 30 (sau đúng 10 ngày) khách trả → chiết khấu = 1% × $16,500 = $165 (KHÔNG nhân $20,000!).'
      },
      {
        title: 'Bước 4: Viết 3 bút toán Closing Entries cuối tháng',
        desc: 'Cộng tổng Sales Revenue (Cr), tổng Sales Returns + Sales Discounts + COGS (Dr) → khóa vào Income Summary → kết chuyển Net Income vào Retained Earnings.'
      }
    ],
    terms: [
      {
        en: 'Credit Terms: 1/10, n/30 (hoặc 2/10, n/30; 4/10, n/30)',
        vi: 'Được giảm 1% nếu thanh toán trong vòng 10 ngày kể từ ngày hóa đơn; nếu không thì trả đủ (net) trong vòng 30 ngày.',
        tip: 'Ngày 20 + 10 ngày = ngày 30 → thanh toán đúng ngày 30 VẪN ĐƯỢC hưởng chiết khấu!'
      },
      {
        en: 'Issued a credit memo to customer vs. Received credit from supplier',
        vi: '"Issued a credit memo to [Customer]" = Mình là người bán chấp nhận hàng khách trả lại (Sales Returns & Allowances + nhập lại Inventory). "Received credit from [Supplier]" = Mình là người mua trả hàng cho NCC (Dr. AP / Cr. Inventory).',
        tip: 'Cẩn thận chiều mũi tên: "credit memo" giảm Accounts Receivable của khách hàng!',
        isTrap: true
      },
      {
        en: 'FOB Shipping Point vs. FOB Destination',
        vi: 'FOB Shipping Point: Người MUA chịu phí vận chuyển (Dr. Inventory / Cr. Cash). FOB Destination: Người BÁN chịu phí vận chuyển (Dr. Freight-Out / Delivery Expense / Cr. Cash).',
        tip: 'Freight-in (người mua chịu) cộng vào giá trị Inventory; Freight-out (người bán chịu) là Operating Expense!'
      },
      {
        en: 'Cash Refund to Customer vs. Cash Refund from Supplier',
        vi: 'Trả tiền mặt lại cho khách (Dec 29 Maldives): Dr. Sales Returns & Allowances / Cr. Cash (và Dr. Inventory / Cr. COGS). Nhận tiền mặt hoàn lại từ NCC (Dec 15 Maldives): Dr. Cash / Cr. Inventory.',
        tip: 'Đọc kỹ "cash purchase" hay "on account" để chọn Cash hay Accounts Payable/Receivable!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch6',
    code: 'Ch 6',
    examPart: 'Part III.2 (10đ)',
    title: 'Reporting & Analyzing Inventory (Periodic FIFO, LIFO, Avg)',
    subtitle: 'Cost of Goods Available for Sale · FIFO (LISH) · LIFO (FISH) · Weighted-Average',
    overview: 'Part III.2 (10đ) là câu "cho điểm" nhanh nhất đề thi nếu bạn nắm vững quy tắc LISH (FIFO) và FISH (LIFO) dưới hệ thống Periodic Inventory System!',
    concepts: [
      {
        en: 'Periodic Inventory System — Tính 1 lần vào cuối kỳ',
        vi: 'Trong hệ thống Periodic (kiểm kê định kỳ), bạn KHÔNG cần quan tâm ngày bán (Sale date) diễn ra giữa các lần mua! Chỉ cần gom TỔNG hàng có sẵn để bán (Beginning + tất cả Purchases) và TỔNG số lượng đã bán trong cả kỳ.',
        details: [
          'Bước quan trọng nhất: Tính Units Available for Sale, Cost of Goods Available for Sale (COGAS), và Ending Inventory Units = Units Available − Units Sold.',
          'FIFO (First-In, First-Out): Hàng mua TRƯỚC bán TRƯỚC → Hàng tồn cuối kỳ là những lô mua MUỘN NHẤT (LISH: Last-In, Still-Here).',
          'LIFO (Last-In, First-Out): Hàng mua SAU bán TRƯỚC → Hàng tồn cuối kỳ là những lô mua SỚM NHẤT (FISH: First-In, Still-Here).',
          'Average-Cost (Bình quân gia quyền — bổ sung phòng đề đổi): Tính đơn giá bình quân = COGAS ÷ Total Units Available, rồi nhân với Ending Units và Units Sold.'
        ]
      },
      {
        en: 'Financial Effects in Periods of Rising Prices (Lạm phát / Giá tăng)',
        vi: 'Khi giá nhập tăng dần theo thời gian:',
        details: [
          'FIFO cho Ending Inventory CAO NHẤT → COGS THẤP NHẤT → Net Income CAO NHẤT (thuế cao hơn).',
          'LIFO cho Ending Inventory THẤP NHẤT → COGS CAO NHẤT → Net Income THẤP NHẤT (tiết kiệm thuế nhất).',
          'Average-Cost luôn nằm CHÍNH GIỮA FIFO và LIFO.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Cost of Goods Available for Sale (COGAS)',
        expr: 'COGAS = Σ (Units of each layer × Unit Cost)',
        note: 'Gồm Beginning Inventory + tất cả các lô Purchases trong kỳ.'
      },
      {
        name: 'Ending Inventory Units & COGS Relationship',
        expr: 'Ending Inventory Units = Total Units Available − Total Units Sold\nCost of Goods Sold (COGS) = COGAS − Ending Inventory ($)',
        note: 'Luôn kiểm tra chéo (Prove COGS) bằng cách cộng trực tiếp các lô đã bán — 2 cách tính PHẢI ra cùng một số!'
      },
      {
        name: 'Weighted-Average Unit Cost (Bình quân gia quyền)',
        expr: 'Weighted-Average Unit Cost = COGAS ÷ Total Units Available for Sale',
        note: 'Ending Inventory = Ending Units × Avg Cost; COGS = Units Sold × Avg Cost (hoặc COGAS − Ending Inventory).'
      },
      {
        name: 'Inventory Ratios (Đọc thêm Ch 6 LO3)',
        expr: 'Inventory Turnover = COGS ÷ Average Inventory\nDays in Inventory = 365 ÷ Inventory Turnover',
        note: 'Average Inventory = (Beginning Inventory + Ending Inventory) ÷ 2. Lower-of-Cost-or-Market (LCM): chọn min(Cost, Market) cho từng mặt hàng.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Lập bảng Cost of Goods Available for Sale (COGAS)',
        desc: 'Liệt kê Beginning Inventory và tất cả các lần Purchases (bỏ qua các dòng Sale khi cộng bảng này). Nhân Units × Unit Cost từng dòng → cộng ra Tổng Units Available và Tổng COGAS ($).'
      },
      {
        title: 'Bước 2: Xác định Total Units Sold và Ending Inventory Units',
        desc: 'Đề có thể cho thẳng số lượng bán (Montel: 120 sold), hoặc cho nhiều lần bán (South Star: 3,600 + 1,400 = 5,000 sold; Matlock: 300 + 560 = 860 sold). Ending Units = Total Available − Total Sold.'
      },
      {
        title: 'Bước 3: Tính Ending Inventory bằng mẹo LISH / FISH',
        desc: '• FIFO (LISH): Lấy Ending Units từ DƯỚI LÊN (lô mua mới nhất trước).\n• LIFO (FISH): Lấy Ending Units từ TRÊN XUỐNG (lô đầu kỳ cũ nhất trước).'
      },
      {
        title: 'Bước 4: Tính COGS = COGAS − Ending Inventory & Prove COGS',
        desc: 'Nếu đề hỏi "Prove the amount allocated to COGS" (như đề Montel), liệt kê từng lớp hàng ĐÃ BÁN (FIFO lấy từ trên xuống; LIFO lấy từ dưới lên) và chứng minh tổng khớp COGAS − Ending Inventory!'
      }
    ],
    terms: [
      {
        en: 'LISH (Last-In, Still-Here) & FISH (First-In, Still-Here)',
        vi: 'Mẹo nhớ cực nhanh từ slide Kimmel: FIFO → Ending là lô cuối (LISH); LIFO → Ending là lô đầu (FISH).',
        tip: 'Nhớ mẹo này sẽ không bao giờ bị nhầm ngược chiều khi gấp giờ!'
      },
      {
        en: 'Periodic System vs. Perpetual System with Sale Dates',
        vi: 'Trong bảng đề South Star / Matlock có liệt kê ngày bán xen kẽ ngày mua (ví dụ bán Feb 7, Mar 8 rồi mua thêm June 8), nhưng vì là PERIODIC nên vẫn tính gộp cuối kỳ!',
        tip: 'Đừng bị đánh lừa bởi ngày bán ở giữa bảng — hệ thống Periodic chỉ chốt sổ 1 lần cuối kỳ (June 30 / Nov 30 / Sept 30)!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch9',
    code: 'Ch 9 (+Ch 2)',
    examPart: 'Part IV (30đ)',
    title: 'Long-Lived / Plant Assets & Balance Sheet Section',
    subtitle: '3 Depreciation Methods · Asset Disposal (Sale & Retirement) · Plant Assets Section',
    overview: 'Part IV chiếm tới 30 điểm (lớn nhất nhì đề!) với 2 dạng cực rõ: Dạng A (Disposal + Retirement + Plant Assets Balance Sheet như Tokyo/Pie Corp) và Dạng B (Bảng khấu hao 3 phương pháp như Chivase Co.).',
    concepts: [
      {
        en: '3 Depreciation Methods (3 Phương Pháp Khấu Hao)',
        vi: 'Land KHÔNG BAO GIỜ khấu hao! Buildings và Equipment khấu hao theo 1 trong 3 phương pháp:',
        details: [
          '1. Straight-Line (Đường thẳng): Khấu hao đều mỗi năm = (Cost − Salvage Value) ÷ Useful Life.',
          '2. Units-of-Activity (Theo sản lượng / số dặm): Tính đơn giá khấu hao trên 1 đơn vị = (Cost − Salvage Value) ÷ Total Estimated Units, rồi nhân sản lượng thực tế trong năm.',
          '3. Double-Declining-Balance (DDB — Số dư giảm dần kép): KHÔNG trừ Salvage Value ở công thức ban đầu! Tỷ lệ = 2 × (1 ÷ Useful Life). Mỗi năm nhân với Book Value đầu năm (= Cost − Accumulated Depreciation đầu năm). Chỉ chặn ở năm cuối sao cho Book Value không thấp hơn Salvage Value.'
        ]
      },
      {
        en: 'Disposal of Plant Assets: Sale & Retirement (Thanh lý & Bán TSCĐ)',
        vi: 'LUÔN LÀM ĐÚNG 2 BƯỚC cho mọi giao dịch bán/thanh lý TSCĐ:',
        details: [
          'Bước 1 — Update Depreciation to date of disposal: Nếu bán/thanh lý giữa năm (ví dụ May 1 = 4/12 năm) hoặc cuối năm (Dec 31 = 12/12 năm), PHẢI trích khấu hao bổ sung trước: Dr. Depreciation Expense / Cr. Accumulated Depreciation—[Asset].',
          'Bước 2 — Eliminate Asset & Record Gain/Loss: Tính Book Value = Cost − Total Accumulated Depreciation (đã cộng bước 1). So sánh Proceeds (tiền thu được) với Book Value:',
          '• Proceeds > Book Value → Gain on Disposal of Plant Assets (Credit).',
          '• Proceeds < Book Value → Loss on Disposal of Plant Assets (Debit).',
          '• Retirement (thanh lý không thu tiền, Proceeds = $0): Nếu đã khấu hao hết (BV = 0) thì chỉ Dr. Accum Dep / Cr. Asset; nếu còn BV > 0 thì ghi Loss = BV.'
        ]
      },
      {
        en: 'Classified Balance Sheet — Plant Assets Section (Ch 2 + Ch 9)',
        vi: 'Trình bày mục Property, Plant, and Equipment (Plant Assets) cuối kỳ:',
        details: [
          'Land (ghi nguyên giá, không khấu hao)',
          'Buildings — Less: Accumulated depreciation—buildings → Net Book Value của Buildings',
          'Equipment — Less: Accumulated depreciation—equipment → Net Book Value của Equipment',
          'Total Plant Assets = Land + Net Buildings + Net Equipment.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Straight-Line Depreciation (SL)',
        expr: 'Annual Dep = (Cost − Salvage Value) ÷ Useful Life\nPartial-Year Dep = Annual Dep × (Months used / 12)',
        note: 'Đếm tháng cẩn thận: Jan 1 → May 1 = 4 tháng (Jan, Feb, Mar, Apr). July 1 → Dec 31 = 6 tháng.'
      },
      {
        name: 'Units-of-Activity Depreciation',
        expr: 'Dep Cost per Unit = (Cost − Salvage Value) ÷ Total Estimated Units\nAnnual Dep = Dep Cost per Unit × Actual Units Used in Year',
        note: 'KHÔNG nhân số tháng (thời gian) vì đã tính theo mức độ sử dụng thực tế (miles, hours, units)!'
      },
      {
        name: 'Double-Declining-Balance (DDB)',
        expr: 'DDB Rate = (100% ÷ Useful Life) × 2\nYear t Dep = Book Value at Beginning of Year t × DDB Rate',
        note: 'BẪY SỐ 1: KHÔNG lấy (Cost − Salvage) để nhân DDB Rate! Năm 1 lấy nguyên Cost × DDB Rate; Năm 2 lấy (Cost − Dep Năm 1) × DDB Rate.'
      },
      {
        name: 'Book Value & Gain/Loss on Disposal',
        expr: 'Book Value = Original Cost − Total Accumulated Depreciation\nGain (or Loss) = Cash Proceeds − Book Value',
        note: 'Dương (+) = Gain (Credit); Âm (−) = Loss (Debit).'
      }
    ],
    steps: [
      {
        title: 'Dạng A (Disposal + Balance Sheet): Cập nhật khấu hao trước, xóa sổ sau',
        desc: 'Mỗi lần bán/thanh lý Equipment, đếm kỹ số năm đã khấu hao đến đầu năm hiện tại + số tháng dùng trong năm hiện tại. Sau đó mở nháp 4 chữ T (Land, Buildings, Accum Dep—Bldg, Equipment, Accum Dep—Equip) để cộng lên Balance Sheet không sót đồng nào.'
      },
      {
        title: 'Dạng B (Bảng 3 phương pháp): Tính lần lượt 3 cột cho từng tài sản',
        desc: 'Cột 1 (Accum Dep 1/1/2021): tổng khấu hao các năm TRƯỚC 2021 (đếm số năm = 2021 − năm mua, ví dụ 1/1/2010 → 1/1/2021 là đúng 11 năm!). Cột 2 (Dep Exp 2021): khấu hao riêng năm 2021. Cột 3 (Book Value 12/31/2021) = Cost − (Cột 1 + Cột 2).'
      },
      {
        title: 'Định khoản khấu hao cuối năm (Bảng 3 phương pháp)',
        desc: 'Ghi bút toán Dr. Depreciation Expense / Cr. Accumulated Depreciation—[Asset] cho đúng số tiền ở Cột 2 (Depreciation Expense for 2021) của từng tài sản.'
      }
    ],
    terms: [
      {
        en: 'DDB Ignores Salvage Value in Initial Computation',
        vi: 'Phương pháp Double-Declining-Balance BỎ QUA Salvage Value khi tính khấu hao hàng năm (chỉ dùng Salvage Value làm sàn chặn năm cuối).',
        tip: 'Ví dụ Chivase: Store Equipment Cost $60,000, Salvage $5,000, 5 năm (DDB 40%). Năm 2020 = $60,000 × 40% = $24,000 (KHÔNG trừ $5,000!). Năm 2021 = ($60,000 − $24,000) × 40% = $14,400.',
        isTrap: true
      },
      {
        en: 'Counting Years & Months (Đếm năm & tháng cực dễ lệch 1 năm!)',
        vi: 'Mua Jan 1, 2010 → đến Jan 1, 2021 là 2021 − 2010 = 11 năm (2010, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20). Mua Jan 1, 2013 → đến Dec 31, 2022 là 10 năm tròn (9 năm trước + cả năm 2022).',
        tip: 'Mẹo: (Năm sau − Năm trước) nếu cùng ngày 1/1. Nếu từ 1/1 đến 31/12 cùng năm thì tính là 1 năm đầy đủ!',
        isTrap: true
      },
      {
        en: 'Land Does NOT Depreciate',
        vi: 'Đất đai (Land) không hao mòn nên KHÔNG trích khấu hao, KHÔNG có Accumulated Depreciation.',
        tip: 'Khi bán Land chỉ so sánh Cash Proceeds với Cost để ghi Gain hoặc Loss.'
      },
      {
        en: 'Remaining Equipment Depreciation on Dec 31 (Bẫy đề Tokyo & Pie Corp)',
        vi: 'Đề gốc ghi ý 6 chỉ nhắc khấu hao Building, không nhắc Equipment còn lại — nhưng Balance Sheet lập ngày 31/12/2022.',
        tip: 'Trong lời giải các đề dạng A bên tab Giải Đề, mình đã trình bày rõ số theo đúng ý 1–6 đề bài VÀ hộp đối chiếu chuẩn giáo trình Kimmel (khi có trích thêm khấu hao Equipment còn lại) để bạn chủ động 100%!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch8-core',
    code: 'Ch 8 (Thi)',
    examPart: 'Mid Term 2 Q1',
    title: 'Receivables in Adjusting Entries (Exam Focus)',
    subtitle: 'Bad Debt Expense (% of Sales) · Accrued Interest on Notes Receivable',
    overview: 'Chương 8 không chiếm 1 Part riêng trong Final, nhưng xuất hiện 2 ý điều chỉnh quan trọng trong Mid Term 2 (Fisk Corp): Dự phòng nợ khó đòi theo % doanh thu và Lãi phải thu trên Notes Receivable.',
    concepts: [
      {
        en: 'Percentage-of-Sales Basis (Bad Debt Expense)',
        vi: 'Khi đề cho "Estimated bad debts, 5% of sales" → nhân thẳng 5% × Sales Revenue để ra Bad Debt Expense, KHÔNG trừ số dư có sẵn trong Allowance for Doubtful Accounts!',
        details: [
          'Bút toán: Dr. Bad Debt Expense / Cr. Allowance for Doubtful Accounts.',
          'Khác với Percentage-of-Receivables (Ch 8 đầy đủ): % of Receivables tính số dư ĐÍCH cuối kỳ của Allowance rồi mới trừ số dư cũ.'
        ]
      },
      {
        en: 'Accrued Interest on Notes Receivable',
        vi: 'Doanh nghiệp cho vay / giữ thương phiếu phải thu (Notes Receivable) → cuối kỳ phải ghi nhận lãi dồn tích chưa thu tiền.',
        details: [
          'Bút toán: Dr. Interest Receivable (Asset ↑) / Cr. Interest Revenue (Revenue ↑).',
          'Công thức: Face Value of Note × Annual Interest Rate × Time (Months/12 hoặc Days/360).'
        ]
      }
    ],
    formulas: [
      {
        name: 'Bad Debt Expense (% of Sales)',
        expr: 'Bad Debt Expense = Sales Revenue (or Credit Sales) × Estimated %',
        note: 'Bỏ qua số dư cũ của Allowance for Doubtful Accounts khi dùng % of Sales!'
      },
      {
        name: 'Notes Receivable Interest',
        expr: 'Interest Revenue = Face Value × Annual Rate × (Time in months / 12)',
        note: 'Ví dụ Fisk Corp: $10,000 × 8% × 12/12 = $800.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Phân biệt đề cho "% of sales" hay "% of receivables"',
        desc: '"5% of sales" → nhân thẳng vào Sales Revenue (không trừ Allowance cũ). "% of receivables" → nhân vào Accounts Receivable rồi lấy kết quả trừ số dư Credit (hoặc cộng số dư Debit) hiện có của Allowance.'
      },
      {
        title: 'Bước 2: Kiểm tra Notes Receivable vs. Notes Payable',
        desc: 'Notes Receivable → Dr. Interest Receivable / Cr. Interest Revenue. Notes Payable → Dr. Interest Expense / Cr. Interest Payable.'
      }
    ],
    terms: [
      {
        en: 'Allowance for Doubtful Accounts',
        vi: 'Tài khoản điều chỉnh giảm tài sản (Contra-Asset, Normal Balance: Credit) dùng để giảm Accounts Receivable xuống Cash Realizable Value.',
        tip: 'Cash Realizable Value (Net Receivables) = Accounts Receivable − Allowance for Doubtful Accounts.'
      }
    ]
  }
];

window.EXTRA_CHAPTERS = [
  {
    id: 'ch1',
    code: 'Ch 1',
    examPart: 'Đọc thêm',
    title: 'Introduction to Financial Statements',
    subtitle: 'Forms of Business · 3 Business Activities · The 4 Financial Statements',
    overview: 'Tổng quan nhập môn kế toán tài chính: ai dùng báo cáo tài chính, 3 loại hoạt động kinh doanh và mối liên kết giữa 4 báo cáo tài chính.',
    concepts: [
      {
        en: 'Forms of Business Organization & Users',
        vi: '3 mô hình doanh nghiệp: Sole Proprietorship (tư nhân), Partnership (hợp danh), Corporation (công ty cổ phần — trách nhiệm hữu hạn, dễ huy động vốn).',
        details: [
          'Internal Users (Nội bộ): Marketing, Management, Finance, HR.',
          'External Users (Bên ngoài): Investors (nhà đầu tư), Creditors (chủ nợ/ngân hàng), Taxing Authorities (cơ quan thuế).'
        ]
      },
      {
        en: '3 Principal Types of Business Activities',
        vi: 'Mọi nghiệp vụ đều thuộc 1 trong 3 nhóm hoạt động:',
        details: [
          'Financing Activities (Tài trợ): Vay nợ (Notes/Bonds Payable) hoặc phát hành cổ phiếu (Common Stock), chi trả cổ tức (Dividends).',
          'Investing Activities (Đầu tư): Mua/bán tài sản dài hạn phục vụ kinh doanh (Property, Plant, Equipment) và đầu tư tài chính.',
          'Operating Activities (Kinh doanh): Tạo doanh thu (Revenues), phát sinh chi phí (Expenses), Inventory, Accounts Receivable, Accounts Payable.'
        ]
      },
      {
        en: 'The 4 Financial Statements & Their Exact Order',
        vi: 'Bắt buộc lập theo đúng thứ tự vì số liệu báo cáo trước đổ sang báo cáo sau:',
        details: [
          '1. Income Statement (For a period): Revenues − Expenses = Net Income.',
          '2. Retained Earnings Statement (For a period): Beginning RE + Net Income − Dividends = Ending RE.',
          '3. Balance Sheet (At a specific date): Assets = Liabilities + Stockholders’ Equity (dùng Ending RE từ BC 2).',
          '4. Statement of Cash Flows (For a period): Operating + Investing + Financing Cash Flows → giải thích số dư Cash trên Balance Sheet.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Basic Accounting Equation',
        expr: 'Assets = Liabilities + Stockholders’ Equity',
        note: 'Stockholders’ Equity = Common Stock + Retained Earnings.'
      },
      {
        name: 'Retained Earnings Formula',
        expr: 'Ending Retained Earnings = Beginning RE + Net Income − Dividends',
        note: 'Dividends KHÔNG phải Expense — không nằm trên Income Statement!'
      }
    ],
    steps: [
      {
        title: 'Thứ tự lập 4 báo cáo',
        desc: 'Income Statement (tìm Net Income) → Retained Earnings Statement (tìm Ending RE) → Balance Sheet (kiểm tra A = L + E) → Statement of Cash Flows.'
      }
    ],
    terms: [
      {
        en: 'Sarbanes-Oxley Act (SOX)',
        vi: 'Đạo luật của Mỹ ban hành sau các bê bối kế toán (Enron, WorldCom) nhằm siết chặt đạo đức nghề nghiệp và kiểm soát nội bộ trong báo cáo tài chính.',
        tip: 'Hay xuất hiện trong câu hỏi trắc nghiệm/lý thuyết nhập môn.'
      }
    ]
  },
  {
    id: 'ch2',
    code: 'Ch 2 (Full)',
    examPart: 'Bổ sung (Plant Assets có thi)',
    title: 'A Further Look at Financial Statements',
    subtitle: 'Classified Balance Sheet · Financial Ratios · GAAP Principles',
    overview: 'Cách phân loại đầy đủ bảng cân đối kế toán (Classified Balance Sheet), bộ chỉ số tài chính cơ bản (Liquidity, Profitability, Solvency) và các nguyên tắc kế toán GAAP.',
    concepts: [
      {
        en: 'Standard Classified Balance Sheet Sections',
        vi: 'Phân nhóm chuẩn trên Bảng cân đối kế toán:',
        details: [
          'Assets: (1) Current Assets (xếp theo tính thanh khoản giảm dần: Cash, Short-term Investments, AR, Inventory, Supplies, Prepaid), (2) Long-term Investments, (3) Property, Plant, and Equipment (Plant Assets), (4) Intangible Assets.',
          'Liabilities & Stockholders’ Equity: (1) Current Liabilities (trả trong 1 năm hoặc 1 chu kỳ kinh doanh), (2) Long-term Liabilities (Bonds Payable, Mortgage Payable), (3) Stockholders’ Equity (Common Stock + Retained Earnings).'
        ]
      },
      {
        en: 'GAAP Assumptions & Principles',
        vi: 'Các giả định và nguyên tắc nền tảng:',
        details: [
          'Qualitative Characteristics: Relevance (phù hợp) & Faithful Representation (trung thực); nâng cao: Comparability, Verifiability, Timeliness, Understandability.',
          'Assumptions: Monetary Unit, Economic Entity, Periodicity, Going Concern.',
          'Principles: Historical Cost (giá gốc), Fair Value, Full Disclosure.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Liquidity Ratios (Khả năng thanh toán ngắn hạn)',
        expr: 'Working Capital = Current Assets − Current Liabilities\nCurrent Ratio = Current Assets ÷ Current Liabilities',
        note: 'Current Ratio cao hơn cho thấy khả năng trả nợ ngắn hạn tốt hơn.'
      },
      {
        name: 'Profitability & Solvency Ratios',
        expr: 'EPS = (Net Income − Preferred Dividends) ÷ Weighted-Avg Common Shares\nDebt to Assets Ratio = Total Liabilities ÷ Total Assets\nFree Cash Flow = Cash from Operations − Capital Expenditures − Cash Dividends',
        note: 'Debt to Assets càng cao thì rủi ro tài chính (solvency risk) càng cao.'
      }
    ],
    steps: [
      {
        title: 'Phân biệt Current vs. Long-Term',
        desc: 'Current = dự kiến chuyển thành tiền / tiêu dùng / thanh toán trong vòng 1 năm hoặc 1 operating cycle (lấy cái dài hơn).'
      }
    ],
    terms: [
      {
        en: 'Going Concern Assumption (Giả định hoạt động liên tục)',
        vi: 'Giả định doanh nghiệp sẽ tiếp tục hoạt động đủ lâu để thực hiện các cam kết, không bị giải thể trong tương lai gần.',
        tip: 'Là cơ sở để ghi tài sản theo Historical Cost thay vì giá thanh lý.'
      }
    ]
  },
  {
    id: 'ch8-full',
    code: 'Ch 8 (Full)',
    examPart: 'Đọc thêm đầy đủ',
    title: 'Reporting & Analyzing Receivables (Full)',
    subtitle: 'Allowance Method (% Receivables / Aging) · Write-Off & Recovery · Factoring · Notes Receivable',
    overview: 'Toàn bộ chương 8: các phương pháp xử lý nợ khó đòi, thu hồi nợ đã xóa sổ, bán khoản phải thu (Factoring), bán hàng qua thẻ tín dụng và nghiệp vụ thương phiếu phải thu.',
    concepts: [
      {
        en: 'Allowance Method: Write-off & Recovery',
        vi: 'Xóa sổ khoản nợ chắc chắn không thu được và xử lý nếu khách bất ngờ trả lại tiền sau khi xóa sổ:',
        details: [
          'Write-off (Xóa sổ): Dr. Allowance for Doubtful Accounts / Cr. Accounts Receivable. (KHÔNG ảnh hưởng Net Income và KHÔNG làm thay đổi Cash Realizable Value!).',
          'Recovery (Thu hồi nợ đã xóa): (1) Đảo lại bút toán xóa sổ: Dr. AR / Cr. Allowance for Doubtful Accounts; (2) Ghi thu tiền: Dr. Cash / Cr. AR.'
        ]
      },
      {
        en: 'Percentage-of-Receivables (Aging Schedule)',
        vi: 'Khác với % of Sales, phương pháp % of Receivables xác định SỐ DƯ CUỐI KỲ mong muốn của Allowance.',
        details: [
          'Nếu Allowance đang dư Credit: Bad Debt Expense = Required Ending Balance − Existing Credit Balance.',
          'Nếu Allowance đang dư Debit: Bad Debt Expense = Required Ending Balance + Existing Debit Balance.'
        ]
      },
      {
        en: 'Factoring & National Credit Card Sales',
        vi: 'Chuyển nhanh khoản phải thu thành tiền mặt bằng cách chịu phí dịch vụ:',
        details: [
          'Factoring (Bán AR cho công ty tài chính, phí 1–3%): Dr. Cash + Dr. Service Charge Expense / Cr. Accounts Receivable.',
          'Credit Card Sales (Visa/Mastercard, phí 2–4%): Ghi như bán tiền mặt: Dr. Cash + Dr. Service Charge Expense / Cr. Sales Revenue.'
        ]
      },
      {
        en: 'Notes Receivable — Honoring vs. Dishonoring',
        vi: 'Khi thương phiếu đến hạn (Maturity Date):',
        details: [
          'Honored (Khách trả đúng hạn): Dr. Cash / Cr. Notes Receivable + Cr. Interest Revenue (và Interest Receivable nếu đã trích trước).',
          'Dishonored (Khách vỡ nợ, vẫn kỳ vọng đòi được): Dr. Accounts Receivable (Principal + Interest) / Cr. Notes Receivable + Cr. Interest Revenue.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Accounts Receivable Turnover & Average Collection Period',
        expr: 'AR Turnover = Net Credit Sales ÷ Average Net Accounts Receivable\nAverage Collection Period = 365 ÷ AR Turnover',
        note: 'Đo tốc độ thu hồi công nợ của doanh nghiệp.'
      },
      {
        name: 'Maturity Value of a Note',
        expr: 'Interest = Face Value × Annual Rate × (Days / 360  or  Months / 12)\nMaturity Value = Face Value + Total Interest',
        note: 'Kimmel dùng cơ sở 360 ngày cho thương phiếu tính theo ngày.'
      }
    ],
    steps: [
      {
        title: 'Phân biệt Direct Write-Off vs. Allowance Method',
        desc: 'Direct Write-Off (Dr. Bad Debt Exp / Cr. AR) vi phạm Matching Principle nên KHÔNG được chấp nhận theo GAAP (trừ khi số tiền không trọng yếu).'
      }
    ],
    terms: [
      {
        en: 'Cash Realizable Value (Giá trị thuần có thể thực hiện)',
        vi: 'Số tiền mặt thực tế kỳ vọng thu được từ Accounts Receivable (= AR − Allowance for Doubtful Accounts).',
        tip: 'Bút toán Write-off giảm cả AR và Allowance cùng 1 số tiền nên Cash Realizable Value KHÔNG ĐỔI!'
      }
    ]
  },
  {
    id: 'ch10',
    code: 'Ch 10',
    examPart: 'Đọc thêm',
    title: 'Reporting & Analyzing Liabilities',
    subtitle: 'Current Liabilities · Sales Taxes · Payroll · Bonds Payable (Par / Discount / Premium)',
    overview: 'Toàn bộ chương 10: nợ ngắn hạn (Notes Payable, Sales Taxes Payable, Unearned Revenue, Current Maturities of Long-Term Debt, Payroll) và Trái phiếu phải trả (Bonds Payable).',
    concepts: [
      {
        en: 'Key Current Liabilities',
        vi: 'Các khoản nợ ngắn hạn phổ biến và cách định khoản:',
        details: [
          'Sales Taxes Payable (Thuế bán hàng thu hộ Nhà nước): Không phải doanh thu! Nếu tổng tiền thu $10,600 đã gồm 6% thuế → Sales Revenue = $10,600 ÷ 1.06 = $10,000; Sales Taxes Payable = $600.',
          'Current Maturities of Long-Term Debt: Phần gốc nợ dài hạn đến hạn trả trong vòng 1 năm tới → phân loại sang Current Liabilities (không cần bút toán điều chỉnh).',
          'Payroll Taxes: Employee withholdings (FICA, Income Tax) giảm lương thực nhận của nhân viên; Employer Payroll Tax Expense (FICA, FUTA, SUTA) là chi phí riêng của công ty.'
        ]
      },
      {
        en: 'Bonds Payable — Contractual Rate vs. Market Rate',
        vi: 'Giá phát hành trái phiếu phụ thuộc vào so sánh lãi suất danh nghĩa (Contractual/Stated Rate) và lãi suất thị trường (Market Rate):',
        details: [
          'Contractual Rate = Market Rate → Issued at Face Value (Par = 100).',
          'Contractual Rate < Market Rate → Issued at a DISCOUNT (< 100): Dr. Cash + Dr. Discount on Bonds Payable / Cr. Bonds Payable.',
          'Contractual Rate > Market Rate → Issued at a PREMIUM (> 100): Dr. Cash / Cr. Bonds Payable + Cr. Premium on Bonds Payable.',
          'Carrying Value = Face Value − Unamortized Discount (hoặc + Unamortized Premium).'
        ]
      }
    ],
    formulas: [
      {
        name: 'Sales Tax Extraction (Tách thuế từ tổng thu)',
        expr: 'Sales Revenue = Total Cash Receipts ÷ (1 + Sales Tax Rate)\nSales Taxes Payable = Total Cash Receipts − Sales Revenue',
        note: 'Bẫy hay gặp khi máy tính tiền gộp chung doanh thu và thuế bán hàng.'
      },
      {
        name: 'Times Interest Earned Ratio',
        expr: 'Times Interest Earned = (Net Income + Interest Expense + Income Tax Expense) ÷ Interest Expense',
        note: 'Đo khả năng trả lãi vay từ lợi nhuận trước lãi và thuế (EBIT).'
      }
    ],
    steps: [
      {
        title: 'Xác định Bond Issued at Discount hay Premium',
        desc: 'Giá trích dẫn 97 nghĩa là 97% mệnh giá (Discount 3%); giá 102 nghĩa là 102% mệnh giá (Premium 2%).'
      }
    ],
    terms: [
      {
        en: 'Secured vs. Unsecured (Debenture) & Convertible vs. Callable Bonds',
        vi: 'Secured: có tài sản thế chấp; Unsecured: tín chấp; Convertible: được chuyển đổi thành cổ phiếu phổ thông; Callable: công ty phát hành có quyền mua lại trước hạn.',
        tip: 'Discount on Bonds Payable là Contra-Liability (dư Debit); Premium là Adjunct Liability (dư Credit).'
      }
    ]
  },
  {
    id: 'ch11',
    code: 'Ch 11',
    examPart: 'Đọc thêm',
    title: 'Reporting & Analyzing Stockholders’ Equity',
    subtitle: 'Common & Preferred Stock · Treasury Stock · Cash/Stock Dividends · Stock Splits',
    overview: 'Toàn bộ chương 11 về Vốn chủ sở hữu của công ty cổ phần: phát hành cổ phiếu có mệnh giá, mua cổ phiếu quỹ, chia cổ tức tiền mặt, chia cổ tức cổ phiếu và tách cổ phiếu.',
    concepts: [
      {
        en: 'Issuing Common & Preferred Stock',
        vi: 'Phân biệt vốn góp theo mệnh giá (Par Value) và thặng dư vốn cổ phần (Paid-in Capital in Excess of Par):',
        details: [
          'Phát hành Common Stock trên mệnh giá: Dr. Cash (Shares × Issue Price) / Cr. Common Stock (Shares × Par) + Cr. Paid-in Capital in Excess of Par Value—Common Stock.',
          'Preferred Stock có quyền ưu tiên nhận cổ tức (thường có tính Cumulative — tích lũy cổ tức chưa trả của các năm trước gọi là Dividends in Arrears) và ưu tiên chia tài sản khi giải thể, nhưng thường không có quyền biểu quyết.'
        ]
      },
      {
        en: 'Treasury Stock (Cổ phiếu quỹ — Cost Method)',
        vi: 'Cổ phiếu do chính công ty mua lại từ thị trường. Là tài khoản Contra Stockholders’ Equity (dư Debit), KHÔNG phải Asset!',
        details: [
          'Mua cổ phiếu quỹ: Dr. Treasury Stock (Shares × Purchase Cost) / Cr. Cash. Làm GIẢM Total Stockholders’ Equity và GIẢM số cổ phiếu đang lưu hành (Outstanding Shares).',
          'Lưu ý: Issued Shares − Treasury Shares = Outstanding Shares (chỉ Outstanding Shares mới được nhận cổ tức).'
        ]
      },
      {
        en: 'Cash Dividends, Stock Dividends & Stock Splits',
        vi: 'So sánh tác động lên Tổng Vốn chủ sở hữu (Total Stockholders’ Equity):',
        details: [
          'Cash Dividends: 3 ngày quan trọng: (1) Declaration Date: Dr. Cash Dividends / Cr. Dividends Payable (giảm Equity, tăng Liability); (2) Record Date: No Entry; (3) Payment Date: Dr. Dividends Payable / Cr. Cash.',
          'Stock Dividends (Cổ tức bằng cổ phiếu): Chuyển từ Retained Earnings sang Paid-in Capital → Tổng Stockholders’ Equity KHÔNG ĐỔI!',
          'Stock Split (Tách cổ phiếu, ví dụ 2-for-1): Tăng gấp đôi số cổ phiếu, giảm một nửa Par Value → KHÔNG cần Journal Entry, Tổng Equity KHÔNG ĐỔI!'
        ]
      }
    ],
    formulas: [
      {
        name: 'Return on Common Stockholders’ Equity (ROE) & Payout Ratio',
        expr: 'ROE = (Net Income − Preferred Dividends) ÷ Average Common Stockholders’ Equity\nPayout Ratio = Cash Dividends Declared on Common Stock ÷ Net Income',
        note: 'ROE đo khả năng sinh lời trên mỗi đồng vốn của cổ đông phổ thông.'
      }
    ],
    steps: [
      {
        title: 'Phân biệt 3 mốc cổ phiếu',
        desc: 'Authorized (được phép phát hành tối đa trong điều lệ) ≥ Issued (đã phát hành) ≥ Outstanding (đang lưu hành = Issued − Treasury).'
      }
    ],
    terms: [
      {
        en: 'Treasury Stock is NOT an Asset',
        vi: 'Cổ phiếu quỹ là Contra-Equity (giảm Vốn chủ sở hữu), ghi bên Debit khi mua lại.',
        tip: 'Bẫy trắc nghiệm kinh điển: công ty không thể sở hữu chính mình như một tài sản đầu tư!'
      }
    ]
  }
];
