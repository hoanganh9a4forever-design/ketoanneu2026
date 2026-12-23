window.CORE_CHAPTERS = [
  {
    id: 'ch3',
    code: 'Ch 3',
    examPart: 'Part III.1 (20đ)',
    syllabusRef: 'CLO 3.1–3.5 · Textbook: BE2, 3; E1, 7; P4A · Slide ch03.pdf (81 tr.)',
    title: 'The Accounting Information System (AIS)',
    subtitle: '9-Step Accounting Cycle · Debit/Credit Rules · General Journal · T-Accounts · Trial Balance',
    overview: 'Chương 3 là nền tảng để bạn không bao giờ ghi ngược bên Nợ/Có và ăn trọn 20 điểm vẽ T-accounts + lập Trial Balance ở Part III. Bản slide full còn nhấn mạnh trọn bộ 9 bước của Accounting Cycle.',
    concepts: [
      {
        en: 'Basic & Expanded Accounting Equation + DEAD CLIC',
        vi: 'Phương trình kế toán cơ bản & mở rộng. Mọi bút toán đều phải giữ cân bằng tổng Nợ (Debit) = tổng Có (Credit).',
        details: [
          'Basic: Assets = Liabilities + Stockholders’ Equity',
          'Expanded: Assets = Liabilities + Common Stock + Retained Earnings + Revenues − Expenses − Dividends',
          '• Tăng bên Debit (Nợ): Dividends, Expenses, Assets (và Contra-Revenue như Sales Returns, Sales Discounts).',
          '• Tăng bên Credit (Có): Liabilities, Income/Revenues, Common Stock / Retained Earnings (và Contra-Asset như Accumulated Depreciation, Allowance for Doubtful Accounts).'
        ]
      },
      {
        en: 'Journal, Ledger, Posting & Trial Balance (CLO 3.3–3.4)',
        vi: '4 bước cốt lõi của quy trình ghi sổ (Recording Process):',
        details: [
          'General Journal (Nhật ký chung): Book of original entry — ghi nghiệp vụ theo thứ tự thời gian (chronological order), thấy trọn vẹn ảnh hưởng 2 bên Nợ/Có.',
          'General Ledger (Sổ cái / T-accounts): Tập hợp tất cả các tài khoản để theo dõi số dư tích lũy của từng tài khoản riêng lẻ.',
          'Posting (Chuyển sổ): Chuyển số tiền từ Journal vào đúng bên Debit/Credit của từng T-account tương ứng.',
          'Trial Balance (Bảng cân đối thử): Chứng minh Total Debits = Total Credits. Lưu ý giới hạn: Trial Balance KHÔNG phát hiện được lỗi bỏ sót nghiệp vụ, post trùng 2 lần, ghi nhầm tên tài khoản hoặc sai số tiền giống nhau cả 2 bên.'
        ]
      },
      {
        en: 'The 9 Required Steps in the Accounting Cycle (Slide ch03 & ch04)',
        vi: 'Trọn bộ 9 bước của chu trình kế toán:',
        details: [
          '1. Analyze business transactions → 2. Journalize → 3. Post to ledger accounts → 4. Prepare a Trial Balance.',
          '5. Journalize & post Adjusting Entries (Deferrals/Accruals) → 6. Prepare an Adjusted Trial Balance → 7. Prepare Financial Statements.',
          '8. Journalize & post Closing Entries → 9. Prepare a Post-Closing Trial Balance.'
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
        note: 'Assets/Expenses thường dư Debit; Liabilities/Equity/Revenue thường dư Credit.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Nhập Beginning Balances vào đúng bên của T-account',
        desc: 'Đề hay cho "Cash of $450,000 and Common Stock of $980,000". Ghi Beg. 450,000 bên Debit của Cash; Beg. 980,000 bên Credit của Common Stock.'
      },
      {
        title: 'Bước 2: Post lần lượt từng bút toán từ Part II sang T-accounts',
        desc: 'Đọc từng dòng Journal ở Part II: dòng nào ghi Debit → chép vào cột trái (Dr) kèm ngày (ví dụ Nov. 8); dòng nào ghi Credit → chép vào cột phải (Cr).'
      },
      {
        title: 'Bước 3: Cộng tổng 2 bên & tính Ending Balance cho từng tài khoản',
        desc: 'Lấy tổng lớn trừ tổng nhỏ, ghi số dư cuối kỳ ở bên lớn hơn. Nếu 2 bên bằng nhau thì số dư = $0.'
      },
      {
        title: 'Bước 4: Lập Trial Balance theo đúng thứ tự chuẩn',
        desc: 'Assets → Liabilities → Stockholders’ Equity → Revenues & Contra-Revenues → Expenses (COGS...).'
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
        vi: 'Đề NEU Part II/III thường chỉ trích 2 số dư đầu kỳ (ví dụ Cash $450k, Common Stock $980k) nên tổng Trial Balance lệch đúng bằng chênh lệch đầu kỳ ($530k).',
        tip: 'Kiểm tra riêng tổng phát sinh trong tháng (Net Debit changes == Net Credit changes). Nếu khớp tuyệt đối nghĩa là bạn post đúng 100%!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch4',
    code: 'Ch 4',
    examPart: 'Part I (20đ) + Part II Closing',
    syllabusRef: 'CLO 1.5, 3.4, 3.5 · Textbook: BE2, 3; E2, 8; P3A · Slide ch04.pdf (104 tr.)',
    title: 'Accrual Accounting: Adjusting, Closing & Worksheet',
    subtitle: 'Deferrals & Accruals · Closing Entries · Post-Closing TB · Appendix 4A Worksheet · IFRS',
    overview: 'Chương 4 chiếm trọn Part I (20đ) với 5 bút toán điều chỉnh VÀ phần Closing Entries ở cuối Part II. Bản slide full (104 trang) bổ sung thêm Post-Closing Trial Balance, Keeping an Eye on Cash, Appendix 4A (10-Column Worksheet) và so sánh GAAP vs IFRS.',
    concepts: [
      {
        en: 'Accrual Basis vs. Cash Basis & Periodicity Assumption (CLO 1.5)',
        vi: 'Kế toán dồn tích (Accrual — chuẩn GAAP & IFRS) chia vòng đời DN thành các kỳ nhân tạo (Periodicity Assumption), ghi nhận doanh thu khi thực hiện nghĩa vụ (Revenue Recognition) và chi phí khi phát sinh (Expense Recognition / Matching).',
        details: [
          'Adjusting Entries KHÔNG BAO GIỜ chứa tài khoản Cash!',
          'Mỗi bút toán điều chỉnh luôn gồm 1 tài khoản Income Statement (Revenue/Expense) và 1 tài khoản Balance Sheet (Asset/Liability).'
        ]
      },
      {
        en: '4 Types of Adjusting Entries (4 Dạng Bút Toán Điều Chỉnh)',
        vi: 'Mọi câu trong Part I đều rơi vào đúng 4 dạng này:',
        details: [
          '1. Prepaid Expenses (Insurance, Rent, Supplies, Depreciation): Dr. Expense / Cr. Asset (hoặc Cr. Accumulated Depreciation).',
          '2. Unearned Revenues (Unearned Rent/Service): Dr. Unearned Revenue (Liability ↓) / Cr. Revenue (Revenue ↑).',
          '3. Accrued Revenues (chưa xuất hóa đơn / lãi phải thu): Dr. Receivable / Cr. Revenue.',
          '4. Accrued Expenses (Salaries, Utilities, Interest chưa trả): Dr. Expense / Cr. Payable.'
        ]
      },
      {
        en: 'Closing Entries & Post-Closing Trial Balance (Slide 4-75 → 4-92)',
        vi: 'Chỉ khóa Temporary Accounts (Revenues, Contra-Revenues, Expenses, COGS, Dividends) về 0 qua Income Summary; giữ nguyên Permanent Accounts (Assets, Liabilities, Common Stock, Retained Earnings).',
        details: [
          'Bước 1: Dr. Sales Revenue / Cr. Income Summary.',
          'Bước 2: Dr. Income Summary / Cr. Contra-Revenues & Expenses (Sales R&A, Sales Discounts, COGS...).',
          'Bước 3: Đóng Income Summary sang Retained Earnings (Lời → Dr. Income Summary / Cr. Retained Earnings).',
          'Bước 4 (nếu có): Dr. Retained Earnings / Cr. Dividends.',
          'Post-Closing Trial Balance: Chỉ liệt kê các Permanent Accounts mang sang kỳ sau (mọi Temporary Accounts đều = $0).'
        ]
      },
      {
        en: 'Appendix 4A: 10-Column Worksheet & A Look at IFRS',
        vi: 'Nội dung mở rộng từ slide full ch04.pdf (trang 93–103):',
        details: [
          'Worksheet là bảng nháp nhiều cột (Unadjusted TB → Adjustments → Adjusted TB → Income Statement → Balance Sheet); KHÔNG phải sổ nhật ký hay sổ cái chính thức.',
          'Keeping an Eye on Cash: Net Income (accrual) thường khác Net Cash Provided by Operating Activities (cash basis) do các khoản điều chỉnh dồn tích & trả trước.',
          'GAAP vs IFRS: Cả hai đều bắt buộc dùng Accrual Basis và Periodicity. Khác biệt: IFRS cho phép đánh giá lại (Revaluation) Land/Buildings theo Fair Value và gộp Gains vào Income, Losses vào Expenses (GAAP tách riêng).'
        ]
      }
    ],
    formulas: [
      {
        name: 'Supplies Used (Vật tư đã sử dụng)',
        expr: 'Supplies Expense = Beginning Supplies + Purchases − Ending Supplies on hand',
        note: 'Bẫy cực phổ biến: "still on hand" là tồn cuối kỳ, phải trừ ngược!'
      },
      {
        name: 'Accrued Interest (Lãi dồn tích trên Note / Bond)',
        expr: 'Interest = Face Value (Principal) × Annual Interest Rate × (Months elapsed / 12)',
        note: 'Lãi suất trong đề LUÔN là lãi suất năm (annual rate).'
      },
      {
        name: 'Prepaid / Unearned Allocation (Phân bổ trả trước)',
        expr: 'Adjustment Amount = Total Prepaid (or Unearned) × (Months in THIS period / Total months covered)',
        note: 'Kiểm tra kỹ kỳ lập báo cáo là MONTHLY (1 tháng) hay ANNUALLY (cả năm)!'
      },
      {
        name: 'Accrued Salaries (Lương dồn tích cuối tuần)',
        expr: 'Accrued Salaries = Daily Payroll × Number of unpaid workdays up to period-end',
        note: 'Ví dụ: trả lương thứ 6 (tuần 5 ngày T2–T6), cuối tháng là thứ 4 → tính 3 ngày (T2, T3, T4).'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Đọc dòng đầu tiên xem kỳ báo cáo là MONTHLY hay ANNUALLY',
        desc: 'Ví dụ Danny Co. (Mock Exam) là MONTHLY → dù mua bảo hiểm 2 năm từ 1/4, tháng 7 CHỈ điều chỉnh 1 tháng (1/24), KHÔNG nhân 4 tháng!'
      },
      {
        title: 'Bước 2: Phân loại từng ý vào đúng 1 trong 4 nhóm (Prepaid / Unearned / Accrued Rev / Accrued Exp)',
        desc: '"expired / used / on hand / depreciates" → Prepaid; "paid in advance / unearned" → Unearned; "completed not yet billed" → Accrued Rev; "earned but unpaid / accrued" → Accrued Exp.'
      },
      {
        title: 'Bước 3: Tính đúng số tiền của KỲ HIỆN TẠI và kiểm tra 1 IS + 1 BS (không Cash)',
        desc: 'Với Depreciation luôn Cr. Accumulated Depreciation—[Asset] chứ KHÔNG Cr. trực tiếp vào Equipment/Building.'
      }
    ],
    terms: [
      {
        en: 'Monthly vs. Annually + "previously adjusted"',
        vi: 'Báo cáo theo tháng và các tháng trước đã điều chỉnh → CHỈ tính chi phí/doanh thu của DUY NHẤT 1 tháng hiện tại.',
        tip: 'Ví dụ Mock Exam (Danny Co.): 2-year insurance $5,400 mua 1/4 → tháng 7 chỉ tính $5,400 ÷ 24 = $225.',
        isTrap: true
      },
      {
        en: '"On hand / Unexpired" vs. "Used / Expired"',
        vi: '"On hand / Unexpired" = còn lại cuối kỳ (Ending Asset); "Expired / Used" = phần đã tiêu hao (Expense).',
        tip: 'Gặp "expired $7,000" → ghi thẳng $7,000. Gặp "$420 on hand" → trừ ngược (Đầu kỳ + Mua) − $420.',
        isTrap: true
      },
      {
        en: 'Incurred and properly recorded in the previous period',
        vi: 'Chi phí đã ghi nhận ở kỳ trước, kỳ này chỉ chi tiền trả nợ → KHÔNG phải Expense kỳ này!',
        tip: 'Ghi Dr. Accounts Payable (hoặc Operating Expenses Payable) / Cr. Cash → KHÔNG đưa vào Closing Entries!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch5',
    code: 'Ch 5',
    examPart: 'Part II (20đ)',
    syllabusRef: 'CLO 4.1–4.5 · Textbook: BE3, 7; E2, 6; P3A · Slide ch05.pdf (86 tr.)',
    title: 'Merchandising Operations & Multi-Step Income Statement',
    subtitle: 'Perpetual System · Multi-Step IS · Quality of Earnings (CLO 4.5) · Appendix 5A Periodic · IFRS',
    overview: 'Part II (20đ) luôn cho 10–11 giao dịch công ty thương mại dùng Perpetual Inventory System + Closing Entries. Bản slide full (86 trang) bổ sung thêm Quality of Earnings (CLO 4.5), Gross Profit Rate & Profit Margin, và Appendix 5A so sánh bút toán Periodic vs. Perpetual.',
    concepts: [
      {
        en: 'Buyer’s Entries — Perpetual System (Bên Mua hàng — LO 2)',
        vi: 'Trong Perpetual System, MỌI biến động liên quan hàng mua đều hạch toán THẲNG vào tài khoản Inventory:',
        details: [
          '1. Mua hàng: Dr. Inventory / Cr. Accounts Payable (hoặc Cash).',
          '2. Phí vận chuyển hàng mua (Freight-in / FOB Shipping Point): Dr. Inventory / Cr. Cash.',
          '3. Trả lại hàng mua (Purchase Return/Allowance): Dr. Accounts Payable (hoặc Cash) / Cr. Inventory.',
          '4. Thanh toán trong hạn chiết khấu (1/10, n/30): Dr. Accounts Payable / Cr. Inventory (tiền chiết khấu) + Cr. Cash.'
        ]
      },
      {
        en: 'Seller’s Entries — Perpetual System (LUÔN 2 BÚT TOÁN! — LO 3)',
        vi: 'Khi BÁN hàng hoặc KHÁCH TRẢ LẠI hàng trong Perpetual System, BẮT BUỘC ghi 2 bút toán song song:',
        details: [
          '1. Bán hàng: (a) Dr. AR (hoặc Cash) / Cr. Sales Revenue [giá bán]; (b) Dr. COGS / Cr. Inventory [giá vốn].',
          '2. Khách trả hàng (Credit Memo): (a) Dr. Sales Returns & Allowances / Cr. AR (hoặc Cash) [giá bán]; (b) Dr. Inventory / Cr. COGS [giá vốn].',
          '3. Thu tiền trong hạn chiết khấu: Dr. Cash + Dr. Sales Discounts / Cr. Accounts Receivable.'
        ]
      },
      {
        en: 'Multi-Step IS & Quality of Earnings Ratio (CLO 4.3 & 4.5 — Slide 5-59 → 5-67)',
        vi: 'Các chỉ tiêu phân tích khả năng sinh lời và chất lượng lợi nhuận (có trong Final Exam CLO 4.5!):',
        details: [
          'Multiple-Step IS: Net Sales − COGS = Gross Profit − Operating Expenses = Income from Operations +/− Non-operating Items − Tax = Net Income.',
          'Gross Profit Rate = Gross Profit ÷ Net Sales (đo biên độ giá bán vượt giá vốn).',
          'Profit Margin = Net Income ÷ Net Sales (đo phần trăm mỗi đồng doanh thu thành lợi nhuận ròng).',
          'Quality of Earnings Ratio = Cash Provided by Operating Activities ÷ Net Income: Nếu < 1 → dấu hiệu kế toán "aggressive" (đẩy sớm ghi nhận lợi nhuận); nếu > 1 → kế toán thận trọng (conservative).'
        ]
      },
      {
        en: 'Appendix 5A: Periodic System Entries & GAAP vs. IFRS (Slide 5-68 → 5-85)',
        vi: 'So sánh nhanh Perpetual vs. Periodic (khi nào đề hỏi Periodic):',
        details: [
          'Bên mua (Periodic): Dùng tài khoản riêng: Dr. Purchases; Dr. Freight-in; Cr. Purchase Returns & Allowances; Cr. Purchase Discounts (KHÔNG ghi thẳng vào Inventory!).',
          'Bên bán (Periodic): Chỉ ghi 1 bút toán doanh thu (KHÔNG ghi Dr. COGS / Cr. Inventory lúc bán hay lúc khách trả hàng — cuối kỳ mới kiểm kê tính COGS 1 lần).',
          'GAAP vs. IFRS: GAAP thường phân loại chi phí theo chức năng (by function: Admin, Distribution, Manufacturing) và có Single-step/Multi-step IS; IFRS cho phép chọn theo bản chất (by nature: Salaries, Depreciation, Utilities) hoặc chức năng.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Net Sales, Gross Profit & Profitability Ratios',
        expr: 'Net Sales = Sales Revenue − Sales Returns & Allowances − Sales Discounts\nGross Profit = Net Sales − COGS\nGross Profit Rate = Gross Profit ÷ Net Sales\nProfit Margin = Net Income ÷ Net Sales',
        note: 'Cả Gross Profit Rate và Profit Margin đều lấy mẫu số là Net Sales!'
      },
      {
        name: 'Quality of Earnings Ratio (CLO 4.5)',
        expr: 'Quality of Earnings = Cash Provided by Operating Activities ÷ Net Income',
        note: '< 1: aggressive accounting; > 1: conservative accounting.'
      },
      {
        name: 'Discount Base after Returns',
        expr: 'Discount = (Original Invoice − Returns/Allowances) × Discount %',
        note: 'Luôn trừ hàng trả lại TRƯỚC khi nhân % chiết khấu! KHÔNG tính chiết khấu trên Freight-in.'
      },
      {
        name: 'Periodic COGS Formula (LO 5 — DO IT! 5)',
        expr: 'Cost of Goods Purchased = Purchases − Purchase R&A − Purchase Discounts + Freight-In\nCOGS = Beginning Inventory + Cost of Goods Purchased − Ending Inventory',
        note: 'Ví dụ slide 5-58 (Aerosmith): 18,000 + (162,500 − 5,200 − 3,400 + 6,100) − 20,000 = $158,000.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Xác định mình đang là BUYER (Mua) hay SELLER (Bán)',
        desc: '"Purchased / Paid supplier / Received credit from supplier" → Buyer (ghi thẳng vào Inventory). "Sold / Issued credit memo / Received from customer" → Seller (nhớ 2 bút toán + Contra-Revenue).'
      },
      {
        title: 'Bước 2: Đếm số ngày thanh toán so với Credit Terms (1/10, n/30)',
        desc: 'Số ngày = Ngày trả − Ngày hóa đơn. Nếu ≤ 10 ngày → được chiết khấu; > 10 ngày → KHÔNG chiết khấu.'
      },
      {
        title: 'Bước 3: Kiểm tra Returns trước ngày thanh toán & viết 3 bút toán Closing Entries',
        desc: 'Luôn trừ hàng trả lại khỏi hóa đơn gốc trước khi tính chiết khấu; cuối kỳ đóng Sales Revenue, Sales R&A, Sales Discounts và COGS qua Income Summary.'
      }
    ],
    terms: [
      {
        en: 'Credit Terms: 1/10, n/30 (hoặc 2/10, n/30; 4/10, n/30)',
        vi: 'Giảm 1% nếu trả trong 10 ngày (tính cả ngày thứ 10!); quá hạn trả đủ trong 30 ngày.',
        tip: 'Ngày 20 + 10 = ngày 30 → thanh toán ngày 30 VẪN ĐƯỢC chiết khấu!'
      },
      {
        en: 'Issued a credit memo to [Customer] vs. Received credit from [Supplier]',
        vi: '"Issued credit memo" = khách trả hàng cho mình (Seller: 2 bút toán). "Received credit from supplier" = mình trả hàng cho NCC (Buyer: Dr. AP / Cr. Inventory).',
        tip: 'Rất dễ nhầm chiều nếu đọc lướt chữ "credit"!',
        isTrap: true
      },
      {
        en: 'FOB Shipping Point vs. FOB Destination',
        vi: 'FOB Shipping Point: Người MUA chịu phí vận chuyển (Dr. Inventory / Cr. Cash). FOB Destination: Người BÁN chịu phí (Dr. Freight-Out / Cr. Cash).',
        tip: 'Freight-in vào Inventory; Freight-out là Operating Expense!'
      },
      {
        en: 'Cash Refund to Customer vs. Cash Refund from Supplier',
        vi: 'Hoàn tiền mặt cho khách (Dec 29 Maldives): Dr. Sales R&A / Cr. Cash (+ Dr. Inventory / Cr. COGS). Nhận tiền hoàn từ NCC (Dec 15): Dr. Cash / Cr. Inventory.',
        tip: 'Chú ý "cash purchase / cash customer" để chọn Cash thay vì AP/AR!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch6',
    code: 'Ch 6',
    examPart: 'Part III.2 (10đ)',
    syllabusRef: 'CLO 4.4, 5.1–5.4 · Textbook: E5, 7; P5A · Slide ch06.pdf (69 tr.)',
    title: 'Reporting & Analyzing Inventory (FIFO, LIFO, Avg, Errors)',
    subtitle: 'Periodic FIFO/LIFO/Avg · LIFO Reserve · Appendix 6A Perpetual · Appendix 6B Inventory Errors · IFRS',
    overview: 'Part III.2 (10đ) tập trung vào Periodic FIFO & LIFO (LISH / FISH) và Prove COGS. Bản slide full (69 trang) bổ sung thêm LIFO Reserve, Inventory Turnover, Appendix 6A (Perpetual FIFO/LIFO/Moving-Average), Appendix 6B (Inventory Errors 2 năm tự triệt tiêu) và IFRS cấm LIFO.',
    concepts: [
      {
        en: 'Periodic Inventory Cost Flow: FIFO (LISH), LIFO (FISH), Average-Cost',
        vi: 'Trong Periodic System, chỉ tính gộp 1 lần cuối kỳ từ tổng hàng có sẵn (Beginning + tất cả Purchases):',
        details: [
          'FIFO (LISH — Last-In, Still-Here): Ending Inventory lấy các lô MỚI NHẤT (từ dưới lên); COGS lấy các lô CŨ NHẤT (từ trên xuống).',
          'LIFO (FISH — First-In, Still-Here): Ending Inventory lấy các lô CŨ NHẤT (từ trên xuống); COGS lấy các lô MỚI NHẤT (từ dưới lên).',
          'Average-Cost: Tính đơn giá bình quân = COGAS ÷ Total Units Available rồi nhân Ending Units và Sold Units.',
          'Khi giá nhập TĂNG dần: FIFO cho Ending Inventory CAO NHẤT → COGS THẤP NHẤT → Net Income CAO NHẤT; LIFO cho COGS CAO NHẤT → tiết kiệm thuế nhất.'
        ]
      },
      {
        en: 'Inventory Ownership, LCM, Ratios & LIFO Reserve (Slide 6-45 → 6-52)',
        vi: 'Các nguyên tắc xác định tồn kho và phân tích trong slide full:',
        details: [
          'Goods in transit: FOB Shipping Point thuộc người MUA; FOB Destination thuộc người BÁN. Consigned goods (hàng ký gửi) vẫn thuộc CHỦ HÀNG (consignor), không tính vào kho của đại lý bán hộ.',
          'Lower-of-Cost-or-Market (LCM): Chọn min(Cost, Market) cho từng mặt hàng theo nguyên tắc thận trọng (Conservatism).',
          'LIFO Reserve = FIFO Inventory − LIFO Inventory → Công ty dùng LIFO phải thuyết minh LIFO Reserve để nhà phân tích quy đổi: FIFO Inventory = LIFO Inventory + LIFO Reserve.'
        ]
      },
      {
        en: 'Appendix 6A (Perpetual Cost Flow) & Appendix 6B (Inventory Errors) + IFRS',
        vi: 'Các phụ lục mới trong slide full ch06.pdf (trang 53–68):',
        details: [
          'Appendix 6A (Perpetual): Tính lại giá vốn ngay tại MỖI NGÀY BÁN! Lưu ý: FIFO cho cùng kết quả ở cả Perpetual và Periodic; còn LIFO và Moving-Average sẽ khác nhau giữa Perpetual và Periodic.',
          'Appendix 6B (Inventory Errors — Slide 6-58 → 6-62): Nếu Ending Inventory năm 1 bị ghi THẤP (Understated $3,000) → COGS năm 1 CAO (+$3,000) → Net Income năm 1 THẤP (−$3,000), Assets & Equity cuối năm 1 THẤP (−$3,000). Sang năm 2 (vì End Inv năm 1 = Beg Inv năm 2), Net Income năm 2 sẽ bị ghi CAO (+$3,000) → Tổng lợi nhuận 2 năm TỰ TRIỆT TIÊU (Errors Cancel)!',
          'GAAP vs. IFRS: **IFRS CẤM DÙNG LIFO** (chỉ cho phép FIFO, Average-Cost, Specific Identification)! Ngoài ra, Market trong LCM theo IFRS là Net Realizable Value (NRV), còn GAAP là Replacement Cost.'
        ]
      }
    ],
    formulas: [
      {
        name: 'COGAS, Ending Units & COGS',
        expr: 'COGAS = Σ (Units × Unit Cost)\nEnding Inventory Units = Total Units Available − Total Units Sold\nCOGS = COGAS − Ending Inventory ($)',
        note: 'Luôn kiểm tra chéo (Prove COGS) bằng cách cộng trực tiếp các lớp hàng đã bán!'
      },
      {
        name: 'Weighted-Average Unit Cost',
        expr: 'Weighted-Average Unit Cost = COGAS ÷ Total Units Available for Sale',
        note: 'Giữ tối thiểu 4 chữ số thập phân trước khi nhân.'
      },
      {
        name: 'Inventory Turnover, Days in Inventory & LIFO Reserve',
        expr: 'Inventory Turnover = COGS ÷ Average Inventory\nDays in Inventory = 365 ÷ Inventory Turnover\nFIFO Inventory = LIFO Inventory + LIFO Reserve',
        note: 'Average Inventory = (Beginning Inventory + Ending Inventory) ÷ 2.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Lập bảng Cost of Goods Available for Sale (COGAS)',
        desc: 'Gom Beginning Inventory + tất cả Purchases (bỏ qua ngày Sale giữa bảng vì đây là Periodic!). Cộng Tổng Units Available và Tổng COGAS ($).'
      },
      {
        title: 'Bước 2: Tính Ending Inventory Units = Total Available − Total Sold',
        desc: 'Nếu đề cho nhiều lần bán (như South Star 3,600 + 1,400 = 5,000), cộng tất cả các lần bán trước.'
      },
      {
        title: 'Bước 3: Tính Ending Inventory (FIFO: Dưới lên / LIFO: Trên xuống) & Prove COGS',
        desc: 'Sau khi tính COGS = COGAS − Ending Inventory, liệt kê từng lớp đã bán để chứng minh khớp 100%.'
      }
    ],
    terms: [
      {
        en: 'LISH (FIFO) & FISH (LIFO)',
        vi: 'FIFO → Ending Inventory là lô mới nhất (LISH). LIFO → Ending Inventory là lô cũ nhất (FISH).',
        tip: 'Nhớ mẹo này sẽ không bao giờ lấy ngược chiều!'
      },
      {
        en: 'Understating Ending Inventory → Overstates COGS & Understates Net Income',
        vi: 'Lỗi định giá tồn kho cuối kỳ (Appendix 6B): End Inv ↓ → COGS ↑ → Net Income ↓ (năm 1), và sang năm 2 đảo ngược hoàn toàn!',
        tip: 'Cực hay ra trong câu hỏi lý thuyết/trắc nghiệm!',
        isTrap: true
      },
      {
        en: 'IFRS Prohibits LIFO',
        vi: 'Chuẩn kế toán quốc tế IFRS cấm dùng phương pháp LIFO (chỉ US GAAP cho phép LIFO).',
        tip: 'Slide 6-64 & 6-68 nhấn mạnh trực tiếp câu hỏi này!'
      }
    ]
  },
  {
    id: 'ch9',
    code: 'Ch 9 (+Ch 2)',
    examPart: 'Part IV (30đ)',
    syllabusRef: 'CLO 2.1, 5.1–5.4 · Textbook: E3, 8; P2A, 4A · Slide ch09.pdf (79 tr.)',
    title: 'Long-Lived Assets: Depreciation, Disposals & Intangibles',
    subtitle: 'Cost & Expenditures · 3 Methods · Revising Dep · Disposals · Intangibles · ROA & Asset Turnover · IFRS',
    overview: 'Part IV chiếm tới 30 điểm với 2 dạng: Dạng A (Disposal/Retirement + Balance Sheet) và Dạng B (Bảng khấu hao 3 phương pháp). Bản slide full (79 trang) bổ sung thêm Capital vs. Revenue Expenditures, Thay đổi ước tính khấu hao, Intangible Assets (LO 4), ROA/Asset Turnover (LO 5) và IFRS.',
    concepts: [
      {
        en: 'Plant Asset Cost & Expenditures During Useful Life (LO 1)',
        vi: 'Nguyên giá (Cost) gồm mọi chi phí cần thiết để mua và đưa tài sản vào trạng thái sẵn sàng sử dụng:',
        details: [
          'Land: Giá mua + phí môi giới + thuế chuyển nhượng + phí san lấp/phá dỡ nhà cũ (KHÔNG khấu hao!).',
          'Land Improvements (bãi đỗ xe, hàng rào, đèn đường): CÓ giới hạn tuổi thọ nên PHẢI khấu hao!',
          'Ordinary Repairs (bảo trì định kỳ giữ nguyên năng lực) → Revenue Expenditure (Dr. Maintenance & Repairs Expense).',
          'Additions & Improvements (nâng cấp kéo dài tuổi thọ hoặc tăng công suất) → Capital Expenditure (Dr. Asset account).'
        ]
      },
      {
        en: '3 Depreciation Methods & Revising Periodic Depreciation (LO 2)',
        vi: '3 phương pháp khấu hao chắc chắn thi + quy tắc sửa đổi ước tính:',
        details: [
          '1. Straight-Line: (Cost − Salvage Value) ÷ Useful Life.',
          '2. Units-of-Activity: [(Cost − Salvage Value) ÷ Total Estimated Units] × Actual Units Used (không nhân tháng!).',
          '3. Double-Declining-Balance (DDB): Beginning Book Value × (2 ÷ Useful Life) — KHÔNG trừ Salvage Value trong công thức!',
          'Revising Depreciation (thay đổi tuổi thọ hoặc salvage value): Tính lại theo (Remaining Book Value − New Salvage) ÷ Remaining Useful Life → áp dụng cho NĂM HIỆN TẠI và TƯƠNG LAI (prospective), KHÔNG điều chỉnh lại các năm quá khứ!'
        ]
      },
      {
        en: 'Disposal of Plant Assets: Sale & Retirement (LO 3)',
        vi: 'LUÔN LÀM ĐÚNG 2 BƯỚC cho mọi giao dịch bán/thanh lý TSCĐ:',
        details: [
          'Bước 1 — Update Depreciation: Trích khấu hao bổ sung đến đúng ngày bán/thanh lý (Dr. Depreciation Expense / Cr. Accum Dep).',
          'Bước 2 — Eliminate Asset & Gain/Loss: Xóa Cost (Cr) và Total Accum Dep (Dr). Proceeds > Book Value → Gain (Cr); Proceeds < Book Value → Loss (Dr). Retirement (Proceeds = 0): nếu BV = 0 → không Gain/Loss; nếu BV > 0 → Loss = BV.'
        ]
      },
      {
        en: 'Intangible Assets (LO 4), Analysis Ratios (LO 5) & IFRS (Slide 9-52 → 9-78)',
        vi: 'Nội dung bổ sung quan trọng từ slide full ch09.pdf:',
        details: [
          'Limited-Life Intangibles (Patents 20 yrs, Copyrights life+70, Limited Franchises): Khấu hao dần gọi là Amortization (Dr. Amortization Expense / Cr. Patents — ghi giảm thẳng tài sản hoặc Accum Amortization).',
          'Indefinite-Life Intangibles (Trademarks, Goodwill): KHÔNG khấu hao (No amortization), chỉ kiểm tra suy giảm giá trị (Impairment). Goodwill CHỈ được ghi nhận khi mua lại cả một doanh nghiệp (Purchase Price − FMV of Net Identifiable Assets), không bao giờ tự tạo nội bộ!',
          'Research & Development (R&D) Costs: Dưới US GAAP, TẤT CẢ chi phí R&D đều ghi Expense ngay khi phát sinh! (Dưới IFRS: Research ghi Expense, nhưng Development sau khi đạt tính khả thi công nghệ được vốn hóa!).',
          'IFRS còn cho phép Revaluation TSCĐ, yêu cầu Component Depreciation và dùng thuật ngữ "Residual value" thay cho "Salvage value".'
        ]
      }
    ],
    formulas: [
      {
        name: 'Straight-Line & Units-of-Activity',
        expr: 'SL Annual = (Cost − Salvage Value) ÷ Useful Life\nUnits Rate = (Cost − Salvage Value) ÷ Total Estimated Units\nUnits Dep = Units Rate × Actual Units Used',
        note: 'Partial-year SL nhân thêm (Months / 12); Units-of-Activity KHÔNG nhân tháng.'
      },
      {
        name: 'Double-Declining-Balance (DDB)',
        expr: 'DDB Rate = (100% ÷ Useful Life) × 2\nYear t Dep = Beginning Book Value × DDB Rate',
        note: 'KHÔNG trừ Salvage Value ở công thức! Chỉ chặn Book Value cuối không nhỏ hơn Salvage Value.'
      },
      {
        name: 'Book Value & Disposal Gain / Loss',
        expr: 'Book Value = Original Cost − Total Accumulated Depreciation\nGain (+) or Loss (−) = Cash Proceeds − Book Value',
        note: 'Gain ghi Credit; Loss ghi Debit.'
      },
      {
        name: 'Return on Assets (ROA) & Asset Turnover (Slide 9-63 → 9-68)',
        expr: 'ROA = Net Income ÷ Average Total Assets = Profit Margin × Asset Turnover\nAsset Turnover = Net Sales ÷ Average Total Assets',
        note: 'Ví dụ slide 9-68 (Paramour): Net Sales $420,000 ÷ Avg Assets $500,000 = 0.84 lần.'
      }
    ],
    steps: [
      {
        title: 'Dạng A (Disposal + Balance Sheet): Update Dep trước, xóa sổ sau',
        desc: 'Đếm kỹ số năm đã khấu hao đến 1/1 năm nay + số tháng dùng năm nay. Mở nháp T-accounts (Land, Buildings, Accum Dep—Bldg, Equipment, Accum Dep—Equip) để lên Balance Sheet không sót đồng nào.'
      },
      {
        title: 'Dạng B (Bảng 3 phương pháp): Tính lần lượt 3 cột (Accum 1/1 → Dep năm nay → BV 12/31)',
        desc: 'Kiểm tra kỹ: Cột 1 đếm số năm trước năm hiện tại (2021 − 2010 = 11 năm); Cột 3 = Cost − (Cột 1 + Cột 2); bút toán định khoản chỉ ghi số ở Cột 2!'
      }
    ],
    terms: [
      {
        en: 'DDB Ignores Salvage Value Initially',
        vi: 'DDB không trừ Salvage Value trong công thức tính hàng năm (năm 1 nhân thẳng với Cost!).',
        tip: 'Ví dụ Chivase: $60,000 × 40% = $24,000 (KHÔNG lấy $55,000 × 40%!).',
        isTrap: true
      },
      {
        en: 'Land vs. Land Improvements',
        vi: 'Land KHÔNG khấu hao; Land Improvements (bãi đỗ xe, hàng rào, đường lái xe) CÓ khấu hao!',
        tip: 'Rất hay gặp trong bài tập phân loại chi phí TSCĐ (Ch 9 LO 1).',
        isTrap: true
      },
      {
        en: 'R&D Costs under GAAP vs. IFRS',
        vi: 'GAAP: 100% R&D ghi Expense ngay. IFRS: Research ghi Expense, Development được Capitalize khi khả thi.',
        tip: 'Nhớ thêm: Legal fees bảo vệ thành công Patent được Capitalize vào tài khoản Patents!'
      },
      {
        en: 'Remaining Equipment Dep on Dec 31 (Bẫy Tokyo/Pie Corp)',
        vi: 'Đề chỉ nêu ý 6 là building depreciation — trong lời giải Dạng A mình trình bày rõ cả số theo ý 1–6 lẫn đối chiếu chuẩn Kimmel!',
        tip: 'Bấm vào dòng Accum. Dep—Equipment trên Balance Sheet để xem cả 2 số.',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch8-core',
    code: 'Ch 8 (Thi)',
    examPart: 'Mid Term 2 Q1 · CLO 5',
    syllabusRef: 'CLO 5.1–5.4 · Textbook: BE3, 5; E4, 5; P6A · Slide ch08.pdf (77 tr.)',
    title: 'Receivables in Adjusting Entries (Exam Focus)',
    subtitle: 'Bad Debt Expense (% of Sales) · Notes Receivable Accrued Interest & Maturity',
    overview: 'Chương 8 nằm trong khung CLO 5.1–5.4 của Final Exam và đã xuất hiện trực tiếp trong Mid Term 2 (Fisk Corp) với 2 bút toán: Dự phòng nợ khó đòi (% of Sales) và Lãi phải thu trên Notes Receivable.',
    concepts: [
      {
        en: 'Percentage-of-Sales Basis (Bad Debt Expense)',
        vi: 'Khi đề cho "Estimated bad debts, 5% of sales" → nhân thẳng 5% × Sales Revenue để ra Bad Debt Expense, KHÔNG trừ số dư có sẵn trong Allowance for Doubtful Accounts!',
        details: [
          'Bút toán: Dr. Bad Debt Expense / Cr. Allowance for Doubtful Accounts.',
          'Khác với Percentage-of-Receivables (xem tab Đọc Thêm Ch 8 Full): % of Receivables tính số dư ĐÍCH cuối kỳ của Allowance rồi mới trừ số dư cũ.'
        ]
      },
      {
        en: 'Accrued Interest & Honoring Notes Receivable (Slide 8-54 → 8-57)',
        vi: 'Xử lý thương phiếu phải thu khi vắt qua ngày khóa sổ (Fiscal Year-End):',
        details: [
          'Tại ngày khóa sổ (ví dụ Sept. 30 hoặc Dec. 31): Dr. Interest Receivable / Cr. Interest Revenue (tính theo số tháng đã trôi qua).',
          'Tại ngày đáo hạn (Maturity Date — ví dụ Nov. 1): Dr. Cash (Gốc + Tổng lãi) / Cr. Notes Receivable (Gốc) + Cr. Interest Receivable (phần đã trích trước) + Cr. Interest Revenue (phần lãi còn lại của kỳ mới).'
        ]
      }
    ],
    formulas: [
      {
        name: 'Bad Debt Expense (% of Sales)',
        expr: 'Bad Debt Expense = Sales Revenue × Estimated Bad Debt %',
        note: 'Bỏ qua số dư cũ của Allowance for Doubtful Accounts!'
      },
      {
        name: 'Notes Receivable Interest (Months or Days/360)',
        expr: 'Interest = Face Value × Annual Rate × (Months / 12  or  Days / 360)',
        note: 'Ví dụ slide 8-57: $3,400 × 6% × 90/360 = $51.'
      }
    ],
    steps: [
      {
        title: 'Bước 1: Phân biệt "% of sales" vs. "% of receivables"',
        desc: '"% of sales" → nhân thẳng Sales Revenue. "% of receivables" → tính số dư đích rồi trừ số dư Credit (hoặc cộng số dư Debit) hiện có của Allowance.'
      },
      {
        title: 'Bước 2: Phân biệt Notes Receivable vs. Notes Payable',
        desc: 'Notes Receivable → Dr. Interest Receivable / Cr. Interest Revenue. Notes Payable → Dr. Interest Expense / Cr. Interest Payable.'
      }
    ],
    terms: [
      {
        en: 'Allowance for Doubtful Accounts & Cash Realizable Value',
        vi: 'Allowance là Contra-Asset (Normal Balance: Credit). Cash Realizable Value = Accounts Receivable − Allowance.',
        tip: 'Không bao giờ Cr. thẳng vào Accounts Receivable khi lập dự phòng!'
      }
    ]
  }
];

window.EXTRA_CHAPTERS = [
  {
    id: 'ch1',
    code: 'Ch 1',
    examPart: 'Syllabus Buổi 1',
    syllabusRef: 'CLO 1.1–1.4 · Textbook: BE4, 10; E11, 15; P5A · Slide ch01.pdf (26 tr.)',
    title: 'Introduction to Financial Statements',
    subtitle: 'Forms of Business · Users · 3 Business Activities · 4 Financial Statements · Annual Report',
    overview: 'Tổng quan nhập môn kế toán tài chính theo slide ch01.pdf: 3 loại hình doanh nghiệp, người dùng thông tin, 3 nhóm hoạt động kinh doanh, 4 báo cáo tài chính và các thành phần đi kèm trong Báo cáo thường niên (Annual Report).',
    concepts: [
      {
        en: 'Forms of Business Organization & Users (CLO 1.1–1.2)',
        vi: '3 loại hình: Sole Proprietorship (1 chủ, trách nhiệm vô hạn), Partnership (≥ 2 chủ, trách nhiệm vô hạn), Corporation (pháp nhân riêng biệt, trách nhiệm hữu hạn, dễ huy động vốn nhưng bị đánh thuế 2 lần).',
        details: [
          'Internal Users: Management, Finance, Marketing, Human Resources.',
          'External Users: Investors, Creditors, IRS (thuế), SEC, Labor Unions, Customers.'
        ]
      },
      {
        en: '3 Business Activities & 4 Financial Statements (CLO 1.4, 3.5)',
        vi: 'Thứ tự lập 4 báo cáo bắt buộc vì số liệu nối đuôi nhau:',
        details: [
          '3 Activities: Financing (vay nợ, phát hành cổ phiếu, trả cổ tức), Investing (mua/bán TSCĐ & đầu tư dài hạn), Operating (doanh thu, chi phí, hàng tồn kho, công nợ hoạt động).',
          '1. Income Statement (For a period) → Net Income.',
          '2. Retained Earnings Statement (For a period) → Ending RE = Beg RE + Net Income − Dividends.',
          '3. Balance Sheet (At a specific date) → Assets = Liabilities + Stockholders’ Equity.',
          '4. Statement of Cash Flows (For a period) → Operating + Investing + Financing Cash Flows.',
          'Annual Report còn gồm: MD&A (Management Discussion & Analysis), Notes to Financial Statements, và Auditor’s Report.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Basic Accounting Equation & Retained Earnings',
        expr: 'Assets = Liabilities + Stockholders’ Equity\nEnding RE = Beginning RE + Net Income − Dividends',
        note: 'Dividends KHÔNG phải Expense — không nằm trên Income Statement!'
      }
    ],
    steps: [
      {
        title: 'Thứ tự lập 4 báo cáo',
        desc: 'Income Statement → Retained Earnings Statement → Balance Sheet → Statement of Cash Flows.'
      }
    ],
    terms: [
      {
        en: 'Sarbanes-Oxley Act (SOX) & Annual Report Components',
        vi: 'SOX siết chặt trách nhiệm đạo đức & kiểm soát nội bộ. Báo cáo thường niên ngoài 4 BCTC còn có MD&A, Notes và Auditor’s Report.',
        tip: 'Auditor’s Report độc lập xác nhận BCTC trình bày trung thực theo GAAP (unqualified opinion).'
      }
    ]
  },
  {
    id: 'ch2',
    code: 'Ch 2 (Full)',
    examPart: 'Syllabus Buổi 2',
    syllabusRef: 'CLO 2.1–2.4 · Textbook: BE1, 9; E1, 5; P3A · Slide ch02.pdf (65 tr.)',
    title: 'A Further Look at Financial Statements',
    subtitle: 'Classified Balance Sheet · Liquidity, Profitability & Solvency Ratios · GAAP Concepts',
    overview: 'Toàn bộ Chương 2 theo slide ch02.pdf (65 trang): phân nhóm chuẩn của Classified Balance Sheet, bộ chỉ số phân tích tài chính (EPS, Working Capital, Current Ratio, Debt to Assets, Free Cash Flow) và khung khái niệm GAAP.',
    concepts: [
      {
        en: 'Standard Classified Balance Sheet Sections (CLO 2.1)',
        vi: 'Phân nhóm tài sản và nguồn vốn theo tính thanh khoản và kỳ hạn:',
        details: [
          'Assets: (1) Current Assets (xếp theo thứ tự thanh khoản giảm dần: Cash, Short-term Investments, AR, Inventory, Supplies, Prepaid), (2) Long-term Investments, (3) Property, Plant, and Equipment (Plant Assets), (4) Intangible Assets.',
          'Liabilities & Stockholders’ Equity: (1) Current Liabilities (trả trong 1 năm hoặc 1 operating cycle — lấy cái dài hơn), (2) Long-term Liabilities, (3) Stockholders’ Equity (Common Stock + Retained Earnings).'
        ]
      },
      {
        en: 'GAAP Conceptual Framework (Qualitative Characteristics, Assumptions, Principles)',
        vi: 'Khung khái niệm báo cáo tài chính GAAP:',
        details: [
          'Fundamental Qualities: Relevance (predictive value, confirmatory value, materiality) & Faithful Representation (complete, neutral, free from error).',
          'Enhancing Qualities: Comparability, Consistency, Verifiability, Timeliness, Understandability.',
          'Assumptions: Monetary Unit, Economic Entity, Periodicity, Going Concern.',
          'Principles: Historical Cost, Fair Value, Full Disclosure. Constraint: Cost Constraint.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Liquidity Ratios (Khả năng thanh toán ngắn hạn)',
        expr: 'Working Capital = Current Assets − Current Liabilities\nCurrent Ratio = Current Assets ÷ Current Liabilities',
        note: 'Lưu ý slide 10-62: Dùng tiền mặt trả nợ AP ($2,000) làm Working Capital KHÔNG ĐỔI, nhưng làm Current Ratio TĂNG (nếu ban đầu > 1)!'
      },
      {
        name: 'Profitability & Solvency Ratios',
        expr: 'EPS = (Net Income − Preferred Dividends) ÷ Weighted-Avg Common Shares\nDebt to Assets Ratio = Total Liabilities ÷ Total Assets\nFree Cash Flow = Cash Provided by Operations − Capital Expenditures − Cash Dividends',
        note: 'Debt to Assets càng cao → rủi ro mất khả năng thanh toán dài hạn (solvency risk) càng lớn.'
      }
    ],
    steps: [
      {
        title: 'Mẹo nhớ phân biệt Liquidity vs. Solvency',
        desc: 'Liquidity = khả năng trả nợ NGẮN HẠN (Working Capital, Current Ratio). Solvency = khả năng tồn tại & trả nợ DÀI HẠN (Debt to Assets, Times Interest Earned, Free Cash Flow).'
      }
    ],
    terms: [
      {
        en: 'Materiality & Cost Constraint',
        vi: 'Materiality (Trọng yếu): Một mục có kích thước đủ lớn để ảnh hưởng quyết định nhà đầu tư. Cost Constraint: Lợi ích thông tin phải vượt chi phí lập báo cáo.',
        tip: 'Hay ra ở câu hỏi nhận định GAAP.'
      }
    ]
  },
  {
    id: 'ch8-full',
    code: 'Ch 8 (Full)',
    examPart: 'Syllabus Buổi 9 · CLO 5',
    syllabusRef: 'CLO 5.1–5.4 · Textbook: BE3, 5; E4, 5; P6A · Slide ch08.pdf (77 tr.)',
    title: 'Reporting & Analyzing Receivables (Full)',
    subtitle: 'Allowance Method (% Receivables / Aging) · Write-Off & Recovery · Factoring · Notes · Managing AR',
    overview: 'Toàn bộ Chương 8 theo slide ch08.pdf (77 trang): Allowance Method (% Receivables / Aging), Write-off & Recovery, Factoring & Credit Card Sales, 5 bước quản trị phải thu, AR Turnover và GAAP vs. IFRS.',
    concepts: [
      {
        en: 'Allowance Method: % of Receivables, Write-off & Recovery (LO 2)',
        vi: 'So sánh cách ước tính và xử lý thực tế khoản nợ không thu được:',
        details: [
          'Percentage-of-Receivables (Aging Schedule): Tính SỐ DƯ ĐÍCH cuối kỳ của Allowance. Nếu Allowance đang dư Credit → Bad Debt Exp = Required − Cr Bal; nếu đang dư Debit → Bad Debt Exp = Required + Dr Bal.',
          'Write-off (Xóa sổ nợ chắc chắn mất): Dr. Allowance for Doubtful Accounts / Cr. Accounts Receivable. KHÔNG ảnh hưởng Net Income và KHÔNG làm đổi Cash Realizable Value!',
          'Recovery (Thu hồi nợ đã xóa): (1) Dr. AR / Cr. Allowance; (2) Dr. Cash / Cr. AR.'
        ]
      },
      {
        en: 'Factoring, Credit Card Sales & 5 Steps of Managing Receivables (LO 2 & LO 4)',
        vi: 'Tăng tốc dòng tiền và quản trị công nợ (Slide 8-59 → 8-69):',
        details: [
          'Factoring (Bán AR cho công ty tài chính): Dr. Cash + Dr. Service Charge Expense / Cr. Accounts Receivable.',
          'National Credit Card Sales (Visa/Mastercard): Dr. Cash + Dr. Service Charge Expense / Cr. Sales Revenue.',
          '5 Steps of Managing Receivables: (1) Determine to whom to extend credit → (2) Establish payment period → (3) Monitor collections (Aging monthly) → (4) Evaluate liquidity (AR Turnover) → (5) Accelerate cash receipts.',
          'GAAP vs. IFRS: Khi Factoring, GAAP chỉ dựa vào "loss of control", còn IFRS kết hợp "risks & rewards" + "loss of control" và cho phép partial derecognition.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Accounts Receivable Turnover & Average Collection Period',
        expr: 'AR Turnover = Net Credit Sales ÷ Average Net Accounts Receivable\nAverage Collection Period = 365 ÷ AR Turnover',
        note: 'Ví dụ slide 8-69: Average Collection Period không nên vượt quá kỳ hạn tín dụng (credit term).'
      },
      {
        name: 'Maturity Value of Notes Receivable',
        expr: 'Interest = Face Value × Annual Rate × (Days / 360  or  Months / 12)\nMaturity Value = Face Value + Total Interest',
        note: 'Honored: Dr. Cash / Cr. Notes Rec + Cr. Interest Rev. Dishonored: Dr. AR / Cr. Notes Rec + Cr. Interest Rev.'
      }
    ],
    steps: [
      {
        title: 'Phân biệt Direct Write-Off vs. Allowance Method',
        desc: 'Direct Write-Off (Dr. Bad Debt Exp / Cr. AR) vi phạm nguyên tắc phù hợp (Matching) nên KHÔNG hợp chuẩn GAAP & IFRS.'
      }
    ],
    terms: [
      {
        en: 'Write-off Does NOT Change Cash Realizable Value',
        vi: 'Bút toán xóa sổ giảm đồng thời AR và Allowance cùng một số tiền nên Net Receivables (Cash Realizable Value) giữ nguyên 100%!',
        tip: 'Bẫy trắc nghiệm siêu phổ biến của Ch 8!',
        isTrap: true
      }
    ]
  },
  {
    id: 'ch10',
    code: 'Ch 10',
    examPart: 'Syllabus Buổi 12 · CLO 5',
    syllabusRef: 'CLO 5.1–5.4 · Textbook: E1, 3; P2A–5A · Slide ch10.pdf (89 tr.)',
    title: 'Reporting & Analyzing Liabilities (Full + Appendices 10A–10C)',
    subtitle: 'Current Liabilities · Payroll · Bonds (Par/Discount/Premium) · SL & Effective-Interest · Mortgages · IFRS',
    overview: 'Toàn bộ Chương 10 theo slide ch10.pdf (89 trang), bao gồm đầy đủ 3 phụ lục mới: Appendix 10A (Phân bổ chiết khấu/phụ trội trái phiếu đường thẳng), Appendix 10B (Phương pháp lãi suất thực), Appendix 10C (Vay thế chấp trả góp Mortgage Payable) và GAAP vs. IFRS.',
    concepts: [
      {
        en: 'Current Liabilities, Sales Taxes & Payroll (LO 1)',
        vi: 'Các khoản nợ ngắn hạn quan trọng (trả trong 1 năm hoặc 1 chu kỳ kinh doanh):',
        details: [
          'Sales Taxes Payable: Nếu máy tính tiền gộp tổng thu $10,600 gồm 6% thuế → Sales Revenue = $10,600 ÷ 1.06 = $10,000; Sales Taxes Payable = $600.',
          'Current Maturities of Long-Term Debt: Phần gốc đến hạn trong 1 năm tới chuyển sang Current Liabilities (không cần adjusting entry).',
          'Payroll: Withholdings (FICA, Federal/State Income Tax) trừ từ lương nhân viên; Employer Payroll Tax Expense (FICA, FUTA, SUTA) là chi phí riêng của doanh nghiệp.'
        ]
      },
      {
        en: 'Bonds Payable: Par, Discount, Premium & Amortization (LO 2–3, App. 10A & 10B)',
        vi: 'Định giá và phân bổ trái phiếu (Slide 10-64 → 10-76):',
        details: [
          'Contractual Rate < Market Rate → Issued at DISCOUNT (giá < 100): Dr. Cash + Dr. Discount on Bonds Payable / Cr. Bonds Payable.',
          'Contractual Rate > Market Rate → Issued at PREMIUM (giá > 100): Dr. Cash / Cr. Bonds Payable + Cr. Premium on Bonds Payable.',
          'Appendix 10A (Straight-Line Amortization): Phân bổ đều Discount/Premium mỗi kỳ. Discount làm TĂNG Interest Expense (Dr. Interest Exp $10,400 / Cr. Discount $400 + Cr. Interest Payable $10,000); Premium làm GIẢM Interest Expense (Dr. Interest Exp $9,600 + Dr. Premium $400 / Cr. Interest Payable $10,000).',
          'Appendix 10B (Effective-Interest Method): Interest Expense = Carrying Value đầu kỳ × Effective Interest Rate; Amortization = |Interest Expense − Cash Interest Paid|.'
        ]
      },
      {
        en: 'Appendix 10C (Mortgage Notes Payable) & GAAP vs. IFRS (Slide 10-77 → 10-88)',
        vi: 'Vay thế chấp trả góp và khác biệt IFRS:',
        details: [
          'Mortgage Installment Payment: Mỗi kỳ trả 1 khoản cố định (ví dụ $50,926) gồm 2 phần: (1) Dr. Interest Expense (= Unpaid Balance × Rate) và (2) Dr. Mortgage Payable (giảm dần gốc nợ) / Cr. Cash.',
          'GAAP vs. IFRS: IFRS BẮT BUỘC dùng Effective-Interest Method (không cho Straight-line), ghi trái phiếu theo giá ròng (Dr. Cash $97k / Cr. Bonds Payable $97k — không mở tài khoản Discount/Premium riêng), và tách Convertible Bonds thành 2 phần Nợ + Vốn chủ.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Sales Tax Extraction & Times Interest Earned',
        expr: 'Sales Revenue = Total Receipts ÷ (1 + Tax Rate)\nTimes Interest Earned = (Net Income + Interest Expense + Income Tax Expense) ÷ Interest Expense',
        note: 'Ví dụ slide 10-63 (Trout): ($14,000 + $2,800 + $900) ÷ $900 = 19.67 lần.'
      },
      {
        name: 'Bond Effective-Interest Amortization (App. 10B)',
        expr: 'Bond Interest Expense = Beginning Carrying Value × Effective Rate\nAmortization = | Bond Interest Expense − (Face Value × Contractual Rate) |',
        note: 'Carrying Value tăng dần về mệnh giá với Discount, và giảm dần về mệnh giá với Premium.'
      }
    ],
    steps: [
      {
        title: 'Nhớ chiều tác động của Discount & Premium lên Interest Expense',
        desc: 'Discount = bán rẻ hơn mệnh giá → chi phí đi vay thực tế CAO HƠN lãi danh nghĩa (+ Amortization). Premium = bán đắt hơn mệnh giá → chi phí đi vay thực tế THẤP HƠN lãi danh nghĩa (− Amortization).'
      }
    ],
    terms: [
      {
        en: 'Debt Covenants & IFRS Bond Accounting',
        vi: 'Debt Covenants là các điều khoản ràng buộc bảo vệ chủ nợ (giữ mức tối thiểu Current Ratio, Times Interest Earned...).',
        tip: 'IFRS không dùng tài khoản riêng Discount/Premium on Bonds Payable mà ghi thẳng giá ròng vào Bonds Payable!'
      }
    ]
  },
  {
    id: 'ch11',
    code: 'Ch 11',
    examPart: 'Syllabus Buổi 13 · CLO 5',
    syllabusRef: 'CLO 5.1–5.4 · Textbook: E1–3; P1A–3A · Slide ch11.pdf (92 tr.)',
    title: 'Reporting & Analyzing Stockholders’ Equity (Full + App. 11A)',
    subtitle: 'Common & Preferred · Treasury Stock · Cash/Stock Dividends · Stock Splits · ROE & Debt vs Equity · IFRS',
    overview: 'Toàn bộ Chương 11 theo slide ch11.pdf (92 trang): phát hành cổ phiếu, cổ phiếu quỹ, so sánh Stock Dividends vs. Stock Splits, Appendix 11A (định khoản Stock Dividends), Retained Earnings Deficit/Restrictions, quyết định Debt vs. Equity và GAAP vs. IFRS.',
    concepts: [
      {
        en: 'Common Stock, Preferred Stock & Treasury Stock (LO 1–2)',
        vi: 'Phân biệt nguồn vốn góp và cổ phiếu quỹ:',
        details: [
          'Phát hành trên mệnh giá: Dr. Cash / Cr. Common Stock (Shares × Par) + Cr. Paid-in Capital in Excess of Par Value.',
          'Preferred Stock: Ưu tiên nhận cổ tức (thường có tính Cumulative — cổ tức chưa trả năm trước gọi là Dividends in Arrears) và ưu tiên chia tài sản khi giải thể.',
          'Treasury Stock (Cost Method): Contra Stockholders’ Equity (Normal Debit), KHÔNG phải Asset! Mua lại: Dr. Treasury Stock / Cr. Cash → giảm Total Equity và giảm Outstanding Shares (= Issued − Treasury).'
        ]
      },
      {
        en: 'Cash Dividends, Stock Dividends (App. 11A) & Stock Splits (LO 3, Slide 11-60 → 11-82)',
        vi: 'So sánh cực kỳ hay thi giữa 3 hình thức:',
        details: [
          'Cash Dividends: Declaration Date (Dr. Cash Dividends / Cr. Dividends Payable → Equity ↓, Liability ↑); Record Date (No Entry); Payment Date (Dr. Dividends Payable / Cr. Cash).',
          'Stock Dividends (Appendix 11A — ví dụ 10% small stock dividend, ghi theo Market Price): Declaration Date: Dr. Stock Dividends (New Shares × Market Price) / Cr. Common Stock Dividends Distributable (New Shares × Par) + Cr. PIC in Excess of Par. Distribution Date: Dr. Common Stock Dividends Distributable / Cr. Common Stock. Tác động: Retained Earnings ↓, Paid-in Capital ↑ cùng số tiền → **Total Stockholders’ Equity KHÔNG ĐỔI**, Par Value KHÔNG ĐỔI!',
          'Stock Split (ví dụ 2-for-1): Nhân đôi số cổ phiếu, chia đôi Par Value → **NO JOURNAL ENTRY**, Retained Earnings / Paid-in Capital / Total Equity đều KHÔNG ĐỔI!'
        ]
      },
      {
        en: 'Retained Earnings Deficit, Debt vs. Equity & GAAP vs. IFRS (LO 4 & 6)',
        vi: 'Nội dung cuối chương từ slide ch11.pdf (trang 67–91):',
        details: [
          'Deficit: Số dư bên DEBIT của Retained Earnings (lỗ lũy kế). Retained Earnings Restrictions (Legal / Contractual / Voluntary) phải thuyết minh trên Notes.',
          'Debt vs. Equity Financing: Phát hành Trái phiếu (Bonds) có 3 ưu điểm so với Common Stock: (1) Không pha loãng quyền kiểm soát cổ đông, (2) Lãi vay được khấu trừ thuế (tax savings), (3) Có thể tăng EPS/ROE (đòn bẩy tài chính dương).',
          'GAAP vs. IFRS: IFRS dùng thuật ngữ "Share Premium" thay cho "Paid-in Capital in Excess of Par", dùng "Reserves" cho các mục ngoài vốn góp, và có "Revaluation Surplus" khi đánh giá lại TSCĐ.'
        ]
      }
    ],
    formulas: [
      {
        name: 'Return on Common Stockholders’ Equity (ROE) & Payout Ratio',
        expr: 'ROE = (Net Income − Preferred Dividends) ÷ Average Common Stockholders’ Equity\nPayout Ratio = Cash Dividends Declared on Common Stock ÷ Net Income',
        note: 'Lưu ý: Mua Treasury Stock làm giảm Common Stockholders’ Equity → thường làm TĂNG ROE!'
      },
      {
        name: 'Shares Relationship',
        expr: 'Authorized Shares ≥ Issued Shares\nOutstanding Shares = Issued Shares − Treasury Shares',
        note: 'Chỉ Outstanding Shares mới được nhận cổ tức và biểu quyết.'
      }
    ],
    steps: [
      {
        title: 'Bảng so sánh nhanh: Stock Dividend vs. Stock Split',
        desc: '• Total Stockholders’ Equity: Cả hai đều KHÔNG ĐỔI!\n• Retained Earnings: Stock Dividend GIẢM; Stock Split KHÔNG ĐỔI.\n• Par Value per share: Stock Dividend KHÔNG ĐỔI; Stock Split GIẢM tỷ lệ nghịch.\n• Journal Entry: Stock Dividend CÓ bút toán; Stock Split KHÔNG có bút toán.'
      }
    ],
    terms: [
      {
        en: 'Common Stock Dividends Distributable (App. 11A)',
        vi: 'KHÔNG phải Liability! Nó là tài khoản thuộc mục Paid-in Capital trong Stockholders’ Equity (vì trả bằng cổ phiếu chứ không trả bằng tiền/tài sản).',
        tip: 'Bẫy kinh điển của Chương 11!',
        isTrap: true
      },
      {
        en: 'IFRS: Share Premium = Paid-in Capital in Excess of Par',
        vi: 'Dưới IFRS, phần thặng dư vốn cổ phần phát hành trên mệnh giá được ghi Credit vào tài khoản "Share Premium".',
        tip: 'Slide 11-90 có hẳn 1 câu hỏi ôn tập về thuật ngữ này!'
      }
    ]
  }
];
