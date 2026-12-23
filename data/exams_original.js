window.ORIGINAL_EXAMS = [
  /* =========================================================================
     ORIGINAL EXAM 1: ACCT 211 MAKE-UP EXAM (TỪ 5 ẢNH CHỤP MÀN HÌNH)
     ========================================================================= */
  {
    id: 'orig-1',
    shortTitle: 'Đề Gốc 1: Make-up Exam',
    tag: 'Từ ảnh chụp · Dạng A',
    title: 'ACCT 211 Make-up Final Exam (Form Đề Chuẩn — Dạng A)',
    meta: 'Glenroy Co. · Maldives Store · Montel Snowboards · Tokyo Corp. · Closed Book · 100 Points',
    summary: 'Đề gốc từ 5 ảnh chụp màn hình: Adjusting Entries (annual) → Perpetual Merchandising (11 giao dịch + Closing) → T-Accounts & Periodic FIFO/LIFO (kèm Prove COGS) → Plant Assets Disposal/Retirement + Balance Sheet.',
    parts: [
      {
        id: 'o1-p1',
        title: 'Part I — Adjusting Entries (20 points)',
        badge: 'Ch 4 · Annual Report',
        clo: 'CLO 1.1.2.1.1.5 (20 points): Differentiate between the cash basis and the accrual basis of accounting.',
        promptHtml: `
          <p><strong>Glenroy Company</strong> prepares financial reports <strong>annually</strong>. Selected amounts from Glenroy Company's trial balance of <strong>Dec. 31, 2022</strong> are as follows:</p>
          <div class="table-wrap"><table class="acct-table">
            <thead><tr><th>#</th><th>Account</th><th class="num">Balance ($)</th><th>#</th><th>Account</th><th class="num">Balance ($)</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>Accounts Payable</td><td class="num">$160,000</td><td>8</td><td>Accumulated Depreciation—Equipment</td><td class="num">$200,000</td></tr>
              <tr><td>2</td><td>Accounts Receivable</td><td class="num">150,000</td><td>9</td><td>Prepaid Insurance</td><td class="num">30,000</td></tr>
              <tr><td>3</td><td>Allowance for Doubtful Accounts</td><td class="num">20,000</td><td>10</td><td>Interest Expense</td><td class="num">10,000</td></tr>
              <tr><td>4</td><td>Bonds Payable</td><td class="num">500,000</td><td>11</td><td>Inventory</td><td class="num">300,000</td></tr>
              <tr><td>5</td><td>Cash</td><td class="num">150,000</td><td>12</td><td>Notes Payable (due June 1, 2024)</td><td class="num">200,000</td></tr>
              <tr><td>6</td><td>Common Stock</td><td class="num">60,000</td><td>13</td><td>Prepaid Rent</td><td class="num">180,000</td></tr>
              <tr><td>7</td><td>Equipment</td><td class="num">960,000</td><td></td><td><em>(All accounts have their normal Dr/Cr balance)</em></td><td></td></tr>
            </tbody>
          </table></div>
          <h4>Instruction: Prepare the adjusting entries on December 31, 2022 based on the following information:</h4>
          <ol>
            <li>The equipment has a useful life of 10 years with no salvage value. (Straight-line method being used.)</li>
            <li>Interest accrued on the bonds payable is $4,000 as of Dec. 31, 2022.</li>
            <li>Insurance expired during the year $7,000.</li>
            <li>The rent payment of $180,000 covered the six months from December 1, 2022 through May 31, 2023.</li>
            <li>Salaries and wages earned but unpaid at Dec. 31, 2022, $15,000.</li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Journal Entries — Glenroy Company (Dec. 31, 2022)',
            entries: [
              {
                date: 'Dec. 31 (1)',
                lines: [
                  {
                    account: 'Depreciation Expense', side: 'Dr', amount: 96000,
                    explain: {
                      badge: 'Prepaid / Depreciation',
                      why: 'Trích khấu hao thiết bị (Equipment) cho cả năm 2022 vì Glenroy lập báo cáo hàng năm (annually). Chi phí khấu hao tăng → ghi Debit Depreciation Expense.',
                      calc: 'Annual Depreciation = (Cost − Salvage Value) ÷ Useful Life\n= ($960,000 − $0) ÷ 10 years = $96,000',
                      quote: 'Equipment $960,000; useful life of 10 years with no salvage value (Straight-line).',
                      trap: 'Đừng lấy nhầm Book Value ($960,000 − $200,000 = $760,000) để chia 10! Phương pháp Straight-line LUÔN chia trên Nguyên giá (Original Cost = $960,000).'
                    }
                  },
                  {
                    account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 96000,
                    explain: {
                      badge: 'Contra-Asset',
                      why: 'Accumulated Depreciation—Equipment là tài khoản điều chỉnh giảm tài sản (Contra-Asset), số dư bình thường bên Credit → tăng khấu hao lũy kế ghi Credit.',
                      calc: 'Sau bút toán này, Accumulated Depreciation—Equipment tăng từ $200,000 lên $296,000.',
                      quote: 'Straight-line method being used.',
                      trap: 'TUYỆT ĐỐI KHÔNG ghi Credit trực tiếp vào Equipment! Nguyên tắc Historical Cost bắt buộc giữ nguyên số dư gốc $960,000 trên tài khoản Equipment.'
                    }
                  }
                ]
              },
              {
                date: 'Dec. 31 (2)',
                lines: [
                  {
                    account: 'Interest Expense', side: 'Dr', amount: 4000,
                    explain: {
                      badge: 'Accrued Expense',
                      why: 'Lãi trái phiếu (Bonds Payable) đã phát sinh tính đến 31/12/2022 nhưng chưa đến hạn trả tiền → phải ghi nhận chi phí lãi vay (Accrued Expense) trong năm 2022. Chi phí tăng → Debit.',
                      calc: 'Đề cho thẳng số lãi dồn tích = $4,000 (không cần cộng hay trừ số dư Interest Expense $10,000 đã trả trong năm).',
                      quote: 'Interest accrued on the bonds payable is $4,000 as of Dec. 31, 2022.',
                      trap: 'Đừng bị rối bởi dòng "10. Interest Expense $10,000" trên Trial Balance — đó là lãi đã ghi nhận trước đó; ta chỉ điều chỉnh thêm đúng $4,000 mới dồn tích!'
                    }
                  },
                  {
                    account: 'Interest Payable', side: 'Cr', amount: 4000,
                    explain: {
                      badge: 'Current Liability',
                      why: 'Khoản lãi đã phát sinh nhưng chưa trả bằng tiền mặt làm phát sinh nghĩa vụ nợ ngắn hạn (Liability tăng → Credit Interest Payable).',
                      calc: '$4,000 (chưa chi tiền nên không đụng Cash).',
                      quote: 'Interest accrued on the bonds payable is $4,000.',
                      trap: 'Không ghi Cr. Bonds Payable (Bonds Payable chỉ giữ tiền gốc $500,000) và không ghi Cr. Cash!'
                    }
                  }
                ]
              },
              {
                date: 'Dec. 31 (3)',
                lines: [
                  {
                    account: 'Insurance Expense', side: 'Dr', amount: 7000,
                    explain: {
                      badge: 'Prepaid Expense',
                      why: 'Bảo hiểm đã hết hạn ("expired") trong năm là phần tài sản trả trước đã tiêu hao thành chi phí → Debit Insurance Expense.',
                      calc: 'Đề cho trực tiếp số đã hết hạn = $7,000 (không cần lấy $30,000 − $7,000!).',
                      quote: 'Insurance expired during the year $7,000.',
                      trap: 'Đọc kỹ chữ "expired" (= chi phí luôn = $7,000) khác hoàn toàn với "unexpired / remaining" (tồn cuối kỳ phải trừ ngược)!'
                    }
                  },
                  {
                    account: 'Prepaid Insurance', side: 'Cr', amount: 7000,
                    explain: {
                      badge: 'Asset Reduction',
                      why: 'Giảm tài sản Prepaid Insurance tương ứng phần bảo hiểm đã sử dụng trong năm (Asset giảm → Credit).',
                      calc: 'Số dư Prepaid Insurance sau điều chỉnh = $30,000 − $7,000 = $23,000.',
                      quote: '9. Prepaid Insurance $30,000; Insurance expired during the year $7,000.',
                      trap: 'Không ghi Cr. Cash vì tiền bảo hiểm đã trả từ trước rồi.'
                    }
                  }
                ]
              },
              {
                date: 'Dec. 31 (4)',
                lines: [
                  {
                    account: 'Rent Expense', side: 'Dr', amount: 30000,
                    explain: {
                      badge: 'Prepaid Expense',
                      why: 'Khoản $180,000 trả cho 6 tháng bắt đầu từ Dec 1, 2022 → tính đến Dec 31, 2022 đã dùng đúng 1 tháng (tháng 12). Chi phí thuê nhà tăng → Debit Rent Expense.',
                      calc: 'Monthly Rent = $180,000 ÷ 6 months = $30,000 / month\nExpired in 2022 (Dec 1 – Dec 31) = 1 month × $30,000 = $30,000',
                      quote: 'The rent payment of $180,000 covered the six months from December 1, 2022 through May 31, 2023.',
                      trap: 'Chỉ có 1 tháng (tháng 12) thuộc năm 2022; 5 tháng còn lại ($150,000) thuộc năm 2023 nên vẫn nằm trên Prepaid Rent!'
                    }
                  },
                  {
                    account: 'Prepaid Rent', side: 'Cr', amount: 30000,
                    explain: {
                      badge: 'Asset Reduction',
                      why: 'Giảm tài sản Prepaid Rent đi 1 tháng đã sử dụng (Asset giảm → Credit).',
                      calc: 'Prepaid Rent còn lại cho năm 2023 = $180,000 − $30,000 = $150,000 (5 tháng).',
                      quote: '13. Prepaid Rent $180,000.',
                      trap: 'Đừng ghi nhầm $150,000 (số còn lại) vào bút toán điều chỉnh!'
                    }
                  }
                ]
              },
              {
                date: 'Dec. 31 (5)',
                lines: [
                  {
                    account: 'Salaries and Wages Expense', side: 'Dr', amount: 15000,
                    explain: {
                      badge: 'Accrued Expense',
                      why: 'Nhân viên đã làm việc trong năm 2022 ("earned") nhưng chưa được trả lương ("unpaid") → phải ghi nhận chi phí lương năm 2022 theo nguyên tắc Matching Principle.',
                      calc: 'Đề cho thẳng số lương dồn tích = $15,000.',
                      quote: 'Salaries and wages earned but unpaid at Dec. 31, 2022, $15,000.',
                      trap: 'Không được chờ đến kỳ trả lương tháng 1 mới ghi chi phí!'
                    }
                  },
                  {
                    account: 'Salaries and Wages Payable', side: 'Cr', amount: 15000,
                    explain: {
                      badge: 'Current Liability',
                      why: 'Ghi nhận nghĩa vụ nợ tiền lương phải trả nhân viên tại ngày 31/12/2022 (Liability tăng → Credit).',
                      calc: '$15,000.',
                      quote: 'earned but unpaid at Dec. 31, 2022, $15,000.',
                      trap: 'Không ghi Cr. Cash vì chưa phát lương.'
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'o1-p2',
        title: 'Part II — Merchandising Operation (20 points)',
        badge: 'Ch 5 · Perpetual + Closing',
        clo: 'CLO 1.1.3.1.4.2 (20 points): Explain the recording of purchases, sales revenues under a perpetual inventory system.',
        promptHtml: `
          <p><strong>Maldives Store</strong> uses a <strong>perpetual inventory system</strong> and completed the following merchandising transactions in the month of December. At the beginning of December, Maldives' ledger showed <strong>Cash of $150,000</strong> and <strong>Common Stock of $800,000</strong>.</p>
          <ol>
            <li><strong>Dec. 1:</strong> Purchased merchandise on account from Black Wholesale Supply for $25,000, terms 1/10, n/30.</li>
            <li><strong>Dec. 2:</strong> Sold merchandise on account for $1,600, terms 2/10, n/30. The cost of the merchandise sold was $600.</li>
            <li><strong>Dec. 5:</strong> Received credit from Black Wholesale Supply for merchandise returned $100.</li>
            <li><strong>Dec. 9:</strong> Received collections in full, less discounts, from customers billed on Dec. 2.</li>
            <li><strong>Dec. 10:</strong> Paid Black Wholesale Supply in full, less discount.</li>
            <li><strong>Dec. 15:</strong> Received $400 refund for return of poor-quality merchandise from supplier on cash purchase.</li>
            <li><strong>Dec. 17:</strong> Purchased merchandise from Wilhelm Distributors for $14,000, terms 1/10, n/30.</li>
            <li><strong>Dec. 24:</strong> Sold merchandise for cash $9,500. The cost of the merchandise sold was $7,500.</li>
            <li><strong>Dec. 27:</strong> Paid Wilhelm Distributors in full, less discount.</li>
            <li><strong>Dec. 29:</strong> Made refunds to cash customers for returned merchandise $140. The returned merchandise had cost $100.</li>
            <li><strong>Dec. 31:</strong> Sold merchandise on account for $1,600, terms 4/10, n/30. The cost of the merchandise sold was $1,000.</li>
          </ol>
          <p><em>Chart of accounts: Cash, Accounts Receivable, Inventory, Supplies, Accounts Payable, Common Stock, Sales Revenue, Sales Returns and Allowances, Sales Discounts, and Cost of Goods Sold.</em></p>
          <h4>Instructions: Journalize the transactions occurred in December and closing entries at the end of December.</h4>
        `,
        merchData: {
          begCash: 150000,
          begCS: 800000,
          periodLabel: 'December (Maldives Store)'
        },
        solutionBlocks: [
          {
            type: 'journal',
            title: 'A. December Journal Entries (Perpetual Inventory System)',
            entries: [
              {
                date: 'Dec. 1',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 25000, explain: { badge: 'Buyer · Purchase', why: 'Hệ thống Perpetual ghi thẳng mọi giao dịch mua hàng vào tài khoản tài sản Inventory (tăng → Debit).', calc: '$25,000 (ghi theo giá gốc hóa đơn — Gross Method, chưa trừ chiết khấu 1%).', quote: 'Purchased merchandise on account from Black Wholesale Supply for $25,000, terms 1/10, n/30.', trap: 'Không dùng tài khoản "Purchases" (chỉ dùng trong Periodic System) và chưa trừ chiết khấu lúc mới mua!' } },
                  { account: 'Accounts Payable', side: 'Cr', amount: 25000, explain: { badge: 'Liability ↑', why: 'Mua chịu ("on account") làm tăng nợ phải trả nhà cung cấp → Credit Accounts Payable.', calc: '$25,000.', quote: 'on account from Black Wholesale Supply for $25,000.', trap: 'Chỉ ghi Cash nếu mua trả tiền ngay.' } }
                ]
              },
              {
                date: 'Dec. 2 (a)',
                lines: [
                  { account: 'Accounts Receivable', side: 'Dr', amount: 1600, explain: { badge: 'Seller · Entry 1 (Revenue)', why: 'Bán hàng chịu ("on account") tạo khoản phải thu khách hàng (Asset tăng → Debit).', calc: 'Giá bán (Selling Price) = $1,600.', quote: 'Sold merchandise on account for $1,600, terms 2/10, n/30.', trap: 'Luôn nhớ bán hàng Perpetual phải có ĐỦ 2 bút toán: (a) Doanh thu và (b) Giá vốn!' } },
                  { account: 'Sales Revenue', side: 'Cr', amount: 1600, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán hàng khi hàng đã giao cho khách (Revenue tăng → Credit).', calc: '$1,600.', quote: 'Sold merchandise on account for $1,600.', trap: 'Không trừ chiết khấu 2% tại ngày bán.' } }
                ]
              },
              {
                date: 'Dec. 2 (b)',
                lines: [
                  { account: 'Cost of Goods Sold', side: 'Dr', amount: 600, explain: { badge: 'Seller · Entry 2 (Cost)', why: 'Ghi nhận giá vốn của số hàng vừa bán ra (Expense tăng → Debit Cost of Goods Sold).', calc: 'Giá vốn (Cost) = $600.', quote: 'The cost of the merchandise sold was $600.', trap: 'Rất hay quên bút toán thứ 2 này trong lúc vội!' } },
                  { account: 'Inventory', side: 'Cr', amount: 600, explain: { badge: 'Asset ↓', why: 'Hàng đã xuất kho giao khách nên Inventory giảm theo đúng giá vốn $600 (Asset giảm → Credit).', calc: '$600.', quote: 'The cost of the merchandise sold was $600.', trap: 'Ghi giảm Inventory theo COST ($600), tuyệt đối không ghi theo Selling Price ($1,600)!' } }
                ]
              },
              {
                date: 'Dec. 5',
                lines: [
                  { account: 'Accounts Payable', side: 'Dr', amount: 100, explain: { badge: 'Buyer · Purchase Return', why: 'Trả lại hàng cho nhà cung cấp Black Wholesale Supply và được giảm nợ ("Received credit") → Liability giảm ghi Debit Accounts Payable.', calc: '$100 (nợ còn lại với Black = $25,000 − $100 = $24,900).', quote: 'Received credit from Black Wholesale Supply for merchandise returned $100.', trap: 'Chú ý: "Received credit from supplier" nghĩa là mình là NGƯỜI MUA được NCC giảm nợ, KHÔNG phải Sales Returns!' } },
                  { account: 'Inventory', side: 'Cr', amount: 100, explain: { badge: 'Asset ↓', why: 'Trong Perpetual System, trả lại hàng mua ghi giảm thẳng vào Inventory (Credit).', calc: '$100.', quote: 'merchandise returned $100.', trap: 'Không dùng tài khoản "Purchase Returns and Allowances" trong hệ thống Perpetual.' } }
                ]
              },
              {
                date: 'Dec. 9',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 1568, explain: { badge: 'Seller · Cash Collection', why: 'Khách hàng ngày Dec 2 thanh toán vào Dec 9 (sau 7 ngày ≤ 10 ngày) → hưởng chiết khấu 2%. Tiền thực thu = Nợ − Chiết khấu.', calc: 'AR = $1,600\nSales Discount (2%) = $1,600 × 2% = $32\nCash received = $1,600 − $32 = $1,568', quote: 'Received collections in full, less discounts, from customers billed on Dec. 2.', trap: 'Kiểm tra ngày trước khi tính: Dec 9 − Dec 2 = 7 ngày ≤ 10 ngày → được giảm 2%.' } },
                  { account: 'Sales Discounts', side: 'Dr', amount: 32, explain: { badge: 'Contra-Revenue ↑', why: 'Sales Discounts là tài khoản điều chỉnh giảm doanh thu (Contra-Revenue, Normal Balance: Debit).', calc: '$1,600 × 2% = $32.', quote: 'terms 2/10, n/30 ... less discounts.', trap: 'Không ghi giảm trực tiếp vào Sales Revenue! Phải tách riêng ra Sales Discounts.' } },
                  { account: 'Accounts Receivable', side: 'Cr', amount: 1600, explain: { badge: 'Asset ↓', why: 'Xóa toàn bộ khoản phải thu của khách hàng vì họ đã thanh toán đủ ("in full").', calc: '$1,600 (= $1,568 + $32).', quote: 'collections in full ... billed on Dec. 2.', trap: 'Luôn Cr. Accounts Receivable theo TOÀN BỘ số nợ gốc $1,600, không phải $1,568!' } }
                ]
              },
              {
                date: 'Dec. 10',
                lines: [
                  { account: 'Accounts Payable', side: 'Dr', amount: 24900, explain: { badge: 'Buyer · Payment w/ Discount', why: 'Thanh toán toàn bộ số nợ còn lại cho Black Wholesale Supply (sau khi đã trừ $100 hàng trả lại ngày Dec 5).', calc: 'Nợ còn lại = $25,000 (Dec 1) − $100 (Dec 5) = $24,900.', quote: 'Paid Black Wholesale Supply in full, less discount.', trap: 'BẪY KINH ĐIỂN: Đừng quên trừ $100 hàng trả ngày Dec 5 trước khi tính nợ và tính chiết khấu!' } },
                  { account: 'Inventory', side: 'Cr', amount: 249, explain: { badge: 'Purchase Discount → Inventory ↓', why: 'Dec 10 − Dec 1 = 9 ngày ≤ 10 ngày → hưởng chiết khấu 1%. Trong Perpetual, chiết khấu mua hàng ghi giảm thẳng giá gốc Inventory (Credit).', calc: 'Discount = $24,900 × 1% = $249.', quote: 'terms 1/10, n/30 ... less discount.', trap: 'Tính 1% trên $24,900 (= $249), KHÔNG phải trên $25,000 (= $250)!' } },
                  { account: 'Cash', side: 'Cr', amount: 24651, explain: { badge: 'Asset ↓', why: 'Số tiền mặt thực chi trả cho nhà cung cấp sau khi trừ chiết khấu.', calc: 'Cash paid = $24,900 − $249 = $24,651.', quote: 'Paid Black Wholesale Supply in full, less discount.', trap: 'Kiểm tra cân bằng: Dr 24,900 = Cr 249 + Cr 24,651 ✓' } }
                ]
              },
              {
                date: 'Dec. 15',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 400, explain: { badge: 'Buyer · Cash Refund', why: 'Trả hàng kém chất lượng cho nhà cung cấp từ giao dịch mua TIỀN MẶT ("on cash purchase") → nhận lại tiền mặt (Cash tăng → Debit).', calc: '$400.', quote: 'Received $400 refund for return of poor-quality merchandise from supplier on cash purchase.', trap: 'Chú ý chữ "cash purchase" → ghi Dr. Cash chứ KHÔNG ghi Dr. Accounts Payable!' } },
                  { account: 'Inventory', side: 'Cr', amount: 400, explain: { badge: 'Asset ↓', why: 'Trả hàng lại cho nhà cung cấp làm giảm tồn kho Inventory (Perpetual → Credit Inventory).', calc: '$400.', quote: 'return of poor-quality merchandise from supplier.', trap: 'Đây là trả hàng MUA nên Cr. Inventory, không liên quan Sales Returns.' } }
                ]
              },
              {
                date: 'Dec. 17',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 14000, explain: { badge: 'Buyer · Purchase', why: 'Mua hàng chịu từ Wilhelm Distributors (có điều khoản tín dụng 1/10, n/30) → tăng Inventory.', calc: '$14,000.', quote: 'Purchased merchandise from Wilhelm Distributors for $14,000, terms 1/10, n/30.', trap: 'Có terms "1/10, n/30" là dấu hiệu chắc chắn mua chịu (Accounts Payable).' } },
                  { account: 'Accounts Payable', side: 'Cr', amount: 14000, explain: { badge: 'Liability ↑', why: 'Tăng nợ phải trả cho Wilhelm Distributors.', calc: '$14,000.', quote: 'terms 1/10, n/30.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 24 (a)',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 9500, explain: { badge: 'Seller · Cash Sale', why: 'Bán hàng thu tiền mặt ngay → Cash tăng ghi Debit.', calc: '$9,500.', quote: 'Sold merchandise for cash $9,500.', trap: '' } },
                  { account: 'Sales Revenue', side: 'Cr', amount: 9500, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán hàng theo giá bán $9,500.', calc: '$9,500.', quote: 'Sold merchandise for cash $9,500.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 24 (b)',
                lines: [
                  { account: 'Cost of Goods Sold', side: 'Dr', amount: 7500, explain: { badge: 'Seller · Entry 2 (Cost)', why: 'Ghi nhận giá vốn hàng xuất bán trong hệ thống Perpetual.', calc: '$7,500.', quote: 'The cost of the merchandise sold was $7,500.', trap: '' } },
                  { account: 'Inventory', side: 'Cr', amount: 7500, explain: { badge: 'Asset ↓', why: 'Giảm giá trị hàng tồn kho tương ứng giá vốn $7,500.', calc: '$7,500.', quote: 'The cost of the merchandise sold was $7,500.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 27',
                lines: [
                  { account: 'Accounts Payable', side: 'Dr', amount: 14000, explain: { badge: 'Buyer · Payment w/ Discount', why: 'Thanh toán toàn bộ hóa đơn ngày Dec 17 cho Wilhelm Distributors.', calc: '$14,000 (không có trả hàng).', quote: 'Paid Wilhelm Distributors in full, less discount.', trap: 'Dec 27 − Dec 17 = đúng 10 ngày → vẫn nằm trong hạn 1/10 nên ĐƯỢC hưởng chiết khấu 1%!' } },
                  { account: 'Inventory', side: 'Cr', amount: 140, explain: { badge: 'Purchase Discount → Inventory ↓', why: 'Chiết khấu mua hàng 1% ghi giảm Inventory trong hệ thống Perpetual.', calc: '$14,000 × 1% = $140.', quote: 'terms 1/10, n/30 ... less discount.', trap: '' } },
                  { account: 'Cash', side: 'Cr', amount: 13860, explain: { badge: 'Asset ↓', why: 'Tiền mặt thực chi trả cho Wilhelm Distributors.', calc: '$14,000 − $140 = $13,860.', quote: 'Paid Wilhelm Distributors in full, less discount.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 29 (a)',
                lines: [
                  { account: 'Sales Returns and Allowances', side: 'Dr', amount: 140, explain: { badge: 'Seller · Return Entry 1', why: 'Khách hàng trả lại hàng đã mua → ghi vào tài khoản Contra-Revenue: Sales Returns and Allowances (Debit).', calc: 'Giá bán hoàn lại = $140.', quote: 'Made refunds to cash customers for returned merchandise $140.', trap: 'Khách trả hàng trong Perpetual CŨNG phải ghi ĐỦ 2 bút toán (hoàn giá bán + nhập lại kho theo giá vốn)!' } },
                  { account: 'Cash', side: 'Cr', amount: 140, explain: { badge: 'Asset ↓', why: 'Vì là "cash customers" nên ta hoàn trả lại bằng tiền mặt (Credit Cash).', calc: '$140.', quote: 'Made refunds to cash customers ... $140.', trap: 'Đừng ghi nhầm Cr. Accounts Receivable vì đề ghi rõ "cash customers"!' } }
                ]
              },
              {
                date: 'Dec. 29 (b)',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 100, explain: { badge: 'Seller · Return Entry 2', why: 'Nhập lại số hàng khách trả về kho theo đúng giá vốn $100 (Asset tăng → Debit Inventory).', calc: 'Giá vốn hàng trả lại = $100.', quote: 'The returned merchandise had cost $100.', trap: 'Ghi theo COST ($100), không ghi theo giá bán ($140).' } },
                  { account: 'Cost of Goods Sold', side: 'Cr', amount: 100, explain: { badge: 'Expense ↓', why: 'Giảm giá vốn hàng bán tương ứng hàng đã bị trả lại (Credit COGS).', calc: '$100.', quote: 'The returned merchandise had cost $100.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (a)',
                lines: [
                  { account: 'Accounts Receivable', side: 'Dr', amount: 1600, explain: { badge: 'Seller · Credit Sale', why: 'Bán hàng chịu ngày cuối tháng → tăng Accounts Receivable.', calc: '$1,600.', quote: 'Sold merchandise on account for $1,600, terms 4/10, n/30.', trap: '' } },
                  { account: 'Sales Revenue', side: 'Cr', amount: 1600, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán hàng ngày Dec 31.', calc: '$1,600.', quote: 'Sold merchandise on account for $1,600.', trap: 'Terms 4/10 chỉ dùng khi khách trả tiền trong tháng 1, không trừ ngay hôm nay.' } }
                ]
              },
              {
                date: 'Dec. 31 (b)',
                lines: [
                  { account: 'Cost of Goods Sold', side: 'Dr', amount: 1000, explain: { badge: 'Seller · Entry 2 (Cost)', why: 'Ghi nhận giá vốn cho đơn hàng bán ngày Dec 31.', calc: '$1,000.', quote: 'The cost of the merchandise sold was $1,000.', trap: '' } },
                  { account: 'Inventory', side: 'Cr', amount: 1000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho Inventory theo giá vốn $1,000.', calc: '$1,000.', quote: 'The cost of the merchandise sold was $1,000.', trap: '' } }
                ]
              }
            ]
          },
          {
            type: 'journal',
            title: 'B. Closing Entries at Dec. 31 (Khóa sổ cuối tháng qua Income Summary)',
            entries: [
              {
                date: 'Dec. 31 (C1)',
                lines: [
                  { account: 'Sales Revenue', side: 'Dr', amount: 12700, explain: { badge: 'Closing Step 1', why: 'Đóng toàn bộ tài khoản doanh thu có số dư Credit về 0 bằng cách ghi Debit.', calc: 'Tổng Sales Revenue = $1,600 (Dec 2) + $9,500 (Dec 24) + $1,600 (Dec 31) = $12,700.', quote: 'closing entries at the end of December.', trap: 'Chỉ đóng Temporary Accounts; KHÔNG đóng Cash, AR, Inventory, AP, Common Stock!' } },
                  { account: 'Income Summary', side: 'Cr', amount: 12700, explain: { badge: 'Closing Step 1', why: 'Kết chuyển tổng doanh thu sang bên Credit của tài khoản trung gian Income Summary.', calc: '$12,700.', quote: 'Closing revenue to Income Summary.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (C2)',
                lines: [
                  { account: 'Income Summary', side: 'Dr', amount: 9172, explain: { badge: 'Closing Step 2', why: 'Đóng tất cả các tài khoản tạm thời có số dư Debit (Contra-Revenues và Expenses/COGS) vào bên Debit của Income Summary.', calc: 'Total Debit Temp Accounts = $140 (Sales R&A) + $32 (Sales Discounts) + $9,000 (COGS) = $9,172.', quote: 'Closing contra-revenues and expenses.', trap: 'NHỚ đóng cả Sales Returns & Allowances và Sales Discounts (vì chúng có số dư Debit)!' } },
                  { account: 'Sales Returns and Allowances', side: 'Cr', amount: 140, explain: { badge: 'Contra-Revenue Closed', why: 'Đưa số dư Debit $140 (Dec 29) về 0 bằng cách ghi Credit.', calc: '$140.', quote: 'Dec 29 refund $140.', trap: '' } },
                  { account: 'Sales Discounts', side: 'Cr', amount: 32, explain: { badge: 'Contra-Revenue Closed', why: 'Đưa số dư Debit $32 (Dec 9) về 0 bằng cách ghi Credit.', calc: '$32.', quote: 'Dec 9 sales discount $32.', trap: '' } },
                  { account: 'Cost of Goods Sold', side: 'Cr', amount: 9000, explain: { badge: 'Expense Closed', why: 'Đưa tổng số dư COGS về 0 bằng cách ghi Credit.', calc: 'COGS = $600 (Dec 2) + $7,500 (Dec 24) − $100 (Dec 29 return) + $1,000 (Dec 31) = $9,000.', quote: 'Net COGS for December.', trap: 'Đừng quên TRỪ $100 giá vốn hàng trả lại ngày Dec 29!' } }
                ]
              },
              {
                date: 'Dec. 31 (C3)',
                lines: [
                  { account: 'Income Summary', side: 'Dr', amount: 3528, explain: { badge: 'Closing Step 3 · Net Income', why: 'Income Summary đang dư Credit $3,528 (= Net Income tháng 12). Ghi Debit để đóng Income Summary về 0.', calc: 'Net Income = $12,700 (Cr) − $9,172 (Dr) = $3,528.', quote: 'Close Net Income to Retained Earnings.', trap: 'Không có Dividends nên không cần bước đóng Dividends.' } },
                  { account: 'Retained Earnings', side: 'Cr', amount: 3528, explain: { badge: 'Equity ↑', why: 'Kết chuyển lợi nhuận ròng tháng 12 làm tăng Lợi nhuận giữ lại (Retained Earnings tăng → Credit).', calc: '$3,528.', quote: 'Transfer Net Income to permanent equity account.', trap: '' } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'o1-p3',
        title: 'Part III — T-Accounts & Periodic Inventory (30 points)',
        badge: 'Ch 3 (20đ) + Ch 6 (10đ)',
        clo: '1. CLO 1.1.3.1.3.4 (20 pts): Journal, ledger, posting, trial balance. · 2. CLO 1.1.3.1.4.4 (10 pts): Determine COGS under periodic system.',
        promptHtml: `
          <ol>
            <li>With data provided in Merchandising Operation in Part II, using <strong>T-accounts</strong>, enter the beginning balances in the T-accounts and post the December's transactions to T-accounts.</li>
            <li><strong>Montel</strong> sells a snowboard, Spurt, that is popular with snowboard enthusiasts. Below is information relating to Montel purchases of Spurt snowboards during September. During the same month, <strong>120 Spurt snowboards were sold</strong>.
              <div class="table-wrap"><table class="acct-table">
                <thead><tr><th>Date</th><th>Transaction</th><th class="num">Units</th><th class="num">Unit Cost</th></tr></thead>
                <tbody>
                  <tr><td>Sept. 1</td><td>Inventory</td><td class="num">20</td><td class="num">$20.00</td></tr>
                  <tr><td>Sept. 10</td><td>Purchases</td><td class="num">45</td><td class="num">$21.00</td></tr>
                  <tr><td>Sept. 20</td><td>Purchases</td><td class="num">20</td><td class="num">$22.00</td></tr>
                  <tr><td>Sept. 26</td><td>Purchases</td><td class="num">50</td><td class="num">$21.50</td></tr>
                  <tr class="sub-row"><td colspan="2">Totals</td><td class="num">135</td><td class="num"></td></tr>
                </tbody>
              </table></div>
              <p>Under <strong>periodic inventory system</strong>, compute the <strong>ending inventory</strong> on September 30th using the <strong>FIFO and LIFO</strong> methods. <strong>Prove</strong> the amount allocated to <strong>cost of goods sold</strong> under the FIFO and LIFO methods.</p>
            </li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'taccounts_from_part',
            sourcePartId: 'o1-p2',
            title: '1. T-Accounts Posting & Summary Balances (Maldives Store — December)',
            includeTrialBalance: true,
            note: 'Bấm vào bất kỳ dòng tiền hoặc thanh Số dư cuối kỳ (Ending Balance) nào trong chữ T để xem nguồn gốc nghiệp vụ và phép tính cộng/trừ!'
          },
          {
            type: 'periodic',
            title: '2. Periodic Inventory: FIFO, LIFO (+ Bonus Average-Cost) & COGS Proof — Montel',
            soldUnits: 120,
            unitLabel: 'snowboards',
            layers: [
              { date: 'Sept. 1', label: 'Beginning Inventory', units: 20, cost: 20.0 },
              { date: 'Sept. 10', label: 'Purchase', units: 45, cost: 21.0 },
              { date: 'Sept. 20', label: 'Purchase', units: 20, cost: 22.0 },
              { date: 'Sept. 26', label: 'Purchase', units: 50, cost: 21.5 }
            ]
          }
        ]
      },
      {
        id: 'o1-p4',
        title: 'Part IV — Plant Assets Disposal & Balance Sheet (30 points)',
        badge: 'Ch 9 + Ch 2 · Dạng A',
        clo: '1. CLO 1.1.3.1.5.3 (20 pts): Account items on balance sheet. · 2. CLO 1.1.2.1.2.1 (10 pts): Sections of a classified balance sheet.',
        promptHtml: `
          <p>At December 31, 2021, <strong>Tokyo Corporation</strong> reported the following plant assets:</p>
          <ul>
            <li>Land: <strong>$4,000,000</strong></li>
            <li>Buildings: <strong>$36,500,000</strong> · Less: Accumulated depreciation—buildings: <strong>$11,025,000</strong></li>
            <li>Equipment: <strong>$42,000,000</strong> · Less: Accumulated depreciation—equipment: <strong>$7,000,000</strong></li>
          </ul>
          <p>During 2022, the following selected cash transactions occurred:</p>
          <ol>
            <li><strong>Apr. 1:</strong> Purchased land for $3,000,000.</li>
            <li><strong>May 1:</strong> Sold equipment that cost $800,000 when purchased on January 1, 2015. The equipment was sold for $170,000.</li>
            <li><strong>June 1:</strong> Sold land for $1,700,000. The land cost $1,200,000.</li>
            <li><strong>July 1:</strong> Purchased equipment for $2,500,000.</li>
            <li><strong>Dec. 31:</strong> Retired equipment that cost $1,400,000 when purchased on 1st January, 2013. No salvage value was received.</li>
            <li><strong>Dec. 31:</strong> Make adjusting entry for depreciation of building.</li>
          </ol>
          <h4>Instructions:</h4>
          <ol>
            <li>Journalize the transactions. Tokyo Corporation uses <strong>straight-line depreciation</strong> for buildings and equipment. Buildings: <strong>30-year useful life</strong>, no salvage value; Equipment: <strong>10-year useful life</strong>, no salvage value. <strong>Update depreciation on assets disposed of at the time of sale or retirement.</strong></li>
            <li>Prepare the <strong>plant assets section</strong> of Tokyo Corporation's balance sheet at December 31, 2022.</li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: '1. Journal Entries — Tokyo Corporation (2022)',
            entries: [
              {
                date: 'Apr. 1',
                lines: [
                  { account: 'Land', side: 'Dr', amount: 3000000, explain: { badge: 'Acquisition', why: 'Mua thêm đất bằng tiền mặt → Tài sản cố định Land tăng ghi Debit.', calc: '$3,000,000 (Land không bao giờ khấu hao).', quote: 'Apr. 1 Purchased land for $3,000,000.', trap: '' } },
                  { account: 'Cash', side: 'Cr', amount: 3000000, explain: { badge: 'Cash Outflow', why: 'Đề ghi "selected cash transactions" → trả bằng tiền mặt (Credit Cash).', calc: '$3,000,000.', quote: 'selected cash transactions occurred.', trap: '' } }
                ]
              },
              {
                date: 'May 1 (Update Dep)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 26666.67, explain: { badge: 'Step 1 · Update Dep (4 mos)', why: 'Bắt buộc cập nhật khấu hao cho thiết bị từ 1/1/2022 đến ngày bán 1/5/2022 (= 4 tháng: Jan, Feb, Mar, Apr) TRƯỚC khi xóa sổ.', calc: 'Annual Dep = $800,000 ÷ 10 years = $80,000/yr\n4 months in 2022 = $80,000 × (4 / 12) = $26,666.67 (làm tròn $26,667)', quote: 'Sold equipment that cost $800,000 ... Update depreciation on assets disposed of.', trap: 'Đừng quên bước cập nhật 4 tháng khấu hao năm 2022 trước khi bán! Thiếu bước này sẽ sai cả Accum Dep lẫn Loss on Disposal.' } },
                  { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 26666.67, explain: { badge: 'Contra-Asset ↑', why: 'Cộng thêm 4 tháng khấu hao năm 2022 vào khấu hao lũy kế của thiết bị trước khi xóa sổ.', calc: 'Accum Dep 7 năm trước (2015–2021) = 7 × $80,000 = $560,000\n+ 4 tháng năm 2022 = $26,666.67\n= Tổng Accum Dep tại 1/5/2022 = $586,666.67.', quote: 'purchased on January 1, 2015.', trap: 'Đếm số năm trước 2022: 2022 − 2015 = 7 năm tròn (2015, 16, 17, 18, 19, 20, 21).' } }
                ]
              },
              {
                date: 'May 1 (Sale)',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 170000, explain: { badge: 'Step 2 · Sale Proceeds', why: 'Tiền mặt thu được từ việc bán thiết bị.', calc: 'Proceeds = $170,000.', quote: 'The equipment was sold for $170,000.', trap: '' } },
                  { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 586666.67, explain: { badge: 'Eliminate Accum Dep', why: 'Khi bán tài sản, phải xóa toàn bộ khấu hao lũy kế gắn với tài sản đó (Contra-Asset giảm → ghi Debit).', calc: '7 năm (2015–2021) + 4 tháng (2022) = $560,000 + $26,666.67 = $586,666.67.', quote: 'cost $800,000 when purchased on Jan 1, 2015.', trap: 'Nhiều bạn chỉ xóa $560,000 mà quên cộng thêm $26,666.67 vừa trích!' } },
                  { account: 'Loss on Disposal of Plant Assets', side: 'Dr', amount: 43333.33, explain: { badge: 'Loss on Sale', why: 'Giá bán ($170,000) THẤP HƠN giá trị còn lại (Book Value = $213,333.33) → bị LỖ (Loss ghi bên Debit).', calc: 'Book Value = $800,000 − $586,666.67 = $213,333.33\nLoss = $170,000 − $213,333.33 = −$43,333.33', quote: 'sold for $170,000.', trap: 'Kiểm tra cân bằng: Dr ($170,000 + $586,666.67 + $43,333.33 = $800,000) = Cr ($800,000) ✓' } },
                  { account: 'Equipment', side: 'Cr', amount: 800000, explain: { badge: 'Eliminate Asset Cost', why: 'Xóa nguyên giá ban đầu của thiết bị khỏi sổ sách (Asset giảm → Credit).', calc: 'Original Cost = $800,000.', quote: 'equipment that cost $800,000.', trap: '' } }
                ]
              },
              {
                date: 'June 1',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 1700000, explain: { badge: 'Sale of Land', why: 'Tiền mặt thu được từ việc bán đất.', calc: '$1,700,000.', quote: 'Sold land for $1,700,000.', trap: '' } },
                  { account: 'Land', side: 'Cr', amount: 1200000, explain: { badge: 'Eliminate Land Cost', why: 'Xóa nguyên giá mảnh đất đã bán (Land không có khấu hao nên Book Value = đúng nguyên giá $1,200,000).', calc: '$1,200,000.', quote: 'The land cost $1,200,000.', trap: 'Đừng cố tính khấu hao cho Land!' } },
                  { account: 'Gain on Disposal of Plant Assets', side: 'Cr', amount: 500000, explain: { badge: 'Gain on Sale', why: 'Tiền thu ($1,700,000) > Giá gốc ($1,200,000) → Lãi bán TSCĐ (Gain ghi bên Credit).', calc: 'Gain = $1,700,000 − $1,200,000 = $500,000.', quote: 'Sold land for $1,700,000. The land cost $1,200,000.', trap: '' } }
                ]
              },
              {
                date: 'July 1',
                lines: [
                  { account: 'Equipment', side: 'Dr', amount: 2500000, explain: { badge: 'Acquisition', why: 'Mua thiết bị mới bằng tiền mặt → Equipment tăng ghi Debit.', calc: '$2,500,000.', quote: 'Purchased equipment for $2,500,000.', trap: '' } },
                  { account: 'Cash', side: 'Cr', amount: 2500000, explain: { badge: 'Cash Outflow', why: 'Chi tiền mặt mua thiết bị.', calc: '$2,500,000.', quote: 'selected cash transactions.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (5a Update)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 140000, explain: { badge: 'Step 1 · Year 10 Dep', why: 'Thiết bị mua Jan 1, 2013 (tuổi thọ 10 năm). Tính đến cuối 2021 mới khấu hao 9 năm (2013–2021 = $1,260,000). Năm 2022 là năm thứ 10 cuối cùng nên phải trích đủ $140,000 trước khi thanh lý!', calc: 'Annual Dep = $1,400,000 ÷ 10 years = $140,000 (tròn 12/12 tháng năm 2022).', quote: 'Dec. 31 Retired equipment that cost $1,400,000 when purchased on 1st January, 2013.', trap: 'BẪY LỚN: Nhiều bạn đếm nhầm từ 2013 đến 2021 thành 10 năm rồi quên trích khấu hao năm 2022! Hãy đếm: 2013(1), 14(2), 15(3), 16(4), 17(5), 18(6), 19(7), 20(8), 21(9) → 2022 là năm thứ 10!' } },
                  { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 140000, explain: { badge: 'Contra-Asset ↑', why: 'Nâng tổng khấu hao lũy kế của thiết bị này từ $1,260,000 lên đủ $1,400,000 (= 100% nguyên giá).', calc: '$1,260,000 + $140,000 = $1,400,000.', quote: 'Update depreciation on assets disposed of at the time of sale or retirement.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (5b Retire)',
                lines: [
                  { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 1400000, explain: { badge: 'Step 2 · Full Retirement', why: 'Thiết bị đã khấu hao hết 100% (Book Value = $0) và không thu được tiền khi thanh lý → không phát sinh Gain hay Loss, chỉ xóa sổ Accum Dep và Equipment.', calc: 'Total Accum Dep = 10 năm × $140,000 = $1,400,000.', quote: 'No salvage value was received.', trap: 'Nếu quên bước 5a bạn sẽ ghi nhầm Loss $140,000 — làm sai cả 2 bút toán!' } },
                  { account: 'Equipment', side: 'Cr', amount: 1400000, explain: { badge: 'Eliminate Asset Cost', why: 'Xóa nguyên giá thiết bị đã thanh lý khỏi sổ sách.', calc: '$1,400,000.', quote: 'Retired equipment that cost $1,400,000.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (6)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 1216666.67, explain: { badge: 'Building Depreciation', why: 'Trích khấu hao cả năm 2022 cho Buildings theo phương pháp đường thẳng (30 năm, không có salvage value).', calc: '$36,500,000 ÷ 30 years = $1,216,666.67 (làm tròn $1,216,667).', quote: 'Dec. 31 Make adjusting entry for depreciation of building. (30-year useful life, no salvage value).', trap: 'Chia trên Nguyên giá $36,500,000 — KHÔNG trừ $11,025,000!' } },
                  { account: 'Accumulated Depreciation—Buildings', side: 'Cr', amount: 1216666.67, explain: { badge: 'Contra-Asset ↑', why: 'Ghi tăng khấu hao lũy kế tòa nhà.', calc: 'Accum Dep—Buildings cuối năm = $11,025,000 + $1,216,666.67 = $12,241,666.67.', quote: 'Accumulated depreciation—buildings $11,025,000.', trap: '' } }
                ]
              }
            ]
          },
          {
            type: 'balance_sheet',
            title: '2. Plant Assets Section of Balance Sheet — Tokyo Corporation (Dec. 31, 2022)',
            subtitle: 'Trình bày theo đúng các bút toán 1–6 đề bài yêu cầu (bấm vào từng dòng để xem phép tính T-account rollforward!)',
            rows: [
              {
                label: 'Land', col2: 5800000, style: 'normal',
                explain: {
                  badge: 'Plant Asset · Non-Depreciable',
                  why: 'Land được ghi theo nguyên giá cuối kỳ, đứng đầu mục Plant Assets vì không khấu hao.',
                  calc: 'Beg. Balance (12/31/21):  $4,000,000\n+ Purchase (Apr. 1):     +$3,000,000\n− Disposal cost (June 1): −$1,200,000\n= Ending Land:            $5,800,000',
                  quote: 'Land $4,000,000; Apr.1 +$3,000,000; June 1 cost $1,200,000.',
                  trap: 'NHỚ trừ theo GIÁ GỐC ($1,200,000), TUYỆT ĐỐI không trừ theo giá bán ($1,700,000)!'
                }
              },
              {
                label: 'Buildings', col1: 36500000, style: 'normal',
                explain: {
                  badge: 'Plant Asset · Original Cost',
                  why: 'Trong năm 2022 không mua thêm hay bán Buildings nên nguyên giá giữ nguyên.',
                  calc: 'Ending Buildings = Beginning Buildings = $36,500,000.',
                  quote: 'Buildings $36,500,000.',
                  trap: ''
                }
              },
              {
                label: 'Less: Accumulated depreciation—buildings', col1: 12241666.67, col2: 24258333.33, style: 'less',
                explain: {
                  badge: 'Contra-Asset & Net Book Value',
                  why: 'Trừ Accumulated Depreciation ra khỏi nguyên giá Buildings để ra Net Book Value trình bày ở cột tổng.',
                  calc: 'Beg. Accum Dep—Buildings: $11,025,000.00\n+ 2022 Dep (Dec. 31):     +$1,216,666.67\n= End. Accum Dep:         $12,241,666.67\n\nNet Buildings = $36,500,000 − $12,241,666.67 = $24,258,333.33',
                  quote: 'Buildings 30-year useful life, no salvage value.',
                  trap: ''
                }
              },
              {
                label: 'Equipment', col1: 42300000, style: 'normal',
                explain: {
                  badge: 'Plant Asset · Original Cost',
                  why: 'Cộng nguyên giá mua mới và trừ nguyên giá các thiết bị đã bán/thanh lý.',
                  calc: 'Beg. Equipment (12/31/21):  $42,000,000\n− Sold (May 1 cost):          −$800,000\n+ Purchased (July 1):       +$2,500,000\n− Retired (Dec. 31 cost):   −$1,400,000\n= Ending Equipment:         $42,300,000',
                  quote: 'Equipment $42,000,000; May 1 −$800k; July 1 +$2,500k; Dec 31 −$1,400k.',
                  trap: 'Khi bán May 1, trừ Cost $800,000 chứ không trừ tiền thu $170,000!'
                }
              },
              {
                label: 'Less: Accumulated depreciation—equipment', col1: 5180000, col2: 37120000, style: 'less',
                explain: {
                  badge: 'Contra-Asset & Net Book Value (Theo ý 1–6)',
                  why: 'Cập nhật T-account Accumulated Depreciation—Equipment từ các bút toán 1–6 đã định khoản.',
                  calc: 'Beg. Accum Dep—Equip:         $7,000,000.00\n+ Update Dep (May 1):           +$26,666.67\n− Eliminated on Sale (May 1):  −$586,666.67\n+ Update Dep (Dec. 31):        +$140,000.00\n− Eliminated on Retire:      −$1,400,000.00\n= End. Accum Dep (theo ý 1–6): $5,180,000.00\n\nNet Equipment = $42,300,000 − $5,180,000 = $37,120,000',
                  quote: 'Lưu ý: Đề chỉ yêu cầu ý 6 là depreciation of building.',
                  trap: 'XEM HỘP CẢNH BÁO BÊN DƯỚI: Nếu thầy/cô chấm theo bài gốc Kimmel (trích thêm khấu hao cuối năm cho phần Equipment còn lại = $4,105,000), Accum Dep sẽ là $9,285,000 và Net Equipment là $33,015,000!'
                }
              },
              {
                label: 'Total Plant Assets', col2: 67178333.33, style: 'total',
                explain: {
                  badge: 'Total Property, Plant & Equipment',
                  why: 'Cộng 3 mục ở cột ngoài cùng: Land + Net Buildings + Net Equipment.',
                  calc: '$5,800,000 + $24,258,333.33 + $37,120,000 = $67,178,333.33\n(Nếu tính thêm $4,105,000 khấu hao Equipment cuối năm: Total = $63,073,333.33)',
                  quote: 'Prepare the plant assets section of Tokyo Corporation’s balance sheet.',
                  trap: ''
                }
              }
            ]
          },
          {
            type: 'callout',
            variant: 'warn',
            html: '<strong>⚠️ Lưu ý quan trọng (Bẫy đề gốc Kimmel P9-5A):</strong> Ý 6 trong đề chỉ ghi <em>"depreciation of building"</em>. Nếu đi thi thầy/cô yêu cầu trích thêm khấu hao cuối năm cho <strong>Equipment còn lại</strong> (như bài gốc sách Kimmel):<br>• Equipment cũ giữ cả năm = <code>($42,000,000 − $800,000 − $1,400,000) ÷ 10 = $3,980,000</code><br>• Equipment mới mua 1/7 (dùng 6 tháng) = <code>$2,500,000 ÷ 10 × 6/12 = $125,000</code><br>• Tổng thêm = <code>$4,105,000</code> → Khi đó <strong>Accum. Dep—Equipment = $9,285,000</strong>, <strong>Net Equipment = $33,015,000</strong>, <strong>Total Plant Assets = $63,073,333.33</strong>.'
          }
        ]
      }
    ]
  },

  /* =========================================================================
     ORIGINAL EXAM 2: MOCK EXAM 2026 (TỪ Mock_20Exam_202026.docx)
     ========================================================================= */
  {
    id: 'orig-2',
    shortTitle: 'Đề Gốc 2: Mock Exam 2026',
    tag: 'NEU Final Mock · Dạng B',
    title: 'NEU Final Mock Exam 2026 — Introductory Accounting I (Dạng B)',
    meta: 'Danny Co. · Rachel · South Star Co. · Chivase Co. · 90 Minutes · 100 Points',
    summary: 'Đề Mock Exam chính thức NEU 2026: Adjusting Entries (Monthly trap!) → Perpetual Merchandising (Rachel + Closing) → T-Accounts & Trial Balance + Periodic FIFO/LIFO (South Star) → Bảng Khấu Hao 3 Phương Pháp (Chivase).',
    parts: [
      {
        id: 'o2-p1',
        title: 'Part I — Adjusting Entries (20 points)',
        badge: 'Ch 4 · Monthly Report Trap!',
        clo: 'CLO 1.1.2.1.1.5 (20 points): Differentiate between the cash basis and the accrual basis of accounting.',
        promptHtml: `
          <p><strong>Danny Company</strong> prepares financial reports <strong>monthly</strong>. The following information for Danny Company is available on <strong>July 31, 2021</strong>, the end of a monthly accounting period:</p>
          <ol>
            <li>Danny Company purchased a 2-year insurance policy on April 1st, 2021, and debited Prepaid Insurance for $5,400.</li>
            <li>On February 1, 2021, a tenant in an apartment building owned by Danny Company paid $18,000, which represents one year rent in advance. The amount received was credited to the Unearned Rent account.</li>
            <li>On July 1, 2021, the balance in the Office Supplies account was $2,800. During July, office supplies costing $2,400 were purchased. A physical count of office supplies at July 31 revealed that there was $420 still on hand.</li>
            <li>On March 31, 2021, Danny Company purchased a delivery van for $55,000. It is estimated that the annual depreciation will be $5,000.</li>
            <li>Danny Company has two office employees who earn $200 and $500 per day, respectively. They are paid each Friday for a five-day work week. Assume July 31 is Wednesday in 2021.</li>
          </ol>
          <h4>Instruction: Prepare the necessary adjusting journal entries for Danny Company for the month of July. Appropriate adjusting entries had been recorded in previous months.</h4>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Journal Entries — Danny Company (July 31, 2021 — 1 Month Only!)',
            entries: [
              {
                date: 'July 31 (1)',
                lines: [
                  { account: 'Insurance Expense', side: 'Dr', amount: 225, explain: { badge: 'Prepaid · Monthly Trap!', why: 'Công ty lập báo cáo HÀNG THÁNG và các tháng 4, 5, 6 đã được điều chỉnh rồi ("Appropriate adjusting entries had been recorded in previous months") → Tháng 7 CHỈ tính đúng 1 tháng!', calc: '2 years = 24 months\n1 month (July) = $5,400 ÷ 24 = $225', quote: 'prepares financial reports monthly ... 2-year insurance policy ... $5,400.', trap: 'BẪY SỐ 1 CỦA ĐỀ MOCK: Đừng nhân 4 tháng (Apr–Jul = $900)! Đề đã dặn rõ các tháng trước đã điều chỉnh rồi!' } },
                  { account: 'Prepaid Insurance', side: 'Cr', amount: 225, explain: { badge: 'Asset ↓', why: 'Giảm tài sản trả trước Prepaid Insurance đúng 1 tháng bảo hiểm đã tiêu hao.', calc: '$225.', quote: 'debited Prepaid Insurance for $5,400.', trap: '' } }
                ]
              },
              {
                date: 'July 31 (2)',
                lines: [
                  { account: 'Unearned Rent Revenue', side: 'Dr', amount: 1500, explain: { badge: 'Unearned Revenue', why: 'Người thuê nhà đã trả trước 1 năm ($18,000). Trong tháng 7, Danny đã cung cấp thêm 1 tháng dịch vụ cho thuê → giảm nghĩa vụ nợ Unearned Rent (Liability giảm → Debit).', calc: '1 year = 12 months\n1 month (July) = $18,000 ÷ 12 = $1,500', quote: 'paid $18,000, which represents one year rent in advance ... credited to Unearned Rent.', trap: 'Chỉ tính 1 tháng (July), KHÔNG nhân 6 tháng (Feb–Jul)!' } },
                  { account: 'Rent Revenue', side: 'Cr', amount: 1500, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu cho thuê nhà đã kiếm được trong tháng 7 (Revenue tăng → Credit).', calc: '$1,500.', quote: 'for the month of July.', trap: '' } }
                ]
              },
              {
                date: 'July 31 (3)',
                lines: [
                  { account: 'Supplies Expense', side: 'Dr', amount: 4780, explain: { badge: 'Prepaid · Supplies Used', why: 'Ghi nhận chi phí vật tư văn phòng đã tiêu dùng trong tháng 7.', calc: 'Supplies Available = Beg ($2,800) + Purchases ($2,400) = $5,200\nSupplies Used (Expense) = $5,200 − Ending on hand ($420) = $4,780', quote: 'July 1 balance $2,800; purchased $2,400; physical count revealed $420 still on hand.', trap: 'BẪY: $420 là tồn cuối kỳ ("still on hand"), KHÔNG được ghi $420 vào chi phí; và đừng quên cộng thêm $2,400 mua trong tháng!' } },
                  { account: 'Office Supplies', side: 'Cr', amount: 4780, explain: { badge: 'Asset ↓', why: 'Giảm tài khoản Office Supplies từ $5,200 xuống đúng số kiểm kê thực tế $420.', calc: '$5,200 − $4,780 = $420 (khớp tồn kho cuối kỳ ✓).', quote: 'Office Supplies account.', trap: '' } }
                ]
              },
              {
                date: 'July 31 (4)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 416.67, explain: { badge: 'Depreciation · Monthly', why: 'Đề cho khấu hao cả năm (annual depreciation) là $5,000 → chia 12 để ra khấu hao riêng tháng 7.', calc: 'Monthly Depreciation = $5,000 ÷ 12 months = $416.67', quote: 'annual depreciation will be $5,000 ... for the month of July.', trap: 'KHÔNG dùng $55,000 để chia (vì đề đã cho thẳng annual depreciation $5,000), và KHÔNG nhân 4 tháng (Apr–Jul)!' } },
                  { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 416.67, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế của xe giao hàng (có thể ghi Accumulated Depreciation—Delivery Van hoặc Equipment).', calc: '$416.67.', quote: 'delivery van for $55,000.', trap: 'Không ghi Cr. trực tiếp vào Delivery Van.' } }
                ]
              },
              {
                date: 'July 31 (5)',
                lines: [
                  { account: 'Salaries and Wages Expense', side: 'Dr', amount: 2100, explain: { badge: 'Accrued Expense · Workdays', why: 'Trả lương mỗi thứ 6 cho tuần 5 ngày (Mon–Fri). Ngày 31/7 rơi vào thứ 4 (Wednesday) → nhân viên đã làm 3 ngày (Mon, Tue, Wed) chưa được trả lương.', calc: 'Daily total payroll = $200 + $500 = $700/day\nAccrued (Mon, Tue, Wed = 3 days) = 3 × $700 = $2,100', quote: 'two office employees who earn $200 and $500 per day ... paid each Friday for a five-day work week. July 31 is Wednesday.', trap: 'Đừng quên CỘNG lương cả 2 nhân viên ($200 + $500 = $700/ngày), và đếm đúng 3 ngày (T2, T3, T4) chứ không phải 2 ngày còn lại!' } },
                  { account: 'Salaries and Wages Payable', side: 'Cr', amount: 2100, explain: { badge: 'Current Liability ↑', why: 'Ghi nhận nghĩa vụ nợ lương 3 ngày cuối tháng 7 sẽ trả vào thứ 6 đầu tháng 8.', calc: '$2,100.', quote: 'paid each Friday.', trap: '' } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'o2-p2',
        title: 'Part II — Merchandising Operations (20 points)',
        badge: 'Ch 5 · Perpetual + Closing',
        clo: 'CLO 1.1.3.1.4.2 (20 points): Explain the recording of purchases, sales revenues under a perpetual inventory system.',
        promptHtml: `
          <p><strong>Rachel</strong> distributes kitchen tools to retail stores and uses a <strong>perpetual inventory system</strong>. At the beginning of November, Rachel's ledger showed <strong>Cash of $450,000</strong> and <strong>Common Stock of $980,000</strong>.</p>
          <ol>
            <li><strong>Nov. 5:</strong> Paid $14,000 cash for operating expenses that were incurred and properly recorded in the previous period.</li>
            <li><strong>Nov. 8:</strong> Purchased merchandise for $90,000 on account. Credit terms: 1/10, n/30.</li>
            <li><strong>Nov. 10:</strong> Paid freight bill of $900 for merchandise purchased on November 8.</li>
            <li><strong>Nov. 15:</strong> Paid for merchandise purchased on November 8. The company takes all discounts to which it is entitled.</li>
            <li><strong>Nov. 20:</strong> Sold merchandises for $20,000 to John on account. The cost of the merchandise sold was $16,000. Credit terms: 1/10, n/30.</li>
            <li><strong>Nov. 25:</strong> Issued a credit memo to John for $3,500 for merchandise returned by him from the sale on November 20. The cost of the merchandise returned was $2,000.</li>
            <li><strong>Nov. 27:</strong> Sold merchandises for cash $15,000. The cost of the merchandise sold was $8,000.</li>
            <li><strong>Nov. 30:</strong> Receive from John (sale made on November 20).</li>
            <li><strong>Nov. 30:</strong> Purchased merchandises from Clark Inc. for $28,000, terms 1/10, n/30.</li>
            <li><strong>Nov. 30:</strong> Purchased merchandises for cash $600.</li>
          </ol>
          <h4>Instructions: Journalize the transactions occurred in November and closing entries at the end of November.</h4>
        `,
        merchData: {
          begCash: 450000,
          begCS: 980000,
          periodLabel: 'November (Rachel)'
        },
        solutionBlocks: [
          {
            type: 'journal',
            title: 'A. November Journal Entries (Perpetual Inventory System)',
            entries: [
              {
                date: 'Nov. 5',
                lines: [
                  { account: 'Accounts Payable', side: 'Dr', amount: 14000, explain: { badge: 'BẪY · Prior-Period Liability', why: 'Chi phí này đã phát sinh và ĐÃ ĐƯỢC GHI NHẬN ở kỳ trước ("incurred and properly recorded in the previous period") → kỳ này chi tiền chỉ là TRẢ NỢ (giảm Liability), KHÔNG ghi Operating Expenses kỳ này! (Có thể ghi Accounts Payable hoặc Accrued/Operating Expenses Payable).', calc: '$14,000.', quote: 'Paid $14,000 cash for operating expenses that were incurred and properly recorded in the previous period.', trap: 'BẪY SIÊU KINH ĐIỂN: Rất nhiều bạn ghi nhầm Dr. Operating Expenses! Ghi thế sẽ tính trùng chi phí 2 lần và làm sai cả Closing Entries!' } },
                  { account: 'Cash', side: 'Cr', amount: 14000, explain: { badge: 'Asset ↓', why: 'Chi $14,000 tiền mặt để thanh toán khoản nợ chi phí kỳ trước.', calc: '$14,000.', quote: 'Paid $14,000 cash.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 8',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 90000, explain: { badge: 'Buyer · Purchase', why: 'Mua hàng hóa nhập kho trong Perpetual System → ghi tăng Inventory.', calc: '$90,000.', quote: 'Purchased merchandise for $90,000 on account. Credit terms: 1/10, n/30.', trap: '' } },
                  { account: 'Accounts Payable', side: 'Cr', amount: 90000, explain: { badge: 'Liability ↑', why: 'Mua chịu làm tăng nợ phải trả nhà cung cấp.', calc: '$90,000.', quote: 'on account.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 10',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 900, explain: { badge: 'Buyer · Freight-In', why: 'Cước vận chuyển hàng mua vào (Freight-in) được tính vào giá gốc hàng tồn kho → trong Perpetual ghi thẳng Dr. Inventory.', calc: '$900.', quote: 'Paid freight bill of $900 for merchandise purchased on November 8.', trap: 'KHÔNG tính chiết khấu 1% trên tiền cước $900 này!' } },
                  { account: 'Cash', side: 'Cr', amount: 900, explain: { badge: 'Asset ↓', why: 'Trả tiền mặt cho đơn vị vận chuyển.', calc: '$900.', quote: 'Paid freight bill of $900.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 15',
                lines: [
                  { account: 'Accounts Payable', side: 'Dr', amount: 90000, explain: { badge: 'Buyer · Pay w/ Discount', why: 'Thanh toán hóa đơn ngày Nov 8 (Nov 15 − Nov 8 = 7 ngày ≤ 10 ngày → được hưởng chiết khấu 1%).', calc: 'Xóa toàn bộ nợ gốc $90,000.', quote: 'Paid for merchandise purchased on November 8. The company takes all discounts.', trap: '' } },
                  { account: 'Inventory', side: 'Cr', amount: 900, explain: { badge: 'Purchase Discount', why: 'Chiết khấu mua hàng 1% làm giảm giá trị Inventory trong Perpetual.', calc: 'Discount = $90,000 × 1% = $900 (không tính trên $900 tiền freight!).', quote: 'Credit terms: 1/10, n/30.', trap: 'Chỉ nhân 1% trên hóa đơn hàng $90,000, KHÔNG nhân trên $90,900!' } },
                  { account: 'Cash', side: 'Cr', amount: 89100, explain: { badge: 'Asset ↓', why: 'Số tiền mặt thực trả cho nhà cung cấp.', calc: '$90,000 − $900 = $89,100.', quote: 'Paid for merchandise purchased on Nov. 8.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 20 (a)',
                lines: [
                  { account: 'Accounts Receivable', side: 'Dr', amount: 20000, explain: { badge: 'Seller · Entry 1', why: 'Bán hàng chịu cho John → tăng khoản phải thu Accounts Receivable.', calc: 'Selling Price = $20,000.', quote: 'Sold merchandises for $20,000 to John on account. Credit terms: 1/10, n/30.', trap: '' } },
                  { account: 'Sales Revenue', side: 'Cr', amount: 20000, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán hàng.', calc: '$20,000.', quote: 'Sold merchandises for $20,000.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 20 (b)',
                lines: [
                  { account: 'Cost of Goods Sold', side: 'Dr', amount: 16000, explain: { badge: 'Seller · Entry 2', why: 'Ghi nhận giá vốn số hàng bán cho John.', calc: 'Cost = $16,000.', quote: 'The cost of the merchandise sold was $16,000.', trap: '' } },
                  { account: 'Inventory', side: 'Cr', amount: 16000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho theo giá vốn $16,000.', calc: '$16,000.', quote: 'cost was $16,000.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 25 (a)',
                lines: [
                  { account: 'Sales Returns and Allowances', side: 'Dr', amount: 3500, explain: { badge: 'Seller · Credit Memo 1', why: 'Phát hành credit memo chấp nhận hàng John trả lại → ghi Debit tài khoản Contra-Revenue (Sales Returns & Allowances).', calc: 'Giá bán hàng trả lại = $3,500 (nợ John giảm từ $20,000 xuống $16,500).', quote: 'Issued a credit memo to John for $3,500 for merchandise returned.', trap: 'Nhớ viết ĐỦ 2 bút toán khi khách trả hàng!' } },
                  { account: 'Accounts Receivable', side: 'Cr', amount: 3500, explain: { badge: 'Asset ↓', why: 'Giảm số nợ phải thu của John đi $3,500.', calc: '$3,500.', quote: 'credit memo to John for $3,500.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 25 (b)',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 2000, explain: { badge: 'Seller · Credit Memo 2', why: 'Nhập lại kho hàng John trả theo đúng giá vốn $2,000.', calc: 'Cost returned = $2,000.', quote: 'The cost of the merchandise returned was $2,000.', trap: '' } },
                  { account: 'Cost of Goods Sold', side: 'Cr', amount: 2000, explain: { badge: 'Expense ↓', why: 'Giảm giá vốn hàng bán tương ứng hàng khách trả lại.', calc: '$2,000.', quote: 'cost of the merchandise returned was $2,000.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 27 (a)',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 15000, explain: { badge: 'Seller · Cash Sale', why: 'Bán hàng thu tiền mặt ngay → Cash tăng.', calc: '$15,000.', quote: 'Sold merchandises for cash $15,000.', trap: '' } },
                  { account: 'Sales Revenue', side: 'Cr', amount: 15000, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán tiền mặt.', calc: '$15,000.', quote: 'Sold merchandises for cash $15,000.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 27 (b)',
                lines: [
                  { account: 'Cost of Goods Sold', side: 'Dr', amount: 8000, explain: { badge: 'Seller · Cost', why: 'Ghi nhận giá vốn cho giao dịch bán tiền mặt.', calc: '$8,000.', quote: 'The cost of the merchandise sold was $8,000.', trap: '' } },
                  { account: 'Inventory', side: 'Cr', amount: 8000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho theo giá vốn $8,000.', calc: '$8,000.', quote: 'cost was $8,000.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 30 (John)',
                lines: [
                  { account: 'Cash', side: 'Dr', amount: 16335, explain: { badge: 'Seller · Collect w/ Discount', why: 'John thanh toán ngày Nov 30 cho đơn hàng Nov 20 (Nov 30 − Nov 20 = đúng 10 ngày ≤ 10 → ĐƯỢC hưởng 1% discount trên số nợ RÒNG sau trả hàng!).', calc: 'Net AR owed by John = $20,000 − $3,500 = $16,500\nSales Discount (1%) = $16,500 × 1% = $165\nCash received = $16,500 − $165 = $16,335', quote: 'Nov. 30 Receive from John (sale made on November 20).', trap: 'BẪY KÉP: (1) Đúng 10 ngày vẫn được chiết khấu! (2) Phải trừ $3,500 trả hàng TRƯỚC khi nhân 1% ($16,500 × 1% = $165, KHÔNG phải $200)!' } },
                  { account: 'Sales Discounts', side: 'Dr', amount: 165, explain: { badge: 'Contra-Revenue ↑', why: 'Ghi nhận chiết khấu bán hàng dành cho John (Debit).', calc: '$16,500 × 1% = $165.', quote: 'terms 1/10, n/30.', trap: '' } },
                  { account: 'Accounts Receivable', side: 'Cr', amount: 16500, explain: { badge: 'Asset ↓', why: 'Xóa sạch số dư phải thu còn lại của John về $0.', calc: '$20,000 − $3,500 = $16,500.', quote: 'Receive from John.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 30 (Clark)',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 28000, explain: { badge: 'Buyer · Purchase', why: 'Mua chịu hàng hóa từ Clark Inc. cuối tháng → Inventory tăng.', calc: '$28,000.', quote: 'Purchased merchandises from Clark Inc. for $28,000, terms 1/10, n/30.', trap: '' } },
                  { account: 'Accounts Payable', side: 'Cr', amount: 28000, explain: { badge: 'Liability ↑', why: 'Tăng nợ phải trả cho Clark Inc.', calc: '$28,000.', quote: 'terms 1/10, n/30.', trap: '' } }
                ]
              },
              {
                date: 'Nov. 30 (Cash)',
                lines: [
                  { account: 'Inventory', side: 'Dr', amount: 600, explain: { badge: 'Buyer · Cash Purchase', why: 'Mua hàng trả tiền mặt ngay → Inventory tăng.', calc: '$600.', quote: 'Purchased merchandises for cash $600.', trap: '' } },
                  { account: 'Cash', side: 'Cr', amount: 600, explain: { badge: 'Asset ↓', why: 'Tiền mặt giảm $600.', calc: '$600.', quote: 'for cash $600.', trap: '' } }
                ]
              }
            ]
          },
          {
            type: 'journal',
            title: 'B. Closing Entries at Nov. 30 (Khóa sổ cuối tháng)',
            entries: [
              {
                date: 'Nov. 30 (C1)',
                lines: [
                  { account: 'Sales Revenue', side: 'Dr', amount: 35000, explain: { badge: 'Closing Step 1', why: 'Đóng toàn bộ doanh thu bán hàng tháng 11 sang Income Summary.', calc: 'Sales Revenue = $20,000 (Nov 20) + $15,000 (Nov 27) = $35,000.', quote: 'closing entries at the end of November.', trap: '' } },
                  { account: 'Income Summary', side: 'Cr', amount: 35000, explain: { badge: 'Closing Step 1', why: 'Ghi nhận tổng doanh thu vào bên Credit của Income Summary.', calc: '$35,000.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Nov. 30 (C2)',
                lines: [
                  { account: 'Income Summary', side: 'Dr', amount: 25665, explain: { badge: 'Closing Step 2', why: 'Đóng toàn bộ Contra-Revenues và COGS vào bên Debit của Income Summary.', calc: '$3,500 (Sales R&A) + $165 (Sales Discounts) + $22,000 (COGS) = $25,665.', quote: 'Lưu ý: Khoản $14,000 ngày Nov 5 là trả nợ kỳ trước nên KHÔNG đóng ở đây!', trap: 'Nếu Nov 5 bạn ghi nhầm Operating Expenses thì bước này sẽ sai hoàn toàn!' } },
                  { account: 'Sales Returns and Allowances', side: 'Cr', amount: 3500, explain: { badge: 'Contra-Revenue Closed', why: 'Đưa số dư Sales Returns & Allowances về 0.', calc: '$3,500 (Nov 25).', quote: '', trap: '' } },
                  { account: 'Sales Discounts', side: 'Cr', amount: 165, explain: { badge: 'Contra-Revenue Closed', why: 'Đưa số dư Sales Discounts về 0.', calc: '$165 (Nov 30).', quote: '', trap: '' } },
                  { account: 'Cost of Goods Sold', side: 'Cr', amount: 22000, explain: { badge: 'Expense Closed', why: 'Đưa tổng COGS ròng về 0.', calc: 'COGS = $16,000 (Nov 20) − $2,000 (Nov 25 return) + $8,000 (Nov 27) = $22,000.', quote: '', trap: 'Nhớ trừ $2,000 giá vốn hàng John trả ngày Nov 25!' } }
                ]
              },
              {
                date: 'Nov. 30 (C3)',
                lines: [
                  { account: 'Income Summary', side: 'Dr', amount: 9335, explain: { badge: 'Closing Step 3 · Net Income', why: 'Kết chuyển Net Income tháng 11 từ Income Summary sang Retained Earnings.', calc: 'Net Income = $35,000 − $25,665 = $9,335.', quote: '', trap: '' } },
                  { account: 'Retained Earnings', side: 'Cr', amount: 9335, explain: { badge: 'Equity ↑', why: 'Lợi nhuận giữ lại tăng $9,335.', calc: '$9,335.', quote: '', trap: '' } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'o2-p3',
        title: 'Part III — T-Accounts, Trial Balance & Periodic Inventories (30 points)',
        badge: 'Ch 3 (20đ) + Ch 6 (10đ)',
        clo: '1. CLO 1.1.3.1.3.4 (20 pts): Journal, ledger, posting, trial balance. · 2. CLO 1.1.3.1.4.4 (10 pts): Determine COGS under periodic system.',
        promptHtml: `
          <ol>
            <li>With data provided in Merchandising Operation in Part II, using <strong>T-accounts</strong>, enter the beginning balances in the T-accounts, post the November's transactions, and <strong>prepare a trial balance</strong>.</li>
            <li><strong>South Star Company</strong> uses the <strong>periodic inventory method</strong>. The following inventory information is available for the month of November:
              <div class="table-wrap"><table class="acct-table">
                <thead><tr><th>Date</th><th>Transaction</th><th class="num">Units</th><th class="num">Unit Cost</th></tr></thead>
                <tbody>
                  <tr><td>Nov. 1</td><td>Beginning inventory</td><td class="num">3,000</td><td class="num">$13</td></tr>
                  <tr><td>Nov. 5</td><td>Purchase No. 1</td><td class="num">2,000</td><td class="num">$14</td></tr>
                  <tr><td>Nov. 12</td><td>Sale No. 1</td><td class="num">(3,600)</td><td class="num">—</td></tr>
                  <tr><td>Nov. 18</td><td>Purchase No. 2</td><td class="num">3,500</td><td class="num">$15</td></tr>
                  <tr><td>Nov. 25</td><td>Sale No. 2</td><td class="num">(1,400)</td><td class="num">—</td></tr>
                </tbody>
              </table></div>
              <p>Assume that the company uses the <strong>LIFO and FIFO</strong> inventory method. What is the dollar value of the <strong>ending inventory</strong> and <strong>cost of goods sold</strong> for November 30?</p>
            </li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'taccounts_from_part',
            sourcePartId: 'o2-p2',
            title: '1. T-Accounts & Pre-Closing Trial Balance (Rachel — Nov. 30)',
            includeTrialBalance: true,
            note: 'Bấm vào từng dòng trong T-Account hoặc từng dòng của Trial Balance để xem chi tiết cách cộng và lý do chênh lệch số dư đầu kỳ ($530,000)!'
          },
          {
            type: 'periodic',
            title: '2. Periodic Inventory: FIFO, LIFO (+ Bonus Average-Cost) — South Star Company',
            soldUnits: 5000,
            unitLabel: 'units',
            soldBreakdown: 'Sale No. 1 (Nov. 12): 3,600 units + Sale No. 2 (Nov. 25): 1,400 units = 5,000 units sold',
            layers: [
              { date: 'Nov. 1', label: 'Beginning Inventory', units: 3000, cost: 13.0 },
              { date: 'Nov. 5', label: 'Purchase No. 1', units: 2000, cost: 14.0 },
              { date: 'Nov. 18', label: 'Purchase No. 2', units: 3500, cost: 15.0 }
            ]
          }
        ]
      },
      {
        id: 'o2-p4',
        title: 'Part IV — Plant Assets: 3-Method Depreciation Table (30 points)',
        badge: 'Ch 9 · Dạng B',
        clo: '1. CLO 1.1.3.1.5.3 (20 pts): Account items on balance sheet. · 2. CLO 1.1.2.1.2.1 (10 pts): Sections of a classified balance sheet.',
        promptHtml: `
          <p>The following information is available for <strong>Chivase Company</strong>, which has an accounting year-end of <strong>December 31, 2021</strong>:</p>
          <ol>
            <li>A <strong>delivery truck</strong> was purchased on July 1, 2020, for <strong>$40,000</strong>. It was estimated to have a <strong>$4,000 salvage value</strong> after being driven <strong>60,000 miles</strong>. During 2021, the truck was driven <strong>12,000 miles</strong>. The <strong>units-of-activity method</strong> of depreciation is used.</li>
            <li>A <strong>building</strong> was purchased on January 1, 2010, for <strong>$6,600,000</strong>. It is estimated to have an <strong>$80,000 salvage value</strong> at the end of its <strong>40-year useful life</strong>. The <strong>straight-line method</strong> of depreciation is being used.</li>
            <li><strong>Store equipment</strong> was purchased on January 1, 2020, for <strong>$60,000</strong>. It was estimated that the store equipment would have a <strong>$5,000 salvage value</strong> at the end of its <strong>5-year useful life</strong>. The <strong>double-declining-balance method</strong> of depreciation is being used.</li>
          </ol>
          <h4>Instructions:</h4>
          <ol>
            <li>Present depreciation information on the table below. Show computations supporting your answer.</li>
            <li>Journalize the depreciation transactions.</li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'depreciation_table',
            title: '1. Depreciation Schedule — Chivase Company (Dec. 31, 2021)',
            headers: ['Assets', 'Accumulated Depreciation (1/1/2021)', 'Depreciation Expense (for 2021)', 'Book Value (at 12/31/2021)'],
            rows: [
              {
                asset: 'Delivery truck (Units-of-activity)',
                cells: [
                  {
                    value: 4000,
                    explain: {
                      badge: 'Given by Exam',
                      why: 'Số dư khấu hao lũy kế đầu năm 1/1/2021 của Delivery Truck đã được đề bài cho sẵn trong bảng ($4,000).',
                      calc: 'Given = $4,000 (tương ứng khoảng 6,667 miles chạy trong nửa cuối năm 2020).',
                      quote: 'Delivery truck — Accumulated Depreciation 1/1/2021: $4,000.',
                      trap: 'Đừng cố tính lại số $4,000 này vì đề không cho số dặm chạy năm 2020!'
                    }
                  },
                  {
                    value: 7200,
                    explain: {
                      badge: 'Units-of-Activity · 2021 Dep',
                      why: 'Tính đơn giá khấu hao cho mỗi dặm (Depreciable Cost ÷ Total Miles) rồi nhân với số dặm thực tế chạy trong năm 2021.',
                      calc: 'Depreciable Cost = $40,000 − $4,000 = $36,000\nRate per mile = $36,000 ÷ 60,000 miles = $0.60 / mile\n2021 Dep Expense = 12,000 miles × $0.60 = $7,200',
                      quote: '$40,000; $4,000 salvage; 60,000 miles; driven 12,000 miles in 2021.',
                      trap: 'KHÔNG nhân 6/12 hay thời gian gì cả! Units-of-activity chỉ phụ thuộc vào số miles chạy thực tế.'
                    }
                  },
                  {
                    value: 28800,
                    explain: {
                      badge: 'Ending Book Value',
                      why: 'Book Value cuối năm 2021 = Nguyên giá − Tổng Khấu hao lũy kế đến 31/12/2021.',
                      calc: 'Accum Dep 12/31/2021 = $4,000 (1/1/21) + $7,200 (2021) = $11,200\nBook Value 12/31/2021 = $40,000 − $11,200 = $28,800',
                      quote: 'Book Value = Cost − Total Accumulated Depreciation.',
                      trap: 'NHỚ dùng Cost gốc ($40,000) trừ Tổng Accum Dep ($11,200) — KHÔNG trừ thêm Salvage Value $4,000 ở đây!'
                    }
                  }
                ]
              },
              {
                asset: 'Building (Straight-line)',
                cells: [
                  {
                    value: 1793000,
                    explain: {
                      badge: 'Straight-Line · 11 Prior Years',
                      why: 'Tòa nhà mua ngày 1/1/2010 → tính đến đầu năm 1/1/2021 đã sử dụng đúng 11 năm (từ 2010 đến hết 2020).',
                      calc: 'Annual Dep = ($6,600,000 − $80,000) ÷ 40 years = $163,000 / year\nYears before 2021 = 2021 − 2010 = 11 years\nAccum Dep 1/1/2021 = 11 × $163,000 = $1,793,000',
                      quote: 'purchased on January 1, 2010, for $6,600,000 ... $80,000 salvage ... 40-year useful life.',
                      trap: 'BẪY ĐẾM NĂM: 1/1/2010 đến 1/1/2021 là 11 năm (2010, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20), KHÔNG phải 10 hay 12 năm!'
                    }
                  },
                  {
                    value: 163000,
                    explain: {
                      badge: 'Straight-Line · 2021 Dep',
                      why: 'Khấu hao đường thẳng giữ nguyên đều mỗi năm = $163,000.',
                      calc: '($6,600,000 − $80,000) ÷ 40 = $6,520,000 ÷ 40 = $163,000',
                      quote: 'The straight-line method of depreciation is being used.',
                      trap: 'Nhớ TRỪ $80,000 salvage value trước khi chia 40!'
                    }
                  },
                  {
                    value: 4644000,
                    explain: {
                      badge: 'Ending Book Value (after 12 yrs)',
                      why: 'Book Value tại 31/12/2021 = Cost − (Accum Dep 1/1/2021 + 2021 Dep).',
                      calc: 'Total Accum Dep 12/31/2021 = $1,793,000 + $163,000 = $1,956,000 (= 12 năm)\nBook Value = $6,600,000 − $1,956,000 = $4,644,000',
                      quote: 'Book Value at 12/31/2021.',
                      trap: ''
                    }
                  }
                ]
              },
              {
                asset: 'Store equipment (Double-declining-balance)',
                cells: [
                  {
                    value: 24000,
                    explain: {
                      badge: 'DDB · Year 1 (2020)',
                      why: 'Mua 1/1/2020 → Accum Dep tại 1/1/2021 chính là khấu hao năm đầu tiên (2020). DDB KHÔNG trừ Salvage Value ở bước tính này!',
                      calc: 'Straight-line rate = 100% ÷ 5 = 20%\nDDB Rate = 20% × 2 = 40%\n2020 Dep (Accum 1/1/2021) = $60,000 × 40% = $24,000',
                      quote: 'purchased on January 1, 2020, for $60,000 ... $5,000 salvage ... 5-year useful life. DDB method.',
                      trap: 'BẪY KINH ĐIỂN NHẤT PART IV: Rất nhiều bạn lấy ($60,000 − $5,000) × 40% = $22,000 → SAI HOÀN TOÀN! DDB luôn nhân 40% với nguyên Cost $60,000 ở Năm 1!'
                    }
                  },
                  {
                    value: 14400,
                    explain: {
                      badge: 'DDB · Year 2 (2021)',
                      why: 'Năm 2 của DDB lấy Book Value đầu năm 2021 (= Cost − Accum Dep 1/1/2021) nhân với DDB Rate 40%.',
                      calc: 'Beginning Book Value (1/1/2021) = $60,000 − $24,000 = $36,000\n2021 Dep Expense = $36,000 × 40% = $14,400',
                      quote: 'double-declining-balance method.',
                      trap: 'Kiểm tra sàn Salvage Value: BV sau năm 2 = $21,600 > $5,000 nên không bị chạm sàn.'
                    }
                  },
                  {
                    value: 21600,
                    explain: {
                      badge: 'Ending Book Value',
                      why: 'Book Value tại 31/12/2021 = Nguyên giá − Tổng Khấu hao 2 năm (2020 + 2021).',
                      calc: 'Total Accum Dep = $24,000 + $14,400 = $38,400\nBook Value 12/31/2021 = $60,000 − $38,400 = $21,600\n(Hoặc: $36,000 − $14,400 = $21,600 ✓)',
                      quote: 'Book Value at 12/31/2021.',
                      trap: ''
                    }
                  }
                ]
              }
            ]
          },
          {
            type: 'journal',
            title: '2. Adjusting Journal Entries for 2021 Depreciation (Dec. 31, 2021)',
            entries: [
              {
                date: 'Dec. 31 (1)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 7200, explain: { badge: 'Delivery Truck', why: 'Ghi nhận chi phí khấu hao năm 2021 lấy từ Cột 2 của bảng.', calc: '12,000 miles × $0.60 = $7,200.', quote: 'Journalize the depreciation transactions.', trap: 'Chỉ định khoản CỘT 2 (Depreciation Expense for 2021), KHÔNG định khoản Cột 1 (Accum Dep đầu năm)!' } },
                  { account: 'Accumulated Depreciation—Delivery Truck', side: 'Cr', amount: 7200, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế của Delivery Truck.', calc: '$7,200.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (2)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 163000, explain: { badge: 'Building', why: 'Ghi nhận chi phí khấu hao năm 2021 của Building.', calc: '$163,000.', quote: '', trap: '' } },
                  { account: 'Accumulated Depreciation—Building', side: 'Cr', amount: 163000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế của Building.', calc: '$163,000.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (3)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 14400, explain: { badge: 'Store Equipment', why: 'Ghi nhận chi phí khấu hao năm 2021 của Store Equipment.', calc: '$14,400.', quote: '', trap: '' } },
                  { account: 'Accumulated Depreciation—Store Equipment', side: 'Cr', amount: 14400, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế của Store Equipment.', calc: '$14,400.', quote: '', trap: '' } }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================================
     ORIGINAL EXAM 3: MID TERM 2 (TỪ PDF Mid Term 2 — Financial Accounting)
     ========================================================================= */
  {
    id: 'orig-3',
    shortTitle: 'Đề Gốc 3: Mid Term 2',
    tag: 'Full 6 Câu · Cả Dạng A & B',
    title: 'Mid Term 2 — Financial Accounting Exam Paper (6 Questions)',
    meta: 'Fisk Corp. · Bill’s Dental · Himalaya Store · Matlock · Pie Corp. · Chivase · 100 Points',
    summary: 'Đề Mid Term 2 siêu chất lượng vì phủ ĐẦY ĐỦ tất cả mọi dạng bài: 2 bài Adjusting Entries (có cả Ch 8 Bad Debt & Notes Receivable) + Merchandising + T-Accounts + Periodic FIFO/LIFO + CẢ HAI dạng Plant Assets (Pie Corp & Chivase)!',
    parts: [
      {
        id: 'o3-q1',
        title: 'Question 1 — Adjusting Entries with Trial Balance (15 points)',
        badge: 'Ch 4 + Ch 8 · Annual',
        clo: 'CLO 1.1, 1.2',
        promptHtml: `
          <p><strong>Fisk Corporation</strong> prepares financial reports <strong>annually</strong>. Selected Trial Balance on <strong>Dec. 31, 2022</strong> (Totals: $506,600 Dr / $506,600 Cr): Cash $9,000; AR $40,000; <strong>Notes Receivable $10,000</strong>; <strong>Allowance for Doubtful Accounts $1,800 (Cr)</strong>; Inventory $44,000; <strong>Prepaid Insurance $4,800</strong>; <strong>Equipment $210,000</strong>; Accum. Dep—Equip $15,000 (Cr); AP $10,800; Common Stock $44,000; Retained Earnings $55,000; <strong>Sales Revenue $380,000 (Cr)</strong>; COGS $126,000; Salaries & Wages Exp $50,000; Rent Exp $12,800.</p>
          <h4>Instruction: Prepare the adjusting entries on December 31, 2022:</h4>
          <ol>
            <li>Insurance expired during the year $900.</li>
            <li>Estimated bad debts, 5% of sales.</li>
            <li>Depreciation on equipment, 20% per year on original cost.</li>
            <li>Accrued salaries and wages on December 31, $7,000.</li>
            <li>Interest at 8% is receivable on the note for one full year.</li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Entries — Fisk Corporation (Dec. 31, 2022)',
            entries: [
              {
                date: 'Dec. 31 (1)',
                lines: [
                  { account: 'Insurance Expense', side: 'Dr', amount: 900, explain: { badge: 'Prepaid Expense', why: 'Bảo hiểm đã hết hạn ("expired") trong năm là $900 → ghi thẳng vào chi phí.', calc: '$900.', quote: 'Insurance expired during the year $900.', trap: 'Không lấy $4,800 − $900!' } },
                  { account: 'Prepaid Insurance', side: 'Cr', amount: 900, explain: { badge: 'Asset ↓', why: 'Giảm tài sản Prepaid Insurance tương ứng phần đã dùng.', calc: 'Còn lại = $4,800 − $900 = $3,900.', quote: 'Prepaid Insurance $4,800.', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (2)',
                lines: [
                  { account: 'Bad Debt Expense', side: 'Dr', amount: 19000, explain: { badge: 'Ch 8 · % of Sales Basis', why: 'Ước tính nợ khó đòi theo % DOANH THU ("5% of sales") → nhân thẳng 5% × Sales Revenue, KHÔNG trừ số dư $1,800 đang có của Allowance for Doubtful Accounts!', calc: 'Bad Debt Expense = 5% × $380,000 (Sales Revenue) = $19,000', quote: 'Estimated bad debts, 5% of sales. (Sales Revenue $380,000)', trap: 'BẪY CHƯƠNG 8: Chỉ phương pháp "% of receivables" mới trừ số dư cũ $1,800; phương pháp "% of sales" nhân thẳng $19,000!' } },
                  { account: 'Allowance for Doubtful Accounts', side: 'Cr', amount: 19000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng dự phòng phải thu khó đòi (sau điều chỉnh, số dư Allowance = $1,800 + $19,000 = $20,800).', calc: '$19,000.', quote: 'Allowance for Doubtful Accounts $1,800 Cr.', trap: 'Không ghi Cr. Accounts Receivable (đó là Direct Write-off — sai GAAP!).' } }
                ]
              },
              {
                date: 'Dec. 31 (3)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 42000, explain: { badge: 'Depreciation', why: 'Khấu hao thiết bị 20%/năm trên nguyên giá ban đầu ("original cost").', calc: '20% × $210,000 (Equipment) = $42,000', quote: 'Depreciation on equipment, 20% per year on original cost. (Equipment $210,000)', trap: 'Nhân với $210,000, không trừ $15,000 Accum Dep!' } },
                  { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 42000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế thiết bị.', calc: '$42,000.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (4)',
                lines: [
                  { account: 'Salaries and Wages Expense', side: 'Dr', amount: 7000, explain: { badge: 'Accrued Expense', why: 'Lương phát sinh tính đến 31/12 chưa thanh toán.', calc: '$7,000.', quote: 'Accrued salaries and wages on December 31, $7,000.', trap: '' } },
                  { account: 'Salaries and Wages Payable', side: 'Cr', amount: 7000, explain: { badge: 'Current Liability ↑', why: 'Ghi nhận nợ lương phải trả cuối năm.', calc: '$7,000.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Dec. 31 (5)',
                lines: [
                  { account: 'Interest Receivable', side: 'Dr', amount: 800, explain: { badge: 'Ch 8 · Accrued Revenue', why: 'Lãi phải thu trên Notes Receivable ($10,000) trong 1 năm đầy đủ nhưng chưa thu tiền → tăng Tài sản Interest Receivable.', calc: 'Interest = $10,000 × 8% × (12 / 12) = $800', quote: 'Notes Receivable $10,000; Interest at 8% is receivable on the note for one full year.', trap: 'Chú ý đây là Notes RECEIVABLE (lãi PHẢI THU → Dr. Interest Receivable / Cr. Interest Revenue), KHÔNG phải Notes Payable!' } },
                  { account: 'Interest Revenue', side: 'Cr', amount: 800, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu lãi tài chính cho năm 2022.', calc: '$800.', quote: 'receivable on the note for one full year.', trap: '' } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'o3-q2',
        title: 'Question 2 — Monthly Adjusting Entries (15 points)',
        badge: 'Ch 4 · First Month (Jan 31)',
        clo: 'CLO 1.5',
        promptHtml: `
          <p><strong>Bill</strong> opened an incorporated dental practice on <strong>January 1, 2023</strong>. During the first month of operations:</p>
          <ol>
            <li>Performed services for patients with dental plan insurance. At Jan 31, $3,500 of such services was completed but not yet billed.</li>
            <li>Utility expenses incurred but not paid to suppliers prior to Jan 31 totaled $2,600.</li>
            <li>Purchased dental equipment on Jan 1 for $180,000, paying $50,000 in cash and signing a $130,000, 8%, 2-year note payable (Interest is paid each Dec 31). Equipment depreciates $1,300 per month. Interest is accrued monthly.</li>
            <li>Purchased a 2-year malpractice insurance policy on Jan 1 for $9,000.</li>
            <li>Purchased $4,500 of dental supplies (recorded as increase to Supplies). On Jan 31 determined that $1,600 of supplies were on hand.</li>
          </ol>
          <p><em>Given Account Titles: Accumulated Depreciation—Equipment, Depreciation Expense, Service Revenue, Accounts Receivable, Insurance Expense, Interest Expense, Interest Payable, Prepaid Insurance, Supplies, Supplies Expense, Utilities Expense, Accounts Payable.</em></p>
          <h4>Instruction: Prepare the adjusting entries on January 31.</h4>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Entries — Bill’s Dental Practice (Jan. 31, 2023)',
            entries: [
              {
                date: 'Jan. 31 (1)',
                lines: [
                  { account: 'Accounts Receivable', side: 'Dr', amount: 3500, explain: { badge: 'Accrued Revenue', why: 'Dịch vụ đã làm xong nhưng chưa xuất hóa đơn ("completed but not yet billed") → tăng Accounts Receivable.', calc: '$3,500.', quote: '$3,500 of such services was completed but not yet billed.', trap: '' } },
                  { account: 'Service Revenue', side: 'Cr', amount: 3500, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu dịch vụ đã hoàn thành trong tháng 1.', calc: '$3,500.', quote: 'Performed services for patients.', trap: '' } }
                ]
              },
              {
                date: 'Jan. 31 (2)',
                lines: [
                  { account: 'Utilities Expense', side: 'Dr', amount: 2600, explain: { badge: 'Accrued Expense', why: 'Chi phí điện nước đã phát sinh trong tháng 1 nhưng chưa trả tiền.', calc: '$2,600.', quote: 'Utility expenses incurred but not paid ... $2,600.', trap: '' } },
                  { account: 'Accounts Payable', side: 'Cr', amount: 2600, explain: { badge: 'Current Liability ↑', why: 'Chú ý danh sách Account titles đề cho dùng Accounts Payable (không có Utilities Payable) → phải chọn đúng Accounts Payable!', calc: '$2,600.', quote: 'Account titles are: ... Utilities Expense, and Accounts Payable.', trap: 'Luôn kiểm tra danh sách Account titles đề bài cung cấp để viết đúng tên tài khoản ăn trọn điểm!' } }
                ]
              },
              {
                date: 'Jan. 31 (3a)',
                lines: [
                  { account: 'Depreciation Expense', side: 'Dr', amount: 1300, explain: { badge: 'Depreciation · 1 Month', why: 'Ý 3 có TỚI 2 bút toán điều chỉnh: (3a) Khấu hao thiết bị và (3b) Lãi vay tháng 1!', calc: 'Đề cho thẳng $1,300/month.', quote: 'The equipment depreciates $1,300 per month.', trap: 'Rất nhiều bạn chỉ làm 1 trong 2 ý (quên trích lãi hoặc quên khấu hao) ở câu số 3!' } },
                  { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 1300, explain: { badge: 'Contra-Asset ↑', why: 'Ghi tăng khấu hao lũy kế thiết bị nha khoa.', calc: '$1,300.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Jan. 31 (3b)',
                lines: [
                  { account: 'Interest Expense', side: 'Dr', amount: 866.67, explain: { badge: 'Accrued Interest · 1 Month', why: 'Lãi vay tháng 1 tính trên GỐC NỢ VAY (Note Payable = $130,000), KHÔNG tính trên tổng giá mua $180,000!', calc: 'Interest (1 month) = $130,000 × 8% × (1 / 12) = $866.67', quote: 'signing a $130,000, 8%, 2-year note payable ... Interest is accrued monthly.', trap: 'BẪY: Dùng $130,000 (số tiền ký Note Payable), KHÔNG dùng $180,000; và nhớ nhân 1/12 vì 8% là lãi suất năm!' } },
                  { account: 'Interest Payable', side: 'Cr', amount: 866.67, explain: { badge: 'Current Liability ↑', why: 'Lãi trả vào cuối năm (Dec 31) nên cuối tháng 1 ghi nhận nợ lãi phải trả.', calc: '$866.67.', quote: 'Interest is paid each December 31.', trap: '' } }
                ]
              },
              {
                date: 'Jan. 31 (4)',
                lines: [
                  { account: 'Insurance Expense', side: 'Dr', amount: 375, explain: { badge: 'Prepaid Expense · 1/24', why: 'Bảo hiểm 2 năm (= 24 tháng) mua ngày 1/1 → tháng 1 hết hạn đúng 1 tháng.', calc: '$9,000 ÷ 24 months = $375', quote: '2-year malpractice insurance policy on Jan 1 for $9,000.', trap: 'Đừng chia nhầm cho 12 tháng!' } },
                  { account: 'Prepaid Insurance', side: 'Cr', amount: 375, explain: { badge: 'Asset ↓', why: 'Giảm Prepaid Insurance đi 1 tháng.', calc: '$375.', quote: '', trap: '' } }
                ]
              },
              {
                date: 'Jan. 31 (5)',
                lines: [
                  { account: 'Supplies Expense', side: 'Dr', amount: 2900, explain: { badge: 'Supplies Used', why: 'Mua $4,500 vật tư, cuối tháng còn $1,600 trên tay → đã tiêu dùng $2,900.', calc: '$4,500 − $1,600 (on hand) = $2,900', quote: 'Purchased $4,500 ... $1,600 of supplies were on hand.', trap: 'Không ghi $1,600 vào chi phí!' } },
                  { account: 'Supplies', side: 'Cr', amount: 2900, explain: { badge: 'Asset ↓', why: 'Giảm tài sản Supplies về đúng số tồn cuối $1,600.', calc: '$4,500 − $2,900 = $1,600 ✓.', quote: 'recorded as increase to Supplies.', trap: '' } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'o3-q3',
        title: 'Question 3 — Merchandising Operations (20 points)',
        badge: 'Ch 5 · Perpetual + Closing',
        clo: 'CLO 1.3, 1.4',
        promptHtml: `
          <p><strong>Himalaya Store</strong> used a <strong>perpetual inventory system</strong> in May. Beginning ledger: <strong>Cash $250,000</strong> and <strong>Common Stock $900,000</strong>.</p>
          <ol>
            <li><strong>May 5:</strong> Paid $43,000 cash for operating expenses that were incurred and properly recorded in the previous period.</li>
            <li><strong>May 8:</strong> Purchased merchandise for $22,000 on account. Credit terms: 1/10, n/30.</li>
            <li><strong>May 10:</strong> Paid freight bill of $150 for merchandise purchased on May 8.</li>
            <li><strong>May 15:</strong> Paid for merchandise purchased on May 8. The company takes all discounts to which it is entitled.</li>
            <li><strong>May 20:</strong> Sold merchandises for $29,000 to Ted Ford on account. Cost = $18,000. Credit terms: 2/10, n/30.</li>
            <li><strong>May 25:</strong> Issued a credit memo to Ted Ford for $1,500 for merchandise returned from May 20 sale. Cost = $900.</li>
            <li><strong>May 27:</strong> Sold merchandises for cash $19,000. Cost = $8,000.</li>
            <li><strong>May 30:</strong> Receive from Ted Ford (sale made on May 20).</li>
            <li><strong>May 31:</strong> Purchased merchandises from Clark Inc. for $28,000, terms 1/10, n/30.</li>
            <li><strong>May 31:</strong> Purchased merchandise for cash $600.</li>
          </ol>
          <h4>Instructions: Journalize the transactions occurred in May and closing entries at the end of May.</h4>
        `,
        merchData: { begCash: 250000, begCS: 900000, periodLabel: 'May (Himalaya Store)' },
        solutionBlocks: [
          {
            type: 'journal',
            title: 'A. May Journal Entries — Himalaya Store',
            entries: [
              { date: 'May 5', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 43000, explain: { badge: 'BẪY · Prior-Period Liability', why: 'Chi phí đã phát sinh và ghi nhận ở kỳ trước → nay chi tiền trả nợ (Accounts Payable hoặc Operating Expenses Payable), KHÔNG ghi Operating Expense kỳ này.', calc: '$43,000.', quote: 'incurred and properly recorded in the previous period.', trap: 'Không ghi vào Operating Expenses và không đưa vào Closing Entries!' } },
                { account: 'Cash', side: 'Cr', amount: 43000, explain: { badge: 'Asset ↓', why: 'Chi tiền mặt trả nợ kỳ trước.', calc: '$43,000.', quote: 'Paid $43,000 cash.', trap: '' } }
              ]},
              { date: 'May 8', lines: [
                { account: 'Inventory', side: 'Dr', amount: 22000, explain: { badge: 'Buyer · Purchase', why: 'Mua hàng chịu nhập kho (Perpetual).', calc: '$22,000.', quote: 'Purchased merchandise for $22,000 on account. 1/10, n/30.', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 22000, explain: { badge: 'Liability ↑', why: 'Tăng nợ phải trả NCC.', calc: '$22,000.', quote: 'on account.', trap: '' } }
              ]},
              { date: 'May 10', lines: [
                { account: 'Inventory', side: 'Dr', amount: 150, explain: { badge: 'Buyer · Freight-In', why: 'Phí vận chuyển hàng mua cộng thẳng vào Inventory.', calc: '$150.', quote: 'Paid freight bill of $150 for merchandise purchased on May 8.', trap: 'Không tính chiết khấu trên $150!' } },
                { account: 'Cash', side: 'Cr', amount: 150, explain: { badge: 'Asset ↓', why: 'Chi tiền mặt trả cước vận chuyển.', calc: '$150.', quote: '', trap: '' } }
              ]},
              { date: 'May 15', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 22000, explain: { badge: 'Buyer · Pay w/ Discount', why: 'Trả nợ đơn hàng May 8 sau 7 ngày (≤ 10 ngày) → hưởng 1% discount.', calc: '$22,000.', quote: 'Paid for merchandise purchased on May 8.', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 220, explain: { badge: 'Purchase Discount', why: 'Giảm Inventory 1% tiền chiết khấu.', calc: '$22,000 × 1% = $220.', quote: '1/10, n/30.', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 21780, explain: { badge: 'Asset ↓', why: 'Tiền thực chi trả NCC.', calc: '$22,000 − $220 = $21,780.', quote: '', trap: '' } }
              ]},
              { date: 'May 20 (a)', lines: [
                { account: 'Accounts Receivable', side: 'Dr', amount: 29000, explain: { badge: 'Seller · Entry 1', why: 'Bán hàng chịu cho Ted Ford.', calc: '$29,000.', quote: 'Sold merchandises for $29,000 to Ted Ford on account. 2/10, n/30.', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 29000, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán hàng.', calc: '$29,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 20 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 18000, explain: { badge: 'Seller · Entry 2', why: 'Ghi nhận giá vốn hàng bán cho Ted Ford.', calc: '$18,000.', quote: 'cost was $18,000.', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 18000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho theo giá vốn.', calc: '$18,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 25 (a)', lines: [
                { account: 'Sales Returns and Allowances', side: 'Dr', amount: 1500, explain: { badge: 'Seller · Return 1', why: 'Ted Ford trả lại hàng → ghi Contra-Revenue Sales Returns & Allowances.', calc: '$1,500 (nợ Ted Ford giảm còn $27,500).', quote: 'Issued a credit memo to Ted Ford for $1,500.', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 1500, explain: { badge: 'Asset ↓', why: 'Giảm khoản phải thu của Ted Ford.', calc: '$1,500.', quote: '', trap: '' } }
              ]},
              { date: 'May 25 (b)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 900, explain: { badge: 'Seller · Return 2', why: 'Nhập lại kho hàng trả về theo giá vốn.', calc: '$900.', quote: 'cost of merchandise returned was $900.', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 900, explain: { badge: 'Expense ↓', why: 'Giảm giá vốn hàng bán.', calc: '$900.', quote: '', trap: '' } }
              ]},
              { date: 'May 27 (a)', lines: [
                { account: 'Cash', side: 'Dr', amount: 19000, explain: { badge: 'Seller · Cash Sale', why: 'Bán hàng thu tiền mặt.', calc: '$19,000.', quote: 'Sold merchandises for cash $19,000.', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 19000, explain: { badge: 'Revenue ↑', why: 'Doanh thu bán tiền mặt.', calc: '$19,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 27 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 8000, explain: { badge: 'Seller · Cost', why: 'Giá vốn hàng bán tiền mặt.', calc: '$8,000.', quote: 'cost was $8,000.', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 8000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$8,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 30', lines: [
                { account: 'Cash', side: 'Dr', amount: 26950, explain: { badge: 'Seller · Collect w/ Discount', why: 'May 30 − May 20 = đúng 10 ngày → Ted Ford được giảm 2% trên số nợ ròng sau trả hàng.', calc: 'Net AR = $29,000 − $1,500 = $27,500\nDiscount (2%) = $27,500 × 2% = $550\nCash = $27,500 − $550 = $26,950', quote: 'May 30 Receive from Ted Ford (sale made on May 20, terms 2/10, n/30).', trap: 'Trừ $1,500 trước khi nhân 2%!' } },
                { account: 'Sales Discounts', side: 'Dr', amount: 550, explain: { badge: 'Contra-Revenue ↑', why: 'Chiết khấu bán hàng 2%.', calc: '$27,500 × 2% = $550.', quote: '', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 27500, explain: { badge: 'Asset ↓', why: 'Xóa sạch công nợ của Ted Ford.', calc: '$27,500.', quote: '', trap: '' } }
              ]},
              { date: 'May 31 (Clark)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 28000, explain: { badge: 'Buyer · Purchase', why: 'Mua hàng chịu từ Clark Inc.', calc: '$28,000.', quote: 'Purchased merchandises from Clark Inc. for $28,000, terms 1/10, n/30.', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 28000, explain: { badge: 'Liability ↑', why: 'Tăng nợ phải trả Clark Inc.', calc: '$28,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 31 (Cash)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 600, explain: { badge: 'Buyer · Cash Purchase', why: 'Mua hàng bằng tiền mặt.', calc: '$600.', quote: 'Purchased merchandise for cash $600.', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 600, explain: { badge: 'Asset ↓', why: 'Chi tiền mặt.', calc: '$600.', quote: '', trap: '' } }
              ]}
            ]
          },
          {
            type: 'journal',
            title: 'B. Closing Entries at May 31',
            entries: [
              { date: 'May 31 (C1)', lines: [
                { account: 'Sales Revenue', side: 'Dr', amount: 48000, explain: { badge: 'Closing Step 1', why: 'Đóng toàn bộ doanh thu tháng 5.', calc: '$29,000 + $19,000 = $48,000.', quote: '', trap: '' } },
                { account: 'Income Summary', side: 'Cr', amount: 48000, explain: { badge: 'Closing Step 1', why: 'Kết chuyển doanh thu vào Income Summary.', calc: '$48,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 31 (C2)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 27150, explain: { badge: 'Closing Step 2', why: 'Đóng Contra-Revenues và COGS.', calc: '$1,500 + $550 + $25,100 = $27,150.', quote: '', trap: '' } },
                { account: 'Sales Returns and Allowances', side: 'Cr', amount: 1500, explain: { badge: 'Closed', why: 'Đóng Sales R&A về 0.', calc: '$1,500.', quote: '', trap: '' } },
                { account: 'Sales Discounts', side: 'Cr', amount: 550, explain: { badge: 'Closed', why: 'Đóng Sales Discounts về 0.', calc: '$550.', quote: '', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 25100, explain: { badge: 'Closed', why: 'Đóng COGS ròng về 0.', calc: '$18,000 − $900 + $8,000 = $25,100.', quote: '', trap: '' } }
              ]},
              { date: 'May 31 (C3)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 20850, explain: { badge: 'Closing Step 3', why: 'Kết chuyển Net Income tháng 5.', calc: '$48,000 − $27,150 = $20,850.', quote: '', trap: '' } },
                { account: 'Retained Earnings', side: 'Cr', amount: 20850, explain: { badge: 'Equity ↑', why: 'Tăng Retained Earnings.', calc: '$20,850.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'o3-q4',
        title: 'Question 4 — T-Accounts & Periodic Inventory (20 points)',
        badge: 'Ch 3 + Ch 6',
        clo: 'CLO 2.1',
        promptHtml: `
          <ol>
            <li>With data provided in Question 3, enter beginning balances in <strong>T-accounts</strong> and post May's transactions.</li>
            <li><strong>Matlock Corporation</strong> sells item A. First six months of 2022:
              <div class="table-wrap"><table class="acct-table">
                <thead><tr><th>Date</th><th class="num">Purchased</th><th class="num">Sold</th><th class="num">Balance</th><th class="num">Purchase Price</th></tr></thead>
                <tbody>
                  <tr><td>January 1</td><td class="num">—</td><td class="num">—</td><td class="num">400</td><td class="num">$3.50</td></tr>
                  <tr><td>January 15</td><td class="num">1,300</td><td class="num">—</td><td class="num">1,700</td><td class="num">$4.50</td></tr>
                  <tr><td>February 7</td><td class="num">—</td><td class="num">300</td><td class="num">1,400</td><td class="num">—</td></tr>
                  <tr><td>March 8</td><td class="num">—</td><td class="num">560</td><td class="num">840</td><td class="num">—</td></tr>
                  <tr><td>June 8</td><td class="num">600</td><td class="num">—</td><td class="num">1,440</td><td class="num">$5.00</td></tr>
                </tbody>
              </table></div>
              <p>Compute <strong>ending inventory</strong> on June 30 and <strong>cost of goods sold</strong> under periodic <strong>FIFO and LIFO</strong>.</p>
            </li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'taccounts_from_part',
            sourcePartId: 'o3-q3',
            title: '1. T-Accounts Posting — Himalaya Store (May)',
            includeTrialBalance: true,
            note: 'Lưu ý: Ở Accounts Payable xuất hiện dư Debit $15,000 do đề không liệt kê số dư đầu kỳ của khoản nợ $43,000 từ kỳ trước (nhưng mọi phát sinh trong tháng cân tuyệt đối!).'
          },
          {
            type: 'periodic',
            title: '2. Periodic Inventory: FIFO, LIFO (+ Bonus Average-Cost) — Matlock Corporation',
            soldUnits: 860,
            unitLabel: 'units of Item A',
            soldBreakdown: 'Feb. 7 (300 units) + Mar. 8 (560 units) = 860 units sold → Ending balance = 1,440 units (khớp cột Balance của đề!)',
            layers: [
              { date: 'Jan. 1', label: 'Beginning Inventory', units: 400, cost: 3.5 },
              { date: 'Jan. 15', label: 'Purchase', units: 1300, cost: 4.5 },
              { date: 'June 8', label: 'Purchase', units: 600, cost: 5.0 }
            ]
          }
        ]
      },
      {
        id: 'o3-q5',
        title: 'Question 5 — Plant Assets Disposal & Balance Sheet (15 points)',
        badge: 'Ch 9 · Dạng A (Pie Corp.)',
        clo: 'CLO 3.1',
        promptHtml: `
          <p>At Dec 31, 2021, <strong>Pie Corporation</strong> reported: Land $4,000,000; Buildings $36,500,000 (Less Accum Dep $11,025,000); Equipment $42,000,000 (Less Accum Dep $7,000,000). Straight-line, no salvage: Buildings = <strong>35 years</strong>, Equipment = <strong>10 years</strong>.</p>
          <ol>
            <li><strong>Apr. 1:</strong> Purchased land for $3,300,000.</li>
            <li><strong>May 1:</strong> Sold equipment costing $800,000 (purchased Jan 1, 2015) for $180,000.</li>
            <li><strong>June 1:</strong> Sold land for $1,800,000 (cost $1,200,000).</li>
            <li><strong>July 1:</strong> Purchased equipment for $2,600,000.</li>
            <li><strong>Dec. 31:</strong> Retired equipment costing $1,400,000 (purchased Jan 1, 2013). No salvage value received.</li>
            <li><strong>Dec. 31:</strong> Make adjusting entry for depreciation of building.</li>
          </ol>
          <h4>Instructions: (1) Journalize transactions (update depreciation on disposal/retirement). (2) Prepare Plant Assets section of Balance Sheet at Dec. 31, 2022.</h4>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: '1. Journal Entries — Pie Corporation (2022)',
            entries: [
              { date: 'Apr. 1', lines: [
                { account: 'Land', side: 'Dr', amount: 3300000, explain: { badge: 'Acquisition', why: 'Mua thêm đất bằng tiền mặt.', calc: '$3,300,000.', quote: 'Purchased land for $3,300,000.', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 3300000, explain: { badge: 'Cash Outflow', why: 'Chi tiền mặt.', calc: '$3,300,000.', quote: '', trap: '' } }
              ]},
              { date: 'May 1 (Update)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 26666.67, explain: { badge: 'Update Dep · 4 mos', why: 'Cập nhật 4 tháng khấu hao năm 2022 trước khi bán.', calc: '$800,000 ÷ 10 × 4/12 = $26,666.67.', quote: 'May 1 Sold equipment ... Update depreciation.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 26666.67, explain: { badge: 'Contra-Asset ↑', why: 'Tổng Accum Dep tại ngày bán = 7 năm ($560,000) + $26,666.67 = $586,666.67.', calc: '$586,666.67.', quote: 'purchased Jan 1, 2015.', trap: '' } }
              ]},
              { date: 'May 1 (Sale)', lines: [
                { account: 'Cash', side: 'Dr', amount: 180000, explain: { badge: 'Proceeds', why: 'Tiền bán thiết bị.', calc: '$180,000.', quote: 'sold for $180,000.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 586666.67, explain: { badge: 'Eliminate Accum Dep', why: 'Xóa toàn bộ khấu hao lũy kế thiết bị đã bán.', calc: '$586,666.67.', quote: '', trap: '' } },
                { account: 'Loss on Disposal of Plant Assets', side: 'Dr', amount: 33333.33, explain: { badge: 'Loss on Sale', why: 'Proceeds ($180,000) < Book Value ($213,333.33) → Lỗ $33,333.33.', calc: 'BV = $800,000 − $586,666.67 = $213,333.33\nLoss = $180,000 − $213,333.33 = −$33,333.33', quote: '', trap: '' } },
                { account: 'Equipment', side: 'Cr', amount: 800000, explain: { badge: 'Eliminate Cost', why: 'Xóa nguyên giá thiết bị.', calc: '$800,000.', quote: '', trap: '' } }
              ]},
              { date: 'June 1', lines: [
                { account: 'Cash', side: 'Dr', amount: 1800000, explain: { badge: 'Sale of Land', why: 'Thu tiền bán đất.', calc: '$1,800,000.', quote: 'Sold land for $1,800,000.', trap: '' } },
                { account: 'Land', side: 'Cr', amount: 1200000, explain: { badge: 'Eliminate Cost', why: 'Xóa giá gốc đất.', calc: '$1,200,000.', quote: 'The land cost $1,200,000.', trap: '' } },
                { account: 'Gain on Disposal of Plant Assets', side: 'Cr', amount: 600000, explain: { badge: 'Gain on Sale', why: 'Giá bán > Giá gốc → Lãi $600,000.', calc: '$1,800,000 − $1,200,000 = $600,000.', quote: '', trap: '' } }
              ]},
              { date: 'July 1', lines: [
                { account: 'Equipment', side: 'Dr', amount: 2600000, explain: { badge: 'Acquisition', why: 'Mua thiết bị mới.', calc: '$2,600,000.', quote: 'Purchased equipment for $2,600,000.', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 2600000, explain: { badge: 'Cash Outflow', why: 'Chi tiền mặt.', calc: '$2,600,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (5a)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 140000, explain: { badge: 'Year 10 Dep', why: 'Trích khấu hao năm thứ 10 (năm 2022) trước khi thanh lý.', calc: '$1,400,000 ÷ 10 = $140,000.', quote: 'purchased on 1st Jan, 2013.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 140000, explain: { badge: 'Contra-Asset ↑', why: 'Đủ 100% nguyên giá ($1,260,000 + $140,000 = $1,400,000).', calc: '$140,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (5b)', lines: [
                { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 1400000, explain: { badge: 'Retire Fully Depreciated', why: 'Xóa sạch Accum Dep, không có Gain/Loss vì BV = $0.', calc: '$1,400,000.', quote: 'Retired equipment ... No salvage value.', trap: '' } },
                { account: 'Equipment', side: 'Cr', amount: 1400000, explain: { badge: 'Eliminate Cost', why: 'Xóa nguyên giá thiết bị.', calc: '$1,400,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (6)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 1042857.14, explain: { badge: 'Building Dep (35 yrs)', why: 'Khấu hao tòa nhà năm 2022 (chú ý tuổi thọ đề này là 35 năm, khác Tokyo 30 năm!).', calc: '$36,500,000 ÷ 35 years = $1,042,857.14.', quote: 'buildings are estimated to have a 35-year useful life.', trap: 'Đọc kỹ tuổi thọ từng đề (35 năm chứ không phải 30 năm như Tokyo)!' } },
                { account: 'Accumulated Depreciation—Buildings', side: 'Cr', amount: 1042857.14, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế tòa nhà.', calc: '$1,042,857.14.', quote: '', trap: '' } }
              ]}
            ]
          },
          {
            type: 'balance_sheet',
            title: '2. Plant Assets Section — Pie Corporation (Dec. 31, 2022)',
            rows: [
              { label: 'Land', col2: 6100000, style: 'normal', explain: { badge: 'Land Ending', why: 'Nguyên giá đất cuối năm 2022.', calc: '$4,000,000 + $3,300,000 − $1,200,000 = $6,100,000.', quote: '', trap: '' } },
              { label: 'Buildings', col1: 36500000, style: 'normal', explain: { badge: 'Buildings Cost', why: 'Không thay đổi trong năm 2022.', calc: '$36,500,000.', quote: '', trap: '' } },
              { label: 'Less: Accumulated depreciation—buildings', col1: 12067857.14, col2: 24432142.86, style: 'less', explain: { badge: 'Net Buildings', why: 'Trừ Accum Dep cuối năm khỏi nguyên giá.', calc: 'End Accum Dep = $11,025,000 + $1,042,857.14 = $12,067,857.14\nNet Buildings = $36,500,000 − $12,067,857.14 = $24,432,142.86', quote: '', trap: '' } },
              { label: 'Equipment', col1: 42400000, style: 'normal', explain: { badge: 'Equipment Cost', why: 'Cập nhật mua mới & xóa sổ thiết bị đã bán/thanh lý.', calc: '$42,000,000 − $800,000 + $2,600,000 − $1,400,000 = $42,400,000.', quote: '', trap: '' } },
              { label: 'Less: Accumulated depreciation—equipment', col1: 5180000, col2: 37220000, style: 'less', explain: { badge: 'Net Equipment (theo ý 1–6)', why: 'Theo đúng các giao dịch 1–6 đề bài yêu cầu.', calc: '$7,000,000 + $26,666.67 − $586,666.67 + $140,000 − $1,400,000 = $5,180,000\nNet Equipment = $42,400,000 − $5,180,000 = $37,220,000', quote: '', trap: 'Nếu trích thêm khấu hao cuối năm cho Equipment còn lại ($3,980,000 cũ + $130,000 mới = $4,110,000), Accum Dep = $9,290,000 và Net Equipment = $33,110,000.' } },
              { label: 'Total Plant Assets', col2: 67752142.86, style: 'total', explain: { badge: 'Total Plant Assets', why: 'Land + Net Buildings + Net Equipment.', calc: '$6,100,000 + $24,432,142.86 + $37,220,000 = $67,752,142.86\n(Nếu tính thêm $4,110,000 khấu hao Equipment còn lại: Total = $63,642,142.86)', quote: '', trap: '' } }
            ]
          }
        ]
      },
      {
        id: 'o3-q6',
        title: 'Question 6 — 3-Method Depreciation Table (15 points)',
        badge: 'Ch 9 · Dạng B (Chivase Var.)',
        clo: 'CLO 3.2',
        promptHtml: `
          <p><strong>Chivase Company</strong> (year-end Dec. 31, 2021) — biến thể đổi số từ Mock Exam:</p>
          <ol>
            <li><strong>Delivery truck:</strong> Purchased July 1, 2020 for <strong>$50,000</strong>; $4,000 salvage after <strong>90,000 miles</strong>. Driven 12,000 miles in 2021. (Units-of-activity; Accum Dep 1/1/2021 given = $4,000).</li>
            <li><strong>Building:</strong> Purchased Jan 1, 2010 for <strong>$7,600,000</strong>; $80,000 salvage, 40-year life. (Straight-line).</li>
            <li><strong>Store equipment:</strong> Purchased Jan 1, 2020 for <strong>$80,000</strong>; $5,000 salvage, 5-year life. (Double-declining-balance).</li>
          </ol>
          <h4>Instructions: (1) Complete the depreciation table with computations. (2) Journalize the depreciation transactions.</h4>
        `,
        solutionBlocks: [
          {
            type: 'depreciation_table',
            title: '1. Depreciation Table — Chivase Company (Dec. 31, 2021)',
            headers: ['Assets', 'Accumulated Depreciation (1/1/2021)', 'Depreciation Expense (for 2021)', 'Book Value (at 12/31/2021)'],
            rows: [
              {
                asset: 'Delivery truck (Units-of-activity)',
                cells: [
                  { value: 4000, explain: { badge: 'Given', why: 'Cho sẵn trong bảng đề bài.', calc: '$4,000.', quote: 'Given $4,000.', trap: '' } },
                  { value: 6133.33, explain: { badge: 'Units-of-Activity · Số lẻ!', why: 'Giữ nguyên phân số khi nhân để tránh sai số làm tròn.', calc: 'Depreciable Cost = $50,000 − $4,000 = $46,000\nRate = $46,000 ÷ 90,000 = $0.51111... / mile\n2021 Dep = 12,000 × ($46,000 / 90,000) = $6,133.33', quote: '$50,000; $4,000 salvage; 90,000 miles; 12,000 miles.', trap: 'Nếu bạn làm tròn đơn giá sớm thành $0.51 thì $0.51 × 12,000 = $6,120 (lệch $13.33!). Hãy giữ nguyên phân số trên máy tính!' } },
                  { value: 39866.67, explain: { badge: 'Ending Book Value', why: 'Cost − (Accum Dep 1/1/21 + 2021 Dep).', calc: '$50,000 − ($4,000 + $6,133.33) = $39,866.67', quote: '', trap: '' } }
                ]
              },
              {
                asset: 'Building (Straight-line)',
                cells: [
                  { value: 2068000, explain: { badge: 'SL · 11 Years', why: '11 năm từ 1/1/2010 đến 1/1/2021.', calc: 'Annual Dep = ($7,600,000 − $80,000) ÷ 40 = $188,000\n11 years × $188,000 = $2,068,000', quote: 'Jan 1, 2010; $7,600,000; $80,000 salvage; 40 years.', trap: '' } },
                  { value: 188000, explain: { badge: 'SL · 2021 Dep', why: 'Khấu hao đường thẳng 1 năm.', calc: '$7,520,000 ÷ 40 = $188,000.', quote: '', trap: '' } },
                  { value: 5344000, explain: { badge: 'Ending Book Value', why: 'Cost − 12 năm khấu hao.', calc: '$7,600,000 − ($2,068,000 + $188,000) = $5,344,000.', quote: '', trap: '' } }
                ]
              },
              {
                asset: 'Store equipment (Double-declining-balance)',
                cells: [
                  { value: 32000, explain: { badge: 'DDB · Year 1 (2020)', why: 'DDB Rate = 40%. Năm 1 nhân thẳng với nguyên giá $80,000 (bỏ qua salvage $5,000).', calc: '$80,000 × 40% = $32,000.', quote: '$80,000; 5 years; DDB.', trap: 'Không trừ $5,000!' } },
                  { value: 19200, explain: { badge: 'DDB · Year 2 (2021)', why: 'Lấy Book Value đầu năm 2021 nhân 40%.', calc: '($80,000 − $32,000) × 40% = $48,000 × 40% = $19,200.', quote: '', trap: '' } },
                  { value: 28800, explain: { badge: 'Ending Book Value', why: 'Cost − Tổng Accum Dep 2 năm.', calc: '$80,000 − ($32,000 + $19,200) = $28,800.', quote: '', trap: '' } }
                ]
              }
            ]
          },
          {
            type: 'journal',
            title: '2. Journal Entries for 2021 Depreciation (Dec. 31, 2021)',
            entries: [
              { date: 'Dec. 31 (1)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 6133.33, explain: { badge: 'Delivery Truck', why: 'Lấy từ Cột 2 của bảng.', calc: '$6,133.33.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Delivery Truck', side: 'Cr', amount: 6133.33, explain: { badge: 'Contra-Asset ↑', why: 'Khấu hao lũy kế tăng.', calc: '$6,133.33.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (2)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 188000, explain: { badge: 'Building', why: 'Lấy từ Cột 2 của bảng.', calc: '$188,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Building', side: 'Cr', amount: 188000, explain: { badge: 'Contra-Asset ↑', why: 'Khấu hao lũy kế tăng.', calc: '$188,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (3)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 19200, explain: { badge: 'Store Equipment', why: 'Lấy từ Cột 2 của bảng.', calc: '$19,200.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Store Equipment', side: 'Cr', amount: 19200, explain: { badge: 'Contra-Asset ↑', why: 'Khấu hao lũy kế tăng.', calc: '$19,200.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      }
    ]
  }
];
