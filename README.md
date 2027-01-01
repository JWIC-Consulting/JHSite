# JHSite: อะไรอยู่ที่ไหนใน www.jwicconsulting.com

อยากแก้อะไร เริ่มจากตารางแรก อยากหาหน้า บทความ คลิป หรือโฟลเดอร์ ดูตารางถัดไป กฎการทำงานอยู่ใน [CLAUDE.md](CLAUDE.md)

## อยากแก้เรื่องนี้ เปิดไฟล์ไหน

| เรื่องที่แก้ | ไฟล์ |
|---|---|
| ข้อความบนหน้าแรก | [index.html](index.html) ค้นด้วยคำในตาราง "ส่วนต่าง ๆ ของหน้าแรก" ภาษาอังกฤษของข้อความเดียวกันอยู่ใน `const I18N` ท้ายไฟล์ |
| ราคาแพ็กเกจ | `id="pricing"` ใน [index.html](index.html), บทความ [งบวางระบบ](articles/business-central-cost-thailand.html) และ [PRODUCT.md](PRODUCT.md) |
| เบอร์โทร อีเมล LINE | หน้าแรก หน้า Dynamics 365 Sales บทความทุกเรื่อง ใบปลิวสองใบ โปสเตอร์ และ QR ใน `img/line-qr.svg`, `img/sales-line-qr.svg` |
| วันที่แสดงภาพเทศกาล | `const SEASONS` ใน [index.html](index.html) และ [หน้า Dynamics 365 Sales](dynamics-365-sales/index.html) ต้องตรงกันทั้งสองไฟล์ |
| ภาพเทศกาล | ต้นฉบับอยู่ที่ `D:\JHStudio\season-src` ไฟล์ใน [season/](season/) สร้างจากที่นั่น |
| สี ฟอนต์ ระยะห่าง | `:root` ตอนต้นของ `<style>` ใน [index.html](index.html), กฎอยู่ใน [DESIGN.md](DESIGN.md) |
| ช่องการ์ตูน ERP Series และ CRM Series | `D:\JHStudio\src\webcomic\build.py` |
| ภาพที่ขึ้นตอนแชร์ลิงก์ | [img/og/](img/og/) หน้าแรกคือ `home.png` บทความใช้ชื่อเดียวกับไฟล์บทความ |
| ระบบค้นเลขผู้เสียภาษี | [worker/vat-proxy.js](worker/vat-proxy.js) |

## หน้าเว็บ

| หน้า | ไฟล์ |
|---|---|
| [หน้าแรก: Business Central](https://www.jwicconsulting.com/) | [index.html](index.html) |
| [Dynamics 365 Sales](https://www.jwicconsulting.com/dynamics-365-sales/) | [dynamics-365-sales/index.html](dynamics-365-sales/index.html) |
| บทความ 17 เรื่อง | [articles/](articles/) |
| [คู่มือ JWIC Thai Localization ภาษาอังกฤษ](https://www.jwicconsulting.com/thai-localization/help/) | [thai-localization/help/index.html](thai-localization/help/index.html) |
| หน้า Support, Privacy policy, Licence agreement ของแอปเดียวกัน | [thai-localization/](thai-localization/) |
| ใบปลิวแนะนำ Business Central และ Localization | [flyer-overview.html](flyer-overview.html) |
| ใบปลิวขอบเขตงานวางระบบ | [flyer-implementation.html](flyer-implementation.html) |
| โปสเตอร์ A4 | [poster.html](poster.html) |
| แบนเนอร์ LinkedIn | [banner.html](banner.html) |
| หน้าที่ขึ้นเมื่อลิงก์ผิด | [404.html](404.html) |

## ส่วนต่าง ๆ ของหน้าแรก

เรียงจากบนลงล่าง ค้นคำในช่องที่สองใน [index.html](index.html)

| ส่วนที่เห็นบนเว็บ | คำที่ใช้ค้น | ภาพและคลิป |
|---|---|---|
| ส่วนบนสุดของหน้า | `id="top"` | `video/month.mp4` |
| Microsoft Dynamics 365 Business Central คืออะไร | `id="services"` | `img/bc-*` |
| JWIC Thai Localization for Business Central | `id="features"` | `img/feat-*`, `video/localization.mp4` |
| ตัวอย่างรายงาน | `id="reports"` | `img/doc-*` |
| ภ.พ.36 | `id="pp36"` | `video/hl-pp36.mp4` |
| ระบบวางบิล | `id="billing-flow"` | `video/hl-billing.mp4` |
| ระบบ VAT Service | `id="vat-service"` | `video/hl-vat.mp4` |
| BOT Exchange Rate API | `id="bot-rate"` | |
| แพ็กเกจและราคา | `id="pricing"` | |
| คำถามที่พบบ่อย | `id="faq"` | |
| About us | `id="about"` | `img/jirapat.webp`, `img/credentials/` |
| ERP Series | `id="erp-series"` | `img/erp-ep1.webp`, `video/erp-ep1.mp4` |
| บทความ | `id="articles"` | `img/thumbs/article-*` |
| ติดต่อเรา | `id="contact"` | `img/line-qr.svg` |

## ส่วนต่าง ๆ ของหน้า Dynamics 365 Sales

ค้นใน [dynamics-365-sales/index.html](dynamics-365-sales/index.html)

| ส่วนที่เห็นบนเว็บ | คำที่ใช้ค้น | ภาพและคลิป |
|---|---|---|
| ส่วนบนสุดของหน้า | `id="top"` | `img/sales-cover.webp`, `video/sales.mp4` |
| ตัวอย่างงานขายเฟอร์นิเจอร์สำนักงาน | `id="sales-follow"` | |
| กราฟ Lead งานใกล้ปิด และยอดขาย | `id="sales-leads"` | |
| JWIC Sales Thailand | `id="sales-thailand"` | |
| คำถามก่อนเริ่มใช้งาน | `id="sales-faq"` | |
| CRM Series | `id="crm-series"` | `img/crm-ep1.webp`, `video/crm-ep1.mp4` |
| บทความเรื่องงานขาย | `id="sales-articles"` | `img/sales-article-*` |
| ติดต่อเรา | `id="contact"` | `img/sales-line-qr.svg` |

## บทความ

แบ่งกลุ่มตามหน้าแรก ที่อยู่บนเว็บคือ `www.jwicconsulting.com/articles/` ตามด้วยชื่อไฟล์

**กำลังเลือก ERP**

| เรื่อง | ไฟล์ |
|---|---|
| ย้ายจากโปรแกรมบัญชีไป ERP | [accounting-to-erp.html](articles/accounting-to-erp.html) |
| Business Central ต่างจากโปรแกรมบัญชีทั่วไปอย่างไร | [business-central-vs-accounting-software.html](articles/business-central-vs-accounting-software.html) |
| งบวางระบบ Business Central ในไทยมีอะไรบ้าง | [business-central-cost-thailand.html](articles/business-central-cost-thailand.html) |
| อัปเกรด Dynamics NAV เป็น Business Central | [nav-to-business-central.html](articles/nav-to-business-central.html) |
| Success by Design | [success-by-design.html](articles/success-by-design.html) |

**ใช้ BC อยู่ อยากให้งานภาษีไทยครบ**

| เรื่อง | ไฟล์ |
|---|---|
| Thai Localization ใน Business Central คืออะไร | [localization-thailand.html](articles/localization-thailand.html) |
| ภ.พ.30 เมื่อกิจการมีหลายสาขา | [pp30-branch-filing.html](articles/pp30-branch-filing.html) |
| ออก 50 ทวิ และเตรียมไฟล์ RD Prep | [wht-50tawi-rdprep.html](articles/wht-50tawi-rdprep.html) |
| ใบวางบิลและวันวางบิล | [billing-note-billing-day.html](articles/billing-note-billing-day.html) |

**ต้นทุน สต็อก และข้อมูลเชื่อมต่อ**

| เรื่อง | ไฟล์ |
|---|---|
| ต้นทุนสินค้า 1 กล่องมาจากไหน | [cost-traceability.html](articles/cost-traceability.html) |
| ทะเบียนทรัพย์สินและ Stock Card แบบไทย | [fixed-asset-register-stock-card.html](articles/fixed-asset-register-stock-card.html) |
| กระทบยอดธนาคารด้วย Copilot | [bank-reconciliation-copilot.html](articles/bank-reconciliation-copilot.html) |
| อัตราแลกเปลี่ยนและวันหยุดธนาคารจาก ธปท. | [bot-exchange-rate-api.html](articles/bot-exchange-rate-api.html) |

**ใช้ CRM กับทีมขาย**

| เรื่อง | ไฟล์ |
|---|---|
| Lead, Account, Opportunity คืออะไร | [sales-terms.html](articles/sales-terms.html) |
| Pipeline, Competitor, Forecast คืออะไร | [pipeline-forecast.html](articles/pipeline-forecast.html) |
| Quotation, Sales Order, Invoice คืออะไร | [quotation-sales-order-invoice.html](articles/quotation-sales-order-invoice.html) |
| วิเคราะห์ Lead: ช่องทางไหนได้ลูกค้าจริง | [lead-analysis.html](articles/lead-analysis.html) |

## คลิปบนเว็บ

ไฟล์อยู่ใน [video/](video/) ชื่อเดียวกันที่ลงท้าย `.webp` คือภาพปก และ `.th.vtt` คือซับไตเติล

| ไฟล์ | อยู่ตรงไหนบนเว็บ | ต้นฉบับ |
|---|---|---|
| `month.mp4` | หน้าแรก ส่วนบนสุด | คลิป "ครบทั้งเดือน" ใน `D:\JHStudio` |
| `localization.mp4` | หน้าแรก ส่วน Thai Localization | คลิป "Localization คืออะไร" ใน `D:\JHStudio` |
| `hl-pp36.mp4`, `hl-billing.mp4`, `hl-vat.mp4` | หน้าแรก ส่วน ภ.พ.36, ระบบวางบิล, VAT Service | `video/raw/` |
| `erp-ep1.mp4` | หน้าแรก ERP Series | คลิป ERP 1 ใน `D:\JHStudio` |
| `sales.mp4` | หน้า Dynamics 365 Sales ส่วนบนสุด | คลิป Dynamics 365 Sales 71 วินาที ใน `D:\JHStudio` |
| `crm-ep1.mp4` | หน้า Dynamics 365 Sales ส่วน CRM Series | คลิป CRM 1 ใน `D:\JHStudio` |
| `hl-cost.mp4`, `ep01-billing.mp4` | ไม่ได้อยู่บนหน้าไหนแล้ว เก็บไว้เพราะลิงก์เดิมยังเปิดได้ | `video/raw/hl-cost.mp4`, คลิป "ระบบวางบิล (EP.01)" ใน `D:\JHStudio` |

ไฟล์เรนเดอร์ แผน และโค้ดของแต่ละคลิป ดูใน `D:\JHStudio\README.md`

## ภาพใน img/

ชั้นบนสุดของ [img/](img/) แยกด้วยคำขึ้นต้นของชื่อไฟล์ ชื่อที่ลงท้าย `-1080` `-900` `-800` `-m` คือภาพเดียวกันขนาดเล็กลงสำหรับจอแคบ

| ชื่อขึ้นต้น หรือโฟลเดอร์ | ภาพอะไร |
|---|---|
| `bc-*` | หน้าจอ Business Central |
| `doc-*` | ฟอร์มและรายงานภาษีในส่วนตัวอย่างรายงาน |
| `feat-*` | ภาพประกอบส่วน Thai Localization |
| `article-sales-*`, `article-lead-*` | ภาพในบทความเรื่องงานขาย |
| `sales-article-*` | ปกบทความบนหน้า Dynamics 365 Sales |
| `sales-cover`, `sales-pipeline`, `sales-forecast`, `sales-deal-tracker` | หน้าจอ Dynamics 365 Sales |
| `copilot-bankrec-*` | บทความกระทบยอดธนาคารด้วย Copilot |
| `erp-ep1`, `crm-ep1` | ช่องการ์ตูน ERP Series และ CRM Series |
| `img/thumbs/` | ภาพย่อของบทความและของตัวอย่างรายงาน |
| `img/og/` | ภาพที่ขึ้นตอนแชร์ลิงก์ |
| `img/brand/` | โลโก้ JWIC |
| `img/credentials/` | ตราใบรับรองและตรา DBD |
| `img/flyer/` | ภาพในใบปลิว |
| `img/season/`, `img/tech/` | ภาพเทศกาล, ไอคอน Business Central |
| `img/originals/` | ต้นฉบับที่ยังไม่ใส่ลายน้ำ และ `make-doc.py` ที่ทำภาพ `doc-*` มีเฉพาะในเครื่อง ไม่อยู่ใน git |

ภาพที่ไม่มีหน้าไหนใช้แล้วยังต้องอยู่ที่เดิม เพราะลิงก์เก่าและไฟล์ PowerPoint ของงานขายยังเรียกใช้

## โฟลเดอร์

ไฟล์ที่ขึ้นเว็บแล้วย้ายหรือเปลี่ยนชื่อไม่ได้ เพราะตำแหน่งไฟล์คือที่อยู่เว็บที่ส่งให้คนอื่นไปแล้ว จัดใหม่ได้เฉพาะโฟลเดอร์ที่ไม่ขึ้นเว็บ

| โฟลเดอร์ที่ขึ้นเว็บ | เก็บอะไร |
|---|---|
| [articles/](articles/) | บทความ |
| [dynamics-365-sales/](dynamics-365-sales/) | หน้า Dynamics 365 Sales |
| [thai-localization/](thai-localization/) | คู่มือและเงื่อนไขของแอป JWIC Thai Localization |
| [img/](img/), [video/](video/) | ภาพ, คลิป |
| [season/](season/) | ภาพเทศกาลที่ส่วนบนสุดของหน้าเว็บ หนึ่งไฟล์ต่อหนึ่งเทศกาล ส่วนคริสต์มาสอยู่ใน `index.html` |
| [css/](css/), [js/](js/) | สไตล์ ฟอนต์ และสคริปต์ที่หลายหน้าใช้ร่วมกัน |
| [credentials/](credentials/) | PDF ใบรับรองของ Microsoft |
| [worker/](worker/) | ตัวกลางไปยังบริการค้นเลขผู้เสียภาษีของกรมสรรพากร |

| โฟลเดอร์ที่ไม่ขึ้นเว็บ | เก็บอะไร |
|---|---|
| [_plans/](_plans/) | ชั้นบนสุดคือแผนที่ยังทำไม่จบ |
| [_plans/done/](_plans/done/) | แผนที่จบแล้ว |
| [_plans/shelf/](_plans/shelf/) | ส่วนที่ถอดออกจากเว็บหรือพักไว้ แต่ละโฟลเดอร์มี README บอกที่มาและไฟล์ข้างใน |
| [.claude/skills/](.claude/skills/) | ขั้นตอนทำงานของ Claude: แก้และขึ้นเว็บ, เขียนบทความ |
| [.github/](.github/) | ตัวตรวจหน้าเว็บที่รันทุกครั้งที่ push |
| `.impeccable/` | บันทึกผลตรวจดีไซน์ |
| `output/` | ภาพทดสอบชั่วคราว ลบได้ตลอด ไม่อยู่ใน git |
