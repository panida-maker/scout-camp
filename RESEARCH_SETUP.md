# วิธีเชื่อมเกมกับ Google Sheet เพื่อเก็บข้อมูลงานวิจัย

เกมเวอร์ชันนี้มีระบบขอความยินยอม (Consent Form) ก่อนเริ่มเล่น ถ้าผู้เล่นกด **"ยินยอม / AGREE"**
เกมจะส่งผลการเล่นไปเก็บไว้ใน Google Sheet ของอาจารย์โดยอัตโนมัติทุกครั้งที่เล่นจบ (ถึงหน้า Ending)
ถ้าผู้เล่นกด **"ไม่ยินยอม / DECLINE"** เกมจะเล่นได้ตามปกติทุกอย่าง แต่จะ**ไม่ส่งข้อมูลอะไรเลย**

เกมเป็นเว็บหน้าเดียว (static site) ไม่มีเซิร์ฟเวอร์ของตัวเอง จึงใช้ **Google Apps Script**
เป็น "ท่อ" รับข้อมูลจากเกมแล้วเขียนลง Google Sheet ให้ — ไม่ต้องเขียนโค้ด แค่ทำตาม 6 ขั้นตอนนี้
(ใช้เวลาประมาณ 5 นาที ทำครั้งเดียวเท่านั้น)

## ขั้นตอนที่ 1 — สร้าง Google Sheet ใหม่

1. ไปที่ [sheets.google.com](https://sheets.google.com) → สร้างสเปรดชีตเปล่าใหม่
2. ตั้งชื่อว่า เช่น "Scout Camp Research Data"

## ขั้นตอนที่ 2 — เปิด Apps Script

1. ในสเปรดชีตนั้น ไปที่เมนู **Extensions (ส่วนขยาย) → Apps Script**
2. จะเปิดหน้าต่างใหม่ขึ้นมา มีไฟล์ `Code.gs` อยู่ว่าง ๆ

## ขั้นตอนที่ 3 — วางโค้ดนี้ลงใน Code.gs

ลบโค้ดเดิมทั้งหมดในไฟล์ `Code.gs` แล้ววางโค้ดนี้แทน:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  // ถ้าแถวแรกยังไม่มีหัวตาราง ให้สร้างให้ก่อน
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "submittedAt", "nickname", "room", "age", "isMinor", "parentName",
      "avatar", "cefrTier", "missionScore", "goldCoins", "ending",
      "totalTimeMs", "vocabClicks", "hintClicks", "thaiClicks",
      "checkpointCorrect", "checkpointWrong", "checkpointHintClicks",
      "missionCorrect", "missionWrong", "hintsUsedInMission", "screenTimeMs_raw"
    ]);
  }

  var data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.submittedAt, data.nickname, data.room, data.age, data.isMinor, data.parentName,
    data.avatar, data.cefrTier, data.missionScore, data.goldCoins, data.ending,
    data.totalTimeMs, data.vocabClicks, data.hintClicks, data.thaiClicks,
    data.checkpointCorrect, data.checkpointWrong, data.checkpointHintClicks,
    data.missionCorrect, data.missionWrong, data.hintsUsedInMission,
    JSON.stringify(data.screenTimeMs)
  ]);

  return ContentService.createTextOutput("OK");
}
```

3. กด 💾 Save (หรือ Ctrl+S)

## ขั้นตอนที่ 4 — Deploy เป็น Web App

1. มุมขวาบน กดปุ่ม **Deploy → New deployment**
2. ที่ "Select type" กดไอคอนเฟือง ⚙️ แล้วเลือก **Web app**
3. ตั้งค่า:
   - Execute as: **Me**
   - Who has access: **Anyone**  ⚠️ (ต้องเลือก Anyone ไม่งั้นเกมจะส่งข้อมูลเข้าไม่ได้ — ไม่มีใครเข้าไปอ่าน/แก้สเปรดชีตได้จากตรงนี้ เพราะ URL นี้รับได้แค่ "เขียนเพิ่มแถว" เท่านั้น)
4. กด **Deploy**
5. ครั้งแรกจะมีหน้า "Authorize access" ขึ้นมา → เลือกบัญชี Google ของอาจารย์ → กด **Advanced** → **Go to (ชื่อโปรเจกต์) (unsafe)** → **Allow**
   (ขึ้นแบบนี้เพราะสคริปต์ยังไม่ได้ verify จาก Google ซึ่งปกติมากสำหรับสคริปต์ส่วนตัวแบบนี้ ไม่มีความเสี่ยง)
6. จะได้ **Web app URL** หน้าตาประมาณ:
   `https://script.google.com/macros/s/AKfycb.../exec`
   **คัดลอก URL นี้ไว้**

## ขั้นตอนที่ 5 — ใส่ URL ลงในเกม

1. เปิดไฟล์ `script.js` ในโฟลเดอร์เกม
2. หาบรรทัดนี้ (อยู่ใกล้ ๆ ด้านบนของไฟล์ ค้นหาคำว่า `RESEARCH_WEBHOOK_URL`):
   ```javascript
   const RESEARCH_WEBHOOK_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";
   ```
3. เปลี่ยนข้อความในเครื่องหมายคำพูดเป็น URL ที่คัดลอกมาจากขั้นตอนที่ 4 เช่น:
   ```javascript
   const RESEARCH_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycb.../exec";
   ```
4. บันทึกไฟล์ แล้วอัปโหลดเกมเวอร์ชันนี้ขึ้น Netlify (หรือที่ที่ใช้อยู่) ใหม่

## ขั้นตอนที่ 6 — ทดสอบ

1. เปิดเกม → กด START → หน้า Consent กรอกข้อมูลแล้วกด "ยินยอม"
2. เล่นจนถึงหน้า Ending
3. เปิด Google Sheet อีกรอบ — ควรมีแถวข้อมูลใหม่ขึ้นมาอัตโนมัติ

## ข้อมูลที่จะถูกบันทึก (ต่อการเล่น 1 ครั้ง)

| คอลัมน์ | ความหมาย |
|---|---|
| nickname, room, age, isMinor, parentName | ข้อมูลผู้เล่นจาก consent form |
| avatar | อวตารที่เลือก |
| cefrTier | ระดับที่ได้จาก placement test (A1/A2/B1/B2) |
| missionScore, goldCoins | คะแนนภารกิจ และเหรียญทองที่ได้ |
| ending | จบแบบไหน (best/mid/low) |
| totalTimeMs | เวลาเล่นรวมทั้งหมด (มิลลิวินาที) |
| vocabClicks / hintClicks / thaiClicks | จำนวนครั้งที่กดปุ่ม Vocabulary / Reading Hint / Thai Support |
| checkpointCorrect / checkpointWrong | ตอบ Reading Checkpoint ถูก/ผิดกี่ครั้ง |
| checkpointHintClicks | ขอคำใบ้ใน Checkpoint กี่ครั้ง |
| missionCorrect / missionWrong | ตอบคำถามภารกิจ (quiz/match/sequence) ถูก/ผิดกี่ครั้ง |
| hintsUsedInMission | ขอคำใบ้ในภารกิจกี่ครั้ง (หัก -10 คะแนนต่อครั้ง) |
| screenTimeMs_raw | เวลาที่ใช้ในแต่ละฉาก (JSON) — ใช้ดูว่าใช้เวลานานตรงไหนบ้าง |

## หมายเหตุด้านจริยธรรมการวิจัย (สำคัญ)

- เกมนี้มีช่องให้กรอก **อายุ** และจะโชว์ช่องให้ผู้ปกครองยินยอมอัตโนมัติถ้าอายุต่ำกว่า 18 ปี
  แต่การยืนยันตัวตนของ "ผู้ปกครอง" ในหน้าเว็บทำได้แค่ให้พิมพ์ชื่อ ไม่ใช่การยืนยันตัวจริง
  **ถ้างานวิจัยนี้ต้องผ่านจริยธรรมการวิจัยในมนุษย์ (IRB/EC) ของมหาวิทยาลัย** ควรปรึกษา
  คณะกรรมการจริยธรรมว่าการขอความยินยอมแบบออนไลน์นี้เพียงพอหรือไม่ หรือต้องมีแบบฟอร์ม
  กระดาษ/ลายเซ็นจากผู้ปกครองเพิ่มเติม
- URL ของ Web App ("Anyone" access) ใช้ได้แค่ "เขียนเพิ่มแถว" เท่านั้น ไม่มีใครใช้ URL นี้
  มาอ่านหรือลบข้อมูลในสเปรดชีตได้ — สเปรดชีตเองยังเป็นส่วนตัวเหมือนเดิม (แชร์กับใครก็ได้ตามปกติ)
- ไม่มีการเก็บชื่อจริง/เลขบัตรประชาชน/ข้อมูลอ่อนไหวอื่น ๆ ในระบบนี้ — เก็บเฉพาะชื่อเล่น/รหัส,
  ห้อง, อายุ ตามที่อาจารย์เลือกไว้
