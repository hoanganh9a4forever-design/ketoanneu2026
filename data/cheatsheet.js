window.CHEATSHEET_DATA = {
  accountDictionary: [
    { group: 'Assets (Tài sản)', side: 'Dr', accounts: [
      { en: 'Cash', vi: 'Tiền mặt / Tiền gửi', use: 'Thu tiền → Dr | Chi tiền → Cr (KHÔNG BAO GIỜ xuất hiện trong Adjusting Entries!)' },
      { en: 'Accounts Receivable', vi: 'Phải thu khách hàng', use: 'Bán chịu / Dịch vụ chưa xuất hóa đơn → Dr | Khách trả tiền / Trả hàng → Cr' },
      { en: 'Notes Receivable', vi: 'Thương phiếu phải thu', use: 'Cho vay / nhận giấy nợ có lãi suất → Dr | Khách trả gốc lúc đáo hạn → Cr' },
      { en: 'Interest Receivable', vi: 'Lãi phải thu dồn tích', use: 'Cuối kỳ trích lãi phải thu trên Notes Receivable → Dr' },
      { en: 'Inventory', vi: 'Hàng tồn kho (Perpetual)', use: 'Mua hàng, Freight-in, Khách trả hàng (giá vốn) → Dr | Bán hàng (giá vốn), Trả hàng NCC, Chiết khấu mua → Cr' },
      { en: 'Supplies / Office Supplies', vi: 'Vật tư văn phòng', use: 'Mua vật tư → Dr | Cuối kỳ trích phần đã dùng (Supplies Expense) → Cr' },
      { en: 'Prepaid Insurance / Prepaid Rent', vi: 'Bảo hiểm / Tiền thuê trả trước', use: 'Trả tiền trước nhiều tháng → Dr | Cuối kỳ trích phần đã hết hạn (expired) → Cr' },
      { en: 'Land', vi: 'Đất đai (KHÔNG khấu hao)', use: 'Mua đất → Dr | Bán đất (xóa theo GIÁ GỐC) → Cr' },
      { en: 'Buildings / Equipment / Delivery Truck', vi: 'Nhà cửa / Thiết bị / Xe (TSCĐ)', use: 'Mua TSCĐ → Dr | Bán / Thanh lý (xóa theo GIÁ GỐC ban đầu) → Cr' }
    ]},
    { group: 'Contra-Assets (Điều chỉnh giảm Tài sản)', side: 'Cr', accounts: [
      { en: 'Accumulated Depreciation—[Buildings/Equipment]', vi: 'Khấu hao lũy kế TSCĐ', use: 'Trích khấu hao → Cr | Xóa sổ khi bán hoặc thanh lý tài sản → Dr' },
      { en: 'Allowance for Doubtful Accounts', vi: 'Dự phòng phải thu khó đòi (Ch 8)', use: 'Lập dự phòng cuối kỳ (Bad Debt Exp) → Cr | Xóa sổ nợ xấu (Write-off) → Dr' }
    ]},
    { group: 'Liabilities (Nợ phải trả)', side: 'Cr', accounts: [
      { en: 'Accounts Payable', vi: 'Phải trả nhà cung cấp', use: 'Mua chịu / Chi phí tiện ích chưa trả → Cr | Trả nợ NCC / Trả lại hàng mua → Dr' },
      { en: 'Salaries and Wages Payable', vi: 'Lương phải trả nhân viên', use: 'Cuối kỳ lương đã làm chưa phát (earned but unpaid) → Cr' },
      { en: 'Interest Payable', vi: 'Lãi vay phải trả dồn tích', use: 'Cuối kỳ lãi dồn tích trên Notes/Bonds Payable → Cr' },
      { en: 'Unearned Rent / Unearned Service Revenue', vi: 'Doanh thu nhận trước', use: 'Khách trả tiền trước → Cr | Cuối kỳ đã cung cấp dịch vụ/cho thuê → Dr' },
      { en: 'Notes Payable / Bonds Payable', vi: 'Thương phiếu / Trái phiếu phải trả', use: 'Đi vay / phát hành trái phiếu → Cr | Trả nợ gốc → Dr' }
    ]},
    { group: 'Stockholders’ Equity & Closing (Vốn CSH & Khóa sổ)', side: 'Cr', accounts: [
      { en: 'Common Stock / Preferred Stock', vi: 'Cổ phiếu phổ thông / ưu đãi', use: 'Số dư đầu kỳ hoặc phát hành cổ phiếu (theo Par Value) → Cr' },
      { en: 'Retained Earnings', vi: 'Lợi nhuận giữ lại', use: 'Nhận Net Income từ Income Summary → Cr | Nhận Net Loss hoặc đóng Dividends → Dr' },
      { en: 'Income Summary', vi: 'Tài khoản trung gian khóa sổ', use: 'Đóng Doanh thu → Cr | Đóng Chi phí & Contra-Revenue → Dr | Cuối cùng đóng về 0 sang Retained Earnings' },
      { en: 'Dividends / Treasury Stock (Contra-Equity)', vi: 'Cổ tức / Cổ phiếu quỹ (dư Dr!)', use: 'Tăng bên Dr (làm giảm Vốn CSH) — riêng Dividends cuối kỳ đóng sang Retained Earnings' }
    ]},
    { group: 'Revenues & Contra-Revenues (Doanh thu & Giảm trừ)', side: 'Cr / Dr', accounts: [
      { en: 'Sales Revenue / Service Revenue / Rent Revenue', vi: 'Doanh thu bán hàng / dịch vụ / cho thuê', use: 'Normal Cr: Bán hàng / hoàn thành dịch vụ → Cr | Cuối kỳ đóng sổ → Dr' },
      { en: 'Interest Revenue', vi: 'Doanh thu lãi tài chính', use: 'Normal Cr: Lãi kiếm được từ Notes Receivable → Cr' },
      { en: 'Sales Returns and Allowances (Contra-Rev)', vi: 'Hàng bán bị trả lại & giảm giá', use: 'Normal Dr! Khách trả hàng / cấp credit memo → Dr | Cuối kỳ đóng sổ → Cr' },
      { en: 'Sales Discounts (Contra-Rev)', vi: 'Chiết khấu bán hàng', use: 'Normal Dr! Khách trả tiền trong hạn chiết khấu (1/10, 2/10) → Dr | Cuối kỳ đóng sổ → Cr' }
    ]},
    { group: 'Expenses, COGS & Disposal Gains/Losses', side: 'Dr', accounts: [
      { en: 'Cost of Goods Sold (COGS)', vi: 'Giá vốn hàng bán', use: 'Normal Dr: Bán hàng (bút toán 2 theo giá vốn) → Dr | Khách trả hàng (bút toán 2) / Đóng sổ → Cr' },
      { en: 'Depreciation / Insurance / Rent / Supplies / Salaries / Utilities / Interest / Bad Debt Expense', vi: 'Các tài khoản Chi phí', use: 'Normal Dr: Ghi nhận chi phí phát sinh trong kỳ → Dr | Cuối kỳ đóng vào Income Summary → Cr' },
      { en: 'Loss on Disposal of Plant Assets', vi: 'Lỗ bán / thanh lý TSCĐ', use: 'Normal Dr: Tiền thu (Proceeds) < Book Value → Dr' },
      { en: 'Gain on Disposal of Plant Assets', vi: 'Lãi bán TSCĐ (dư Cr!)', use: 'Normal Cr! Tiền thu (Proceeds) > Book Value → Cr' }
    ]}
  ],

  entryTemplates: [
    /* --- PART I: ADJUSTING ENTRIES --- */
    {
      cat: 'Part I',
      badge: 'Adjusting · Prepaid',
      signal: 'Insurance expired / Prepaid rent covers X months',
      meaning: 'Bảo hiểm hoặc tiền thuê trả trước đã hết hạn dùng trong kỳ',
      lines: [
        { side: 'Dr', acct: 'Insurance Expense (hoặc Rent Expense)', amt: 'Phần ĐÃ dùng trong kỳ' },
        { side: 'Cr', acct: 'Prepaid Insurance (hoặc Prepaid Rent)', amt: 'Phần ĐÃ dùng trong kỳ' }
      ],
      note: 'Bẫy: Gặp "expired" ghi thẳng số đó; gặp "unexpired / remaining" lấy (Đầu kỳ − Còn lại). Báo cáo MONTHLY chỉ tính 1 tháng!'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Supplies',
      signal: 'Physical count revealed $X supplies still on hand',
      meaning: 'Kiểm kê cuối kỳ còn lại $X vật tư trên tay',
      lines: [
        { side: 'Dr', acct: 'Supplies Expense', amt: 'Beg + Purchases − On hand' },
        { side: 'Cr', acct: 'Supplies (hoặc Office Supplies)', amt: 'Beg + Purchases − On hand' }
      ],
      note: 'KHÔNG ghi số $X (on hand) vào bút toán — phải trừ ngược để ra phần ĐÃ tiêu dùng!'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Depreciation',
      signal: 'Equipment useful life X years / depreciates $Y per year (month)',
      meaning: 'Trích khấu hao TSCĐ cuối kỳ',
      lines: [
        { side: 'Dr', acct: 'Depreciation Expense', amt: 'Khấu hao của kỳ này' },
        { side: 'Cr', acct: 'Accumulated Depreciation—Equipment (hoặc Buildings)', amt: 'Khấu hao của kỳ này' }
      ],
      note: 'TUYỆT ĐỐI KHÔNG Cr. thẳng vào Equipment! Nếu đề là monthly thì chia annual depreciation cho 12.'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Unearned',
      signal: 'Tenant paid in advance (Unearned Rent / Unearned Service Revenue)',
      meaning: 'Khách đã trả tiền trước, kỳ này mình đã cung cấp dịch vụ / cho thuê',
      lines: [
        { side: 'Dr', acct: 'Unearned Rent Revenue (hoặc Unearned Service Revenue)', amt: 'Phần ĐÃ thực hiện' },
        { side: 'Cr', acct: 'Rent Revenue (hoặc Service Revenue)', amt: 'Phần ĐÃ thực hiện' }
      ],
      note: 'Giảm nợ Unearned (Dr), tăng Doanh thu (Cr).'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Accrued Exp',
      signal: 'Salaries earned but unpaid / Utilities incurred not paid',
      meaning: 'Lương hoặc điện nước đã phát sinh trong kỳ nhưng chưa trả tiền',
      lines: [
        { side: 'Dr', acct: 'Salaries and Wages Expense (hoặc Utilities Expense)', amt: 'Số chưa trả' },
        { side: 'Cr', acct: 'Salaries and Wages Payable (hoặc Accounts Payable)', amt: 'Số chưa trả' }
      ],
      note: 'Lương tuần 5 ngày (T2–T6) trả thứ 6: đếm số ngày nhân viên ĐÃ làm tính đến cuối tháng × lương 1 ngày (nhớ cộng hết số nhân viên!).'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Accrued Interest Exp',
      signal: 'Interest accrued on Notes Payable / Bonds Payable',
      meaning: 'Lãi vay phát sinh tính đến cuối kỳ nhưng chưa trả',
      lines: [
        { side: 'Dr', acct: 'Interest Expense', amt: 'Principal × Rate × Months/12' },
        { side: 'Cr', acct: 'Interest Payable', amt: 'Principal × Rate × Months/12' }
      ],
      note: 'Nhân với gốc Note/Bond Payable (KHÔNG nhân với tổng giá mua tài sản nếu có trả trước 1 phần tiền mặt như bài Bill’s Dental!).'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Accrued Rev',
      signal: 'Services completed but not yet billed / Interest receivable on Note',
      meaning: 'Đã làm dịch vụ chưa xuất hóa đơn HOẶC có lãi phải thu từ Notes Receivable',
      lines: [
        { side: 'Dr', acct: 'Accounts Receivable (hoặc Interest Receivable)', amt: 'Số kiếm được kỳ này' },
        { side: 'Cr', acct: 'Service Revenue (hoặc Interest Revenue)', amt: 'Số kiếm được kỳ này' }
      ],
      note: 'Phân biệt rõ: Notes Receivable → Dr. Interest Receivable / Cr. Interest Revenue.'
    },
    {
      cat: 'Part I',
      badge: 'Adjusting · Ch 8 Bad Debt',
      signal: 'Estimated bad debts, X% of sales (Mid Term 2 Q1)',
      meaning: 'Trích lập dự phòng nợ khó đòi theo % doanh thu',
      lines: [
        { side: 'Dr', acct: 'Bad Debt Expense', amt: 'Sales Revenue × X%' },
        { side: 'Cr', acct: 'Allowance for Doubtful Accounts', amt: 'Sales Revenue × X%' }
      ],
      note: 'Với "% of sales": nhân thẳng vào Sales Revenue, KHÔNG trừ số dư cũ của Allowance!'
    },

    /* --- PART II: MERCHANDISING & CLOSING --- */
    {
      cat: 'Part II',
      badge: 'Buyer · Mua hàng',
      signal: 'Purchased merchandise on account (terms 1/10, n/30) / for cash',
      meaning: 'Mua hàng hóa nhập kho (hệ thống Perpetual)',
      lines: [
        { side: 'Dr', acct: 'Inventory', amt: 'Giá hóa đơn (chưa trừ CK)' },
        { side: 'Cr', acct: 'Accounts Payable (nếu mua chịu) / Cash (nếu trả ngay)', amt: 'Giá hóa đơn' }
      ],
      note: 'Trong Perpetual KHÔNG dùng tài khoản "Purchases" — mọi thứ liên quan hàng mua ghi thẳng vào Inventory!'
    },
    {
      cat: 'Part II',
      badge: 'Buyer · Phí vận chuyển',
      signal: 'Paid freight bill for merchandise purchased (FOB shipping point)',
      meaning: 'Người mua trả tiền cước vận chuyển hàng mua vào (Freight-in)',
      lines: [
        { side: 'Dr', acct: 'Inventory', amt: 'Tiền cước' },
        { side: 'Cr', acct: 'Cash', amt: 'Tiền cước' }
      ],
      note: 'Cộng thẳng vào Inventory và KHÔNG bao giờ tính chiết khấu mua hàng trên tiền cước này!'
    },
    {
      cat: 'Part II',
      badge: 'Buyer · Trả hàng NCC',
      signal: 'Received credit from supplier for returned goods / Cash refund from supplier',
      meaning: 'Mình trả hàng lỗi lại cho nhà cung cấp',
      lines: [
        { side: 'Dr', acct: 'Accounts Payable (nếu mua chịu) / Cash (nếu mua tiền mặt)', amt: 'Giá hàng trả' },
        { side: 'Cr', acct: 'Inventory', amt: 'Giá hàng trả' }
      ],
      note: 'Đọc kỹ: "on cash purchase" → Dr. Cash; "Received credit" → Dr. Accounts Payable.'
    },
    {
      cat: 'Part II',
      badge: 'Buyer · Trả tiền NCC',
      signal: 'Paid supplier in full, less discount (trong hạn ≤ 10 ngày)',
      meaning: 'Thanh toán cho nhà cung cấp trong hạn chiết khấu',
      lines: [
        { side: 'Dr', acct: 'Accounts Payable', amt: 'Nợ ròng = Hóa đơn − Trả hàng' },
        { side: 'Cr', acct: 'Inventory', amt: 'Chiết khấu = Nợ ròng × %' },
        { side: 'Cr', acct: 'Cash', amt: 'Tiền thực chi = Nợ ròng − CK' }
      ],
      note: 'Nếu trả QUÁ hạn (> 10 ngày): bỏ dòng Cr. Inventory, chỉ ghi Dr. Accounts Payable / Cr. Cash nguyên số nợ ròng!'
    },
    {
      cat: 'Part II',
      badge: 'Buyer · Bẫy chi phí kỳ trước',
      signal: 'Paid cash for operating expenses incurred and recorded in previous period',
      meaning: 'Chi tiền trả khoản nợ chi phí đã ghi nhận ở kỳ trước (Mock Exam & Mid Term 2!)',
      lines: [
        { side: 'Dr', acct: 'Accounts Payable (hoặc Operating Expenses Payable)', amt: 'Số tiền trả' },
        { side: 'Cr', acct: 'Cash', amt: 'Số tiền trả' }
      ],
      note: 'TUYỆT ĐỐI KHÔNG ghi Dr. Operating Expenses vì đã ghi chi phí ở kỳ trước rồi!'
    },
    {
      cat: 'Part II',
      badge: 'Seller · Bán hàng (2 Bút toán!)',
      signal: 'Sold merchandise on account (hoặc for cash) $A. Cost was $B.',
      meaning: 'Bán hàng trong Perpetual — BẮT BUỘC viết đủ 2 bút toán!',
      lines: [
        { side: 'Dr', acct: 'Accounts Receivable (nếu bán chịu) / Cash (nếu thu ngay)', amt: '$A (Giá bán)' },
        { side: 'Cr', acct: 'Sales Revenue', amt: '$A (Giá bán)' },
        { side: 'Dr', acct: 'Cost of Goods Sold', amt: '$B (Giá vốn)' },
        { side: 'Cr', acct: 'Inventory', amt: '$B (Giá vốn)' }
      ],
      note: 'Rất hay quên cặp bút toán 2 (COGS / Inventory) — luôn kiểm tra lại xem đề có cho "The cost was..." không!'
    },
    {
      cat: 'Part II',
      badge: 'Seller · Khách trả hàng (2 Bút toán!)',
      signal: 'Issued a credit memo to customer / Refund to cash customer $A. Cost $B.',
      meaning: 'Khách hàng trả lại hàng đã mua — BẮT BUỘC viết đủ 2 bút toán!',
      lines: [
        { side: 'Dr', acct: 'Sales Returns and Allowances', amt: '$A (Giá bán hoàn lại)' },
        { side: 'Cr', acct: 'Accounts Receivable (credit memo) / Cash (cash customer)', amt: '$A' },
        { side: 'Dr', acct: 'Inventory', amt: '$B (Giá vốn nhập lại)' },
        { side: 'Cr', acct: 'Cost of Goods Sold', amt: '$B (Giá vốn)' }
      ],
      note: 'Không ghi Dr. Sales Revenue — phải dùng tài khoản Contra-Revenue: Sales Returns and Allowances.'
    },
    {
      cat: 'Part II',
      badge: 'Seller · Thu tiền khách',
      signal: 'Received payment in full from customer (kiểm tra hạn ≤ 10 ngày!)',
      meaning: 'Khách trả tiền trong hạn chiết khấu',
      lines: [
        { side: 'Dr', acct: 'Cash', amt: 'Nợ ròng − Chiết khấu' },
        { side: 'Dr', acct: 'Sales Discounts', amt: 'Nợ ròng × % chiết khấu' },
        { side: 'Cr', acct: 'Accounts Receivable', amt: 'Toàn bộ Nợ ròng còn lại' }
      ],
      note: 'Nếu khách trả QUÁ 10 ngày (như Đề Luyện 3 Aug 25): bỏ dòng Sales Discounts, chỉ ghi Dr. Cash / Cr. AR nguyên số nợ ròng!'
    },
    {
      cat: 'Part II',
      badge: 'Closing Entries (3 Bước cuối kỳ)',
      signal: 'Journalize closing entries at the end of the month',
      meaning: 'Khóa các tài khoản tạm thời về 0 qua Income Summary',
      lines: [
        { side: 'Dr', acct: 'Sales Revenue  /  Cr. Income Summary', amt: 'Tổng Sales Revenue' },
        { side: 'Dr', acct: 'Income Summary  /  Cr. Sales R&A, Sales Discounts, COGS, Expenses', amt: 'Tổng các TK tạm dư Dr' },
        { side: 'Dr', acct: 'Income Summary  /  Cr. Retained Earnings (nếu Net Income > 0)', amt: 'Net Income' }
      ],
      note: 'Nếu có Dividends thì thêm Bước 4: Dr. Retained Earnings / Cr. Dividends. KHÔNG khóa Cash, AR, Inventory, AP, Common Stock!'
    },

    /* --- PART IV: PLANT ASSETS --- */
    {
      cat: 'Part IV',
      badge: 'Plant Asset · Mua mới',
      signal: 'Purchased land / equipment / building for $X cash',
      meaning: 'Mua tài sản cố định bằng tiền mặt',
      lines: [
        { side: 'Dr', acct: 'Land / Equipment / Buildings', amt: '$X (Nguyên giá)' },
        { side: 'Cr', acct: 'Cash', amt: '$X' }
      ],
      note: 'Nếu trả 1 phần tiền mặt + ký Note Payable thì Cr. Cash và Cr. Notes Payable.'
    },
    {
      cat: 'Part IV',
      badge: 'Plant Asset · Bán Đất (Land)',
      signal: 'Sold land costing $C for $P cash',
      meaning: 'Bán đất (Land KHÔNG có khấu hao nên không cần Update Dep)',
      lines: [
        { side: 'Dr', acct: 'Cash', amt: '$P (Tiền thu)' },
        { side: 'Dr', acct: 'Loss on Disposal of Plant Assets (nếu $P < $C)', amt: '$C − $P' },
        { side: 'Cr', acct: 'Land', amt: '$C (Giá gốc đất)' },
        { side: 'Cr', acct: 'Gain on Disposal of Plant Assets (nếu $P > $C)', amt: '$P − $C' }
      ],
      note: 'Chỉ xuất hiện 1 trong 2 dòng Gain hoặc Loss tùy $P lớn hơn hay nhỏ hơn $C.'
    },
    {
      cat: 'Part IV',
      badge: 'Plant Asset · Bán Thiết bị (LUÔN 2 BƯỚC!)',
      signal: 'Sold equipment costing $C (bought Jan 1, YYYY) for $P on May 1',
      meaning: 'Bán TSCĐ có khấu hao giữa năm — Bắt buộc Update Dep trước, Xóa sổ sau!',
      lines: [
        { side: 'Dr', acct: '[Bước 1] Depreciation Expense  /  Cr. Accum. Dep—Equipment', amt: 'Khấu hao từ 1/1 → ngày bán' },
        { side: 'Dr', acct: '[Bước 2] Cash', amt: '$P (Tiền thu)' },
        { side: 'Dr', acct: '[Bước 2] Accumulated Depreciation—Equipment', amt: 'Tổng Accum Dep (cũ + mới)' },
        { side: 'Dr', acct: '[Bước 2] Loss on Disposal (nếu $P < BV)', amt: 'BV − $P' },
        { side: 'Cr', acct: '[Bước 2] Equipment', amt: '$C (Nguyên giá gốc)' },
        { side: 'Cr', acct: '[Bước 2] Gain on Disposal (nếu $P > BV)', amt: '$P − BV' }
      ],
      note: 'Book Value (BV) = $C − Tổng Accum Dep (đã cộng Bước 1). Luôn kiểm tra tổng Dr == tổng Cr!'
    },
    {
      cat: 'Part IV',
      badge: 'Plant Asset · Thanh lý (Retirement)',
      signal: 'Retired equipment costing $C (No salvage value received)',
      meaning: 'Loại bỏ TSCĐ không thu được đồng tiền mặt nào ($P = $0)',
      lines: [
        { side: 'Dr', acct: '[Bước 1 nếu còn khấu hao] Depreciation Expense  /  Cr. Accum. Dep—Equipment', amt: 'Khấu hao năm nay' },
        { side: 'Dr', acct: '[Bước 2] Accumulated Depreciation—Equipment', amt: 'Tổng Accum Dep' },
        { side: 'Dr', acct: '[Bước 2 nếu BV > 0] Loss on Disposal of Plant Assets', amt: 'Book Value còn lại' },
        { side: 'Cr', acct: '[Bước 2] Equipment', amt: '$C (Nguyên giá gốc)' }
      ],
      note: 'Nếu đã khấu hao đủ 100% (BV = $0 như Tokyo & Pie Corp Dec 31) thì KHÔNG có dòng Loss — chỉ Dr. Accum Dep / Cr. Equipment!'
    },

    /* --- BỔ SUNG CH 8, 10, 11 --- */
    {
      cat: 'Ch 8–11',
      badge: 'Ch 8 · Write-off & Recovery',
      signal: 'Write off uncollectible account / Recovery of previously written-off account',
      meaning: 'Xóa sổ nợ xấu thực tế và thu hồi lại nợ đã xóa',
      lines: [
        { side: 'Dr', acct: '[Write-off] Allowance for Doubtful Accounts  /  Cr. Accounts Receivable', amt: 'Số nợ xóa' },
        { side: 'Dr', acct: '[Recovery 1] Accounts Receivable  /  Cr. Allowance for Doubtful Accounts', amt: 'Số thu hồi' },
        { side: 'Dr', acct: '[Recovery 2] Cash  /  Cr. Accounts Receivable', amt: 'Số thu hồi' }
      ],
      note: 'Bút toán Write-off KHÔNG dùng Bad Debt Expense!'
    },
    {
      cat: 'Ch 8–11',
      badge: 'Ch 10 · Bonds Payable',
      signal: 'Issued bonds at face value (100) / discount (<100) / premium (>100)',
      meaning: 'Phát hành trái phiếu ngang giá / chiết khấu / phụ trội',
      lines: [
        { side: 'Dr', acct: 'Cash', amt: 'Tiền thu (= Mệnh giá × % giá phát hành)' },
        { side: 'Dr', acct: 'Discount on Bonds Payable (nếu giá < 100)', amt: 'Chênh lệch chiết khấu' },
        { side: 'Cr', acct: 'Bonds Payable', amt: 'Mệnh giá (Face Value)' },
        { side: 'Cr', acct: 'Premium on Bonds Payable (nếu giá > 100)', amt: 'Chênh lệch phụ trội' }
      ],
      note: 'Dưới IFRS: không tách Discount/Premium, ghi thẳng giá ròng vào Bonds Payable.'
    },
    {
      cat: 'Ch 8–11',
      badge: 'Ch 11 · Stock & Treasury Stock',
      signal: 'Issued par-value common stock above par / Purchased treasury stock',
      meaning: 'Phát hành cổ phiếu phổ thông trên mệnh giá & Mua cổ phiếu quỹ',
      lines: [
        { side: 'Dr', acct: '[Issue] Cash', amt: 'Shares × Issue Price' },
        { side: 'Cr', acct: '[Issue] Common Stock', amt: 'Shares × Par Value' },
        { side: 'Cr', acct: '[Issue] Paid-in Capital in Excess of Par—Common Stock', amt: 'Phần chênh lệch' },
        { side: 'Dr', acct: '[Treasury] Treasury Stock  /  Cr. Cash', amt: 'Shares × Purchase Cost' }
      ],
      note: 'Treasury Stock là Contra-Equity (ghi Dr khi mua), KHÔNG phải tài sản!'
    }
  ],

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
