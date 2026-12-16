/* Cut from index.html @ 8cd8ddc, placed before the #pp36 script.
   Single lines to restore:
   demo_use:   ['pp36', 'billing-flow', 'vat-service', 'cost-trace'].forEach(id => {
   I18N_ATTR:  ['#ct-steps', 'aria-label', 'Trace steps'],
   applyLang:  if (window.renderCostTrace) window.renderCostTrace(lang);
*/
  /* ---- #cost-trace (Highlight Feature 3) --------------------------------
     เดโม JHEnhance Cost Trace: ย้อนต้นทุนของรายการขายหนึ่งรายการกลับไปถึงใบรับสินค้า
     ข้อมูลโรงงานถุงมือสมมติ ยอดทุกกล่องรวมกันได้จริง — ชุดเดียวกับ showcase ใน repo JHEnhance
     ข้อห้ามของข้อความ: แอปแสดงค่าที่ BC Post ไว้ ไม่ได้คำนวณต้นทุนเอง (ดู PRODUCT.md)
     คำแปลอยู่ในตัวเองเหมือน #vat-service เพราะ applyLang() เขียนทับ innerHTML แล้วสถานะที่ผู้ใช้กดค้างไว้จะหาย
     กราฟวัดขนาดจาก DOM จึงวาดได้เฉพาะตอนมองเห็น — ตอนซ่อนอยู่ (มือถือที่ยังไม่กดดูการนำเสนอ) จดไว้ก่อน
     แล้ววาดทันทีใน resize ที่ปุ่มดูการนำเสนอยิงตอนเปิด ซึ่งเกิดก่อนเฟรมแรก จึงไม่กระพริบ */
  (() => {
    const graph = document.getElementById('ct-graph');
    if (!graph) return;
    const byId = (id) => document.getElementById(id);
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const slow = matchMedia('(prefers-reduced-motion: reduce)');

    /* src = ต้นทางระดับถัดไป · flow = Applied Quantity ที่ส่งให้กล่องแม่ · ino/idesc = Item No./Item Description
       det = Location · Lot (บรรทัดรองต่อท้ายด้วย Costing Method แบบแอปจริง ไม่แสดงเลข ILE แล้ว)
       ln = Value Entry ทีละบรรทัด (ยอดกล่อง = ผลรวม) · ord = Actual Cost ทั้งใบสั่งผลิต
       kind: cap = Capacity · pool = Average cost pool · open = Opening value — สองแบบหลังใช้บรรทัดปิดงวดของหน้า
       Average Cost Calc. Overview: q = จำนวนคงเหลือ · amt = Cost Amount (Actual) · ov = บรรทัด Opening value บนกล่อง pool
       ลังกระดาษคิดต้นทุนแบบ Average: ยกมา 400 ใบ 5,400.00 + รับเดือนกันยายน 1,000 ใบ 14,200.00 = เฉลี่ย 14.00
       เบิก 200 ใบ = 2,800.00 เหลือ 1,200 ใบ 16,800.00 · เดือนสิงหาคมรับ 1,000 ใบ 13,500.00 เบิกไป 600 เหลือ 400 ใบ 5,400.00 */
    const N = {
      s:   { t: 'Sale SS-0912', d: '24/09/26', ino: 'FG-NGM', idesc: 'Nitrile Exam Glove M', det: 'RAYONG · Lot NGM-260915', m: 'FIFO', ln: [['Direct cost · SI-0907', -98403.92]], q: -1200, u: 'BOX', src: ['op'] },
      op:  { t: 'Output PCK-093', d: '15/09/26', ino: 'FG-NGM', idesc: 'Nitrile Exam Glove M', det: 'RAYONG · Lot NGM-260915', m: 'FIFO', ln: [['Direct cost · PCK-093', 157698.60], ['Indirect cost · PCK-093', 6307.94]], q: 2000, u: 'BOX', flow: '1,200 BOX', ord: [['Material Cost', 150498.60], ['Capacity Cost', 7200.00], ['Manufacturing Overhead', 6307.94]], src: ['cb', 'cx', 'cc', 'kp'] },
      cb:  { t: 'Consumption PCK-093', d: '15/09/26', ino: 'BLK-NGM', idesc: 'Bulk glove M', det: 'RAYONG · Lot DL3-260910', m: 'FIFO', ln: [['Direct cost · PCK-093', -142898.60]], q: -200000, share: 'Material Cost', src: ['od'] },
      cx:  { t: 'Consumption PCK-093', d: '15/09/26', ino: 'PK-BOX', idesc: 'Dispenser box 100', det: 'RAYONG · Lot BX-2608', m: 'FIFO', ln: [['Direct cost · PCK-093', -4800.00]], q: -2000, share: 'Material Cost', src: ['px'] },
      cc:  { t: 'Consumption PCK-093', d: '15/09/26', ino: 'PK-CTN', idesc: 'Shipping carton 10 boxes', det: 'RAYONG · Lot CT-2608', m: 'Average', ln: [['Direct cost · PCK-093', -2800.00]], q: -200, share: 'Material Cost', avg: { per: '01/09/26..30/09/26', q: 1200, amt: 16800.00 }, src: ['ov8', 'pc9'] },
      kp:  { kind: 'cap', t: 'Work Center PCK-01', d: '15/09/26', ino: 'FG-NGM', idesc: 'Nitrile Exam Glove M', det: 'PCK-093 · Capacity Ledger Entry 540', m: '—', ln: [['Direct cost · PCK-093', 7200.00]], q: 16, u: 'HOURS', share: 'Capacity Cost' },
      od:  { t: 'Output DIP-091', d: '10/09/26', ino: 'BLK-NGM', idesc: 'Bulk glove M', det: 'RAYONG · Lot DL3-260910', m: 'FIFO', ln: [['Direct cost · DIP-091', 134810.00], ['Indirect cost · DIP-091', 8088.60]], q: 200000, flow: '200,000 PCS', ord: [['Material Cost', 74810.00], ['Capacity Cost', 60000.00], ['Manufacturing Overhead', 8088.60]], src: ['cl1', 'cl2', 'cz', 'ca', 'kd'] },
      px:  { t: 'Purchase PR-0402', d: '28/08/26', ino: 'PK-BOX', idesc: 'Dispenser box 100', det: 'RAYONG · Lot BX-2608', m: 'FIFO', ln: [['Direct cost · PI-0399', 24000.00]], q: 10000, flow: '2,000 PCS' },
      ov8: { kind: 'open', t: 'Opening value 01/09/26', ino: 'PK-CTN', idesc: 'Shipping carton 10 boxes', det: 'From 01/08/26..31/08/26 · All locations', m: 'Average', q: 400, amt: 5400.00, flow: '400 PCS', src: ['pc'] },
      pc9: { t: 'Purchase PR-0436', d: '05/09/26', ino: 'PK-CTN', idesc: 'Shipping carton 10 boxes', det: 'RAYONG · Lot CT-2609', m: 'Average', ln: [['Direct cost · PI-0433', 14200.00]], q: 1000, flow: '1,000 PCS' },
      pc:  { t: 'Purchase PR-0403', d: '28/08/26', ino: 'PK-CTN', idesc: 'Shipping carton 10 boxes', det: 'RAYONG · Lot CT-2608', m: 'Average', ln: [['Direct cost · PI-0399', 13500.00]], q: 1000, flow: '1,000 PCS' },
      cl1: { t: 'Consumption DIP-091', d: '10/09/26', ino: 'RM-NBR', idesc: 'NBR latex 45%', det: 'RAYONG · Lot LX-KR-2608', m: 'FIFO', ln: [['Direct cost · DIP-091', -45000.00]], q: -1000, u: 'KG', share: 'Material Cost', src: ['pn1'] },
      cl2: { t: 'Consumption DIP-091', d: '10/09/26', ino: 'RM-NBR', idesc: 'NBR latex 45%', det: 'RAYONG · Lot LX-KR-2609', m: 'FIFO', ln: [['Direct cost · DIP-091', -25760.00]], q: -560, u: 'KG', share: 'Material Cost', src: ['pn2'] },
      cz:  { t: 'Consumption DIP-091', d: '10/09/26', ino: 'RM-ZNO', idesc: 'Zinc oxide', det: 'RAYONG · Lot ZN-2607', m: 'FIFO', ln: [['Direct cost · DIP-091', -1710.00]], q: -18, u: 'KG', share: 'Material Cost', src: ['pz'] },
      ca:  { t: 'Consumption DIP-091', d: '10/09/26', ino: 'RM-ACC', idesc: 'Accelerator ZDBC', det: 'RAYONG · Lot AC-2608', m: 'FIFO', ln: [['Direct cost · DIP-091', -2340.00]], q: -9, u: 'KG', share: 'Material Cost', src: ['pa'] },
      kd:  { kind: 'cap', t: 'Work Center DIP-L3', d: '10/09/26', ino: 'BLK-NGM', idesc: 'Bulk glove M', det: 'DIP-091 · Capacity Ledger Entry 512', m: '—', ln: [['Direct cost · DIP-091', 60000.00]], q: 40, u: 'HOURS', share: 'Capacity Cost' },
      pn1: { t: 'Purchase PR-0388', d: '18/08/26', ino: 'RM-NBR', idesc: 'NBR latex 45%', det: 'RAYONG · Lot LX-KR-2608', m: 'FIFO', ln: [['Direct cost · PI-0388', 734400.00], ['Item charge FREIGHT · PI-0391', 45000.00], ['Item charge DUTY · PI-0392', 26000.00], ['Item charge CLEARANCE · PI-0392', 4600.00]], q: 18000, u: 'KG', flow: '1,000 KG' },
      pn2: { t: 'Purchase PR-0418', d: '03/09/26', ino: 'RM-NBR', idesc: 'NBR latex 45%', det: 'RAYONG · Lot LX-KR-2609', m: 'FIFO', ln: [['Direct cost · PI-0415', 756000.00], ['Item charge FREIGHT · PI-0421', 45000.00], ['Item charge DUTY · PI-0422', 23000.00], ['Item charge CLEARANCE · PI-0422', 4000.00]], q: 18000, u: 'KG', flow: '560 KG' },
      pz:  { t: 'Purchase PR-0301', d: '22/07/26', ino: 'RM-ZNO', idesc: 'Zinc oxide', det: 'RAYONG · Lot ZN-2607', m: 'FIFO', ln: [['Direct cost · PI-0301', 47500.00]], q: 500, u: 'KG', flow: '18 KG' },
      pa:  { t: 'Purchase PR-0377', d: '12/08/26', ino: 'RM-ACC', idesc: 'Accelerator ZDBC', det: 'RAYONG · Lot AC-2608', m: 'FIFO', ln: [['Direct cost · PI-0377', 52000.00]], q: 200, u: 'KG', flow: '9 KG' }
    };
    const ROOT = 's', MAXD = 5;
    // Opening value: ไม่มีวันที่ ไม่มีชิป Adjusted และมีบรรทัดหารที่มาของ Unit Cost
    // Production Order (ord) กับ Average Cost Pool (avg) ไม่ใช่กล่อง แต่เป็นบล็อกในกล่องของ Output / รายการขาออกที่ใช้ค่าเฉลี่ย
    const isOpen = (n) => n.kind === 'open';
    (function link(id, depth, parent) {
      const n = N[id];
      n.id = id; n.depth = depth; n.parent = parent; n.src = n.src || []; n.u = n.u || 'PCS'; n.ln = n.ln || [];
      n.total = n.amt !== undefined ? n.amt : Math.round(n.ln.reduce((s, l) => s + l[1], 0) * 100) / 100;
      n.src.forEach((c) => link(c, depth + 1, id));
    })(ROOT, 0, null);

    const STEPS = [
      // open = กิ่งที่กางในขั้นนั้น — เฉพาะที่คำบรรยายพูดถึง กราฟจึงไม่บานจนต้องเลื่อนหา
      { focus: 's', ic: 'truck', open: [], nm: { th: 'จัดส่งขาย', en: 'Sales shipment' },
        tx: { th: 'ใบจัดส่งขาย SS-0912 ส่งถุงมือ 1,200 กล่องจาก Lot NGM-260915 ให้ลูกค้า และลงต้นทุนขายไว้ 98,403.92 บาท รายการนี้แหละคือจุดที่คุณเริ่มไล่ย้อนกลับ',
              en: 'Sales shipment SS-0912 sends 1,200 boxes from lot NGM-260915 to a customer, at a cost of goods sold of 98,403.92 baht. This is where you start tracing back.' } },
      { focus: 'op', ic: 'box', open: ['s'], nm: { th: 'บรรจุกล่อง', en: 'Packing' },
        tx: { th: 'ใบสั่งผลิต PCK-093 บรรจุถุงมือได้ 2,000 กล่อง ต้นทุนรวม 164,006.54 บาท ตกกล่องละ 82.00 บาท ในยอดนี้มี Indirect cost 6,307.94 บาทที่ระบบลงไว้บน Output ด้วย',
              en: 'Production order PCK-093 packs 2,000 boxes for 164,006.54 baht in total, 82.00 a box. That total includes 6,307.94 of indirect cost, which Business Central posts on the Output.' } },
      { focus: 'cb', ic: 'line', open: ['s', 'op'], nm: { th: 'เบิกเข้าไลน์บรรจุ', en: 'Packing-line issues' },
        tx: { th: 'ใบสั่งผลิต PCK-093 เบิกถุงมือ bulk 200,000 ชิ้นจาก Lot DL3-260910 กล่อง dispenser 2,000 ใบ กับลังอีก 200 ใบ แล้วใช้ Capacity ของไลน์ตรวจและบรรจุไป 16 ชั่วโมง ป้ายบนเส้นบอกว่าต้นทุนของแต่ละรายการเข้าไปอยู่บรรทัดไหนของ Actual Cost บนกล่อง Output',
              en: 'Production order PCK-093 consumes 200,000 bulk gloves from lot DL3-260910, 2,000 dispenser boxes and 200 cartons, then uses 16 hours of inspection-and-packing line capacity. Each link names the line of Actual Cost on the Output box that its cost goes into.' } },
      // กิ่งข้าง: ลังใช้ Average ต้นทุนมาจากค่าเฉลี่ยของงวด ไม่ใช่ใบรับใบเดียว
      // แอปจริงไม่มีกล่อง/Level ของ Average Cost Pool แล้ว (JHCore dc8fc5c) — เป็นบล็อก Average Cost ในกล่อง Consumption ของลัง
      // ตัวเลขในบล็อกเป็นยอดปิดงวด "หลังหักรายการขาออก" (1,200 ใบ) ไม่ใช่ 400 + 1,000 คำบรรยายต้องแยกสองยอดนี้ให้ชัด
      { focus: 'cc', ic: 'pool', open: ['s', 'op', 'cc'], nm: { th: 'ต้นทุนเฉลี่ยของลัง', en: 'Carton average cost' },
        tx: { th: 'ลังใช้ Costing Method แบบ Average ต้นทุนจึงไม่ได้ผูกกับใบรับใบใดใบหนึ่ง แต่ใช้ค่าเฉลี่ยของเดือนกันยายน ที่แสดงเป็นบล็อก Average Cost สีม่วงในกล่อง Consumption ของลัง ตัวเลขในบล็อกคือบรรทัดปิดงวดของหน้า Average Cost Calc. Overview หลังหักลัง 200 ใบที่เบิกไปแล้ว เหลือ 1,200 ใบ 16,800.00 บาท ตกใบละ 14.00 บาท ส่วนกล่องใน Level 3 คือที่มาของค่าเฉลี่ยนี้ ได้แก่ยอดยกมา 400 ใบกับที่รับเข้าในเดือนอีก 1,000 ใบ อยากดูที่มาของยอดยกมา กด Previous period ย้อนไปเดือนสิงหาคมได้เลย',
              en: "Cartons use the Average costing method, so their cost is not tied to any one receipt. It is September's average, shown as the purple Average Cost block in the carton's Consumption box. The block holds the month's closing line from Business Central's Average Cost Calc. Overview, after the 200 cartons issued: 1,200 cartons left at 16,800.00 baht, 14.00 each. The boxes on Level 3 are what the average is made of: 400 cartons carried over and 1,000 received during the month. To see where the carried-over value came from, press Previous period to go back to August." } },
      { focus: 'od', ic: 'glove', open: ['s', 'op', 'cb', 'cx'], nm: { th: 'ไลน์จุ่มขึ้นรูป', en: 'Dipping line' },
        tx: { th: 'ถุงมือ bulk ชุดนี้มาจากใบสั่งผลิต DIP-091 ของไลน์จุ่มที่ 3 ต้นทุน 142,898.60 บาท ตกชิ้นละ 0.71 บาท กล่อง Output ยังแยก Actual Cost ของทั้งใบสั่งผลิตไว้ให้ตรงกับหน้า Statistics ด้วย ส่วนกล่อง dispenser ซื้อมาจากผู้ขายในประเทศ',
              en: "These bulk gloves come from production order DIP-091 on dipping line 3: 142,898.60 baht, or 0.71 a glove. The Output box also breaks down the whole order's actual cost, matching its Statistics page. The dispenser boxes were bought from a local vendor." } },
      { focus: 'cl1', ic: 'drum', open: ['s', 'op', 'cb', 'od'], nm: { th: 'เบิกน้ำยางและสารเคมี', en: 'Latex and chemicals' },
        tx: { th: 'ไลน์จุ่มเบิกน้ำยาง NBR ไป 1,560 กก. ตาม FIFO น้ำยางชุดนี้มาจาก 2 Lot คือ Lot เดือนสิงหาคม 1,000 กก. กับ Lot เดือนกันยายนอีก 560 กก. ระบบจึงแยกเป็น 2 รายการ นอกจากน้ำยางแล้ว ยังมีซิงก์ออกไซด์ สารเร่ง และ Capacity ของไลน์อีก 40 ชั่วโมงด้วย',
              en: 'The dipping line draws 1,560 kg of NBR latex under FIFO. It comes from two lots, 1,000 kg from the August lot and 560 kg from the September lot, so Business Central posts two entries. Zinc oxide, an accelerator and 40 hours of line capacity go in as well.' } },
      { focus: 'pn1', ic: 'ship', open: ['s', 'op', 'cb', 'od', 'cl1', 'cl2'], nm: { th: 'รับน้ำยางนำเข้า', en: 'Imported latex' },
        tx: { th: 'ปลายทางคือใบรับน้ำยาง NBR ที่นำเข้าจากเกาหลี 2 ครั้ง ราคา USD แปลงเป็นบาทตามอัตราของแต่ละใบ แล้วบวก Item Charge ค่าขนส่ง อากร และค่าเคลียร์เข้าไป ต้นทุนจริงจึงออกมาที่กิโลกรัมละ 45.00 และ 46.00 บาท',
              en: 'The trail ends at two receipts of NBR latex imported from Korea. Each USD price is converted at its own rate, then the freight, duty and clearance Item Charges are added, so the real cost comes to 45.00 and 46.00 baht a kilogram.' } }
    ];

    const chips = (a) => '<span class="ct-chips">' + a.map((t) => '<span class="ct-chip"><svg class="ct-ic"><use href="#cti-tick"/></svg>' + t + '</span>').join('') + '</span>';
    const T = {
      tipTitle: { th: '💡 Cost Traceability คืออะไร?', en: '💡 What is Cost Traceability?' },
      tipBody: { th: 'ความสามารถตรวจสอบย้อนหลังได้ว่าต้นทุนสินค้ามีที่มาจากอะไร ตั้งแต่การซื้อ การขนส่ง การนำเข้า ไปจนถึงกระบวนการผลิต เพื่อให้เห็นที่มาของต้นทุนได้อย่างชัดเจน'
                   + chips(['ตรวจสอบต้นทุนย้อนหลัง', 'เห็น Lot และ Serial No. ของทุกรายการ', 'ติดตามต้นทุนผ่านกระบวนการผลิตหลายขั้นตอน',
                            'รองรับทั้ง FIFO, Average และ Standard Cost', 'ตรวจสอบรายการที่ผ่านการ Post แล้วได้ โดยไม่ต้องแก้ไขข้อมูลเดิมในระบบ']),
                 en: "The ability to trace an item's cost back to where it came from — purchasing, freight, importing and production — so every source of cost is plain to see."
                   + chips(['Trace costs back to the source', 'Shows the lot and serial number of every entry', 'Follow costs through multi-step production',
                            'Supports FIFO, Average and Standard costing', 'Review posted entries without changing existing data']) },
      demoTitle: { th: 'สินค้า <span class="nb">1,200 กล่อง</span> ส่งถึงลูกค้าด้วยต้นทุนเท่าไร?',
                   en: '1,200 boxes shipped to a customer: what did they cost?' },
      demoHint: { th: '<p>สินค้า Lot นี้ผ่านหลายขั้นตอน ตั้งแต่การบรรจุกล่อง การเบิกจ่ายวัตถุดิบ การผลิต การเบิกใช้บรรจุภัณฑ์ ไปจนถึงการนำเข้าสินค้าบางรายการ ทำให้ต้นทุนเกิดขึ้นจากหลายส่วน</p>'
                    + '<p>Cost Traceability ช่วยให้คุณไล่ดูต้นทุนย้อนหลังได้ทีละขั้นตอน ตั้งแต่รายการส่งขายกลับไปจนถึงรายการต้นทาง พร้อมตรวจสอบรายละเอียดของแต่ละรายการได้ทันที</p>',
                  en: '<p>This lot went through many steps: packing, issuing raw materials, production, packaging and importing some of the materials, so its cost builds up from many parts.</p>'
                    + '<p>Cost Traceability lets you trace that cost back step by step, from the sales shipment to the original entries, and check the details of each entry right away.</p>' },
      graphSr: { th: 'กราฟย้อนต้นทุน คอลัมน์ซ้ายสุดคือรายการที่เริ่มตรวจ ยิ่งไปทางขวาก็ยิ่งย้อนลึกลงไปทีละระดับ ปุ่มตัวเลขใช้กางหรือพับต้นทางของกล่องนั้น',
                 en: "Cost trace graph. The leftmost column is the entry you start from, and each column further right goes one level deeper. The number button opens or closes that box's sources." },
      play: { th: 'เล่นทีละขั้น', en: 'Play step by step' },
      stop: { th: 'หยุด', en: 'Stop' },
      introTx: { th: 'กด <b>เล่นทีละขั้น</b> เพื่อไล่ดูต้นทุนย้อนกลับทีละระดับ',
                 en: 'Press <b>Play step by step</b> to trace the cost back one level at a time.' },
      srcs: { th: 'ต้นทาง {n} รายการ', en: '{n} cost sources' },
      ordTip: { th: 'ต้นทุนจริงของทั้งบรรทัดใบสั่งผลิตแยกตามประเภท แบบเดียวกับหน้า Production Order Statistics หรือ Posted Assembly Order Statistics ไม่ใช่ส่วนของ Output กล่องนี้ กล่องใน Level ถัดไปคือของที่ใบสั่งเบิกไปใช้ และป้ายบนเส้นบอกว่าต้นทุนของแต่ละรายการเข้าไปอยู่บรรทัดไหน',
                en: "The actual cost of the whole order line by kind, as its Statistics page shows it: Production Order Statistics or Posted Assembly Order Statistics. Not this output's share. The boxes on the next Level are what the order consumed; each link names the line its cost goes into." },
      poolTip: { th: 'บรรทัดปิดงวดของหน้า Average Cost Calc. Overview คือยอดที่เหลือหลังหักรายการขาออกทั้งงวดแล้ว (รวมรายการนี้ด้วย) พร้อม Unit Cost ของงวด กล่องใน Level ถัดไปคือที่มาของค่าเฉลี่ยนี้ ได้แก่ยอดยกมาและรายการรับเข้าในงวด',
                 en: "The closing line of Business Central's Average Cost Calc. Overview for the period: what is left after every decrease in it, this one too, and its Unit Cost. The boxes on the next Level are what the average is made of: the opening value and the entries of the period." },
      avgTip: { th: 'Unit Cost ตามหน้า Average Cost Calc. Overview ณ วันสิ้นงวด คือต้นทุนถึงวันนั้นหารด้วยจำนวนคงเหลือ ปัดเศษตาม Amount Rounding Precision รายการขาออกที่ใช้ค่าเฉลี่ยนี้ตัดทั้งมูลค่าและจำนวนออกไปที่ต้นทุนต่อหน่วยเดียวกัน ค่าเฉลี่ยจึงไม่เปลี่ยน',
                en: "The Unit Cost of Business Central's Average Cost Calc. Overview at the end of the period: the cost amount up to that date divided by the quantity, rounded to the Amount Rounding Precision. Decreases valued at this average take out cost and quantity at the same unit cost, so they do not change it." },
      // tooltip ของป้ายบนเส้น ตาม AppliedTip ของแอปจริง (AppliedQtyTipLbl / AverageQtyTipLbl / CostShareTipLbl)
      // ตัวเลขสองแบบหน้าตาเหมือนกันแต่ความหมายไม่เหมือนกัน: 400 PCS ใต้ค่าเฉลี่ยไม่ได้แปลว่าลังถูกเบิกไป 400 ใบ
      appliedTip: { th: 'Applied Quantity คือจำนวนที่ BC จับคู่จากรายการนี้ไปให้กล่องทางซ้าย',
                    en: 'Applied Quantity: what Business Central applied from this entry to the box on the left.' },
      avgQtyTip: { th: 'จำนวนของรายการนี้ในค่าเฉลี่ยของงวด กล่องทางซ้ายใช้ต้นทุนตามค่าเฉลี่ยนั้น จึงไม่ได้ตัดจากรายการนี้เป็นจำนวนตายตัว',
                   en: "This entry's quantity in the average of the period. The box on the left was valued at that average, so it took no set part of this entry." },
      shareTip: { th: 'บรรทัดของ Actual Cost ในใบสั่งผลิตที่ต้นทุนของรายการนี้เข้าไปรวมอยู่ ตามที่ BC แยกต้นทุนของใบสั่ง',
                  en: "The line of the order's Actual Cost this entry's cost goes into, as Business Central splits the order's cost." }
    };
    let lang = 'th';
    const L = (o) => o[lang] || o.th;

    const COLW = 280, GAP = 180, PADX = 22, TOP = 64, VGAP = 18, ZMIN = .2, ZMAX = 1.8;
    const state = { open: {}, sel: ROOT, view: 'graph', step: -1, timer: null };
    let pending = true, shown = null, rt = 0, zoom = 1;

    const money = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const qty = (v) => v.toLocaleString('en-US', { maximumFractionDigits: 2 });
    // Unit Cost แบบแอปจริง (FormatUnitCost ของ JHCore): ใช้ Unit-Amount Decimal Places ของ General Ledger Setup
    // บริษัทตัวอย่างตั้งไว้ 2 หลัก — ค่าเฉลี่ยของ pool / Opening value ปัดตาม Amount Rounding Precision ก็ได้ 2 หลักเท่ากัน
    const unitCost = (n) => {
      if (n.kind === 'cap' || !n.q) return '';
      return money(Math.round(Math.abs(n.total / n.q) * 100) / 100);
    };
    const itemText = (n) => n.ino + ' ' + n.idesc;
    // บรรทัดรองแบบแอปจริง: รายการ = วันที่ · Location · Lot · Capacity = วันที่ · ใบสั่งผลิต · Capacity Ledger Entry
    // Opening value = งวดที่ยกมา · ขอบเขตของค่าเฉลี่ย · Costing Method อยู่ข้างชื่อกล่อง ไม่อยู่ในบรรทัดนี้แล้ว
    const detailText = (n) => isOpen(n) ? n.det : n.d + ' · ' + n.det;
    // Expand All ไม่เปิด Opening value — ย้อนงวดก่อนทีละกล่องตามที่ผู้ใช้กด แบบแอปจริง
    const openTo = (depth) => {
      state.open = {};
      (function walk(id) {
        const n = N[id];
        if (n.depth >= depth || n.kind === 'open') return;
        state.open[id] = true;
        n.src.forEach(walk);
      })(ROOT);
    };
    const lvText = (i) => { const d = N[STEPS[i].focus].depth; return d ? 'Level ' + d : 'Traced entry'; };
    const pathSet = (id) => { const s = {}; while (id) { s[id] = true; id = N[id].parent; } return s; };
    // ปุ่มที่ focus อยู่ในกราฟหรือตาราง — วาดใหม่แล้วคืน focus ให้ปุ่มตัวใหม่ที่ตรงกัน (ข้ามมุมมองได้ด้วย)
    const focusKey = () => {
      const a = document.activeElement;
      if (!a || !a.closest || !a.closest('#ct-canvas, #ct-table')) return '';
      if (a.dataset.tog) return 'button[data-tog="' + a.dataset.tog + '"]';
      return a.dataset.sel ? 'button[data-sel="' + a.dataset.sel + '"]' : '';
    };
    const refocus = (key, box) => { const el = key && box.querySelector(key); if (el) el.focus({ preventScroll: true }); };

    const narrHTML = (i) => {
      const s = STEPS[i];
      // บทเปิด (ยังไม่เลือกขั้น) มีแค่บรรทัดวิธีใช้ ไม่มีหัวเรื่อง
      // รูปใหญ่ของขั้นอยู่ใต้ป้าย LEVEL ในคอลัมน์ซ้าย (ภาพเดียวกับปุ่มขั้น) · บทเปิดไม่มีรูป
      return '<span class="ct-narr-lv">' + (s ? lvText(i) + '<svg class="ct-ic ct-narr-pic" aria-hidden="true"><use href="#cti-' + s.ic + '"/></svg>' : '6 levels') + '</span>'
        + (s ? '<span class="ct-narr-t">' + L(s.nm) + '</span>' : '')
        + '<span class="ct-narr-x">' + L(s ? s.tx : T.introTx) + '</span>';
    };

    // บล็อกในกล่องแบบแอปจริง (Production Order สีเขียวอมฟ้า · Average Cost Pool สีม่วง): หัวบล็อกมี tooltip บอกที่มา
    // บรรทัดรองบอกขอบเขต แล้วเป็นตัวเลขของ BC ทีละบรรทัด ไม่มีบรรทัดรวม — rows เป็นข้อความที่จัดรูปแบบแล้ว
    const blockHTML = (cls, cap, tip, det, rows) => '<div class="ct-blk ' + cls + '"><span class="ct-blk-cap" title="' + esc(tip) + '">' + esc(cap) + '</span>'
      + '<span class="ct-detail" title="' + esc(det) + '">' + esc(det) + '</span>'
      + rows.map((r) => '<div class="ct-ln"><span>' + esc(r[0]) + '</span><span>' + r[1] + '</span></div>').join('') + '</div>';

    function cardHTML(n, o) {
      let h = '<div class="ct-card' + (n.id === ROOT ? ' root' : '') + (n.kind ? ' ' + n.kind : '') + (o.sel ? ' sel' : '') + (o.fresh ? ' ct-new' : '') + '" data-id="' + n.id + '">'
        + '<button class="ct-open" type="button" data-sel="' + n.id + '"' + (o.sel ? ' aria-current="true"' : '') + '>'
        // Costing Method อยู่ข้างชื่อกล่อง เฉพาะกล่อง Item Ledger Entry
        + '<span class="ct-trow"><span class="ct-title">' + esc(n.t) + '</span>' + (n.kind ? '' : '<span class="ct-meth">' + esc(n.m) + '</span>') + '</span>';
      if (n.kind !== 'cap') h += '<span class="ct-item" title="' + esc(itemText(n)) + '">' + esc(itemText(n)) + '</span>';
      h += '<span class="ct-detail" title="' + esc(detailText(n)) + '">' + esc(detailText(n)) + '</span></button>';
      if (n.ln.length) h += '<div class="ct-box">' + n.ln.map((l) => '<div class="ct-ln"><span>' + esc(l[0]) + '</span><span>' + money(l[1]) + '</span></div>').join('') + '</div>';
      // Actual Cost ของทั้งบรรทัดใบสั่งผลิตตามหน้า Production Order Statistics — ไม่ใช่ส่วนของ Output กล่องนี้
      if (n.ord) h += blockHTML('ord', 'Actual Cost · ' + n.t.split(' ')[1], L(T.ordTip), 'Whole order line · ' + qty(n.q) + ' ' + n.u + ' output',
        n.ord.map((l) => [l[0], money(l[1])]));
      // บรรทัดปิดงวดของ Average Cost Calc. Overview: เหลือหลังหักรายการขาออกทั้งงวด รวมรายการนี้ด้วย
      if (n.avg) h += blockHTML('avg', 'Average Cost · ' + n.avg.per, L(T.poolTip), 'All locations · Closing, after decreases',
        [['Quantity', qty(n.avg.q) + ' ' + n.u], ['Cost Amount (Actual)', money(n.avg.amt)], ['Unit Cost (LCY)', money(Math.round(n.avg.amt / n.avg.q * 100) / 100)]]);
      if (isOpen(n)) h += '<div class="ct-avg" title="' + esc(L(T.avgTip)) + '">Unit Cost (LCY) = ' + money(n.total) + ' ÷ ' + qty(n.q) + ' ' + n.u + '</div>';
      // ทุกกล่องมีบรรทัดล่างแบบเดียวกัน: จำนวน @ Unit Cost (ตัวหนา) ทางซ้าย ยอดเงินทางขวา · Capacity บอกว่าเป็น Direct Cost
      const uc = unitCost(n);
      h += '<div class="ct-foot"><span>' + qty(n.q) + ' ' + n.u + (uc ? '<span title="Unit Cost (LCY)"><span class="ct-unit"> @ </span><b>' + uc + '</b></span>' : '') + '</span>'
        + (n.kind === 'cap' ? '<span><span class="ct-unit">Direct Cost </span><b>' + money(n.total) + '</b></span>' : '<b>' + money(n.total) + '</b>') + '</div>';
      if (!isOpen(n)) h += '<span class="ct-adj">Adjusted</span>';
      // ป้ายบนเส้น: Applied Quantity · ใต้บล็อก Production Order เป็นชื่อบรรทัดของ Actual Cost (Cost Share) สีเขียวอมฟ้า
      // ต้นทางของค่าเฉลี่ย (ยอดยกมาและรายการในงวด) เป็นสีม่วง
      const p = n.parent && N[n.parent], tag = n.flow || n.share;
      const tint = p && p.ord && n.share ? ' tord' : p && (p.avg || isOpen(p)) ? ' tavg' : '';
      const tip = tint === ' tord' ? T.shareTip : tint === ' tavg' ? T.avgQtyTip : T.appliedTip;
      if (tag) h += '<span class="ct-flow' + tint + (o.on ? ' on' : '') + '" title="' + esc(L(tip)) + '">' + esc(tag) + '</span>';
      if (n.src.length) {
        // ปุ่มต้นทางแบบแอปจริง: Opening value ที่ยังไม่กางเป็น Previous period · นอกนั้นเป็นจำนวนต้นทาง
        const prev = isOpen(n) && !o.open;
        h += '<button class="ct-badge' + (prev ? ' prev' : '') + '" type="button" data-tog="' + n.id + '" aria-expanded="' + !!o.open + '"'
          + (prev ? '' : ' aria-label="' + esc(L(T.srcs).replace('{n}', n.src.length)) + '"') + '>' + (prev ? 'Previous period' : n.src.length) + '</button>';
      }
      return h + '</div>';
    }

    function renderGraph(scrollTo) {
      if (!graph.offsetWidth) { pending = true; return; }
      pending = false;
      const canvas = byId('ct-canvas'), keep = focusKey(), vis = [];
      (function walk(id) { vis.push(id); if (state.open[id]) N[id].src.forEach(walk); })(ROOT);
      const on = pathSet(state.sel);
      const maxD = Math.max(...vis.map((id) => N[id].depth));
      let html = '<svg class="ct-lines" aria-hidden="true"></svg>';
      for (let d = 0; d <= maxD; d++) {
        html += '<div class="ct-colhead' + (d ? '' : ' first') + '" style="left:' + (PADX + d * (COLW + GAP)) + 'px;width:' + COLW + 'px">'
          + (d ? 'Cost sources: Level ' + d : 'Traced entry') + '</div>';
      }
      vis.forEach((id) => {
        const n = N[id];
        html += cardHTML(n, { sel: id === state.sel, on: on[id] && n.parent && on[n.parent], open: state.open[id],
          fresh: !!shown && !shown.has(id) && !slow.matches });
      });
      shown = new Set(vis);
      canvas.innerHTML = html;

      const el = {};
      canvas.querySelectorAll('.ct-card').forEach((c) => { el[c.dataset.id] = c; });
      const pos = {}, hgt = {};
      (function place(id, y) {
        pos[id] = { x: PADX + N[id].depth * (COLW + GAP), y };
        let end = y + (hgt[id] = el[id].offsetHeight) + VGAP;
        if (state.open[id]) { let cy = y; N[id].src.forEach((c) => { cy = place(c, cy); }); end = Math.max(end, cy); }
        return end;
      })(ROOT, TOP);
      let maxY = 0;
      vis.forEach((id) => {
        el[id].style.left = pos[id].x + 'px';
        el[id].style.top = pos[id].y + 'px';
        maxY = Math.max(maxY, pos[id].y + hgt[id]);   // ความสูงที่วัดไว้ใน place — อ่าน offsetHeight หลังเขียน left/top = จัดหน้าใหม่ทุกกล่อง
      });
      const W = PADX * 2 + (maxD + 1) * COLW + maxD * GAP + 50, H = maxY + 28;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      applyZoom();

      // เส้นต่อวัดจากกึ่งกลางปุ่มตัวเลขกับป้ายบนเส้นจริง ไม่ฝังเลขไว้ — ขนาดสองตัวนี้ขึ้นกับฟอนต์
      let p = '';
      vis.forEach((id) => {
        const n = N[id], a = pos[id];
        if (!n.src.length) return;
        const badge = el[id].querySelector('.ct-badge');
        const y1 = a.y + badge.offsetTop + badge.offsetHeight / 2;
        const stub = state.open[id] && n.src.some((c) => on[c]) ? ' class="on"' : '';
        p += '<path' + stub + ' d="M' + (a.x + COLW) + ' ' + y1 + 'H' + (a.x + COLW + 10) + '"/>';
        if (!state.open[id]) return;
        const x1 = a.x + COLW + 10 + badge.offsetWidth, xm = x1 + 14;
        n.src.forEach((c) => {
          // ลิงก์ Consumption/Capacity → Output ไม่มีจำนวนกำกับ (แอปจริงเว้นว่าง เพราะต้นทางป้อนทั้งใบสั่งผลิต) — เส้นเข้าที่ระดับเดียวกับป้าย
          const b = pos[c], pill = el[c].querySelector('.ct-flow');
          const y2 = b.y + (pill ? pill.offsetTop + pill.offsetHeight / 2 : 26), x2 = b.x - 6 - (pill ? pill.offsetWidth : 0), ax = (xm + x2) / 2;
          const hot = on[c] && on[id] ? ' on' : '';
          p += '<path class="ln' + hot + '" d="M' + x1 + ' ' + y1 + 'H' + xm + 'V' + y2 + 'H' + x2 + '"/>'
            + '<path class="arw' + hot + '" d="M' + (ax - 4) + ' ' + y2 + 'L' + (ax + 4) + ' ' + (y2 - 4) + 'L' + (ax + 4) + ' ' + (y2 + 4) + 'Z"/>'
            + '<path class="ln' + hot + '" d="M' + (b.x - 6) + ' ' + y2 + 'H' + b.x + '"/>';
        });
      });
      const svg = canvas.querySelector('.ct-lines');
      svg.setAttribute('width', W);
      svg.setAttribute('height', H);
      svg.innerHTML = p;
      refocus(keep, canvas);
      if (scrollTo && pos[scrollTo]) {
        // จอกว้างเห็นกล่องแม่ด้วย · จอกลางเหลือขอบซ้ายไว้นิดหน่อย · จอแคบกว่ากล่อง+ขอบ ให้กล่องชิดซ้ายเห็นทั้งใบ (ตำแหน่ง × ซูม)
        const w = graph.clientWidth, lead = w > 900 ? (COLW + GAP + 40) * zoom : w >= COLW * zoom + 140 ? 110 : 12;
        graph.scrollTo({ left: Math.max(0, pos[scrollTo].x * zoom - lead),
          top: Math.max(0, (pos[scrollTo].y - 90) * zoom), behavior: slow.matches ? 'auto' : 'smooth' });
      }
    }

    // Cost From แบบตารางของแอปจริง: "หัวบล็อก (บรรทัดรอง): บรรทัด ยอด; บรรทัด ยอด" ของ Production Order หรือ Average Cost Pool
    const costFrom = (n) => n.ord ? 'Actual Cost · ' + n.t.split(' ')[1] + ' (Whole order line · ' + qty(n.q) + ' ' + n.u + ' output): '
        + n.ord.map((l) => l[0] + ' ' + money(l[1])).join('; ')
      : n.avg ? 'Average Cost · ' + n.avg.per + ' (All locations · Closing, after decreases): Quantity ' + qty(n.avg.q) + ' ' + n.u
        + '; Cost Amount (Actual) ' + money(n.avg.amt) + '; Unit Cost (LCY) ' + money(Math.round(n.avg.amt / n.avg.q * 100) / 100)
      : '';

    function renderTable() {
      const box = byId('ct-table'), keep = focusKey();
      let rows = '';
      (function walk(id) {
        const n = N[id], sel = id === state.sel, cf = costFrom(n);
        rows += '<tr data-sel="' + id + '"' + (sel ? ' class="sel"' : '') + '>'
          + '<td style="padding-left:' + (12 + n.depth * 18) + 'px"><span class="ct-tree' + (n.src.length ? ' has' : '') + '"></span>'
          + '<button class="ct-tlink" type="button" data-sel="' + id + '"' + (sel ? ' aria-current="true"' : '') + '>' + esc(n.t) + '</button></td>'
          + '<td>' + esc(itemText(n)) + '</td><td>' + esc(n.det) + '</td><td>' + (isOpen(n) ? '' : n.d) + '</td>'
          + '<td class="num">' + qty(n.q) + '</td><td class="num">' + unitCost(n) + '</td><td class="num">' + money(n.total) + '</td>'
          + '<td>' + (cf ? '<span class="ct-cf" title="' + esc(cf) + '">' + esc(cf) + '</span>' : '') + '</td>'
          + '<td class="num">' + (n.flow ? esc(n.flow) : '') + '</td><td>' + (n.share ? esc(n.share) : '') + '</td><td>' + (isOpen(n) ? '' : 'Adjusted') + '</td></tr>';
        // งวดก่อนของ Opening value มีในตารางเฉพาะตอนเปิดไว้แล้ว — แอปจริงยังไม่ดึงจนกว่าผู้ใช้จะกด
        if (!isOpen(n) || state.open[id]) n.src.forEach(walk);
      })(ROOT);
      box.innerHTML = '<table class="ct-tbl"><thead><tr><th>Entry</th><th>Item</th><th>Detail</th><th>Posting Date</th>'
        + '<th class="num">Quantity</th><th class="num">Unit Cost (LCY)</th><th class="num">Cost Amount (Actual)</th><th>Cost From</th>'
        + '<th class="num">Applied Quantity</th><th>Cost Share</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table>';
      refocus(keep, box);
    }

    // ปุ่มขั้นสร้างครั้งเดียวต่อภาษา ระหว่างเล่นอัตโนมัติแค่สลับคลาส ปุ่มที่ focus อยู่จึงไม่หาย
    function syncSteps() {
      byId('ct-steps').querySelectorAll('button').forEach((b, i) => {
        b.classList.toggle('on', i === state.step);
        b.classList.toggle('done', state.step > i);
        if (i === state.step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      byId('ct-narr-now').innerHTML = narrHTML(state.step);
    }
    function syncPlay() {
      byId('ct-play').innerHTML = '<svg class="ct-ic"><use href="#cti-' + (state.timer ? 'stop' : 'play') + '"/></svg><span>' + L(state.timer ? T.stop : T.play) + '</span>';
    }
    function drawStatic() {
      document.querySelectorAll('[data-ct]').forEach((el) => { el.innerHTML = L(T[el.dataset.ct]); });
      byId('ct-steps').innerHTML = STEPS.map((s, i) => '<li><button class="ct-step" type="button" data-i="' + i + '">'
        + '<svg class="ct-ic ct-pic" aria-hidden="true"><use href="#cti-' + s.ic + '"/></svg>'
        + '<span class="ct-lv">' + lvText(i) + '</span><span class="ct-nm">' + L(s.nm) + '</span></button></li>').join('');
      const box = byId('ct-narr');
      box.querySelectorAll('.ct-narr-size').forEach((el) => el.remove());
      box.insertAdjacentHTML('beforeend', [-1, ...STEPS.keys()].map((i) => '<div class="ct-narr-size" aria-hidden="true">' + narrHTML(i) + '</div>').join(''));
      syncPlay();
    }
    function render(scrollTo) {
      syncSteps();
      if (state.view === 'graph') renderGraph(scrollTo); else renderTable();
    }

    function setView(v) {
      state.view = v;
      graph.hidden = v !== 'graph';
      byId('ct-zoom').hidden = v !== 'graph';
      byId('ct-table').hidden = v === 'graph';
      const b = byId('ct-view');
      b.querySelector('use').setAttribute('href', v === 'graph' ? '#cti-table' : '#cti-graph');
      b.querySelector('span').textContent = v === 'graph' ? 'Table View' : 'Graphic View';
    }
    function goStep(i) {
      state.step = i;
      state.open = {};
      STEPS[i].open.forEach((id) => { state.open[id] = true; });
      state.sel = STEPS[i].focus;
      render(state.sel);
    }
    function stopPlay() { if (!state.timer) return; clearInterval(state.timer); state.timer = null; syncPlay(); }
    // กดกล่องเอง = ออกจากเส้นเรื่อง เว้นแต่เป็นกล่องของขั้นที่กำลังเล่าอยู่
    function select(id) {
      stopPlay();
      if (STEPS[state.step] && STEPS[state.step].focus !== id) state.step = -1;
      state.sel = id;
      render();
    }

    byId('ct-play').addEventListener('click', () => {
      if (state.timer) { stopPlay(); return; }
      if (state.view !== 'graph') setView('graph');
      state.timer = setInterval(() => {
        if (state.step >= STEPS.length - 1 || !graph.offsetWidth || document.hidden) { stopPlay(); return; }
        goStep(state.step + 1);
      }, 2800);
      syncPlay();
      goStep(0);
    });
    byId('ct-steps').addEventListener('click', (e) => {
      const b = e.target.closest('[data-i]');
      if (!b) return;
      stopPlay();
      if (state.view !== 'graph') setView('graph');
      goStep(+b.dataset.i);
    });
    byId('ct-canvas').addEventListener('click', (e) => {
      const t = e.target.closest('[data-tog]');
      if (t) { stopPlay(); state.open[t.dataset.tog] = !state.open[t.dataset.tog]; state.step = -1; render(); return; }
      const s = e.target.closest('[data-sel]');
      if (s) select(s.dataset.sel);
    });
    byId('ct-table').addEventListener('click', (e) => { const r = e.target.closest('[data-sel]'); if (r) select(r.dataset.sel); });
    byId('ct-view').addEventListener('click', () => { stopPlay(); setView(state.view === 'graph' ? 'table' : 'graph'); render(); });
    // ในกล่องขยาย Expand All / Collapse All แล้ว Fit ให้ด้วย จะได้เห็นทั้งรูปเสมอ · บนหน้าคงซูมเดิม
    const refit = () => { if (dlg.open && state.view === 'graph') fit(); };
    byId('ct-expand').addEventListener('click', () => { stopPlay(); openTo(MAXD + 1); state.step = -1; render(); refit(); });
    byId('ct-collapse').addEventListener('click', () => { stopPlay(); openTo(0); state.step = -1; state.sel = ROOT; render(ROOT); refit(); });

    // ซูมแบบแอปจริง: −/+ ทีละ 10% · แถบเลื่อน 20–180% · Fit = ย่อทั้งกราฟให้พอดีกรอบ (ไม่ขยายเกิน 100%)
    // ย่อด้วย transform ที่ .ct-canvas ตำแหน่งที่วัดจาก DOM จึงยังเป็นหน่วยเดิม · .ct-sizer กันพื้นที่เลื่อนตามขนาดหลังซูม
    function applyZoom() {
      const c = byId('ct-canvas'), s = byId('ct-sizer');
      c.style.transform = zoom === 1 ? '' : 'scale(' + zoom + ')';
      s.style.width = c.offsetWidth * zoom + 'px';
      s.style.height = c.offsetHeight * zoom + 'px';
      byId('ct-zr').value = Math.round(zoom * 100);
      byId('ct-zp').textContent = Math.round(zoom * 100) + '%';
    }
    function setZoom(z) {   // ซูมรอบจุดกลางของกรอบ ภาพไม่กระโดดหนีไปมุมซ้ายบน
      const cx = (graph.scrollLeft + graph.clientWidth / 2) / zoom, cy = (graph.scrollTop + graph.clientHeight / 2) / zoom;
      zoom = Math.round(Math.min(ZMAX, Math.max(ZMIN, z)) * 100) / 100;
      applyZoom();
      graph.scrollTo({ left: cx * zoom - graph.clientWidth / 2, top: cy * zoom - graph.clientHeight / 2, behavior: 'instant' });
    }
    byId('ct-zout').addEventListener('click', () => setZoom(zoom - .1));
    byId('ct-zin').addEventListener('click', () => setZoom(zoom + .1));
    byId('ct-zr').addEventListener('input', (e) => setZoom(e.target.value / 100));
    // Fit: ในกล่องขยายใช้ความสูงจริงของกรอบ · บนหน้าใช้เพดานเดียวกับ max-height ของ .ct-scroll
    // ปัดลงก่อน setZoom ปัดเป็น 2 หลัก — ปัดขึ้นแล้วกราฟกว้างเกินกรอบ 1–2px จนขึ้นแถบเลื่อน
    function fit() {
      const c = byId('ct-canvas'), h = dlg.open ? graph.clientHeight : Math.min(660, innerHeight * .7);
      setZoom(Math.floor(Math.min(1, graph.clientWidth / c.offsetWidth, h / c.offsetHeight) * 100) / 100);
      graph.scrollTo({ left: 0, top: 0, behavior: 'instant' });
    }
    byId('ct-zfit').addEventListener('click', fit);

    // ปุ่มขยาย [ ] ชิดขวาของแถวคำสั่ง: ย้ายหน้าต่างเข้า <dialog> แบบ modal แล้ว Fit ให้เห็นกราฟทั้งรูป
    // Esc / กดพื้นมืดรอบกล่อง / กดปุ่มเดิมซ้ำ = ปิด · ปิดแล้วย้ายกลับที่เดิม (จดตำแหน่งด้วย comment) และคืนซูมก่อนเปิด
    // listener ติดไปกับ element เอง · ปุ่มขั้นกับคำบรรยายไม่ได้เข้าไปในกล่อง จึงหยุดเล่นอัตโนมัติก่อนเปิด
    const bc = graph.closest('.ct-bc'), dlg = byId('ct-dlg'), home = document.createComment(' ct-bc ');
    let zoomBefore = 1;
    function setFull(on) {
      if (on) { stopPlay(); zoomBefore = zoom; bc.before(home); dlg.append(bc); dlg.showModal(); }
      else if (home.parentNode) { home.replaceWith(bc); zoom = zoomBefore; }
      document.documentElement.classList.toggle('ct-locked', on);
      const b = byId('ct-full'), lbl = on ? 'Exit full screen' : 'Full screen';
      b.querySelector('use').setAttribute('href', on ? '#cti-exit' : '#cti-full');
      b.setAttribute('aria-label', lbl);
      b.title = lbl;
      render(state.sel);
      if (on && state.view === 'graph') fit();
      b.focus({ preventScroll: true });
    }
    if (typeof dlg.showModal !== 'function') byId('ct-full').hidden = true;
    byId('ct-full').addEventListener('click', () => { if (dlg.open) dlg.close(); else setFull(true); });
    dlg.addEventListener('close', () => setFull(false));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

    addEventListener('resize', () => {
      if (state.view !== 'graph') return;
      if (pending && graph.offsetWidth) { renderGraph(); return; }   // เพิ่งกดดูการนำเสนอ: วาดก่อนเฟรมแรก
      clearTimeout(rt);
      rt = setTimeout(() => renderGraph(), 150);
    });
    if (document.fonts) document.fonts.ready.then(() => { if (state.view === 'graph') renderGraph(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopPlay(); });

    window.renderCostTrace = (l) => { lang = l; drawStatic(); render(); };
    openTo(1);   // เปิดหน้ามาแบบแอปจริง: รายการตั้งต้น + ต้นทางระดับแรก ลึกกว่านั้นกดเล่นทีละขั้น Expand All หรือกดปุ่มตัวเลข
    window.renderCostTrace('th');
  })();
