window.CHEATSHEET_DATA = {
  playbook: [
    {
      part: 'Part I — Adjusting Entries (20đ)',
      time: '15–18 phút',
      ch: 'Ch 4 (+ Ch 8)',
      checklist: [
        'Đọc ngay câu đầu: kỳ lập báo cáo là MONTHLY hay ANNUALLY?',
        'Không bao giờ dùng Cash trong Adjusting Entries.',
        'Mỗi bút toán gồm 1 tài khoản IS (Expense/Revenue) + 1 tài khoản BS (Asset/Liability).',
        'Kiểm tra Supplies "on hand" (trừ ngược) vs "expired/used" (ghi thẳng).',
        'Depreciation luôn Cr. Accumulated Depreciation—[Asset], không Cr. thẳng vào tài sản.'
      ]
    },
    {
      part: 'Part II — Merchandising Operations (20đ)',
      time: '20–25 phút',
      ch: 'Ch 5 + Ch 4',
      checklist: [
        'Phân biệt ngay từng giao dịch: mình là Buyer (tác động thẳng vào Inventory) hay Seller (2 bút toán + Contra-Revenue).',
        'Bán hàng / Khách trả hàng (Perpetual): LUÔN viết ĐỦ 2 bút toán (Giá bán & Giá vốn).',
        'Chiết khấu (1/10, n/30): Đếm ngày ≤ 10 mới được giảm; LUÔN trừ Returns trước khi nhân %.',
        'Freight-in (người mua trả) → Dr. Inventory / Cr. Cash (KHÔNG tính chiết khấu trên Freight-in).',
        'Cuối phần nhớ viết ĐỦ 3 bút toán Closing Entries qua Income Summary!'
      ]
    },
    {
      part: 'Part III — T-Accounts / Trial Balance & Periodic FIFO/LIFO (30đ)',
      time: '22–25 phút',
      ch: 'Ch 3 + Ch 6',
      checklist: [
        'Vẽ T-accounts sạch sẽ: nhập Beginning Balances trước (Cash bên Dr, Common Stock bên Cr), rồi gạch đánh dấu từng dòng đã post từ Part II để không bỏ sót.',
        'Với Periodic Inventory: lập bảng COGAS (Beginning + Purchases) → tìm Ending Units = Available − Sold.',
        'FIFO = LISH (Ending lấy từ dưới lên); LIFO = FISH (Ending lấy từ trên xuống).',
        'COGS = COGAS − Ending Inventory, và luôn kiểm tra chéo (Prove COGS) bằng cách cộng từng lớp hàng đã bán!'
      ]
    },
    {
      part: 'Part IV — Plant Assets (30đ)',
      time: '22–25 phút',
      ch: 'Ch 9 + Ch 2',
      checklist: [
        'Nếu Dạng A (Disposal + Balance Sheet): Với mỗi lần bán/thanh lý Equipment, LUÔN làm 2 bước: (1) Update Depreciation đến ngày bán, (2) Xóa Cost + Total Accum Dep → tính Gain/Loss.',
        'Land KHÔNG khấu hao! Khi bán Land chỉ so Proceeds với Cost.',
        'Nếu Dạng B (Bảng 3 phương pháp): Straight-line (trừ Salvage), Units-of-Activity (trừ Salvage, KHÔNG nhân tháng), DDB (KHÔNG trừ Salvage ở công thức, nhân Book Value đầu năm!).',
        'Đếm số năm tích lũy 1/1/YYYY thật cẩn thận (2021 − 2010 = 11 năm!).'
      ]
    }
  ],
  formulas: [
    { ch: 'Ch 3', name: 'Expanded Accounting Equation', expr: 'Assets + Expenses + Dividends = Liabilities + Common Stock + Beg RE + Revenues', note: 'Vế trái: Normal Debit | Vế phải: Normal Credit.' },
    { ch: 'Ch 4', name: 'Supplies Expense', expr: 'Supplies Expense = Beg Supplies + Purchases − Ending Supplies on Hand', note: 'Dùng khi đề cho tồn kho vật tư cuối kỳ ("on hand").' },
    { ch: 'Ch 4', name: 'Accrued Interest (Notes/Bonds)', expr: 'Interest = Principal × Annual Rate × (Months / 12)', note: 'Dùng cho cả Interest Expense (Payable) và Interest Revenue (Receivable).' },
    { ch: 'Ch 4', name: 'Prepaid / Unearned Period Allocation', expr: 'Adjustment = Total Amount × (Months in Period / Total Months)', note: 'Monthly report → chỉ lấy 1 tháng!' },
    { ch: 'Ch 5', name: 'Purchase / Sales Discount Base', expr: 'Discount = (Invoice Amount − Returns/Allowances) × Discount %', note: 'Trừ hàng trả lại trước khi nhân %; không tính trên Freight-in.' },
    { ch: 'Ch 5', name: 'Net Sales & Gross Profit', expr: 'Net Sales = Sales Revenue − Sales Returns & Allowances − Sales Discounts\nGross Profit = Net Sales − COGS', note: 'Gross Profit Rate = Gross Profit ÷ Net Sales.' },
    { ch: 'Ch 5', name: 'Periodic COGS Formula', expr: 'COGS = Beg Inventory + (Purchases − Purch Returns − Purch Discounts + Freight-in) − End Inventory', note: 'Nối giữa Ch 5 và Ch 6.' },
    { ch: 'Ch 6', name: 'Cost of Goods Available for Sale (COGAS)', expr: 'COGAS = Beg Inventory ($) + Total Purchases ($)', note: 'COGS = COGAS − Ending Inventory ($).' },
    { ch: 'Ch 6', name: 'Weighted-Average Unit Cost', expr: 'Avg Unit Cost = COGAS ÷ Total Units Available for Sale', note: 'Ending Inv = End Units × Avg Cost; COGS = Sold Units × Avg Cost.' },
    { ch: 'Ch 8', name: 'Bad Debt Expense (% of Sales)', expr: 'Bad Debt Expense = Sales Revenue × Estimated Bad Debt %', note: 'Không trừ số dư Allowance cũ (xuất hiện ở Mid Term 2 Q1).' },
    { ch: 'Ch 8', name: 'Bad Debt Expense (% of Receivables)', expr: 'Bad Debt Expense = (AR × %) − Existing Cr Allowance (or + Existing Dr Allowance)', note: 'Kiến thức Ch 8 đầy đủ — tính số dư đích của Allowance.' },
    { ch: 'Ch 9', name: 'Straight-Line Depreciation', expr: 'Annual Dep = (Cost − Salvage Value) ÷ Useful Life\nPartial Year = Annual Dep × (Months / 12)', note: 'Khấu hao đều từng năm.' },
    { ch: 'Ch 9', name: 'Units-of-Activity Depreciation', expr: 'Rate per Unit = (Cost − Salvage Value) ÷ Total Estimated Units\nDep Expense = Rate per Unit × Actual Units Used', note: 'Không nhân theo tháng/năm.' },
    { ch: 'Ch 9', name: 'Double-Declining-Balance (DDB)', expr: 'DDB Rate = (100% ÷ Useful Life) × 2\nAnnual Dep = Beginning Book Value × DDB Rate', note: 'KHÔNG trừ Salvage Value trong công thức!' },
    { ch: 'Ch 9', name: 'Book Value & Disposal Gain / Loss', expr: 'Book Value = Cost − Total Accumulated Depreciation\nGain (+) or Loss (−) = Proceeds − Book Value', note: 'Luôn cập nhật khấu hao đến đúng ngày bán/thanh lý trước khi tính BV!' }
  ],
  glossary: [
    { ch: 'Ch 4', type: 'trap', en: 'Monthly accounting period + "previously adjusted"', vi: 'Lập báo cáo hàng tháng (các tháng trước đã điều chỉnh)', detail: 'CHỈ tính đúng 1 tháng hiện tại (ví dụ bảo hiểm 2 năm → chia 24, lấy 1 tháng). Rất nhiều bạn nhầm nhân số tháng từ ngày mua đến cuối tháng!' },
    { ch: 'Ch 4', type: 'trap', en: 'Still on hand / Physical count revealed $X', vi: 'Tồn kho thực tế còn lại cuối kỳ = $X', detail: 'Đây là Ending Asset, KHÔNG phải chi phí! Phải tính Used = (Đầu kỳ + Mua trong kỳ) − $X.' },
    { ch: 'Ch 4', type: 'term', en: 'Expired / Used / Consumed', vi: 'Phần đã hết hạn / đã tiêu dùng trong kỳ', detail: 'Đây chính là số Expense ghi thẳng vào bút toán điều chỉnh (ví dụ: "Insurance expired during the year $7,000").' },
    { ch: 'Ch 4', type: 'term', en: 'Earned / Completed but not yet billed', vi: 'Dịch vụ đã hoàn thành nhưng chưa xuất hóa đơn', detail: 'Accrued Revenue: Dr. Accounts Receivable / Cr. Service Revenue.' },
    { ch: 'Ch 4', type: 'term', en: 'Incurred / Earned but unpaid', vi: 'Chi phí/lương đã phát sinh nhưng chưa trả tiền', detail: 'Accrued Expense: Dr. Salaries & Wages Expense (hoặc Utilities Expense) / Cr. Payable.' },
    { ch: 'Ch 5', type: 'trap', en: 'Incurred and properly recorded in the previous period', vi: 'Chi phí đã phát sinh và ghi sổ từ kỳ trước, nay chi tiền trả', detail: 'KHÔNG ghi Expense kỳ này! Ghi Dr. Accounts Payable (hoặc Operating Expenses Payable) / Cr. Cash.' },
    { ch: 'Ch 5', type: 'term', en: 'Credit terms: 1/10, n/30 (2/10, n/30; 4/10, n/30)', vi: 'Chiết khấu thanh toán sớm', detail: 'Trả trong vòng 10 ngày được giảm 1% (2%, 4%) trên số nợ ròng sau trả hàng; quá 10 ngày trả đủ trong 30 ngày.' },
    { ch: 'Ch 5', type: 'trap', en: 'Issued a credit memo to [Customer]', vi: 'Phát hành giấy báo Có cho khách hàng (khách trả lại hàng)', detail: 'Mình là NGƯỜI BÁN: viết 2 bút toán: (1) Dr. Sales Returns & Allowances / Cr. AR (giá bán); (2) Dr. Inventory / Cr. COGS (giá vốn).' },
    { ch: 'Ch 5', type: 'term', en: 'Received credit from [Supplier]', vi: 'Nhận giấy giảm nợ từ nhà cung cấp (mình trả lại hàng mua)', detail: 'Mình là NGƯỜI MUA: viết 1 bút toán: Dr. Accounts Payable / Cr. Inventory.' },
    { ch: 'Ch 5', type: 'term', en: 'Paid freight bill for merchandise purchased', vi: 'Trả cước vận chuyển hàng mua vào (Freight-in)', detail: 'Trong Perpetual System: Dr. Inventory / Cr. Cash. Không bao giờ tính chiết khấu trên cước vận chuyển!' },
    { ch: 'Ch 6', type: 'term', en: 'Periodic FIFO (LISH) & Periodic LIFO (FISH)', vi: 'Định giá tồn kho định kỳ cuối kỳ', detail: 'FIFO: Ending Inventory là các lô mới nhất (từ dưới lên). LIFO: Ending Inventory là các lô cũ nhất (từ trên xuống).' },
    { ch: 'Ch 6', type: 'trap', en: 'Prove the amount allocated to COGS', vi: 'Chứng minh giá trị Giá vốn hàng bán', detail: 'Ngoài công thức COGS = COGAS − Ending Inventory, phải liệt kê từng lớp đơn vị ĐÃ BÁN × đơn giá rồi cộng lại để chứng minh 2 cách khớp nhau!' },
    { ch: 'Ch 9', type: 'trap', en: 'Update depreciation at the time of sale or retirement', vi: 'Cập nhật khấu hao đến đúng thời điểm bán/thanh lý', detail: 'Luôn viết bút toán Dr. Depreciation Expense / Cr. Accum Dep cho số tháng dùng trong năm bán TRƯỚC khi xóa sổ tài sản!' },
    { ch: 'Ch 9', type: 'term', en: 'Retired equipment (No salvage value received)', vi: 'Thanh lý / loại bỏ tài sản cố định, không thu tiền', detail: 'Proceeds = $0. Sau khi update depreciation, nếu đã hết 100% khấu hao (BV = 0) → Dr. Accum Dep / Cr. Equipment (không có Gain/Loss). Nếu BV > 0 → ghi Loss = BV.' },
    { ch: 'Ch 9', type: 'trap', en: 'Double-Declining-Balance (DDB) with Salvage Value', vi: 'Khấu hao số dư giảm dần kép có giá trị thu hồi', detail: 'KHÔNG trừ Salvage Value khi nhân DDB Rate! Chỉ dùng Salvage Value để chặn Book Value ở năm cuối.' },
    { ch: 'Ch 3', type: 'trap', en: 'Selected beginning balances (Cash vs. Common Stock)', vi: 'Đề chỉ trích 2 số dư đầu kỳ không cân nhau', detail: 'Ví dụ Mock Exam: Cash $450k, Common Stock $980k. Tổng Trial Balance sẽ lệch đúng $530k (vì các tài khoản đầu kỳ khác bị ẩn), nhưng tổng phát sinh trong kỳ vẫn cân tuyệt đối!' }
  ]
};
