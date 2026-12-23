window.CHEATSHEET_DATA = {
  playbook: [
    {
      part: 'Part I — Adjusting Entries (20đ)',
      time: '15–18 phút',
      ch: 'Ch 4 (+ Ch 8) · CLO 1.5, 3.4',
      checklist: [
        'Đọc ngay câu đầu: kỳ lập báo cáo là MONTHLY hay ANNUALLY?',
        'Không bao giờ dùng Cash trong Adjusting Entries.',
        'Mỗi bút toán gồm 1 tài khoản IS (Expense/Revenue) + 1 tài khoản BS (Asset/Liability).',
        'Kiểm tra Supplies "on hand / unexpired" (trừ ngược) vs "expired / used" (ghi thẳng).',
        'Depreciation luôn Cr. Accumulated Depreciation—[Asset], không Cr. thẳng vào tài sản.'
      ]
    },
    {
      part: 'Part II — Merchandising Operations (20đ)',
      time: '20–25 phút',
      ch: 'Ch 5 + Ch 4 · CLO 4.1–4.5',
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
      ch: 'Ch 3 + Ch 6 · CLO 3.4, 4.4',
      checklist: [
        'Vẽ T-accounts sạch sẽ: nhập Beginning Balances trước (Cash bên Dr, Common Stock bên Cr), rồi đánh dấu từng dòng đã post từ Part II để không bỏ sót.',
        'Với Periodic Inventory: lập bảng COGAS (Beginning + Purchases) → tìm Ending Units = Available − Sold.',
        'FIFO = LISH (Ending lấy từ dưới lên); LIFO = FISH (Ending lấy từ trên xuống).',
        'COGS = COGAS − Ending Inventory, và luôn kiểm tra chéo (Prove COGS) bằng cách cộng từng lớp hàng đã bán!'
      ]
    },
    {
      part: 'Part IV — Plant Assets (30đ)',
      time: '22–25 phút',
      ch: 'Ch 9 + Ch 2 · CLO 2.1, 5.1–5.4',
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
    { ch: 'Ch 5', name: 'Net Sales, Gross Profit Rate & Profit Margin', expr: 'Net Sales = Sales Revenue − Sales R&A − Sales Discounts\nGross Profit Rate = Gross Profit ÷ Net Sales\nProfit Margin = Net Income ÷ Net Sales', note: 'Mẫu số đều là Net Sales.' },
    { ch: 'Ch 5', name: 'Quality of Earnings Ratio (CLO 4.5)', expr: 'Quality of Earnings = Cash Provided by Operating Activities ÷ Net Income', note: '< 1: aggressive accounting; > 1: conservative accounting.' },
    { ch: 'Ch 5', name: 'Periodic COGS Formula (LO 5)', expr: 'COGS = Beg Inventory + (Purchases − Purch R&A − Purch Discounts + Freight-in) − End Inventory', note: 'Nối giữa Ch 5 và Ch 6.' },
    { ch: 'Ch 6', name: 'COGAS & Weighted-Average Cost', expr: 'COGAS = Beg Inventory ($) + Total Purchases ($)\nAvg Unit Cost = COGAS ÷ Total Units Available for Sale', note: 'COGS = COGAS − Ending Inventory ($).' },
    { ch: 'Ch 6', name: 'Inventory Turnover & LIFO Reserve', expr: 'Inventory Turnover = COGS ÷ Average Inventory\nDays in Inventory = 365 ÷ Inventory Turnover\nFIFO Inventory = LIFO Inventory + LIFO Reserve', note: 'Chuyển đổi tồn kho LIFO sang FIFO bằng cách cộng LIFO Reserve.' },
    { ch: 'Ch 8', name: 'Bad Debt Expense (% of Sales vs % of Receivables)', expr: '% of Sales: Bad Debt Exp = Sales Revenue × %\n% of Receivables: Bad Debt Exp = (AR × %) − Cr Allowance (or + Dr Allowance)', note: '% of Sales KHÔNG trừ số dư cũ; % of Receivables tính số dư ĐÍCH cuối kỳ.' },
    { ch: 'Ch 8', name: 'AR Turnover & Average Collection Period', expr: 'AR Turnover = Net Credit Sales ÷ Average Net AR\nAvg Collection Period = 365 ÷ AR Turnover', note: 'Đo tốc độ thu hồi công nợ.' },
    { ch: 'Ch 9', name: 'Straight-Line & Units-of-Activity Depreciation', expr: 'SL = (Cost − Salvage) ÷ Useful Life\nUnits Rate = (Cost − Salvage) ÷ Total Est. Units → Dep = Rate × Actual Units', note: 'Partial-year SL nhân (Months / 12); Units-of-Activity KHÔNG nhân tháng.' },
    { ch: 'Ch 9', name: 'Double-Declining-Balance (DDB)', expr: 'DDB Rate = (100% ÷ Useful Life) × 2\nAnnual Dep = Beginning Book Value × DDB Rate', note: 'KHÔNG trừ Salvage Value trong công thức!' },
    { ch: 'Ch 9', name: 'Book Value, Disposal Gain/Loss & ROA', expr: 'Book Value = Cost − Total Accumulated Depreciation\nGain (+) or Loss (−) = Proceeds − Book Value\nROA = Net Income ÷ Avg Total Assets = Profit Margin × Asset Turnover', note: 'Luôn cập nhật khấu hao đến đúng ngày bán/thanh lý trước khi tính BV!' },
    { ch: 'Ch 10', name: 'Sales Tax & Effective-Interest Bond Amortization', expr: 'Sales Revenue = Total Receipts ÷ (1 + Tax Rate)\nInterest Exp = Beg Carrying Value × Effective Rate\nTimes Interest Earned = (NI + Interest Exp + Tax Exp) ÷ Interest Exp', note: 'Kiến thức Ch 10 (Syllabus Buổi 12).' },
    { ch: 'Ch 11', name: 'ROE, Payout Ratio & Outstanding Shares', expr: 'ROE = (Net Income − Preferred Dividends) ÷ Avg Common Stockholders’ Equity\nPayout Ratio = Cash Dividends on Common ÷ Net Income\nOutstanding Shares = Issued Shares − Treasury Shares', note: 'Kiến thức Ch 11 (Syllabus Buổi 13).' }
  ],
  glossary: [
    { ch: 'Ch 4', type: 'trap', en: 'Monthly accounting period + "previously adjusted"', vi: 'Lập báo cáo hàng tháng (các tháng trước đã điều chỉnh)', detail: 'CHỈ tính đúng 1 tháng hiện tại (ví dụ bảo hiểm 2 năm → chia 24, lấy 1 tháng). Rất nhiều bạn nhầm nhân nhiều tháng!' },
    { ch: 'Ch 4', type: 'trap', en: 'Still on hand / Unexpired / Physical count $X', vi: 'Tồn kho / giá trị còn lại cuối kỳ = $X', detail: 'Đây là Ending Asset, KHÔNG phải chi phí! Phải tính Used = (Đầu kỳ + Mua trong kỳ) − $X.' },
    { ch: 'Ch 4', type: 'term', en: 'Expired / Used / Consumed', vi: 'Phần đã hết hạn / đã tiêu dùng trong kỳ', detail: 'Đây chính là số Expense ghi thẳng vào bút toán điều chỉnh (ví dụ: "Insurance expired $7,000").' },
    { ch: 'Ch 4', type: 'term', en: 'Earned / Completed but not yet billed', vi: 'Dịch vụ đã hoàn thành nhưng chưa xuất hóa đơn', detail: 'Accrued Revenue: Dr. Accounts Receivable / Cr. Service Revenue.' },
    { ch: 'Ch 4', type: 'term', en: 'Incurred / Earned but unpaid', vi: 'Chi phí/lương đã phát sinh nhưng chưa trả tiền', detail: 'Accrued Expense: Dr. Salaries & Wages Expense (hoặc Utilities Expense) / Cr. Payable.' },
    { ch: 'Ch 5', type: 'trap', en: 'Incurred and properly recorded in the previous period', vi: 'Chi phí đã phát sinh và ghi sổ từ kỳ trước, nay chi tiền trả', detail: 'KHÔNG ghi Expense kỳ này! Ghi Dr. Accounts Payable (hoặc Operating Expenses Payable) / Cr. Cash.' },
    { ch: 'Ch 5', type: 'term', en: 'Credit terms: 1/10, n/30 (2/10, n/30; 4/10, n/30)', vi: 'Chiết khấu thanh toán sớm', detail: 'Trả trong vòng 10 ngày được giảm % trên số nợ ròng sau trả hàng; quá 10 ngày trả đủ trong 30 ngày.' },
    { ch: 'Ch 5', type: 'trap', en: 'Issued a credit memo to [Customer]', vi: 'Phát hành giấy báo Có cho khách hàng (khách trả lại hàng)', detail: 'Mình là NGƯỜI BÁN: viết 2 bút toán: (1) Dr. Sales Returns & Allowances / Cr. AR (giá bán); (2) Dr. Inventory / Cr. COGS (giá vốn).' },
    { ch: 'Ch 5', type: 'term', en: 'Received credit from [Supplier]', vi: 'Nhận giấy giảm nợ từ nhà cung cấp (mình trả lại hàng mua)', detail: 'Mình là NGƯỜI MUA: viết 1 bút toán: Dr. Accounts Payable / Cr. Inventory.' },
    { ch: 'Ch 5', type: 'term', en: 'Quality of Earnings Ratio (< 1 vs > 1)', vi: 'Chỉ số chất lượng lợi nhuận (CLO 4.5)', detail: 'Operating Cash Flow ÷ Net Income. < 1 cảnh báo kế toán đẩy sớm doanh thu/lợi nhuận; > 1 phản ánh kế toán thận trọng.' },
    { ch: 'Ch 6', type: 'term', en: 'Periodic FIFO (LISH) & Periodic LIFO (FISH)', vi: 'Định giá tồn kho định kỳ cuối kỳ', detail: 'FIFO: Ending Inventory lấy từ dưới lên. LIFO: Ending Inventory lấy từ trên xuống. Lưu ý: IFRS cấm LIFO!' },
    { ch: 'Ch 6', type: 'trap', en: 'Inventory Error (Understated Ending Inventory)', vi: 'Ghi thiếu tồn kho cuối kỳ năm 1 (Appendix 6B)', detail: 'Làm COGS năm 1 CAO, Net Income & Equity năm 1 THẤP → sang năm 2 Net Income CAO tương ứng (2 năm tự triệt tiêu!).' },
    { ch: 'Ch 9', type: 'trap', en: 'Update depreciation at the time of sale or retirement', vi: 'Cập nhật khấu hao đến đúng thời điểm bán/thanh lý', detail: 'Luôn viết bút toán Dr. Depreciation Expense / Cr. Accum Dep cho số tháng dùng trong năm bán TRƯỚC khi xóa sổ tài sản!' },
    { ch: 'Ch 9', type: 'trap', en: 'Double-Declining-Balance (DDB) with Salvage Value', vi: 'Khấu hao số dư giảm dần kép có giá trị thu hồi', detail: 'KHÔNG trừ Salvage Value khi nhân DDB Rate! Chỉ dùng Salvage Value để chặn Book Value ở năm cuối.' },
    { ch: 'Ch 9', type: 'term', en: 'Land vs. Land Improvements & R&D Costs', vi: 'Đất đai vs Cải tạo đất & Chi phí R&D', detail: 'Land không khấu hao nhưng Land Improvements CÓ khấu hao. R&D ghi Expense ngay theo GAAP (IFRS cho vốn hóa Development).' },
    { ch: 'Ch 11', type: 'trap', en: 'Stock Dividend vs. Stock Split', vi: 'Cổ tức cổ phiếu vs Tách cổ phiếu', detail: 'Cả hai đều KHÔNG làm đổi Total Stockholders’ Equity! Stock Dividend giảm Retained Earnings & có bút toán; Stock Split giảm Par Value & KHÔNG cần bút toán.' },
    { ch: 'Ch 3', type: 'trap', en: 'Selected beginning balances (Cash vs. Common Stock)', vi: 'Đề chỉ trích 2 số dư đầu kỳ không cân nhau', detail: 'Ví dụ Mock Exam: Cash $450k, Common Stock $980k. Tổng Trial Balance sẽ lệch đúng $530k, nhưng tổng phát sinh trong kỳ vẫn cân tuyệt đối!' }
  ]
};
