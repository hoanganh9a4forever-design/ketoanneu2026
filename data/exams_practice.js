window.PRACTICE_EXAMS = [
  /* =========================================================================
     PRACTICE EXAM 1: FULL FINAL — DẠNG A (Disposal + Balance Sheet)
     Vanguard Co. · Aurora Home · Pacific Corp. · Orion Corp.
     ========================================================================= */
  {
    id: 'prac-1',
    shortTitle: 'Đề Luyện 1 (Dạng A)',
    tag: 'Giống Make-up · Số đẹp',
    title: 'Practice Final Exam #1 — Full 4 Parts (Form Dạng A: Disposal & Balance Sheet)',
    meta: 'Vanguard Co. · Aurora Home · Pacific Corp. · Orion Corp. · 90 Minutes · 100 Points',
    summary: 'Mô phỏng sát đề Make-up (Dạng A): Adjusting Entries (Annual) → Perpetual Merchandising (Aurora Home, có cả Freight-in, Returns, Discounts & Closing) → T-Accounts & Balanced Trial Balance + Periodic FIFO/LIFO → Plant Assets Disposal/Retirement + Balance Sheet (Orion Corp).',
    parts: [
      {
        id: 'p1-p1',
        title: 'Part I — Adjusting Entries (20 points)',
        badge: 'Ch 4 · Annual Report',
        promptHtml: `
          <p><strong>Vanguard Company</strong> prepares financial reports <strong>annually</strong>. Selected accounts from its unadjusted trial balance on <strong>Dec. 31, 2024</strong>: Equipment $720,000; Accumulated Depreciation—Equipment $144,000; Prepaid Insurance $24,000; Prepaid Rent $90,000; Unearned Service Revenue $36,000; Supplies $8,500; Notes Payable $120,000 (6%, issued Oct. 1, 2024).</p>
          <h4>Instruction: Prepare the adjusting entries on December 31, 2024:</h4>
          <ol>
            <li>Equipment has an estimated useful life of 8 years with no salvage value (straight-line method).</li>
            <li>The 6% note payable was signed on October 1, 2024; interest is payable at maturity next year.</li>
            <li>An analysis of insurance policies shows $6,400 of insurance expired during 2024.</li>
            <li>Prepaid Rent of $90,000 covers 6 months starting November 1, 2024 through April 30, 2025.</li>
            <li>A physical count on Dec. 31 shows $2,100 of supplies still on hand.</li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Entries — Vanguard Company (Dec. 31, 2024)',
            entries: [
              { date: 'Dec. 31 (1)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 90000, explain: { badge: 'Straight-Line · Annual', why: 'Khấu hao đường thẳng 1 năm trên nguyên giá $720,000.', calc: '$720,000 ÷ 8 years = $90,000', quote: 'Equipment $720,000; 8 years; no salvage value.', trap: 'Không trừ $144,000 Accum Dep trước khi chia!' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 90000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế thiết bị.', calc: '$90,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (2)', lines: [
                { account: 'Interest Expense', side: 'Dr', amount: 1800, explain: { badge: 'Accrued Interest · 3 mos', why: 'Vay từ Oct 1 đến Dec 31 = đúng 3 tháng (Oct, Nov, Dec) → trích chi phí lãi vay 3 tháng.', calc: '$120,000 × 6% × (3 / 12) = $1,800', quote: 'Notes Payable $120,000 (6%, issued Oct. 1, 2024).', trap: 'Đừng quên nhân 3/12 vì 6% là lãi suất năm!' } },
                { account: 'Interest Payable', side: 'Cr', amount: 1800, explain: { badge: 'Current Liability ↑', why: 'Lãi trả năm sau nên cuối 2024 ghi nhận nợ lãi phải trả.', calc: '$1,800.', quote: 'payable at maturity next year.', trap: '' } }
              ]},
              { date: 'Dec. 31 (3)', lines: [
                { account: 'Insurance Expense', side: 'Dr', amount: 6400, explain: { badge: 'Prepaid Expired', why: 'Đề ghi thẳng "expired" = phần đã hết hạn dùng trong năm → ghi thẳng $6,400.', calc: '$6,400.', quote: '$6,400 of insurance expired during 2024.', trap: 'Không lấy $24,000 − $6,400!' } },
                { account: 'Prepaid Insurance', side: 'Cr', amount: 6400, explain: { badge: 'Asset ↓', why: 'Giảm Prepaid Insurance còn $17,600.', calc: '$6,400.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (4)', lines: [
                { account: 'Rent Expense', side: 'Dr', amount: 30000, explain: { badge: 'Prepaid Rent · 2 mos', why: 'Thuê 6 tháng bắt đầu từ Nov 1, 2024 → trong năm 2024 đã dùng 2 tháng (Nov & Dec).', calc: '$90,000 × (2 / 6) = $30,000', quote: 'Prepaid Rent $90,000 covers 6 months starting Nov. 1, 2024.', trap: 'Đếm kỹ: Nov 1 → Dec 31 là 2 tháng (Nov + Dec), KHÔNG phải 1 tháng!' } },
                { account: 'Prepaid Rent', side: 'Cr', amount: 30000, explain: { badge: 'Asset ↓', why: 'Giảm Prepaid Rent đi 2 tháng đã dùng (còn $60,000 cho 4 tháng năm 2025).', calc: '$30,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (5)', lines: [
                { account: 'Supplies Expense', side: 'Dr', amount: 6400, explain: { badge: 'Supplies Used', why: 'Số $2,100 là tồn cuối kỳ ("still on hand") → phải lấy số dư đầu $8,500 trừ tồn cuối $2,100 để ra phần đã tiêu dùng.', calc: '$8,500 − $2,100 = $6,400', quote: 'Supplies $8,500; physical count shows $2,100 still on hand.', trap: 'Không ghi $2,100 vào chi phí!' } },
                { account: 'Supplies', side: 'Cr', amount: 6400, explain: { badge: 'Asset ↓', why: 'Giảm Supplies về đúng $2,100.', calc: '$6,400.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'p1-p2',
        title: 'Part II — Merchandising Operations (20 points)',
        badge: 'Ch 5 · Perpetual + Closing',
        promptHtml: `
          <p><strong>Aurora Home</strong> uses a <strong>perpetual inventory system</strong>. At the beginning of October, Aurora's ledger showed <strong>Cash $200,000</strong> and <strong>Common Stock $200,000</strong>.</p>
          <ol>
            <li><strong>Oct. 2:</strong> Purchased merchandise on account from Delta Supply for $30,000, terms 2/10, n/30.</li>
            <li><strong>Oct. 4:</strong> Paid freight bill of $500 for merchandise purchased on Oct. 2 (FOB shipping point).</li>
            <li><strong>Oct. 6:</strong> Returned defective merchandise to Delta Supply and received credit of $2,000.</li>
            <li><strong>Oct. 10:</strong> Paid Delta Supply in full, less discount.</li>
            <li><strong>Oct. 14:</strong> Sold merchandise on account to Clara Co. for $18,000, terms 2/10, n/30. Cost = $11,000.</li>
            <li><strong>Oct. 17:</strong> Issued a credit memo to Clara Co. for $1,000 for returned goods. Cost = $600.</li>
            <li><strong>Oct. 22:</strong> Received payment in full from Clara Co., less discount.</li>
            <li><strong>Oct. 25:</strong> Sold merchandise for cash $12,500. Cost = $7,500.</li>
            <li><strong>Oct. 29:</strong> Purchased merchandise on account from Nova Inc. for $15,000, terms 1/10, n/30.</li>
          </ol>
          <h4>Instructions: Journalize the October transactions and closing entries at Oct. 31.</h4>
        `,
        merchData: { begCash: 200000, begCS: 200000, periodLabel: 'October (Aurora Home)' },
        solutionBlocks: [
          {
            type: 'journal',
            title: 'A. October Journal Entries — Aurora Home',
            entries: [
              { date: 'Oct. 2', lines: [
                { account: 'Inventory', side: 'Dr', amount: 30000, explain: { badge: 'Buyer · Purchase', why: 'Mua hàng nhập kho (Perpetual).', calc: '$30,000.', quote: 'Purchased merchandise on account $30,000, 2/10, n/30.', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 30000, explain: { badge: 'Liability ↑', why: 'Tăng nợ phải trả Delta Supply.', calc: '$30,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 4', lines: [
                { account: 'Inventory', side: 'Dr', amount: 500, explain: { badge: 'Buyer · Freight-In', why: 'FOB shipping point → người mua chịu phí vận chuyển → cộng thẳng vào Inventory.', calc: '$500.', quote: 'Paid freight bill of $500 (FOB shipping point).', trap: 'Không tính chiết khấu 2% trên $500 này!' } },
                { account: 'Cash', side: 'Cr', amount: 500, explain: { badge: 'Asset ↓', why: 'Chi tiền mặt trả cước.', calc: '$500.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 6', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 2000, explain: { badge: 'Buyer · Purchase Return', why: 'Trả hàng cho Delta Supply → giảm nợ còn $28,000.', calc: '$30,000 − $2,000 = $28,000 nợ còn lại.', quote: 'Returned defective merchandise ... received credit of $2,000.', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 2000, explain: { badge: 'Asset ↓', why: 'Giảm Inventory tương ứng hàng trả lại.', calc: '$2,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 10', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 28000, explain: { badge: 'Buyer · Pay w/ Discount', why: 'Trả nợ sau 8 ngày (≤ 10 ngày) → hưởng chiết khấu 2% trên nợ ròng $28,000.', calc: 'Nợ ròng = $30,000 − $2,000 = $28,000.', quote: 'Paid Delta Supply in full, less discount.', trap: 'Nhớ trừ $2,000 trước khi nhân 2%!' } },
                { account: 'Inventory', side: 'Cr', amount: 560, explain: { badge: 'Purchase Discount', why: 'Chiết khấu mua hàng 2% ghi giảm Inventory.', calc: '$28,000 × 2% = $560.', quote: 'terms 2/10, n/30.', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 27440, explain: { badge: 'Asset ↓', why: 'Tiền thực chi trả Delta Supply.', calc: '$28,000 − $560 = $27,440.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 14 (a)', lines: [
                { account: 'Accounts Receivable', side: 'Dr', amount: 18000, explain: { badge: 'Seller · Entry 1', why: 'Bán hàng chịu cho Clara Co.', calc: '$18,000.', quote: 'Sold merchandise on account to Clara Co. for $18,000.', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 18000, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu bán hàng.', calc: '$18,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 14 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 11000, explain: { badge: 'Seller · Entry 2', why: 'Ghi nhận giá vốn hàng bán.', calc: '$11,000.', quote: 'Cost = $11,000.', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 11000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$11,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 17 (a)', lines: [
                { account: 'Sales Returns and Allowances', side: 'Dr', amount: 1000, explain: { badge: 'Seller · Return 1', why: 'Clara Co. trả lại hàng → ghi Contra-Revenue.', calc: '$1,000 (nợ Clara còn $17,000).', quote: 'Issued a credit memo to Clara Co. for $1,000.', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 1000, explain: { badge: 'Asset ↓', why: 'Giảm phải thu của Clara Co.', calc: '$1,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 17 (b)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 600, explain: { badge: 'Seller · Return 2', why: 'Nhập kho lại hàng trả về theo giá vốn.', calc: '$600.', quote: 'Cost = $600.', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 600, explain: { badge: 'Expense ↓', why: 'Giảm giá vốn hàng bán.', calc: '$600.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 22', lines: [
                { account: 'Cash', side: 'Dr', amount: 16660, explain: { badge: 'Seller · Collect w/ Discount', why: 'Oct 22 − Oct 14 = 8 ngày ≤ 10 ngày → Clara hưởng 2% trên nợ ròng $17,000.', calc: 'Net AR = $18,000 − $1,000 = $17,000\nDiscount = $17,000 × 2% = $340\nCash = $17,000 − $340 = $16,660', quote: 'Received payment in full from Clara Co., less discount.', trap: '' } },
                { account: 'Sales Discounts', side: 'Dr', amount: 340, explain: { badge: 'Contra-Revenue ↑', why: 'Chiết khấu bán hàng 2%.', calc: '$340.', quote: '', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 17000, explain: { badge: 'Asset ↓', why: 'Xóa sạch nợ của Clara Co.', calc: '$17,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 25 (a)', lines: [
                { account: 'Cash', side: 'Dr', amount: 12500, explain: { badge: 'Seller · Cash Sale', why: 'Bán hàng thu tiền mặt.', calc: '$12,500.', quote: 'Sold merchandise for cash $12,500.', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 12500, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu.', calc: '$12,500.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 25 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 7500, explain: { badge: 'Seller · Cost', why: 'Ghi nhận giá vốn.', calc: '$7,500.', quote: 'Cost = $7,500.', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 7500, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$7,500.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 29', lines: [
                { account: 'Inventory', side: 'Dr', amount: 15000, explain: { badge: 'Buyer · Purchase', why: 'Mua hàng chịu cuối tháng từ Nova Inc.', calc: '$15,000.', quote: 'Purchased merchandise on account from Nova Inc. for $15,000.', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 15000, explain: { badge: 'Liability ↑', why: 'Tăng nợ phải trả Nova Inc.', calc: '$15,000.', quote: '', trap: '' } }
              ]}
            ]
          },
          {
            type: 'journal',
            title: 'B. Closing Entries at Oct. 31',
            entries: [
              { date: 'Oct. 31 (C1)', lines: [
                { account: 'Sales Revenue', side: 'Dr', amount: 30500, explain: { badge: 'Closing Step 1', why: 'Đóng toàn bộ Sales Revenue tháng 10.', calc: '$18,000 + $12,500 = $30,500.', quote: '', trap: '' } },
                { account: 'Income Summary', side: 'Cr', amount: 30500, explain: { badge: 'Closing Step 1', why: 'Kết chuyển doanh thu vào Income Summary.', calc: '$30,500.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 31 (C2)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 19240, explain: { badge: 'Closing Step 2', why: 'Đóng Contra-Revenues và COGS.', calc: '$1,000 + $340 + $17,900 = $19,240.', quote: '', trap: '' } },
                { account: 'Sales Returns and Allowances', side: 'Cr', amount: 1000, explain: { badge: 'Closed', why: 'Đóng Sales R&A.', calc: '$1,000.', quote: '', trap: '' } },
                { account: 'Sales Discounts', side: 'Cr', amount: 340, explain: { badge: 'Closed', why: 'Đóng Sales Discounts.', calc: '$340.', quote: '', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 17900, explain: { badge: 'Closed', why: 'Đóng COGS ròng.', calc: '$11,000 − $600 + $7,500 = $17,900.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 31 (C3)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 11260, explain: { badge: 'Closing Step 3 · Net Income', why: 'Kết chuyển Net Income sang Retained Earnings.', calc: '$30,500 − $19,240 = $11,260.', quote: '', trap: '' } },
                { account: 'Retained Earnings', side: 'Cr', amount: 11260, explain: { badge: 'Equity ↑', why: 'Tăng Retained Earnings.', calc: '$11,260.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'p1-p3',
        title: 'Part III — T-Accounts, Trial Balance & Periodic Inventory (30 points)',
        badge: 'Ch 3 + Ch 6',
        promptHtml: `
          <ol>
            <li>Using Part II data (Aurora Home), post beginning balances and October transactions to <strong>T-accounts</strong> and prepare a <strong>Trial Balance</strong> at Oct. 31.</li>
            <li><strong>Pacific Corporation</strong> uses the <strong>periodic inventory system</strong>. During October, <strong>1,650 units were sold</strong>:
              <div class="table-wrap"><table class="acct-table">
                <thead><tr><th>Date</th><th>Transaction</th><th class="num">Units</th><th class="num">Unit Cost</th></tr></thead>
                <tbody>
                  <tr><td>Oct. 1</td><td>Beginning Inventory</td><td class="num">500</td><td class="num">$10.00</td></tr>
                  <tr><td>Oct. 8</td><td>Purchase #1</td><td class="num">800</td><td class="num">$11.00</td></tr>
                  <tr><td>Oct. 16</td><td>Purchase #2</td><td class="num">600</td><td class="num">$12.00</td></tr>
                  <tr><td>Oct. 24</td><td>Purchase #3</td><td class="num">400</td><td class="num">$12.50</td></tr>
                </tbody>
              </table></div>
              <p>Compute Ending Inventory and COGS under <strong>FIFO and LIFO</strong>, and prove COGS.</p>
            </li>
          </ol>
        `,
        solutionBlocks: [
          { type: 'taccounts_from_part', sourcePartId: 'p1-p2', title: '1. T-Accounts & Balanced Trial Balance (Aurora Home — Oct. 31)', includeTrialBalance: true },
          {
            type: 'periodic',
            title: '2. Periodic Inventory: FIFO, LIFO (+ Bonus Average-Cost) — Pacific Corporation',
            soldUnits: 1650,
            unitLabel: 'units',
            layers: [
              { date: 'Oct. 1', label: 'Beginning Inventory', units: 500, cost: 10.0 },
              { date: 'Oct. 8', label: 'Purchase #1', units: 800, cost: 11.0 },
              { date: 'Oct. 16', label: 'Purchase #2', units: 600, cost: 12.0 },
              { date: 'Oct. 24', label: 'Purchase #3', units: 400, cost: 12.5 }
            ]
          }
        ]
      },
      {
        id: 'p1-p4',
        title: 'Part IV — Plant Assets Disposal & Balance Sheet (30 points)',
        badge: 'Ch 9 + Ch 2 · Dạng A',
        promptHtml: `
          <p>At Dec. 31, 2023, <strong>Orion Corporation</strong> reported: Land <strong>$5,000,000</strong>; Buildings <strong>$24,000,000</strong> (Less Accum Dep <strong>$6,400,000</strong>); Equipment <strong>$30,000,000</strong> (Less Accum Dep <strong>$9,000,000</strong>). Straight-line, no salvage: Buildings = <strong>30 years</strong>, Equipment = <strong>10 years</strong>.</p>
          <p>Selected cash transactions in 2024:</p>
          <ol>
            <li><strong>Mar. 1:</strong> Purchased land for $2,200,000.</li>
            <li><strong>July 1:</strong> Sold equipment costing $600,000 (purchased Jan. 1, 2018) for $240,000.</li>
            <li><strong>Aug. 1:</strong> Sold land costing $1,500,000 for $1,350,000.</li>
            <li><strong>Oct. 1:</strong> Purchased new equipment for $1,600,000.</li>
            <li><strong>Dec. 31:</strong> Retired equipment costing $1,000,000 (purchased Jan. 1, 2015). No salvage received.</li>
            <li><strong>Dec. 31:</strong> Make adjusting entry for depreciation of buildings.</li>
          </ol>
          <h4>Instructions: (1) Journalize transactions (update depreciation on disposal/retirement). (2) Prepare Plant Assets section of Balance Sheet at Dec. 31, 2024.</h4>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: '1. Journal Entries — Orion Corporation (2024)',
            entries: [
              { date: 'Mar. 1', lines: [
                { account: 'Land', side: 'Dr', amount: 2200000, explain: { badge: 'Acquisition', why: 'Mua thêm đất bằng tiền mặt.', calc: '$2,200,000.', quote: '', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 2200000, explain: { badge: 'Cash Outflow', why: 'Chi tiền mặt.', calc: '$2,200,000.', quote: '', trap: '' } }
              ]},
              { date: 'July 1 (Update)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 30000, explain: { badge: 'Update Dep · 6 mos', why: 'Cập nhật 6 tháng khấu hao năm 2024 (Jan–June) trước khi bán.', calc: 'Annual = $600,000 ÷ 10 = $60,000/yr\n6 months = $60,000 × 6/12 = $30,000', quote: 'July 1 Sold equipment costing $600,000 (purchased Jan 1, 2018).', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 30000, explain: { badge: 'Contra-Asset ↑', why: 'Tổng Accum Dep = 6 năm (2018–2023 = $360,000) + $30,000 = $390,000.', calc: '$390,000.', quote: '', trap: '' } }
              ]},
              { date: 'July 1 (Sale)', lines: [
                { account: 'Cash', side: 'Dr', amount: 240000, explain: { badge: 'Proceeds', why: 'Thu tiền bán thiết bị.', calc: '$240,000.', quote: 'sold for $240,000.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 390000, explain: { badge: 'Eliminate Accum Dep', why: 'Xóa tổng khấu hao lũy kế thiết bị đã bán.', calc: '$360,000 + $30,000 = $390,000.', quote: '', trap: '' } },
                { account: 'Equipment', side: 'Cr', amount: 600000, explain: { badge: 'Eliminate Cost', why: 'Xóa nguyên giá thiết bị.', calc: '$600,000.', quote: '', trap: '' } },
                { account: 'Gain on Disposal of Plant Assets', side: 'Cr', amount: 30000, explain: { badge: 'Gain on Sale!', why: 'Proceeds ($240,000) > Book Value ($210,000) → LÃI $30,000 (ghi bên Credit)!', calc: 'BV = $600,000 − $390,000 = $210,000\nGain = $240,000 − $210,000 = +$30,000', quote: '', trap: 'Gain ghi bên Credit, Loss ghi bên Debit!' } }
              ]},
              { date: 'Aug. 1', lines: [
                { account: 'Cash', side: 'Dr', amount: 1350000, explain: { badge: 'Sale of Land (Loss!)', why: 'Tiền thu từ bán đất.', calc: '$1,350,000.', quote: 'Sold land costing $1,500,000 for $1,350,000.', trap: '' } },
                { account: 'Loss on Disposal of Plant Assets', side: 'Dr', amount: 150000, explain: { badge: 'Loss on Sale', why: 'Bán đất thấp hơn giá gốc → Lỗ $150,000 (ghi Debit).', calc: '$1,350,000 − $1,500,000 = −$150,000.', quote: '', trap: '' } },
                { account: 'Land', side: 'Cr', amount: 1500000, explain: { badge: 'Eliminate Cost', why: 'Xóa giá gốc mảnh đất.', calc: '$1,500,000.', quote: '', trap: '' } }
              ]},
              { date: 'Oct. 1', lines: [
                { account: 'Equipment', side: 'Dr', amount: 1600000, explain: { badge: 'Acquisition', why: 'Mua thiết bị mới.', calc: '$1,600,000.', quote: '', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 1600000, explain: { badge: 'Cash Outflow', why: 'Chi tiền mặt.', calc: '$1,600,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (5a)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 100000, explain: { badge: 'Year 10 Dep', why: 'Mua Jan 1, 2015 → đến cuối 2023 là 9 năm ($900,000). Năm 2024 là năm thứ 10 cuối cùng.', calc: '$1,000,000 ÷ 10 = $100,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 100000, explain: { badge: 'Contra-Asset ↑', why: 'Đủ 100% nguyên giá ($1,000,000).', calc: '$100,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (5b)', lines: [
                { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 1000000, explain: { badge: 'Full Retirement', why: 'Xóa sạch khấu hao lũy kế; BV = $0 nên không có Gain/Loss.', calc: '$1,000,000.', quote: '', trap: '' } },
                { account: 'Equipment', side: 'Cr', amount: 1000000, explain: { badge: 'Eliminate Cost', why: 'Xóa nguyên giá thiết bị thanh lý.', calc: '$1,000,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (6)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 800000, explain: { badge: 'Building Dep (30 yrs)', why: 'Khấu hao tòa nhà cả năm 2024.', calc: '$24,000,000 ÷ 30 = $800,000.', quote: 'Buildings $24,000,000; 30 years.', trap: '' } },
                { account: 'Accumulated Depreciation—Buildings', side: 'Cr', amount: 800000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế tòa nhà.', calc: '$800,000.', quote: '', trap: '' } }
              ]}
            ]
          },
          {
            type: 'balance_sheet',
            title: '2. Plant Assets Section — Orion Corporation (Dec. 31, 2024)',
            rows: [
              { label: 'Land', col2: 5700000, style: 'normal', explain: { badge: 'Land Ending', why: 'Nguyên giá đất cuối kỳ.', calc: '$5,000,000 + $2,200,000 − $1,500,000 = $5,700,000.', quote: '', trap: '' } },
              { label: 'Buildings', col1: 24000000, style: 'normal', explain: { badge: 'Buildings Cost', why: 'Nguyên giá giữ nguyên.', calc: '$24,000,000.', quote: '', trap: '' } },
              { label: 'Less: Accumulated depreciation—buildings', col1: 7200000, col2: 16800000, style: 'less', explain: { badge: 'Net Buildings', why: 'Trừ Accum Dep cuối kỳ khỏi Buildings.', calc: 'End Accum Dep = $6,400,000 + $800,000 = $7,200,000\nNet Buildings = $24,000,000 − $7,200,000 = $16,800,000', quote: '', trap: '' } },
              { label: 'Equipment', col1: 30000000, style: 'normal', explain: { badge: 'Equipment Cost', why: 'Cập nhật mua mới & thanh lý/bán.', calc: '$30,000,000 − $600,000 + $1,600,000 − $1,000,000 = $30,000,000.', quote: '', trap: '' } },
              { label: 'Less: Accumulated depreciation—equipment', col1: 7740000, col2: 22260000, style: 'less', explain: { badge: 'Net Equipment (theo ý 1–6)', why: 'Cập nhật từ các bút toán 1–6.', calc: '$9,000,000 + $30,000 − $390,000 + $100,000 − $1,000,000 = $7,740,000\nNet Equipment = $30,000,000 − $7,740,000 = $22,260,000', quote: '', trap: 'Nếu trích thêm khấu hao cuối năm cho Equipment còn lại ($28,400,000 ÷ 10 = $2,840,000 + $1,600,000 ÷ 10 × 3/12 = $40,000 → tổng $2,880,000), Accum Dep = $10,620,000 và Net Equipment = $19,380,000.' } },
              { label: 'Total Plant Assets', col2: 44760000, style: 'total', explain: { badge: 'Total Plant Assets', why: 'Tổng Plant Assets cuối năm 2024.', calc: '$5,700,000 + $16,800,000 + $22,260,000 = $44,760,000\n(Hoặc $41,880,000 nếu trích thêm $2,880,000 khấu hao Equipment còn lại)', quote: '', trap: '' } }
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================================
     PRACTICE EXAM 2: FULL FINAL — DẠNG B (3-Method Depreciation Table)
     Horizon Services · Lotus Mart · Nordic Gear · Apex Logistics
     ========================================================================= */
  {
    id: 'prac-2',
    shortTitle: 'Đề Luyện 2 (Dạng B)',
    tag: 'Giống Mock 2026 · Bảng KH',
    title: 'Practice Final Exam #2 — Full 4 Parts (Form Dạng B: Monthly Adjust & 3-Method Table)',
    meta: 'Horizon Services · Lotus Mart · Nordic Gear · Apex Logistics · 90 Minutes · 100 Points',
    summary: 'Mô phỏng sát đề Mock Exam 2026 (Dạng B): Monthly Adjusting Entries (bẫy 1 tháng + lương cuối tuần) → Perpetual Merchandising (Lotus Mart) → T-Accounts & Trial Balance + Periodic FIFO/LIFO → Bảng Khấu Hao 3 Phương Pháp (Apex Logistics).',
    parts: [
      {
        id: 'p2-p1',
        title: 'Part I — Adjusting Entries (20 points)',
        badge: 'Ch 4 · Monthly Report',
        promptHtml: `
          <p><strong>Horizon Services</strong> prepares financial reports <strong>monthly</strong>. Information on <strong>August 31, 2024</strong> (previous months were properly adjusted):</p>
          <ol>
            <li>Purchased a 3-year fire insurance policy on May 1, 2024 for $7,200 (debited Prepaid Insurance).</li>
            <li>Received $24,000 on June 1, 2024 from a client for 1 year of consulting services in advance (credited Unearned Service Revenue).</li>
            <li>Aug. 1 Supplies balance was $1,900; purchased $1,600 during August; physical count at Aug. 31 revealed $650 on hand.</li>
            <li>Purchased office equipment on Jan. 1, 2024 for $48,000; estimated annual depreciation is $6,000.</li>
            <li>Three employees each earn $300 per day for a 5-day work week (Mon–Fri), paid every Friday. Assume August 31 is Thursday.</li>
          </ol>
          <h4>Instruction: Prepare the adjusting journal entries for the month of August.</h4>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Entries — Horizon Services (Aug. 31, 2024 — 1 Month Only)',
            entries: [
              { date: 'Aug. 31 (1)', lines: [
                { account: 'Insurance Expense', side: 'Dr', amount: 200, explain: { badge: 'Prepaid · 1/36 Month', why: 'Báo cáo tháng (các tháng 5, 6, 7 đã điều chỉnh) → tháng 8 chỉ tính đúng 1 tháng của gói 3 năm (36 tháng)!', calc: '$7,200 ÷ 36 months = $200', quote: 'monthly ... 3-year policy ... $7,200.', trap: '3 năm = 36 tháng (đừng chia nhầm 24 hay nhân 4 tháng)!' } },
                { account: 'Prepaid Insurance', side: 'Cr', amount: 200, explain: { badge: 'Asset ↓', why: 'Giảm tài sản bảo hiểm trả trước.', calc: '$200.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31 (2)', lines: [
                { account: 'Unearned Service Revenue', side: 'Dr', amount: 2000, explain: { badge: 'Unearned Revenue · 1/12', why: 'Đã hoàn thành thêm 1 tháng dịch vụ tư vấn trong tháng 8.', calc: '$24,000 ÷ 12 months = $2,000', quote: '$24,000 for 1 year in advance.', trap: '' } },
                { account: 'Service Revenue', side: 'Cr', amount: 2000, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu tháng 8.', calc: '$2,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31 (3)', lines: [
                { account: 'Supplies Expense', side: 'Dr', amount: 2850, explain: { badge: 'Supplies Used', why: 'Tổng có trừ tồn cuối kỳ trên tay.', calc: '$1,900 + $1,600 − $650 = $2,850', quote: 'Beg $1,900; purchased $1,600; $650 on hand.', trap: '' } },
                { account: 'Supplies', side: 'Cr', amount: 2850, explain: { badge: 'Asset ↓', why: 'Giảm Supplies xuống $650.', calc: '$2,850.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31 (4)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 500, explain: { badge: 'Monthly Dep', why: 'Chia khấu hao năm cho 12 tháng.', calc: '$6,000 ÷ 12 = $500', quote: 'annual depreciation is $6,000.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 500, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế.', calc: '$500.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31 (5)', lines: [
                { account: 'Salaries and Wages Expense', side: 'Dr', amount: 3600, explain: { badge: 'Accrued Payroll · 4 Days', why: '3 nhân viên × $300/ngày = $900/ngày. Ngày 31/8 là Thứ 5 (Thursday) → đã làm 4 ngày (Mon, Tue, Wed, Thu) chưa trả lương!', calc: '3 employees × $300 × 4 days = $3,600', quote: 'Three employees each earn $300/day ... Aug. 31 is Thursday.', trap: 'Chú ý "each earn $300" (phải nhân 3 người) và thứ 5 = 4 ngày (T2–T5)!' } },
                { account: 'Salaries and Wages Payable', side: 'Cr', amount: 3600, explain: { badge: 'Current Liability ↑', why: 'Ghi nhận lương phải trả.', calc: '$3,600.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'p2-p2',
        title: 'Part II — Merchandising Operations (20 points)',
        badge: 'Ch 5 · Perpetual + Closing',
        promptHtml: `
          <p><strong>Lotus Mart</strong> uses a <strong>perpetual inventory system</strong>. Beginning March balances: <strong>Cash $180,000</strong> and <strong>Common Stock $180,000</strong>.</p>
          <ol>
            <li><strong>Mar. 3:</strong> Purchased merchandise on account from Peak Wholesale for $40,000, terms 1/10, n/30.</li>
            <li><strong>Mar. 5:</strong> Paid freight charges of $800 on the Mar. 3 purchase.</li>
            <li><strong>Mar. 7:</strong> Returned damaged goods to Peak Wholesale for credit of $4,000.</li>
            <li><strong>Mar. 12:</strong> Paid Peak Wholesale in full, less discount.</li>
            <li><strong>Mar. 16:</strong> Sold merchandise on account to Green Cafe for $25,000, terms 1/10, n/30. Cost = $15,000.</li>
            <li><strong>Mar. 19:</strong> Issued a credit memo to Green Cafe for $2,000 for returned merchandise. Cost = $1,200.</li>
            <li><strong>Mar. 24:</strong> Received full payment from Green Cafe, less discount.</li>
            <li><strong>Mar. 28:</strong> Sold merchandise for cash $9,000. Cost = $5,400.</li>
            <li><strong>Mar. 30:</strong> Purchased merchandise for cash $1,200.</li>
          </ol>
          <h4>Instructions: Journalize the March transactions and closing entries at Mar. 31.</h4>
        `,
        merchData: { begCash: 180000, begCS: 180000, periodLabel: 'March (Lotus Mart)' },
        solutionBlocks: [
          {
            type: 'journal',
            title: 'A. March Journal Entries — Lotus Mart',
            entries: [
              { date: 'Mar. 3', lines: [
                { account: 'Inventory', side: 'Dr', amount: 40000, explain: { badge: 'Purchase', why: 'Mua hàng chịu nhập kho.', calc: '$40,000.', quote: '', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 40000, explain: { badge: 'Liability ↑', why: 'Tăng nợ Peak Wholesale.', calc: '$40,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 5', lines: [
                { account: 'Inventory', side: 'Dr', amount: 800, explain: { badge: 'Freight-In', why: 'Cước vận chuyển hàng mua cộng thẳng vào Inventory.', calc: '$800.', quote: '', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 800, explain: { badge: 'Asset ↓', why: 'Trả tiền mặt.', calc: '$800.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 7', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 4000, explain: { badge: 'Purchase Return', why: 'Trả hàng hỏng cho Peak Wholesale (nợ giảm còn $36,000).', calc: '$4,000.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 4000, explain: { badge: 'Asset ↓', why: 'Giảm Inventory.', calc: '$4,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 12', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 36000, explain: { badge: 'Pay w/ Discount', why: 'Mar 12 − Mar 3 = 9 ngày ≤ 10 → hưởng 1% trên $36,000.', calc: '$40,000 − $4,000 = $36,000.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 360, explain: { badge: 'Purchase Discount', why: '1% × $36,000 = $360 (không tính trên $800 freight).', calc: '$360.', quote: '', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 35640, explain: { badge: 'Asset ↓', why: 'Tiền mặt thực chi.', calc: '$36,000 − $360 = $35,640.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 16 (a)', lines: [
                { account: 'Accounts Receivable', side: 'Dr', amount: 25000, explain: { badge: 'Credit Sale', why: 'Bán chịu cho Green Cafe.', calc: '$25,000.', quote: '', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 25000, explain: { badge: 'Revenue ↑', why: 'Doanh thu bán hàng.', calc: '$25,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 16 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 15000, explain: { badge: 'COGS', why: 'Giá vốn hàng bán.', calc: '$15,000.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 15000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$15,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 19 (a)', lines: [
                { account: 'Sales Returns and Allowances', side: 'Dr', amount: 2000, explain: { badge: 'Sales Return 1', why: 'Khách trả lại hàng.', calc: '$2,000.', quote: '', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 2000, explain: { badge: 'Asset ↓', why: 'Nợ Green Cafe giảm còn $23,000.', calc: '$2,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 19 (b)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 1200, explain: { badge: 'Sales Return 2', why: 'Nhập kho lại hàng trả về theo giá vốn.', calc: '$1,200.', quote: '', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 1200, explain: { badge: 'Expense ↓', why: 'Giảm COGS.', calc: '$1,200.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 24', lines: [
                { account: 'Cash', side: 'Dr', amount: 22770, explain: { badge: 'Collect w/ Discount', why: 'Mar 24 − Mar 16 = 8 ngày ≤ 10 → hưởng 1% trên $23,000.', calc: 'Discount = $23,000 × 1% = $230\nCash = $23,000 − $230 = $22,770', quote: '', trap: '' } },
                { account: 'Sales Discounts', side: 'Dr', amount: 230, explain: { badge: 'Contra-Revenue', why: 'Chiết khấu bán hàng 1%.', calc: '$230.', quote: '', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 23000, explain: { badge: 'Asset ↓', why: 'Xóa sạch công nợ Green Cafe.', calc: '$23,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 28 (a)', lines: [
                { account: 'Cash', side: 'Dr', amount: 9000, explain: { badge: 'Cash Sale', why: 'Bán tiền mặt.', calc: '$9,000.', quote: '', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 9000, explain: { badge: 'Revenue ↑', why: 'Doanh thu bán hàng.', calc: '$9,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 28 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 5400, explain: { badge: 'COGS', why: 'Giá vốn hàng bán.', calc: '$5,400.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 5400, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$5,400.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 30', lines: [
                { account: 'Inventory', side: 'Dr', amount: 1200, explain: { badge: 'Cash Purchase', why: 'Mua hàng bằng tiền mặt.', calc: '$1,200.', quote: '', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 1200, explain: { badge: 'Asset ↓', why: 'Chi tiền mặt.', calc: '$1,200.', quote: '', trap: '' } }
              ]}
            ]
          },
          {
            type: 'journal',
            title: 'B. Closing Entries at Mar. 31',
            entries: [
              { date: 'Mar. 31 (C1)', lines: [
                { account: 'Sales Revenue', side: 'Dr', amount: 34000, explain: { badge: 'Closing 1', why: 'Đóng tổng doanh thu.', calc: '$25,000 + $9,000 = $34,000.', quote: '', trap: '' } },
                { account: 'Income Summary', side: 'Cr', amount: 34000, explain: { badge: 'Closing 1', why: 'Kết chuyển vào Income Summary.', calc: '$34,000.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 31 (C2)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 21430, explain: { badge: 'Closing 2', why: 'Đóng Contra-Revenues và COGS.', calc: '$2,000 + $230 + $19,200 = $21,430.', quote: '', trap: '' } },
                { account: 'Sales Returns and Allowances', side: 'Cr', amount: 2000, explain: { badge: 'Closed', why: 'Đóng về 0.', calc: '$2,000.', quote: '', trap: '' } },
                { account: 'Sales Discounts', side: 'Cr', amount: 230, explain: { badge: 'Closed', why: 'Đóng về 0.', calc: '$230.', quote: '', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 19200, explain: { badge: 'Closed', why: 'Đóng COGS ròng.', calc: '$15,000 − $1,200 + $5,400 = $19,200.', quote: '', trap: '' } }
              ]},
              { date: 'Mar. 31 (C3)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 12570, explain: { badge: 'Closing 3 · Net Income', why: 'Kết chuyển Net Income tháng 3.', calc: '$34,000 − $21,430 = $12,570.', quote: '', trap: '' } },
                { account: 'Retained Earnings', side: 'Cr', amount: 12570, explain: { badge: 'Equity ↑', why: 'Tăng Retained Earnings.', calc: '$12,570.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'p2-p3',
        title: 'Part III — T-Accounts, Trial Balance & Periodic Inventory (30 points)',
        badge: 'Ch 3 + Ch 6',
        promptHtml: `
          <ol>
            <li>Post Lotus Mart's March beginning balances and transactions to <strong>T-accounts</strong> and prepare a <strong>Trial Balance</strong> at Mar. 31.</li>
            <li><strong>Nordic Gear</strong> uses the <strong>periodic inventory system</strong>. During March, sales totaled <strong>430 units</strong> (250 on Mar. 14 + 180 on Mar. 26):
              <div class="table-wrap"><table class="acct-table">
                <thead><tr><th>Date</th><th>Transaction</th><th class="num">Units</th><th class="num">Unit Cost</th></tr></thead>
                <tbody>
                  <tr><td>Mar. 1</td><td>Beginning Inventory</td><td class="num">120</td><td class="num">$30</td></tr>
                  <tr><td>Mar. 8</td><td>Purchase #1</td><td class="num">200</td><td class="num">$32</td></tr>
                  <tr><td>Mar. 18</td><td>Purchase #2</td><td class="num">180</td><td class="num">$35</td></tr>
                  <tr><td>Mar. 27</td><td>Purchase #3</td><td class="num">100</td><td class="num">$36</td></tr>
                </tbody>
              </table></div>
              <p>Compute Ending Inventory and COGS under <strong>FIFO and LIFO</strong>.</p>
            </li>
          </ol>
        `,
        solutionBlocks: [
          { type: 'taccounts_from_part', sourcePartId: 'p2-p2', title: '1. T-Accounts & Balanced Trial Balance (Lotus Mart — Mar. 31)', includeTrialBalance: true },
          {
            type: 'periodic',
            title: '2. Periodic Inventory: FIFO, LIFO (+ Bonus Average-Cost) — Nordic Gear',
            soldUnits: 430,
            unitLabel: 'units',
            soldBreakdown: 'Mar. 14 (250 units) + Mar. 26 (180 units) = 430 units sold',
            layers: [
              { date: 'Mar. 1', label: 'Beginning Inventory', units: 120, cost: 30.0 },
              { date: 'Mar. 8', label: 'Purchase #1', units: 200, cost: 32.0 },
              { date: 'Mar. 18', label: 'Purchase #2', units: 180, cost: 35.0 },
              { date: 'Mar. 27', label: 'Purchase #3', units: 100, cost: 36.0 }
            ]
          }
        ]
      },
      {
        id: 'p2-p4',
        title: 'Part IV — Plant Assets: 3-Method Depreciation Table (30 points)',
        badge: 'Ch 9 · Dạng B',
        promptHtml: `
          <p><strong>Apex Logistics</strong> has an accounting year-end of <strong>December 31, 2024</strong>:</p>
          <ol>
            <li><strong>Delivery Van:</strong> Purchased July 1, 2023 for <strong>$55,000</strong>; $5,000 salvage after <strong>100,000 miles</strong>. Accum. Dep on 1/1/2024 = <strong>$6,000</strong>. Driven <strong>18,000 miles</strong> during 2024. (<strong>Units-of-activity</strong>).</li>
            <li><strong>Warehouse Building:</strong> Purchased Jan. 1, 2015 for <strong>$4,200,000</strong>; $200,000 salvage, <strong>40-year useful life</strong>. (<strong>Straight-line</strong>).</li>
            <li><strong>Machinery:</strong> Purchased Jan. 1, 2023 for <strong>$100,000</strong>; $10,000 salvage, <strong>5-year useful life</strong>. (<strong>Double-declining-balance</strong>).</li>
          </ol>
          <h4>Instructions: (1) Complete the depreciation table with computations. (2) Journalize 2024 depreciation entries.</h4>
        `,
        solutionBlocks: [
          {
            type: 'depreciation_table',
            title: '1. Depreciation Table — Apex Logistics (Dec. 31, 2024)',
            headers: ['Assets', 'Accumulated Depreciation (1/1/2024)', 'Depreciation Expense (for 2024)', 'Book Value (at 12/31/2024)'],
            rows: [
              {
                asset: 'Delivery Van (Units-of-activity)',
                cells: [
                  { value: 6000, explain: { badge: 'Given', why: 'Đề bài cho sẵn số dư đầu năm 1/1/2024.', calc: '$6,000.', quote: 'Accum. Dep on 1/1/2024 = $6,000.', trap: '' } },
                  { value: 9000, explain: { badge: 'Units-of-Activity · 2024', why: 'Tính đơn giá mỗi dặm rồi nhân 18,000 miles chạy trong năm 2024.', calc: '($55,000 − $5,000) ÷ 100,000 miles = $0.50/mile\n18,000 miles × $0.50 = $9,000', quote: '', trap: '' } },
                  { value: 40000, explain: { badge: 'Ending BV', why: 'Cost − Tổng Accum Dep cuối năm 2024.', calc: '$55,000 − ($6,000 + $9,000) = $40,000.', quote: '', trap: '' } }
                ]
              },
              {
                asset: 'Warehouse Building (Straight-line)',
                cells: [
                  { value: 900000, explain: { badge: 'SL · 9 Prior Years', why: '1/1/2015 đến 1/1/2024 = đúng 9 năm (2015–2023).', calc: 'Annual = ($4,200,000 − $200,000) ÷ 40 = $100,000/yr\n9 years × $100,000 = $900,000', quote: '', trap: '2024 − 2015 = 9 năm!' } },
                  { value: 100000, explain: { badge: 'SL · 2024', why: 'Khấu hao đều $100,000/năm.', calc: '$4,000,000 ÷ 40 = $100,000.', quote: '', trap: '' } },
                  { value: 3200000, explain: { badge: 'Ending BV', why: 'Cost − 10 năm khấu hao.', calc: '$4,200,000 − ($900,000 + $100,000) = $3,200,000.', quote: '', trap: '' } }
                ]
              },
              {
                asset: 'Machinery (Double-declining-balance)',
                cells: [
                  { value: 40000, explain: { badge: 'DDB · Year 1 (2023)', why: 'DDB Rate = 40%. Năm 1 nhân thẳng với nguyên giá $100,000 (bỏ qua $10,000 salvage).', calc: '$100,000 × 40% = $40,000.', quote: '', trap: 'KHÔNG trừ $10,000 salvage!' } },
                  { value: 24000, explain: { badge: 'DDB · Year 2 (2024)', why: 'Book Value đầu năm 2024 × 40%.', calc: '($100,000 − $40,000) × 40% = $60,000 × 40% = $24,000.', quote: '', trap: '' } },
                  { value: 36000, explain: { badge: 'Ending BV', why: 'Cost − Tổng 2 năm khấu hao.', calc: '$100,000 − ($40,000 + $24,000) = $36,000.', quote: '', trap: '' } }
                ]
              }
            ]
          },
          {
            type: 'journal',
            title: '2. Adjusting Entries for 2024 Depreciation (Dec. 31, 2024)',
            entries: [
              { date: 'Dec. 31 (1)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 9000, explain: { badge: 'Delivery Van', why: 'Lấy từ Cột 2 của bảng.', calc: '$9,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Delivery Van', side: 'Cr', amount: 9000, explain: { badge: 'Contra-Asset ↑', why: 'Khấu hao lũy kế tăng.', calc: '$9,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (2)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 100000, explain: { badge: 'Building', why: 'Lấy từ Cột 2 của bảng.', calc: '$100,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Warehouse Building', side: 'Cr', amount: 100000, explain: { badge: 'Contra-Asset ↑', why: 'Khấu hao lũy kế tăng.', calc: '$100,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (3)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 24000, explain: { badge: 'Machinery', why: 'Lấy từ Cột 2 của bảng.', calc: '$24,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Machinery', side: 'Cr', amount: 24000, explain: { badge: 'Contra-Asset ↑', why: 'Khấu hao lũy kế tăng.', calc: '$24,000.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      }
    ]
  },

  /* =========================================================================
     PRACTICE EXAM 3: HYBRID CHALLENGE (Missed Discount, Cash Refund, Ch8, Dạng A+B)
     Crestline Corp. · Summit Gear · Zenith Traders · Helios Corp.
     ========================================================================= */
  {
    id: 'prac-3',
    shortTitle: 'Đề Luyện 3 (Tổng Hợp Bẫy)',
    tag: 'Khó hơn nhẹ · Chống bẫy',
    title: 'Practice Final Exam #3 — Anti-Trap Hybrid (Ch 4+8 · Missed Discount · Table + Disposal)',
    meta: 'Crestline Corp. · Summit Gear · Zenith Traders · Helios Corp. · 90 Minutes · 100 Points',
    summary: 'Đề tổng hợp chống mọi bẫy nâng cao: Adjusting Entries kết hợp Ch 8 (Bad Debt % of Sales + Notes Receivable Interest) → Perpetual Merchandising có bẫy QUÁ HẠN CHIẾT KHẤU (missed discount) + hoàn tiền mặt khách trả hàng → Periodic FIFO/LIFO/AVG → Part IV kết hợp cả Bảng 3 Phương Pháp VÀ Bán Tài Sản Giữa Năm!',
    parts: [
      {
        id: 'p3-p1',
        title: 'Part I — Adjusting Entries with Ch 8 Items (20 points)',
        badge: 'Ch 4 + Ch 8 · Annual',
        promptHtml: `
          <p><strong>Crestline Corporation</strong> prepares annual financial statements at <strong>Dec. 31, 2025</strong>. Selected balances: Sales Revenue $500,000; Allowance for Doubtful Accounts $2,500 (Cr); Notes Receivable $40,000 (9%, dated July 1, 2025); Equipment $320,000; Prepaid Insurance $18,000; Unearned Rent Revenue $48,000.</p>
          <h4>Instruction: Prepare adjusting entries on Dec. 31, 2025:</h4>
          <ol>
            <li>Estimated bad debts are 3% of sales.</li>
            <li>Accrued interest on the 9% Note Receivable held since July 1, 2025 (6 months).</li>
            <li>Equipment depreciates at 15% per year on original cost.</li>
            <li>$5,200 of Prepaid Insurance remains unexpired at Dec. 31, 2025.</li>
            <li>One-quarter (1/4) of the Unearned Rent Revenue was earned during 2025.</li>
          </ol>
        `,
        solutionBlocks: [
          {
            type: 'journal',
            title: 'Adjusting Entries — Crestline Corporation (Dec. 31, 2025)',
            entries: [
              { date: 'Dec. 31 (1)', lines: [
                { account: 'Bad Debt Expense', side: 'Dr', amount: 15000, explain: { badge: 'Ch 8 · % of Sales', why: 'Nhân thẳng 3% × Sales Revenue, bỏ qua số dư cũ $2,500 của Allowance.', calc: '3% × $500,000 = $15,000', quote: 'Estimated bad debts are 3% of sales.', trap: 'Đừng trừ $2,500!' } },
                { account: 'Allowance for Doubtful Accounts', side: 'Cr', amount: 15000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng dự phòng nợ khó đòi.', calc: '$15,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (2)', lines: [
                { account: 'Interest Receivable', side: 'Dr', amount: 1800, explain: { badge: 'Ch 8 · Accrued Interest Rev', why: 'Lãi phải thu 6 tháng (July 1 – Dec 31) trên Note Receivable.', calc: '$40,000 × 9% × (6 / 12) = $1,800', quote: 'Notes Receivable $40,000 (9%, dated July 1, 2025).', trap: 'Chú ý 6 tháng = 6/12 và dùng Interest Receivable/Revenue!' } },
                { account: 'Interest Revenue', side: 'Cr', amount: 1800, explain: { badge: 'Revenue ↑', why: 'Doanh thu lãi tài chính.', calc: '$1,800.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (3)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 48000, explain: { badge: 'Depreciation', why: '15% trên nguyên giá $320,000.', calc: '15% × $320,000 = $48,000', quote: '15% per year on original cost.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 48000, explain: { badge: 'Contra-Asset ↑', why: 'Tăng khấu hao lũy kế.', calc: '$48,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (4)', lines: [
                { account: 'Insurance Expense', side: 'Dr', amount: 12800, explain: { badge: 'BẪY · Unexpired vs Expired!', why: 'Đề ghi "$5,200 remains UNEXPIRED" (tức là CÒN LẠI cuối kỳ, giống "on hand") → phải trừ ngược để ra phần đã hết hạn!', calc: '$18,000 − $5,200 (unexpired) = $12,800', quote: '$5,200 of Prepaid Insurance remains unexpired at Dec. 31.', trap: 'BẪY CHỮ: "unexpired" = còn lại (Asset), khác hoàn toàn với "expired" = đã dùng (Expense)!' } },
                { account: 'Prepaid Insurance', side: 'Cr', amount: 12800, explain: { badge: 'Asset ↓', why: 'Giảm Prepaid Insurance xuống đúng $5,200.', calc: '$12,800.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (5)', lines: [
                { account: 'Unearned Rent Revenue', side: 'Dr', amount: 12000, explain: { badge: 'Unearned Revenue', why: '1/4 doanh thu nhận trước đã thực hiện xong trong năm 2025.', calc: '$48,000 × 1/4 = $12,000', quote: 'One-quarter of Unearned Rent Revenue was earned.', trap: '' } },
                { account: 'Rent Revenue', side: 'Cr', amount: 12000, explain: { badge: 'Revenue ↑', why: 'Ghi nhận doanh thu cho thuê.', calc: '$12,000.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'p3-p2',
        title: 'Part II — Merchandising Operations w/ Missed Discount Trap (20 points)',
        badge: 'Ch 5 · Bẫy Quá Hạn Chiết Khấu!',
        promptHtml: `
          <p><strong>Summit Gear</strong> uses a <strong>perpetual inventory system</strong>. Beginning August balances: <strong>Cash $300,000</strong> and <strong>Common Stock $300,000</strong>.</p>
          <ol>
            <li><strong>Aug. 1:</strong> Purchased merchandise on account from Alpine Co. for $50,000, terms 2/10, n/30.</li>
            <li><strong>Aug. 4:</strong> Returned defective merchandise to Alpine Co. for credit of $5,000.</li>
            <li><strong>Aug. 10:</strong> Paid Alpine Co. in full, less discount.</li>
            <li><strong>Aug. 12:</strong> Sold merchandise on account to River Corp. for $32,000, terms 2/10, n/30. Cost = $20,000.</li>
            <li><strong>Aug. 15:</strong> Issued a credit memo to River Corp. for $2,000 for returned goods. Cost = $1,250.</li>
            <li><strong>Aug. 25:</strong> Received full payment from River Corp. for the Aug. 12 sale. <em>(Chú ý đếm ngày!)</em></li>
            <li><strong>Aug. 27:</strong> Sold merchandise for cash $14,000. Cost = $8,500.</li>
            <li><strong>Aug. 29:</strong> Made cash refund to cash customer for returned merchandise $800. Cost = $500.</li>
            <li><strong>Aug. 31:</strong> Purchased merchandise on account from Summit Imports for $18,000, terms 1/10, n/30.</li>
          </ol>
          <h4>Instructions: Journalize the August transactions and closing entries at Aug. 31.</h4>
        `,
        merchData: { begCash: 300000, begCS: 300000, periodLabel: 'August (Summit Gear)' },
        solutionBlocks: [
          {
            type: 'journal',
            title: 'A. August Journal Entries — Summit Gear',
            entries: [
              { date: 'Aug. 1', lines: [
                { account: 'Inventory', side: 'Dr', amount: 50000, explain: { badge: 'Purchase', why: 'Mua hàng chịu.', calc: '$50,000.', quote: '', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 50000, explain: { badge: 'Liability ↑', why: 'Nợ Alpine Co.', calc: '$50,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 4', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 5000, explain: { badge: 'Purchase Return', why: 'Trả hàng cho Alpine Co. → nợ giảm còn $45,000.', calc: '$5,000.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 5000, explain: { badge: 'Asset ↓', why: 'Giảm Inventory.', calc: '$5,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 10', lines: [
                { account: 'Accounts Payable', side: 'Dr', amount: 45000, explain: { badge: 'Pay w/ Discount', why: 'Aug 10 − Aug 1 = 9 ngày ≤ 10 → hưởng 2% trên $45,000.', calc: '$50,000 − $5,000 = $45,000.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 900, explain: { badge: 'Purchase Discount', why: '2% × $45,000 = $900.', calc: '$900.', quote: '', trap: '' } },
                { account: 'Cash', side: 'Cr', amount: 44100, explain: { badge: 'Asset ↓', why: 'Tiền thực chi.', calc: '$45,000 − $900 = $44,100.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 12 (a)', lines: [
                { account: 'Accounts Receivable', side: 'Dr', amount: 32000, explain: { badge: 'Credit Sale', why: 'Bán chịu cho River Corp.', calc: '$32,000.', quote: '', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 32000, explain: { badge: 'Revenue ↑', why: 'Doanh thu bán hàng.', calc: '$32,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 12 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 20000, explain: { badge: 'COGS', why: 'Giá vốn hàng bán.', calc: '$20,000.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 20000, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$20,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 15 (a)', lines: [
                { account: 'Sales Returns and Allowances', side: 'Dr', amount: 2000, explain: { badge: 'Sales Return 1', why: 'River Corp. trả lại hàng.', calc: '$2,000 (nợ còn $30,000).', quote: '', trap: '' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 2000, explain: { badge: 'Asset ↓', why: 'Giảm phải thu.', calc: '$2,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 15 (b)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 1250, explain: { badge: 'Sales Return 2', why: 'Nhập kho lại theo giá vốn.', calc: '$1,250.', quote: '', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 1250, explain: { badge: 'Expense ↓', why: 'Giảm COGS.', calc: '$1,250.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 25', lines: [
                { account: 'Cash', side: 'Dr', amount: 30000, explain: { badge: 'BẪY · MISSED DISCOUNT!', why: 'Aug 25 − Aug 12 = 13 ngày > 10 ngày (hạn 2/10 hết từ ngày Aug 22!) → River Corp. KHÔNG ĐƯỢC hưởng chiết khấu, phải trả đủ 100% số nợ ròng $30,000!', calc: '$32,000 − $2,000 = $30,000 (Sales Discounts = $0!)', quote: 'Aug. 25 Received full payment from River Corp. (Aug. 12 sale, 2/10, n/30).', trap: 'BẪY RẤT HAY RA TRONG ĐỀ KHÓ: Luôn đếm (Ngày trả − Ngày hóa đơn) trước khi tính chiết khấu!' } },
                { account: 'Accounts Receivable', side: 'Cr', amount: 30000, explain: { badge: 'Asset ↓', why: 'Xóa sạch công nợ River Corp.', calc: '$30,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 27 (a)', lines: [
                { account: 'Cash', side: 'Dr', amount: 14000, explain: { badge: 'Cash Sale', why: 'Bán tiền mặt.', calc: '$14,000.', quote: '', trap: '' } },
                { account: 'Sales Revenue', side: 'Cr', amount: 14000, explain: { badge: 'Revenue ↑', why: 'Doanh thu.', calc: '$14,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 27 (b)', lines: [
                { account: 'Cost of Goods Sold', side: 'Dr', amount: 8500, explain: { badge: 'COGS', why: 'Giá vốn.', calc: '$8,500.', quote: '', trap: '' } },
                { account: 'Inventory', side: 'Cr', amount: 8500, explain: { badge: 'Asset ↓', why: 'Giảm tồn kho.', calc: '$8,500.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 29 (a)', lines: [
                { account: 'Sales Returns and Allowances', side: 'Dr', amount: 800, explain: { badge: 'Cash Refund Return 1', why: 'Hoàn tiền mặt cho khách trả hàng.', calc: '$800.', quote: 'Made cash refund to cash customer $800.', trap: 'Ghi Cr. Cash chứ không phải Cr. AR!' } },
                { account: 'Cash', side: 'Cr', amount: 800, explain: { badge: 'Asset ↓', why: 'Chi tiền mặt hoàn lại cho khách.', calc: '$800.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 29 (b)', lines: [
                { account: 'Inventory', side: 'Dr', amount: 500, explain: { badge: 'Cash Refund Return 2', why: 'Nhập kho lại hàng trả về theo giá vốn.', calc: '$500.', quote: 'Cost = $500.', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 500, explain: { badge: 'Expense ↓', why: 'Giảm COGS.', calc: '$500.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31', lines: [
                { account: 'Inventory', side: 'Dr', amount: 18000, explain: { badge: 'Purchase', why: 'Mua hàng chịu cuối tháng.', calc: '$18,000.', quote: '', trap: '' } },
                { account: 'Accounts Payable', side: 'Cr', amount: 18000, explain: { badge: 'Liability ↑', why: 'Tăng nợ Summit Imports.', calc: '$18,000.', quote: '', trap: '' } }
              ]}
            ]
          },
          {
            type: 'journal',
            title: 'B. Closing Entries at Aug. 31 (Sales Discounts = $0)',
            entries: [
              { date: 'Aug. 31 (C1)', lines: [
                { account: 'Sales Revenue', side: 'Dr', amount: 46000, explain: { badge: 'Closing 1', why: 'Đóng tổng doanh thu tháng 8.', calc: '$32,000 + $14,000 = $46,000.', quote: '', trap: '' } },
                { account: 'Income Summary', side: 'Cr', amount: 46000, explain: { badge: 'Closing 1', why: 'Kết chuyển vào Income Summary.', calc: '$46,000.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31 (C2)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 29550, explain: { badge: 'Closing 2', why: 'Đóng Sales Returns & Allowances và COGS (không có Sales Discounts vì River trả quá hạn!).', calc: '$2,800 + $26,750 = $29,550.', quote: '', trap: '' } },
                { account: 'Sales Returns and Allowances', side: 'Cr', amount: 2800, explain: { badge: 'Closed', why: 'Tổng trả hàng = $2,000 + $800 = $2,800.', calc: '$2,800.', quote: '', trap: '' } },
                { account: 'Cost of Goods Sold', side: 'Cr', amount: 26750, explain: { badge: 'Closed', why: 'COGS ròng = $20,000 − $1,250 + $8,500 − $500 = $26,750.', calc: '$26,750.', quote: '', trap: '' } }
              ]},
              { date: 'Aug. 31 (C3)', lines: [
                { account: 'Income Summary', side: 'Dr', amount: 16450, explain: { badge: 'Closing 3 · Net Income', why: 'Kết chuyển Net Income tháng 8.', calc: '$46,000 − $29,550 = $16,450.', quote: '', trap: '' } },
                { account: 'Retained Earnings', side: 'Cr', amount: 16450, explain: { badge: 'Equity ↑', why: 'Tăng Retained Earnings.', calc: '$16,450.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      },
      {
        id: 'p3-p3',
        title: 'Part III — T-Accounts, Trial Balance & Periodic Inventory (30 points)',
        badge: 'Ch 3 + Ch 6',
        promptHtml: `
          <ol>
            <li>Post Summit Gear's August transactions to <strong>T-accounts</strong> and prepare a <strong>Trial Balance</strong> at Aug. 31.</li>
            <li><strong>Zenith Traders</strong> uses the <strong>periodic inventory system</strong>. Total units sold in August = <strong>3,100 units</strong>:
              <div class="table-wrap"><table class="acct-table">
                <thead><tr><th>Date</th><th>Transaction</th><th class="num">Units</th><th class="num">Unit Cost</th></tr></thead>
                <tbody>
                  <tr><td>Aug. 1</td><td>Beginning Inventory</td><td class="num">1,000</td><td class="num">$8.00</td></tr>
                  <tr><td>Aug. 7</td><td>Purchase #1</td><td class="num">1,500</td><td class="num">$9.00</td></tr>
                  <tr><td>Aug. 19</td><td>Purchase #2</td><td class="num">1,200</td><td class="num">$10.00</td></tr>
                  <tr><td>Aug. 28</td><td>Purchase #3</td><td class="num">800</td><td class="num">$10.50</td></tr>
                </tbody>
              </table></div>
              <p>Compute Ending Inventory and COGS under <strong>FIFO, LIFO, and Weighted-Average</strong>.</p>
            </li>
          </ol>
        `,
        solutionBlocks: [
          { type: 'taccounts_from_part', sourcePartId: 'p3-p2', title: '1. T-Accounts & Balanced Trial Balance (Summit Gear — Aug. 31)', includeTrialBalance: true },
          {
            type: 'periodic',
            title: '2. Periodic Inventory: FIFO, LIFO & Weighted-Average — Zenith Traders',
            soldUnits: 3100,
            unitLabel: 'units',
            layers: [
              { date: 'Aug. 1', label: 'Beginning Inventory', units: 1000, cost: 8.0 },
              { date: 'Aug. 7', label: 'Purchase #1', units: 1500, cost: 9.0 },
              { date: 'Aug. 19', label: 'Purchase #2', units: 1200, cost: 10.0 },
              { date: 'Aug. 28', label: 'Purchase #3', units: 800, cost: 10.5 }
            ]
          }
        ]
      },
      {
        id: 'p3-p4',
        title: 'Part IV — Plant Assets Hybrid: 3-Method Table + Mid-Year Disposal (30 points)',
        badge: 'Ch 9 · Cả Bảng + Thanh Lý',
        promptHtml: `
          <p><strong>Helios Corporation</strong> (year-end <strong>Dec. 31, 2025</strong>) has the following plant assets:</p>
          <ol>
            <li><strong>Forklift:</strong> Purchased Jan. 1, 2024 for <strong>$48,000</strong>; $3,000 salvage; <strong>9,000 operating hours</strong>. Accum. Dep at 1/1/2025 = <strong>$7,500</strong>. Used <strong>2,200 hours</strong> in 2025. (<strong>Units-of-activity</strong>).</li>
            <li><strong>Office Building:</strong> Purchased Jan. 1, 2018 for <strong>$3,200,000</strong>; $200,000 salvage; <strong>25-year life</strong>. (<strong>Straight-line</strong>).</li>
            <li><strong>Computer System:</strong> Purchased Jan. 1, 2024 for <strong>$75,000</strong>; $5,000 salvage; <strong>5-year life</strong>. (<strong>Double-declining-balance</strong>).</li>
            <li><strong>Additional Disposal:</strong> On <strong>April 1, 2025</strong>, Helios sold an old Packaging Machine costing <strong>$120,000</strong> (purchased Jan. 1, 2021; 8-year life, no salvage, straight-line) for <strong>$50,000 cash</strong>.</li>
          </ol>
          <h4>Instructions: (1) Complete the depreciation table for assets 1–3 & journalize 2025 depreciation. (2) Journalize the April 1, 2025 update depreciation & sale of the Packaging Machine.</h4>
        `,
        solutionBlocks: [
          {
            type: 'depreciation_table',
            title: '1. Depreciation Table — Helios Corporation (Dec. 31, 2025)',
            headers: ['Assets', 'Accumulated Depreciation (1/1/2025)', 'Depreciation Expense (for 2025)', 'Book Value (at 12/31/2025)'],
            rows: [
              {
                asset: 'Forklift (Units-of-activity)',
                cells: [
                  { value: 7500, explain: { badge: 'Given', why: 'Cho sẵn trong đề (1,500 giờ năm 2024 × $5/giờ).', calc: '$7,500.', quote: '', trap: '' } },
                  { value: 11000, explain: { badge: 'Units-of-Activity · Hours', why: 'Tính đơn giá mỗi giờ máy chạy rồi nhân 2,200 giờ năm 2025.', calc: '($48,000 − $3,000) ÷ 9,000 hrs = $5.00 / hr\n2,200 hrs × $5.00 = $11,000', quote: '', trap: '' } },
                  { value: 29500, explain: { badge: 'Ending BV', why: 'Cost − Tổng Accum Dep cuối 2025.', calc: '$48,000 − ($7,500 + $11,000) = $29,500.', quote: '', trap: '' } }
                ]
              },
              {
                asset: 'Office Building (Straight-line)',
                cells: [
                  { value: 840000, explain: { badge: 'SL · 7 Prior Years', why: '2025 − 2018 = 7 năm (2018–2024).', calc: 'Annual = ($3,200,000 − $200,000) ÷ 25 = $120,000/yr\n7 × $120,000 = $840,000', quote: '', trap: '' } },
                  { value: 120000, explain: { badge: 'SL · 2025', why: 'Khấu hao đường thẳng 1 năm.', calc: '$120,000.', quote: '', trap: '' } },
                  { value: 2240000, explain: { badge: 'Ending BV', why: 'Cost − 8 năm khấu hao.', calc: '$3,200,000 − ($840,000 + $120,000) = $2,240,000.', quote: '', trap: '' } }
                ]
              },
              {
                asset: 'Computer System (Double-declining-balance)',
                cells: [
                  { value: 30000, explain: { badge: 'DDB · Year 1 (2024)', why: 'DDB Rate = 40%. Năm 1 nhân nguyên Cost $75,000 (không trừ salvage $5,000).', calc: '$75,000 × 40% = $30,000.', quote: '', trap: '' } },
                  { value: 18000, explain: { badge: 'DDB · Year 2 (2025)', why: 'Book Value đầu năm 2025 × 40%.', calc: '($75,000 − $30,000) × 40% = $45,000 × 40% = $18,000.', quote: '', trap: '' } },
                  { value: 27000, explain: { badge: 'Ending BV', why: 'Cost − Tổng 2 năm khấu hao.', calc: '$75,000 − ($30,000 + $18,000) = $27,000.', quote: '', trap: '' } }
                ]
              }
            ]
          },
          {
            type: 'journal',
            title: '2. Journal Entries — Disposal (Apr. 1) & Annual Depreciation (Dec. 31)',
            entries: [
              { date: 'Apr. 1 (Update)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 3750, explain: { badge: 'Disposal Step 1 · 3 mos', why: 'Cập nhật 3 tháng khấu hao năm 2025 (Jan–Mar) cho Packaging Machine trước khi bán.', calc: 'Annual = $120,000 ÷ 8 = $15,000/yr\n3 months = $15,000 × 3/12 = $3,750', quote: 'On April 1, 2025, sold Packaging Machine costing $120,000.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Cr', amount: 3750, explain: { badge: 'Contra-Asset ↑', why: 'Tổng Accum Dep = 4 năm (2021–2024 = $60,000) + $3,750 = $63,750.', calc: '$63,750.', quote: '', trap: '' } }
              ]},
              { date: 'Apr. 1 (Sale)', lines: [
                { account: 'Cash', side: 'Dr', amount: 50000, explain: { badge: 'Proceeds', why: 'Tiền thu bán máy.', calc: '$50,000.', quote: 'for $50,000 cash.', trap: '' } },
                { account: 'Accumulated Depreciation—Equipment', side: 'Dr', amount: 63750, explain: { badge: 'Eliminate Accum Dep', why: 'Xóa sạch khấu hao lũy kế của máy đã bán.', calc: '$60,000 + $3,750 = $63,750.', quote: '', trap: '' } },
                { account: 'Loss on Disposal of Plant Assets', side: 'Dr', amount: 6250, explain: { badge: 'Loss on Sale', why: 'Proceeds ($50,000) < Book Value ($56,250) → Lỗ $6,250.', calc: 'BV = $120,000 − $63,750 = $56,250\nLoss = $50,000 − $56,250 = −$6,250', quote: '', trap: '' } },
                { account: 'Equipment', side: 'Cr', amount: 120000, explain: { badge: 'Eliminate Cost', why: 'Xóa nguyên giá máy.', calc: '$120,000.', quote: '', trap: '' } }
              ]},
              { date: 'Dec. 31 (Dep)', lines: [
                { account: 'Depreciation Expense', side: 'Dr', amount: 149000, explain: { badge: 'Combined 2025 Dep', why: 'Có thể ghi gộp hoặc tách 3 bút toán riêng cho 3 tài sản ở bảng trên (tổng = $11,000 + $120,000 + $18,000 = $149,000).', calc: '$11,000 (Forklift) + $120,000 (Building) + $18,000 (Computer) = $149,000.', quote: '', trap: 'Trong phòng thi nên tách 3 bút toán riêng theo từng tài sản cho rõ ràng!' } },
                { account: 'Accumulated Depreciation—Forklift', side: 'Cr', amount: 11000, explain: { badge: 'Forklift', why: 'Khấu hao 2025 của Forklift.', calc: '$11,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Office Building', side: 'Cr', amount: 120000, explain: { badge: 'Building', why: 'Khấu hao 2025 của Building.', calc: '$120,000.', quote: '', trap: '' } },
                { account: 'Accumulated Depreciation—Computer System', side: 'Cr', amount: 18000, explain: { badge: 'Computer', why: 'Khấu hao 2025 của Computer System.', calc: '$18,000.', quote: '', trap: '' } }
              ]}
            ]
          }
        ]
      }
    ]
  }
];
