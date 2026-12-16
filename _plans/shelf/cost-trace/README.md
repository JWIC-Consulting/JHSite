# สำรอง: Highlight Feature 4, `#cost-trace` (Cost Traceability)

ถอดออกจากหน้าเว็บ 16 ธ.ค. 2026 เพราะ Cost Traceability ย้ายออกจาก JWIC Thai Localization ไปเป็นแอป JHEnhance Cost Trace ในวันเดียวกัน
ช่อง Highlight Feature 4 เป็น BOT Exchange Rate API (`#bot-rate`) แทน ตอนถอด section นี้ทำงานครบแล้ว ไม่ใช่ร่าง
หน้าเต็มตอนที่ยังมี section นี้คือคอมมิต `8cd8ddc`

## ในโฟลเดอร์นี้ (ยกจาก `8cd8ddc` ตามตัวอักษร)

| ไฟล์ | มีอะไร |
|---|---|
| `section.html` | `<section id="cost-trace">` ทั้งก้อน รวม symbol ไอคอน `cti-*` |
| `style.css` | CSS `.ct-*` ทั้งบล็อก หัวไฟล์บอก 2 บรรทัดที่ต้องคืนตามที่ (รายชื่อฟอนต์, รายการซ่อนตอนพิมพ์) |
| `script.js` | IIFE ของเดโม (`window.renderCostTrace`) หัวไฟล์บอก 3 บรรทัดที่ต้องคืน (`demo_use`, `I18N_ATTR`, `applyLang`) |
| `article.html` | `articles/cost-traceability.html` ก่อนตัดส่วนที่พูดถึงเครื่องมือออก |

คลิปยังอยู่ที่ `video/hl-cost.mp4` และ `video/hl-cost.webp` ไม่ได้ลบ

## ที่ยังมีชื่อเดิมค้างอยู่

- `DESIGN.md`, `PRODUCT.md`, `.github/workflows/links.yml` (`--exclude` ของ `#cost-trace`) ไม่ได้แตะตอนถอด
- คอมเมนต์ใน `index.html` ที่เขียนว่า "แบบ #cost-trace" หมายถึงรูปแบบในโฟลเดอร์นี้
- `video/month.mp4` มีการ์ดชื่อ Cost Traceability ในฉากรวมฟังก์ชัน (`_video/src/scenes/More.tsx`)

## กู้คืน

1. วาง `section.html` ในช่องที่ต้องการ แล้วแก้เลข kicker
2. วาง `style.css` ต่อจากบล็อก `#pp36` และคืน 2 บรรทัดตามหัวไฟล์
3. วาง `script.js` ก่อนสคริปต์ `#pp36` และคืน 3 บรรทัดตามหัวไฟล์
4. ข้อความต้องบอกว่าเป็นแอปแยก ไม่ใช่ส่วนหนึ่งของ JWIC Thai Localization
