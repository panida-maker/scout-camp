// ================= MISSION DATA =================

// ---- A1: full 3-part investigation (from teacher's source file) ----
const A1_MISSION = {
  type: "multi",
  stages: [
    {
      kind: "quiz",
      label: "เอกสาร 1 / Document 1",
      title: "Camp Schedule",
      instructionTh: "อ่านตารางกิจกรรมค่าย แล้วตอบคำถาม",
      instructionEn: "Read the camp schedule, then answer the questions.",
      image: "images/ep1-dawn-salute.jpg",
      table: {
        caption: "THARNTHIP WITTAYAKHOM SCHOOL — SCOUT CAMP, DAY 1 (Jan 25, 1998)",
        headers: ["Time", "Activity", "Place"],
        rows: [
          ["07:30 A.M. – 08:00 A.M.", "Sign Up", "Camp Office"],
          ["08:00 A.M. – 08:30 A.M.", "Flag Time and Prayer", "Parade Ground"],
          ["08:30 A.M. – 09:00 A.M.", "Camp Opening", "Main Field"],
          ["09:00 A.M. – 10:00 A.M.", "Team Games", "Activity Area"],
          ["10:30 A.M. – 11:00 A.M.", "Scout Learning", "Learning Area"],
          ["11:00 A.M. – 11:30 A.M.", "Scout Skills", "Training Ground"],
          ["12:00 P.M. – 01:00 P.M.", "Lunch", "Dining Hall"],
          ["01:00 P.M. – 03:00 P.M.", "Walk in the Forest", "Pine Forest Trail"],
          ["03:00 P.M. – 04:30 P.M.", "Scout Test", "Scout Training Area"],
          ["04:30 P.M. – 05:30 P.M.", "Put Up Tents / Shower", "Campsite"],
          ["05:30 P.M. – 06:30 P.M.", "Dinner", "Dining Hall"],
          ["06:30 P.M. – 07:30 P.M.", "Guest Talk", "Main Hall"],
          ["07:30 P.M. – 08:30 P.M.", "Campfire Show Practice", "Campfire Ground"],
          ["08:30 P.M. – 09:00 P.M.", "Night Prayer and News", "Main Field"],
          ["09:00 P.M.", "Bedtime", "Campsite"]
        ]
      },
      questions: [
        {
          q: "What time did the camp opening begin?",
          choices: ["07:30 A.M. – 08:00 A.M.", "08:00 A.M. – 08:30 A.M.", "08:30 A.M. – 09:00 A.M.", "09:00 A.M. – 10:00 A.M."],
          correct: 2,
          hint: "ดูแถวที่สามของตาราง (เวลา 08:30 A.M. – 09:00 A.M.)"
        },
        {
          q: "Which activity started at 10:30 A.M.?",
          choices: ["Walk in the Forest", "Team Games", "Scout Skills", "Scout Learning"],
          correct: 3,
          hint: "ดูแถวเวลา 10:30 A.M. – 11:00 A.M. ในตาราง"
        },
        {
          q: "Where did the students have lunch?",
          choices: ["Dining Hall", "Main Field", "Main Hall", "Campsite"],
          correct: 0,
          hint: "ดูแถวเวลา 12:00 P.M. – 01:00 P.M."
        },
        {
          q: "Where was the walk in the forest?",
          choices: ["Activity Area", "Scout Training Area", "Learning Area", "Pine Forest Trail"],
          correct: 3,
          hint: "ดูแถวเวลา 01:00 P.M. – 03:00 P.M."
        },
        {
          q: "What time must students go to bed?",
          choices: ["07:30 P.M.", "08:30 P.M.", "09:00 P.M.", "10:00 P.M."],
          correct: 2,
          hint: "ดูแถวสุดท้ายของตาราง"
        }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Camp Rules",
      instructionTh: "อ่านกฎของค่าย แล้วหาว่าแต่ละสถานการณ์ทำผิดกฎข้อไหน",
      instructionEn: "Read the camp rules, then find which rule each situation breaks.",
      rules: [
        "Stay with your group.",
        "Keep your tent clean.",
        "Do not play near the river.",
        "Do not go into the forest alone.",
        "Be quiet after 09:00 P.M.",
        "Tell a teacher if you feel sick.",
        "Do not go to the old campsite after 08:00 P.M.",
        "Do not leave the camp at night."
      ],
      situations: [
        {
          text: "It is 10:00 P.M. Ben sings and talks loudly outside his tent.",
          image: "images/ep1-match-quiet.jpg",
          correctRule: "Be quiet after 09:00 P.M.",
          hint: "เกี่ยวกับเวลาที่ต้องเงียบตอนกลางคืน"
        },
        {
          text: "Jack feels sick. He goes to bed but does not tell a teacher.",
          image: "images/ep1-match-sick.jpg",
          correctRule: "Tell a teacher if you feel sick.",
          hint: "เกี่ยวกับการแจ้งครูเมื่อไม่สบาย"
        },
        {
          text: "At night, Emma leaves her friends. She walks around the camp alone.",
          image: "images/ep1-match-alone.jpg",
          correctRule: "Stay with your group.",
          hint: "เกี่ยวกับการอยู่กับกลุ่มเสมอ"
        },
        {
          text: "Mike does not clean his tent. His clothes and food are on the floor.",
          image: "images/ep1-match-tent.jpg",
          correctRule: "Keep your tent clean.",
          hint: "เกี่ยวกับความสะอาดของเต็นท์"
        },
        {
          text: "Lucy and her friends swim and play near the river.",
          image: "images/ep1-match-river.jpg",
          correctRule: "Do not play near the river.",
          hint: "เกี่ยวกับการเล่นน้ำใกล้แม่น้ำ"
        }
      ]
    },
    {
      kind: "sequence",
      label: "เอกสาร 3 / Document 3",
      title: "The Northern Daily — Newspaper",
      instructionTh: "อ่านข่าว แล้วเรียงลำดับเหตุการณ์ให้ถูกต้อง",
      instructionEn: "Read the news article, then arrange the events in the correct order.",
      hint: "เริ่มจากกิจกรรมกองไฟก่อน แล้วค่อยดูว่าใครหายไปทีหลัง",
      image: "images/ep1-newspaper.jpg",
      article: `THE NORTHERN DAILY — MONDAY, JANUARY 26, 1998
LOCAL NEWS • CHIANG MAI

STUDENT MISSING AFTER SCHOOL CAMP

CHIANG MAI — A 17-year-old student named Tawan Meesuk went missing at a school
scout camp on Saturday night, January 24. The camp was in a forest near Chiang Mai.

The campfire started at around 8 p.m. All the students sat around the fire. After the
campfire, they went back to their tents. But one student was missing.

"We looked in all the tents, but we could not find the student," said a teacher. Some
students said they saw the student near the campfire.

The teachers and students looked for the missing student that night. The police came
early on Sunday morning. They looked in the forest and on the paths near the camp.
They found a school bag near some trees, but they could not find the student.`,
      events: [
        "The campfire started.",
        "The students returned to their tents.",
        "The teachers searched all the tents.",
        "The police arrived at the camp.",
        "The police found a school bag near some trees."
      ]
    }
  ]
};

// ---- A2: Trail Scout (80–120 words reading) ----
const A2_MISSION = {
  type: "multi",
  stages: [
{
      "kind": "quiz",
      "label": "เอกสาร 1 / Document 1",
      "title": "Scout Camp Schedule — A2",
      "instructionTh": "อ่านตารางเวลาแล้วเลือกคำตอบที่ตรงกับข้อมูล",
      "instructionEn": "Read the schedule and choose the best answer.",
      "image": "images/ep1-dawn-salute.jpg",
      "table": {
        "caption": "THARNTHIP WITTAYAKHOM SCHOOL — SCOUT CAMP DAY 1 — January 25, 1998",
        "headers": [
          "Time",
          "Activity",
          "Place"
        ],
        "rows": [
          ["07:30 A.M. – 08:00 A.M.", "Registration", "Camp Office"],
          ["08:00 A.M. – 08:30 A.M.", "Flag Ceremony and Prayer", "Parade Ground"],
          ["08:30 A.M. – 09:00 A.M.", "Opening Ceremony", "Main Field"],
          ["09:00 A.M. – 10:00 A.M.", "Team Games", "Activity Area"],
          ["10:30 A.M. – 11:00 A.M.", "Scout Learning", "Learning Area"],
          ["11:00 A.M. – 11:30 A.M.", "Scout Skills", "Training Ground"],
          ["12:00 P.M. – 01:00 P.M.", "Lunch", "Dining Hall"],
          ["01:00 P.M. – 03:00 P.M.", "Forest Walk", "Pine Forest Trail"],
          ["03:00 P.M. – 04:30 P.M.", "Scout Assessment", "Scout Training Area"],
          ["04:30 P.M. – 05:30 P.M.", "Tent Preparation", "Campsite"],
          ["05:30 P.M. – 06:30 P.M.", "Dinner", "Dining Hall"],
          ["06:30 P.M. – 07:30 P.M.", "Guest Talk", "Main Hall"],
          ["07:30 P.M. – 08:30 P.M.", "Campfire Practice", "Campfire Ground"],
          ["08:30 P.M. – 09:00 P.M.", "Evening Prayer", "Main Field"],
          ["09:00 P.M.", "Bedtime", "Campsite"]
        ]
      },
      "questions": [
        { "q": "Where should a student go at 07:45 A.M.?", "choices": ["Parade Ground","Camp Office","Main Field","Training Ground"], "correct": 1, "hint": "ดูเวลา Registration ในแถวแรก" },
        { "q": "Which activity comes just before Scout Skills?", "choices": ["Team Games","Forest Walk","Opening Ceremony","Scout Learning"], "correct": 3, "hint": "ดูรายการที่อยู่ก่อน 11:00 A.M. น." },
        { "q": "Which statement about the Forest Walk is correct?", "choices": ["It begins after lunch at the Pine Forest Trail.","It starts at 10:30 A.M. in the Learning Area.","It takes place before lunch at the Main Field.","It starts at 03:00 P.M. in the Activity Area."], "correct": 0, "hint": "ดูเวลาเริ่มและสถานที่ของ Forest Walk" },
        { "q": "How long is the Scout Assessment?", "choices": ["30 minutes","1 hour","1 hour and 30 minutes","2 hours"], "correct": 2, "hint": "นับเวลาจาก 03:00 P.M. ถึง 04:30 P.M." },
        { "q": "Which two activities take place at the Main Field?", "choices": ["Team Games and Dinner","Opening Ceremony and Evening Prayer","Flag Ceremony and Scout Skills","Campfire Practice and Lunch"], "correct": 1, "hint": "หาแถวที่ Place เป็น Main Field สองครั้ง" }
      ]
    },
{
      "kind": "match",
      "label": "เอกสาร 2 / Document 2",
      "title": "Scout Camp Rules — A2",
      "instructionTh": "อ่านกฎแล้วจับคู่สถานการณ์กับกฎที่ถูกละเมิด",
      "instructionEn": "Read the camp rules. Match each situation to the rule that was broken.",
      "image": "images/ep1-room-mystery.jpg",
      "rules": [
        "Always stay with your group during camp activities.",
        "Keep your tent and belongings clean and tidy.",
        "Do not swim or play near the river without a teacher.",
        "Do not enter the forest alone, especially after dark.",
        "Be quiet after 09:00 P.M. so that other students can sleep.",
        "Tell a teacher immediately if you feel sick or get hurt.",
        "Do not visit the old campsite after 08:00 P.M., even with friends.",
        "Do not leave the camp area at night without a teacher’s permission."
      ],
      "situations": [
        { "text": "Ben sings loudly outside his tent at 10:00 P.M.", "correctRule": "Be quiet after 09:00 P.M. so that other students can sleep.", "hint": "ดูข้อกำหนดเรื่องเวลาห้ามส่งเสียงดัง" },
        { "text": "Jack feels ill but goes to sleep without telling a teacher.", "correctRule": "Tell a teacher immediately if you feel sick or get hurt.", "hint": "เมื่อไม่สบายต้องแจ้งใคร" },
        { "text": "Emma leaves her group during a camp activity and walks away.", "correctRule": "Always stay with your group during camp activities.", "hint": "กฎใดเกี่ยวกับการอยู่กับกลุ่ม" },
        { "text": "Mike leaves his clothes and food all over the tent floor.", "correctRule": "Keep your tent and belongings clean and tidy.", "hint": "สังเกตคำว่า clean and tidy" },
        { "text": "Lucy plays near the river while no teacher is watching.", "correctRule": "Do not swim or play near the river without a teacher.", "hint": "กฎใดกำหนดให้มีครูดูแลบริเวณแม่น้ำ" }
      ]
    },
{
      "kind": "sequence",
      "label": "เอกสาร 3 / Document 3",
      "title": "The Northern Daily — Student Missing (A2)",
      "instructionTh": "อ่านข่าวแล้วเรียงเหตุการณ์ตามลำดับที่เกิดขึ้น ตั้งแต่แรกจนถึงสุดท้าย",
      "instructionEn": "Read the report and put the five events in chronological order.",
      "image": "images/ep1-newspaper.jpg",
      "hint": "สังเกตคำบอกเวลา: began, later, checked, early on Sunday, found",
      "article": "THE NORTHERN DAILY — MONDAY, JANUARY 26, 1998\nSTUDENT MISSING AFTER SCHOOL CAMP\nCHIANG MAI — A 17-year-old student named Tawan Meesuk disappeared at a school scout camp near Chiang Mai on Saturday night, January 24.\nThe campfire began at about 08:00 P.M. Students enjoyed the activities and later returned to their tents. Teachers checked the tents, but Tawan was not there. Some students remembered seeing him near the campfire.\nPolice arrived early on Sunday morning. They searched the forest paths and found a school bag beside some trees. They still could not find Tawan. The search continued because nobody knew what had happened.",
      "events": [
        "The campfire began at about 08:00 P.M.",
        "The students returned to their tents.",
        "Teachers checked the tents and discovered Tawan was missing.",
        "The police arrived early on Sunday morning.",
        "The police found a school bag beside some trees."
      ]
    }
  ]
};

const EP2_A2_MISSION = {
  type: "multi",
  stages: [
{
      "kind": "match",
      "label": "EP2 — เอกสาร 1 / Document 1",
      "title": "Old Library Safety and Archive Rules — A2",
      "instructionTh": "อ่านข้อปฏิบัติในการสำรวจห้องสมุดเก่า แล้วจับคู่สถานการณ์กับข้อที่ถูกละเมิด",
      "instructionEn": "Read the old-library instructions and match each situation to the rule it breaks.",
      "image": "images/ep2-bell-tower.jpg",
      "rules": [
        "Keep your flashlight on when you walk in the old building.",
        "Stay with a friend while you look for information.",
        "Do not touch broken glass or damaged furniture.",
        "Ask a teacher before opening a locked cupboard.",
        "Write down the title and date of each document you find.",
        "Put old papers back in their folders after reading them.",
        "Do not go upstairs to the closed third floor.",
        "Tell a teacher if you find something dangerous."
      ],
      "situations": [
        { "text": "Mina walks into the dark library alone to find a book.", "correctRule": "Stay with a friend while you look for information.", "hint": "ลองหากฎที่บอกว่าไม่ควรเข้าไปสำรวจตามลำพัง" },
        { "text": "Dan finds a letter dated 1998, but he forgets to record its date.", "correctRule": "Write down the title and date of each document you find.", "hint": "หากฎเกี่ยวกับชื่อและวันที่บนเอกสาร" },
        { "text": "Nok sees a locked cupboard and opens it without asking a teacher.", "correctRule": "Ask a teacher before opening a locked cupboard.", "hint": "ตู้ที่ล็อกอยู่ต้องได้รับอนุญาตก่อน" },
        { "text": "Pete climbs the stairs to the third floor, although the floor is closed.", "correctRule": "Do not go upstairs to the closed third floor.", "hint": "มองหาข้อห้ามเรื่องชั้นสาม" },
        { "text": "Sara sees broken glass and picks it up with her bare hands.", "correctRule": "Do not touch broken glass or damaged furniture.", "hint": "แก้วแตกเป็นสิ่งที่ไม่ควรจับ" }
      ]
    },
{
      "kind": "quiz",
      "label": "EP2 — เอกสาร 2 / Document 2",
      "title": "The Scratched Name — Library Evidence (A2)",
      "image": "images/ep2-old-office.jpg",
      "instructionTh": "อ่านบันทึกหลักฐานจากห้องสมุดเก่า แล้วตอบคำถามโดยอ้างอิงข้อมูลในบทอ่าน",
      "instructionEn": "Read the library evidence and choose the best supported answer.",
      "text": "OLD SCHOOL LIBRARY — YEARBOOK NOTES, 1998\nThe power went out at the camp, so your group used a flashlight to enter the old library. A photograph showed seven scouts from Group 7. However, only six names were printed below it. One name was covered by a dark mark.\nBeside the photograph was another news cutting. It said that a small fire had damaged the old school building and that nobody was hurt. This was different from the earlier report about a missing scout. Your friend found a small brass lantern inside a cupboard. When the lantern shone on the page, some faded letters became easier to see.\nYou still could not read the missing name. A note told you to solve five word clues to find the word that would help you use the lantern.",
      "questions": [
        { "q": "How many scouts are shown in the photograph?", "choices": ["Five","Six","Seven","Eight"], "correct": 2, "hint": "นับจำนวนลูกเสือในภาพที่บันทึกกล่าวถึง" },
        { "q": "What is unusual about the names below the photograph?", "choices": ["There are eight names.","There are only six names.","There are no names.","They are all new names."], "correct": 1, "hint": "เปรียบเทียบจำนวนคนในภาพกับจำนวนชื่อ" },
        { "q": "What did the second news cutting report?", "choices": ["The library opened again.","All tents were lost.","A student returned home.","A small fire damaged the building."], "correct": 3, "hint": "มองหาประโยคเกี่ยวกับ fire" },
        { "q": "What helped the students see the faded letters?", "choices": ["A brass lantern","A radio","A map","A clock"], "correct": 0, "hint": "สิ่งใดส่องแสงลงบนหน้าเอกสาร" },
        { "q": "Why should the students read both reports?", "choices": ["To learn new songs","To prepare dinner","To compare information about the camp","To count the tents"], "correct": 2, "hint": "ข่าวสองฉบับให้ข้อมูลแตกต่างกัน" }
      ]
    },
{
      "kind": "code",
      "label": "EP2 — เอกสาร 3 / Document 3",
      "title": "The Lantern Cipher — A2",
      "image": "images/ep2-supply-room.jpg",
      "instructionTh": "เติมคำตอบให้ครบทุกข้อ ช่องสีส้มที่อ่านจากบนลงล่างคือโค้ดลับที่ซ่อนอยู่",
      "instructionEn": "Fill in each answer. The highlighted (orange) boxes, read top to bottom, reveal the hidden code.",
      "code": "LIGHT",
      "downClueEn": "Five answers describe objects or places in the camp story. Use one highlighted letter from each answer to discover what makes faded writing visible.",
      "downClueTh": "ตอบคำศัพท์เกี่ยวกับค่าย แล้วอ่านตัวอักษรที่ไฮไลต์จากบนลงล่างเพื่อหาคำบอกวิธีทำให้ข้อความที่เลือนหายมองเห็นได้",
      "entries": [
        { "num": 1, "clueEn": "A portable lamp with a handle, found in the old cupboard.", "clueTh": "ตะเกียงที่ถือได้", "answer": "LANTERN", "highlightIndex": 0 },
        { "num": 2, "clueEn": "A bright, hot thing that damaged the old building.", "clueTh": "สิ่งที่ลุกไหม้อาคาร", "answer": "FIRE", "highlightIndex": 1 },
        { "num": 3, "clueEn": "A door or opening in a fence.", "clueTh": "ประตูทางเข้าในรั้ว", "answer": "GATE", "highlightIndex": 0 },
        { "num": 4, "clueEn": "A large room where students meet for activities.", "clueTh": "ห้องโถงสำหรับกิจกรรม", "answer": "HALL", "highlightIndex": 0 },
        { "num": 5, "clueEn": "A small shelter made of cloth where scouts sleep.", "clueTh": "ที่พักผ้าใบของลูกเสือ", "answer": "TENT", "highlightIndex": 0 }
      ]
    }
  ]
};

const B1_MISSION = {
  type: "multi",
  stages: [
{
      "kind": "quiz",
      "label": "เอกสาร 1 / Document 1",
      "title": "Scout Camp Schedule — B1",
      "instructionTh": "อ่านตาราง เปรียบเทียบช่วงเวลา และเลือกข้อสรุปที่ถูกต้อง",
      "instructionEn": "Examine the schedule, compare activities, and choose the best answer.",
      "image": "images/ep1-dawn-salute.jpg",
      "table": {
        "caption": "THARNTHIP WITTAYAKHOM SCHOOL — SCOUT CAMP DAY 1 — January 25, 1998",
        "headers": ["Time", "Activity", "Place"],
        "rows": [
          ["07:30 A.M. – 08:00 A.M.", "Registration", "Camp Office"],
          ["08:00 A.M. – 08:30 A.M.", "Flag Ceremony and Prayer", "Parade Ground"],
          ["08:30 A.M. – 09:00 A.M.", "Opening Ceremony", "Main Field"],
          ["09:00 A.M. – 10:00 A.M.", "Team Games", "Activity Area"],
          ["10:30 A.M. – 11:00 A.M.", "Scout Learning", "Learning Area"],
          ["11:00 A.M. – 11:30 A.M.", "Scout Skills", "Training Ground"],
          ["12:00 P.M. – 01:00 P.M.", "Lunch", "Dining Hall"],
          ["01:00 P.M. – 03:00 P.M.", "Forest Walk", "Pine Forest Trail"],
          ["03:00 P.M. – 04:30 P.M.", "Scout Assessment", "Scout Training Area"],
          ["04:30 P.M. – 05:30 P.M.", "Tent Preparation", "Campsite"],
          ["05:30 P.M. – 06:30 P.M.", "Dinner", "Dining Hall"],
          ["06:30 P.M. – 07:30 P.M.", "Guest Talk", "Main Hall"],
          ["07:30 P.M. – 08:30 P.M.", "Campfire Practice", "Campfire Ground"],
          ["08:30 P.M. – 09:00 P.M.", "Evening Prayer", "Main Field"],
          ["09:00 P.M.", "Bedtime", "Campsite"]
        ]
      },
      "questions": [
        { "q": "What activity was scheduled at 02:00 P.M.?", "choices": ["Scout Assessment","Guest Talk","Forest Walk","Tent Preparation"], "correct": 2, "hint": "02:00 P.M. อยู่ในช่วงเวลาใด" },
        { "q": "What was scheduled between the Forest Walk and Tent Preparation?", "choices": ["Scout Assessment","Team Games","Lunch","Campfire Practice"], "correct": 0, "hint": "ดูแถวที่คั่นระหว่าง 01:00 P.M. – 03:00 P.M. และ 04:30 P.M. – 05:30 P.M." },
        { "q": "Which statement is correct about the evening programme?", "choices": ["Dinner was after the Guest Talk.","Evening Prayer began before Campfire Practice.","Bedtime was before Campfire Practice.","Campfire Practice was before Evening Prayer."], "correct": 3, "hint": "เทียบช่วงเวลาตั้งแต่ 05:30 P.M. เป็นต้นไป" },
        { "q": "How long was it from the end of the Forest Walk to the start of Campfire Practice?", "choices": ["3 hours","4 hours and 30 minutes","5 hours","6 hours"], "correct": 1, "hint": "นับเวลาจาก 03:00 P.M. ถึง 07:30 P.M." },
        { "q": "What can the schedule tell a student with certainty?", "choices": ["Which students really attended each activity","Why Group 7 became mysterious","The planned times and places of activities","What Mr. Wichai personally believed"], "correct": 2, "hint": "ตารางคือแผนกิจกรรม ไม่ใช่หลักฐานการเข้าร่วมจริง" }
      ]
    },
{
      "kind": "match",
      "label": "เอกสาร 2 / Document 2",
      "title": "Scout Camp Safety Rules — B1",
      "instructionTh": "อ่านข้อกำหนดแล้วจับคู่กรณีที่ละเมิดกฎ",
      "instructionEn": "Match each situation to the camp rule it violates.",
      "image": "images/ep1-room-mystery.jpg",
      "rules": [
        "Students must remain with their assigned groups during all activities.",
        "Tents and personal belongings must be kept clean and organised.",
        "Students are not allowed to swim or play near the river without teacher supervision.",
        "Nobody may enter the forest alone, particularly after sunset.",
        "Students must remain quiet after 09:00 P.M. so that everyone can rest.",
        "Students who become ill or injured must inform a teacher immediately.",
        "Students must not visit the old campsite after 08:00 P.M., even if accompanied by friends.",
        "Students may not leave the camp area at night without a teacher’s permission."
      ],
      "situations": [
        { "text": "A student leaves the camp at midnight without permission.", "correctRule": "Students may not leave the camp area at night without a teacher’s permission.", "hint": "มองหาข้อกำหนดเรื่อง leaving the camp area" },
        { "text": "A student explores the forest alone after sunset.", "correctRule": "Nobody may enter the forest alone, particularly after sunset.", "hint": "กฎมีคำว่า forest alone และ after sunset" },
        { "text": "A student hides an injury from the teacher.", "correctRule": "Students who become ill or injured must inform a teacher immediately.", "hint": "พิจารณาคำว่า injured" },
        { "text": "A student talks loudly outside the tent at 10:00 P.M.", "correctRule": "Students must remain quiet after 09:00 P.M. so that everyone can rest.", "hint": "quiet after 09:00 P.M." },
        { "text": "A group visits the old campsite at 08:45 P.M.", "correctRule": "Students must not visit the old campsite after 08:00 P.M., even if accompanied by friends.", "hint": "ถึงจะมากับเพื่อนก็เข้าพื้นที่หลัง 08:00 P.M. ไม่ได้" }
      ]
    },
{
      "kind": "sequence",
      "label": "เอกสาร 3 / Document 3",
      "title": "The Northern Daily — Student Disappears (B1)",
      "instructionTh": "อ่านข่าวแล้วเรียงเหตุการณ์ตามลำดับที่เกิดขึ้น ตั้งแต่แรกจนถึงสุดท้าย",
      "instructionEn": "Read the report and put the five events in chronological order.",
      "image": "images/ep1-newspaper.jpg",
      "hint": "ใช้คำว่า after, when, early on Sunday, during the search เพื่อจัดลำดับ",
      "article": "THE NORTHERN DAILY — MONDAY, JANUARY 26, 1998\nSTUDENT DISAPPEARS DURING SCOUT CAMP\nCHIANG MAI — A 17-year-old student named Tawan Meesuk has been reported missing after a school scout camp near Chiang Mai on Saturday night, January 24.\nThe campfire programme began at approximately 08:00 P.M. Students gathered around the fire for games and performances. After the programme finished, they returned to their tents. When the teachers checked the students, they discovered that Tawan was missing.\nSeveral students remembered seeing him near the campfire earlier that evening, but nobody could explain where he had gone. Teachers searched the tents and the nearby area without success.\nLocal police arrived early on Sunday morning and searched forest paths near the campsite. Officers discovered a school bag beside some trees. However, they could not confirm whether the bag explained Tawan’s disappearance.\nThe school asked parents to remain calm. The search continued, and police had not yet established what had happened to the missing student.",
      "events": [
        "The campfire programme began at approximately 08:00 P.M.",
        "Students returned to their tents when the programme ended.",
        "Teachers discovered Tawan was missing and searched nearby.",
        "Police arrived early on Sunday morning.",
        "Police discovered a school bag beside some trees."
      ]
    }
  ]
};

const EP2_B1_MISSION = {
  type: "multi",
  stages: [
{
      "kind": "match",
      "label": "EP2 — เอกสาร 1 / Document 1",
      "title": "Old Library Safety and Archive Rules — B1",
      "image": "images/ep2-bell-tower.jpg",
      "instructionTh": "อ่านข้อปฏิบัติในการสำรวจห้องสมุดเก่า แล้วจับคู่สถานการณ์กับข้อที่ถูกละเมิด",
      "instructionEn": "Read the old-library instructions and match each situation to the rule it breaks.",
      "rules": [
        "Carry a working light whenever you enter an unlit room.",
        "Explore the old building in pairs and report where you are going.",
        "Leave damaged objects untouched and warn other group members.",
        "Ask permission before opening any locked storage area.",
        "Record each document’s date, source, and exact wording before making a claim.",
        "Return borrowed archive materials in their original order.",
        "Do not cross the barrier to the closed third floor.",
        "Report any new hazard to the supervising teacher immediately."
      ],
      "situations": [
        { "text": "Ben says an unsigned note proves the whole story, although he has not recorded where the note came from.", "correctRule": "Record each document’s date, source, and exact wording before making a claim.", "hint": "กฎใดให้ตรวจสอบที่มาและคำพูดของเอกสารก่อนสรุป" },
        { "text": "Maya enters the library with a partner but tells nobody where they are going.", "correctRule": "Explore the old building in pairs and report where you are going.", "hint": "การมีเพื่อนอย่างเดียวเพียงพอหรือไม่" },
        { "text": "Tom puts three old documents back in a different order, making the timeline harder to follow.", "correctRule": "Return borrowed archive materials in their original order.", "hint": "ลำดับเอกสารมีผลต่อการสืบค้น" },
        { "text": "Nina opens a locked cabinet because she believes it might contain useful evidence.", "correctRule": "Ask permission before opening any locked storage area.", "hint": "ความสงสัยไม่ใช่ใบอนุญาต" },
        { "text": "Leo steps across a warning barrier to examine the staircase leading upstairs.", "correctRule": "Do not cross the barrier to the closed third floor.", "hint": "หาแนวกั้นที่ห้ามข้าม" }
      ]
    },
{
      "kind": "quiz",
      "label": "EP2 — เอกสาร 2 / Document 2",
      "title": "The Scratched Name — Library Evidence (B1)",
      "image": "images/ep2-old-office.jpg",
      "instructionTh": "อ่านบันทึกหลักฐานจากห้องสมุดเก่า แล้วตอบคำถามโดยอ้างอิงข้อมูลในบทอ่าน",
      "instructionEn": "Read the library evidence and choose the best supported answer.",
      "text": "FROM THE 1998 YEARBOOK — GROUP 7\nWhen the lights went out, your friends followed the compass to the old library on the second floor. The wooden stairs creaked beneath their feet. Inside, a yearbook lay beside a newspaper clipping and an unsigned handwritten note.\nThe photograph in the yearbook showed seven members of Group 7, yet the caption named only six. The space where the first name should have appeared was badly scratched. If someone had made an ordinary printing mistake, the missing name would probably have been left blank rather than deliberately damaged.\nThe clipping described a fire in the school building and claimed that no one had been injured. However, the newspaper you discovered earlier described a missing scout on the same weekend. Both articles offered information, but neither explained why the school records seemed incomplete.\nA friend found a brass lantern in an unlocked display cabinet. When its light passed over the damaged caption, a few hidden strokes appeared. They were not enough to identify the student. A note inside the lantern case offered five vocabulary clues and a message: “The answer tells you what the truth still needs.”",
      "questions": [
        { "q": "What is the main problem with the yearbook caption?", "choices": ["It lists a different school.","It identifies more scouts than the picture shows.","It names fewer scouts than the photograph shows.","It gives the wrong camp address."], "correct": 2, "hint": "เปรียบเทียบจำนวนคนในภาพและจำนวนชื่อ" },
        { "q": "Why does the scratched space seem more suspicious than a simple omission?", "choices": ["It appears to have been deliberately damaged.","It is printed in a small font.","It was written in another language.","It was placed beside a map."], "correct": 0, "hint": "ดูความแตกต่างระหว่าง blank กับ deliberately damaged" },
        { "q": "Which statement is safest after reading the two newspaper articles?", "choices": ["The missing scout started the fire.","No scout could have been missing.","Both articles are certainly false.","The accounts raise questions that need further evidence."], "correct": 3, "hint": "ข้อมูลขัดกันยังพิสูจน์สาเหตุไม่ได้" },
        { "q": "What happened when the lantern lit the damaged caption?", "choices": ["The photograph disappeared.","Some hidden marks became visible.","The yearbook caught fire.","All seven names appeared clearly."], "correct": 1, "hint": "แสงทำให้เห็นบางส่วน ไม่ใช่ทั้งหมด" },
        { "q": "Which source would best help establish who was in Group 7?", "choices": ["A camp menu","A weather forecast","A complete attendance register","A forest trail map"], "correct": 2, "hint": "ต้องการหลักฐานรายชื่อสมาชิก" }
      ]
    },
{
      "kind": "code",
      "label": "EP2 — เอกสาร 3 / Document 3",
      "title": "The Lantern Cipher — B1",
      "image": "images/ep2-supply-room.jpg",
      "instructionTh": "เติมคำตอบให้ครบทุกข้อ ช่องสีส้มที่อ่านจากบนลงล่างคือโค้ดลับที่ซ่อนอยู่",
      "instructionEn": "Fill in each answer. The highlighted (orange) boxes, read top to bottom, reveal the hidden code.",
      "code": "LIGHT",
      "downClueEn": "The answer is a five-letter word describing what the damaged record still needs. Collect the highlighted letters in order.",
      "downClueTh": "คำลับ 5 ตัวอักษรบอกสิ่งที่ต้องใช้เพื่ออ่านข้อความเลือนราง รวบรวมตัวอักษรที่กำหนดจากทุกคำตอบ",
      "entries": [
        { "num": 1, "clueEn": "An object that gives portable illumination without electricity.", "clueTh": "อุปกรณ์ให้แสงสว่างแบบพกพา", "answer": "LANTERN", "highlightIndex": 0 },
        { "num": 2, "clueEn": "A written record made each day about personal experiences.", "clueTh": "บันทึกประจำวัน", "answer": "DIARY", "highlightIndex": 1 },
        { "num": 3, "clueEn": "A written or printed notice that gives information or directions.", "clueTh": "ป้ายประกาศหรือเครื่องหมายบอกข้อมูล", "answer": "SIGN", "highlightIndex": 2 },
        { "num": 4, "clueEn": "A large indoor space used for meetings or activities.", "clueTh": "ห้องโถงสำหรับจัดกิจกรรม", "answer": "HALL", "highlightIndex": 0 },
        { "num": 5, "clueEn": "The tall school structure that contains the bell.", "clueTh": "หอสูงที่แขวนระฆัง", "answer": "TOWER", "highlightIndex": 0 }
      ]
    }
  ]
};

const B2_MISSION = {
  type: "multi",
  stages: [
{
      "kind": "quiz",
      "label": "เอกสาร 1 / Document 1",
      "title": "Scout Schedule and an Unsigned Note — B2",
      "instructionTh": "ตรวจสอบตารางและบันทึกที่ไม่ลงชื่อ แล้วแยกแผนงานจากหลักฐานการเข้าร่วมจริง",
      "instructionEn": "Evaluate the schedule and an unsigned note. Choose only conclusions justified by the evidence.",
      "image": "images/ep1-dawn-salute.jpg",
      "table": {
        "caption": "THARNTHIP WITTAYAKHOM SCHOOL — SCOUT CAMP DAY 1 — January 25, 1998",
        "note": "Unsigned note: \"Group 7 was supposed to attend the evening activities with the other groups. However, I cannot remember seeing them after dinner.\" The note has no signature or date.",
        "headers": ["Time", "Activity", "Place"],
        "rows": [
          ["07:30 A.M. – 08:00 A.M.", "Registration", "Camp Office"],
          ["08:00 A.M. – 08:30 A.M.", "Flag Ceremony and Prayer", "Parade Ground"],
          ["08:30 A.M. – 09:00 A.M.", "Opening Ceremony", "Main Field"],
          ["09:00 A.M. – 10:00 A.M.", "Team Games", "Activity Area"],
          ["10:30 A.M. – 11:00 A.M.", "Scout Learning", "Learning Area"],
          ["11:00 A.M. – 11:30 A.M.", "Scout Skills", "Training Ground"],
          ["12:00 P.M. – 01:00 P.M.", "Lunch", "Dining Hall"],
          ["01:00 P.M. – 03:00 P.M.", "Forest Walk", "Pine Forest Trail"],
          ["03:00 P.M. – 04:30 P.M.", "Scout Assessment", "Scout Training Area"],
          ["04:30 P.M. – 05:30 P.M.", "Tent Preparation", "Campsite"],
          ["05:30 P.M. – 06:30 P.M.", "Dinner", "Dining Hall"],
          ["06:30 P.M. – 07:30 P.M.", "Guest Talk", "Main Hall"],
          ["07:30 P.M. – 08:30 P.M.", "Campfire Practice", "Campfire Ground"],
          ["08:30 P.M. – 09:00 P.M.", "Evening Prayer", "Main Field"],
          ["09:00 P.M.", "Bedtime", "Campsite"]
        ]
      },
      "questions": [
        { "q": "Which conclusion is directly supported by the schedule?", "choices": ["Group 7 did not attend the evening programme.","The campfire was cancelled due to bad weather.","Activities were planned to continue until bedtime at 9:00 p.m.","Mr. Wichai personally supervised every activity."], "correct": 2, "hint": "ตารางระบุเพียงกิจกรรมที่วางแผนไว้" },
        { "q": "Why should the handwritten note be treated cautiously?", "choices": ["Its author and date cannot be verified.","It uses difficult vocabulary.","It mentions an activity absent from the schedule.","It was written on paper."], "correct": 0, "hint": "พิจารณาว่าใครเขียนและเขียนเมื่อใด" },
        { "q": "Which additional source would best verify whether Group 7 attended the evening activities?", "choices": ["A forest equipment list","A map of the dining hall","A description of the weather","An evening attendance register"], "correct": 3, "hint": "หลักฐานใดบันทึกการมาร่วมกิจกรรมจริง" },
        { "q": "What is the clearest difference between the schedule and the note?", "choices": ["Only the note mentions students.","The schedule records a plan; the note reports an uncertain recollection.","The schedule contains opinions; the note contains confirmed facts.","The schedule is a witness interview."], "correct": 1, "hint": "แยกแผนที่กำหนดไว้กับความทรงจำที่ยังตรวจสอบไม่ได้" },
        { "q": "Which claim is not established by these materials?", "choices": ["The Forest Walk was planned for after lunch.","Campfire Practice was planned for 7:30 p.m.","All Group 7 members actually attended Campfire Practice.","Bedtime was listed at 9:00 p.m."], "correct": 2, "hint": "คำว่า actually ต้องใช้หลักฐานการเข้าร่วม" }
      ]
    },
{
      "kind": "match",
      "label": "เอกสาร 2 / Document 2",
      "title": "Safety Regulations: Evidence and Uncertainty — B2",
      "instructionTh": "อ่านกฎอย่างละเอียดแล้วจับคู่สถานการณ์กับข้อกำหนดที่เกี่ยวข้อง",
      "instructionEn": "Match each incident with the precise regulation it violates.",
      "image": "images/ep1-room-mystery.jpg",
      "rules": [
        "Students must remain with their assigned groups unless a teacher gives permission to separate.",
        "All tents and personal belongings must be kept clean and properly organised.",
        "Activities near the river require direct teacher supervision.",
        "Students are prohibited from entering the forest alone, particularly after sunset.",
        "Quiet hours begin at 9:00 p.m.; students must remain in their designated sleeping areas.",
        "Any illness, accident or injury must be reported immediately to a responsible teacher.",
        "Access to the old campsite is prohibited after 8:00 p.m., even when students are accompanied by friends.",
        "Students must not leave the camp boundaries at night without explicit teacher permission."
      ],
      "situations": [
        { "text": "At 8:30 p.m., several scouts enter the old campsite together. Which rule applies despite their being in a group?", "correctRule": "Access to the old campsite is prohibited after 8:00 p.m., even when students are accompanied by friends.", "hint": "คำว่า even when accompanied by friends เป็นกุญแจ" },
        { "text": "A student with a twisted ankle hides the injury from supervisors.", "correctRule": "Any illness, accident or injury must be reported immediately to a responsible teacher.", "hint": "ดู illness, accident or injury" },
        { "text": "A scout enters the forest alone after sunset to investigate a rumour.", "correctRule": "Students are prohibited from entering the forest alone, particularly after sunset.", "hint": "ห้ามเข้าป่าคนเดียวโดยเฉพาะหลังพระอาทิตย์ตก" },
        { "text": "A student leaves the camp boundary at midnight without approval.", "correctRule": "Students must not leave the camp boundaries at night without explicit teacher permission.", "hint": "สังเกต explicit teacher permission" },
        { "text": "A student separates from their assigned group without asking anyone.", "correctRule": "Students must remain with their assigned groups unless a teacher gives permission to separate.", "hint": "ดู unless a teacher gives permission" }
      ]
    },
{
      "kind": "sequence",
      "label": "เอกสาร 3 / Document 3",
      "title": "The Northern Daily — Evidence Timeline (B2)",
      "instructionTh": "อ่านข่าวแล้วเรียงเหตุการณ์ตามลำดับที่เกิดขึ้น ตั้งแต่แรกจนถึงสุดท้าย",
      "instructionEn": "Read the report and put the five events in chronological order.",
      "image": "images/ep1-newspaper.jpg",
      "hint": "แยกสิ่งที่เกิดตามลำดับจากข้อสรุปที่ยังไม่มีหลักฐาน และดูคำบอกเวลาในข่าว",
      "article": "THE NORTHERN DAILY — MONDAY, JANUARY 26, 1998\nMISSING SCOUT REMAINS UNFOUND AS SEARCH CONTINUES\nCHIANG MAI — Local authorities are continuing their search for a 17-year-old student who disappeared during a school scout camp near Chiang Mai on Saturday night, January 24, 1998.\nThe missing student, identified as Tawan Meesuk, was taking part in an organised outdoor programme. According to the school’s initial statement, campfire activities began at approximately 8:00 p.m. When the programme ended, most students returned to their assigned tents. Teachers subsequently discovered that Tawan was missing.\nSeveral students reported seeing him near the campfire earlier that evening. However, their accounts did not establish precisely when or where he was last seen. A teacher involved in the search said staff had checked the tents and surrounding area before contacting local authorities. These searches failed to locate him.\nPolice officers arrived early on Sunday morning and extended the search to nearby forest paths. They discovered a school bag beside some trees, although authorities have not confirmed whether it belonged to Tawan or was connected to his disappearance.\nSchool representatives asked parents to remain calm and warned students against spreading unverified explanations. No official finding has established why Tawan disappeared. Although several accounts have circulated, none has been independently confirmed.\nThe case has raised questions about student safety during overnight activities. Nevertheless, officials have not announced that a camp rule was broken or that an accident occurred. Investigators say further evidence is needed before a reliable conclusion can be reached.",
      "events": [
        "The campfire activities began at approximately 8:00 p.m.",
        "Most students returned to their assigned tents after the programme.",
        "Teachers noticed Tawan was missing and searched the surrounding area.",
        "Police arrived early on Sunday morning and extended the search.",
        "Officers discovered a school bag, but could not confirm its connection to Tawan."
      ]
    }
  ]
};

const EP2_B2_MISSION = {
  type: "multi",
  stages: [
{
      "kind": "match",
      "label": "EP2 — เอกสาร 1 / Document 1",
      "title": "Old Library Safety and Archive Rules — B2",
      "image": "images/ep2-bell-tower.jpg",
      "instructionTh": "อ่านข้อปฏิบัติในการสำรวจห้องสมุดเก่า แล้วจับคู่สถานการณ์กับข้อที่ถูกละเมิด",
      "instructionEn": "Read the old-library instructions and match each situation to the rule it breaks.",
      "rules": [
        "Illuminate each room before entering and verify that the route is safe.",
        "Work in pairs and notify the supervising adult of any change of location.",
        "Preserve damaged objects in place; document potential hazards without handling them.",
        "Obtain explicit authorisation before accessing secured or restricted archives.",
        "Distinguish dated primary records from anonymous recollections when evaluating evidence.",
        "Maintain the original sequence and condition of archival documents.",
        "Treat the sealed third-floor staircase as inaccessible regardless of the apparent value of evidence beyond it.",
        "Report discrepancies and hazards accurately; do not present untested explanations as established facts."
      ],
      "situations": [
        { "text": "A student quotes an unidentified margin note as if it were a verified eyewitness statement.", "correctRule": "Distinguish dated primary records from anonymous recollections when evaluating evidence.", "hint": "เปรียบเทียบเอกสารต้นทางที่ระบุวันกับความทรงจำไม่ลงชื่อ" },
        { "text": "Another scout insists that the newspaper discrepancy proves a deliberate cover-up.", "correctRule": "Report discrepancies and hazards accurately; do not present untested explanations as established facts.", "hint": "ระวังการสรุปเกินหลักฐานที่ตรวจสอบแล้ว" },
        { "text": "A researcher rearranges fragile pages to make a more convincing timeline, without recording their original order.", "correctRule": "Maintain the original sequence and condition of archival documents.", "hint": "ลำดับต้นฉบับของเอกสารต้องคงไว้" },
        { "text": "A student opens a secured archive drawer without obtaining approval, claiming that urgency justifies the action.", "correctRule": "Obtain explicit authorisation before accessing secured or restricted archives.", "hint": "ความเร่งด่วนไม่ยกเลิกข้อกำหนดอนุญาต" },
        { "text": "Someone crosses the barrier on the sealed staircase because an important record might be upstairs.", "correctRule": "Treat the sealed third-floor staircase as inaccessible regardless of the apparent value of evidence beyond it.", "hint": "ข้อห้ามบริเวณชั้นสามไม่มีข้อยกเว้นเพราะหลักฐาน" }
      ]
    },
{
      "kind": "quiz",
      "label": "EP2 — เอกสาร 2 / Document 2",
      "title": "The Scratched Name — Library Evidence (B2)",
      "image": "images/ep2-old-office.jpg",
      "instructionTh": "อ่านบันทึกหลักฐานจากห้องสมุดเก่า แล้วตอบคำถามโดยอ้างอิงข้อมูลในบทอ่าน",
      "instructionEn": "Read the library evidence and choose the best supported answer.",
      "text": "ARCHIVAL EXTRACT — THARNTHIP WITTAYAKHOM SCHOOL, 1998\nWhen the compass directed the group towards the school's former library, an unexplained power failure had already left the second floor in darkness. The room contained a yearbook, two newspaper cuttings, and a brass lantern, but no official explanation for why these materials had been stored together.\nA group photograph in the yearbook portrayed seven scouts. Only six names appeared in the caption, while the space reserved for another name had been scraped so thoroughly that the paper fibres were exposed. The damage could have been accidental; nevertheless, its precise location suggested that the original caption deserved closer examination. It did not, by itself, establish who had altered the document or why.\nOne newspaper cutting referred to a fire in the old building and reported no injuries. An earlier cutting described a scout who had disappeared during the camp. The two accounts were not necessarily mutually exclusive: a person might have gone missing without being recorded as injured. Even so, the articles provided different emphases, and neither supplied an independently verified chronology of the night.\nAn unsigned annotation claimed that the school's records had once been revised. Because the writer, date, and source of this claim were unknown, it remained an allegation rather than evidence of misconduct. The students therefore separated what the documents actually stated from what they merely invited readers to suspect.\nWhen a friend held the lantern over the damaged yearbook page, faint marks became visible beneath the scratched area. However, the remaining letters could not be read with confidence. Tucked beneath the lantern was a vocabulary challenge and a final instruction: “Use the highlighted letters to name what the hidden record requires.” The five-letter answer might allow the students to examine the page again, but it would not automatically settle the mystery.",
      "questions": [
        { "q": "Which claim is most strongly supported by the extract?", "choices": ["The caption was damaged exactly where another name would be expected.","The school director ordered the damage.","The lantern proves the newspapers were false.","The missing scout caused the power failure."], "correct": 0, "hint": "ข้อความสนับสนุนตำแหน่งรอยขูด ไม่ได้ระบุผู้กระทำ" },
        { "q": "Why are the two newspaper articles not necessarily contradictory?", "choices": ["Both name the same eyewitness.","They were printed by the school.","A disappearance could be reported separately from injuries in a fire.","One was written several years later."], "correct": 2, "hint": "missing กับ injured ไม่ใช่คำที่แทนกัน" },
        { "q": "How should readers treat the unsigned annotation?", "choices": ["As a verified official statement","As an unconfirmed allegation requiring corroboration","As proof that the caption was changed by the principal","As an instruction to destroy the records"], "correct": 1, "hint": "ผู้เขียนและวันไม่ปรากฏ" },
        { "q": "What does the phrase “invited readers to suspect” suggest?", "choices": ["The evidence completely removes doubt.","Readers are prohibited from investigating.","The newspapers have identical conclusions.","The documents may create suspicions without establishing them."], "correct": 3, "hint": "สงสัยได้ แต่ยังสรุปเป็นข้อเท็จจริงไม่ได้" },
        { "q": "Which evidence would most directly test whether the yearbook caption had been revised?", "choices": ["A comparison with an original roster or earlier print proof","A map of modern school buildings","A list of current scout activities","The camp’s weather forecast"], "correct": 0, "hint": "ตรวจเทียบกับต้นฉบับก่อนแก้ไข" }
      ]
    },
{
      "kind": "code",
      "label": "EP2 — เอกสาร 3 / Document 3",
      "title": "The Lantern Cipher — B2",
      "image": "images/ep2-supply-room.jpg",
      "instructionTh": "เติมคำตอบให้ครบทุกข้อ ช่องสีส้มที่อ่านจากบนลงล่างคือโค้ดลับที่ซ่อนอยู่",
      "instructionEn": "Fill in each answer. The highlighted (orange) boxes, read top to bottom, reveal the hidden code.",
      "code": "LIGHT",
      "downClueEn": "The five highlighted letters identify what permits the erased inscription to be examined. Solve each clue precisely; a plausible but incorrect synonym may alter the final code.",
      "downClueTh": "ใช้คำศัพท์ที่ตรงกับนิยามเพื่อรวมตัวอักษรเป็นรหัส 5 ตัว แสงช่วยตรวจรอยลบได้ แต่ยังไม่ยืนยันข้อสรุป",
      "entries": [
        { "num": 1, "clueEn": "A portable lamp enclosed to protect its flame, such as the brass object found in the archive.", "clueTh": "ตะเกียงแบบมีที่ครอบเปลวไฟ", "answer": "LANTERN", "highlightIndex": 0 },
        { "num": 2, "clueEn": "A reasoned conclusion drawn from evidence rather than stated directly.", "clueTh": "การอนุมานจากข้อมูล", "answer": "INFERENCE", "highlightIndex": 0 },
        { "num": 3, "clueEn": "A complete list of names used to record membership or attendance.", "clueTh": "ทะเบียนรายชื่อสมาชิกหรือผู้เข้าแถว", "answer": "REGISTER", "highlightIndex": 2 },
        { "num": 4, "clueEn": "A proposed explanation that still requires testing against evidence.", "clueTh": "ข้อสันนิษฐานที่ต้องตรวจสอบ", "answer": "HYPOTHESIS", "highlightIndex": 0 },
        { "num": 5, "clueEn": "A personal account from someone who observed an event.", "clueTh": "คำให้การของผู้เห็นเหตุการณ์", "answer": "TESTIMONY", "highlightIndex": 0 }
      ]
    }
  ]
};

// ---- Progressive Reading Support: story narrative passages ----
// English is shown by default. Each passage can offer Vocabulary, a Reading
// Hint (guiding question, never the answer) and Thai Support (a short Thai
// summary, not a full translation) — all optional, none of it costs points.
// Thai Support unlocks only after the player tries Vocabulary or Reading
// Hint on that passage (or attempts the screen's Reading Checkpoint).
const STORY_SCREENS = {
  "screen-campfire": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "7:00 PM — A Place in the Forest. A big fire makes the place bright. Students sit in groups around the fire. They are ready to play games. Tonight is very cold. White mist comes down from the hills.",
        vocab: [{ word: "makes ... bright", th: "ทำให้สว่างไสว" }, { word: "mist", th: "หมอก" }],
        hint: "สังเกต: เวลา สถานที่ และบรรยากาศของคืนนี้เป็นอย่างไร?",
        thai: "เจ็ดโมงเย็น ไฟกองใหญ่ลุกโชนสว่างกลางลาน นักเรียนนั่งล้อมเป็นกลุ่มเตรียมเล่นเกม คืนนี้หนาวมากและมีหมอกลงจากเนินเขา"
      },
      {
        en: "You are sitting with your friends in Group 7. There are seven students in your group.",
        vocab: [{ word: "group", th: "หมู่/กลุ่ม" }],
        hint: "หมู่ของคุณมีสมาชิกกี่คน? จำตัวเลขนี้ไว้ให้ดี",
        thai: "คุณนั่งอยู่กับเพื่อน ๆ ในหมู่ 7 ซึ่งมีสมาชิกทั้งหมดเจ็ดคน"
      },
      {
        en: "Mr. Wichai, a teacher at the camp, stands near the fire. He has a list of names. \"Okay, Group 7! Count your friends!\" One student starts to count. \"One... two... three... four... five... six... seven...\" Everyone is quiet.",
        vocab: [{ word: "list of names", th: "รายชื่อ" }, { word: "count", th: "นับ" }],
        hint: "ครูวิชัยให้หมู่ 7 ทำอะไร? และนับไปถึงเลขอะไร?",
        thai: "ครูวิชัยถือรายชื่อยืนใกล้กองไฟ สั่งให้หมู่ 7 นับจำนวนเพื่อน เสียงนับดังขึ้นไปจนถึงเจ็ด แล้วทุกคนก็เงียบ"
      },
      {
        en: "Then, someone says from behind the group, \"Eight.\"",
        quote: true,
        vocab: [],
        hint: "หมู่ 7 มีสมาชิกกี่คน? แล้วเสียงที่พูดว่า \"Eight\" มาจากไหน?",
        thai: "มีเสียงพูดคำว่า \"แปด\" ขึ้นมาจากด้านหลังกลุ่ม ทั้งที่หมู่ 7 มีแค่เจ็ดคน"
      },
      {
        en: "You look back, but no one is there. \"Who said that?\" one student asks. No one answers.",
        vocab: [{ word: "no one answers", th: "ไม่มีใครตอบ" }],
        hint: "ทำไมไม่มีใครตอบคำถามที่ว่า \"ใครพูด\"?",
        thai: "คุณหันไปดูแต่ไม่มีใครอยู่ตรงนั้น มีเพื่อนคนหนึ่งถามว่า \"ใครพูด\" แต่ไม่มีใครตอบเลย"
      },
      {
        en: "Mr. Wichai quickly closes his list. He tells everyone to stop and sit down. You see Mr. Wichai looking at the trees.",
        vocab: [{ word: "closes his list", th: "ปิดรายชื่อ" }],
        hint: "ปฏิกิริยาของครูวิชัยบอกอะไรเราได้บ้าง? เขาดูเหมือนรู้อะไรบางอย่างไหม?",
        thai: "ครูวิชัยรีบปิดรายชื่อ สั่งให้ทุกคนหยุดและนั่งลง แล้วคุณเห็นครูวิชัยจ้องมองไปที่ต้นไม้"
      },
      {
        en: "After the campfire, everyone goes back to their tents. The camp is quiet now. Some students get ready for bed. Others are still talking about the sound.",
        vocab: [{ word: "get ready for bed", th: "เตรียมตัวเข้านอน" }],
        hint: "นักเรียนบางคนยังคุยเรื่องอะไรกันอยู่?",
        thai: "หลังกองไฟทุกคนกลับเต็นท์ ค่ายเงียบลง บางคนเตรียมตัวนอน แต่บางคนยังคุยกันเรื่องเสียงที่ได้ยิน"
      },
      {
        en: "Then, one of your friends runs to the tent. \"Hey! Hey! I found something in the school store room!\" \"What is it?\" you ask. \"I'm not sure. I found an old box. It has the name 'Group 7' on it.\" \"Why is it there?\" \"I don't know. There is an old diary inside, too.\" Your friend stops for a moment. Then, he takes a small piece of paper out of his pocket.",
        vocab: [{ word: "store room", th: "ห้องเก็บของ" }, { word: "diary", th: "ไดอารี/บันทึกประจำวัน" }],
        hint: "เพื่อนคุณเจออะไรในห้องเก็บของ? และสิ่งนั้นเกี่ยวข้องกับหมู่ 7 ยังไง?",
        thai: "เพื่อนวิ่งมาบอกว่าเจอกล่องเก่าในห้องเก็บของโรงเรียน มีชื่อ \"หมู่ 7\" เขียนไว้ ข้างในมีไดอารีเก่าด้วย แล้วเพื่อนก็หยิบกระดาษแผ่นเล็ก ๆ ออกมาจากกระเป๋า"
      }
    ],
    checkpoint: {
      q: "Based on the story, what seems strange about the roll call?",
      choices: [
        "Mr. Wichai forgot to bring his list",
        "The count reached eight, but Group 7 only has seven members",
        "The campfire started too late",
        "A teacher was missing"
      ],
      correct: 1,
      hint: "ลองนับจำนวนเพื่อนในหมู่ 7 จากย่อหน้าแรก แล้วเทียบกับตัวเลขที่ได้ยินตอนนับ"
    }
  },
  // Reused for every episode's "investigate the documents" transition screen —
  // content depends on currentEpisode (set right before goTo() calls startMission()).
  // See EPISODE_ROLLCALL_TEXT / EPISODE_UNLOCK_CONTENT (near TIER_EP2_CODE) for
  // the per-episode text.
  "screen-rollcall": {
    passages: () => [episodeContentFor(EPISODE_ROLLCALL_TEXT, currentTier, currentEpisode) || EPISODE_ROLLCALL_TEXT[1]]
  },
  // Reused for every episode's "unlocked!" reveal screen and for all four
  // CEFR tiers — content depends on currentEpisode, and the EP2 code word
  // shown/quizzed depends on currentTier (see TIER_EP2_CODE).
  "screen-unlock": {
    nextScreen: () => episodeContentFor(EPISODE_OUTRO_SCREEN, currentTier, currentEpisode) || "screen-ending",
    nextLabel: "NEXT",
    passages: () => resolveField((episodeContentFor(EPISODE_UNLOCK_CONTENT, currentTier, currentEpisode) || EPISODE_UNLOCK_CONTENT[1]).passages),
    checkpoint: () => resolveField((episodeContentFor(EPISODE_UNLOCK_CONTENT, currentTier, currentEpisode) || EPISODE_UNLOCK_CONTENT[1]).checkpoint)
  },
  "screen-library": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "The Library, Building 1 — Second Floor. Mook takes the old diary out of the box. \"Look at this,\" she says.",
        vocab: [{ word: "takes ... out of", th: "เอา...ออกมาจาก" }],
        hint: "มุกเอาอะไรออกมาจากกล่อง?",
        thai: "ห้องสมุด ตึก 1 ชั้นสอง มุกเอาไดอารีเก่าออกมาจากกล่อง พร้อมพูดว่า \"ดูนี่สิ\""
      },
      {
        en: "You open the diary. It is old and dirty. Some pages are yellow. On the first page, you see a date: January 24, 1998 … and GROUP 7.",
        vocab: [{ word: "yellow (pages)", th: "หน้ากระดาษเหลือง/เก่า" }],
        hint: "วันที่และข้อความอะไรที่เห็นในหน้าแรกของไดอารี?",
        thai: "คุณเปิดไดอารีเก่าและสกปรก บางหน้าเป็นสีเหลือง หน้าแรกมีวันที่ 24 มกราคม 1998 และคำว่า หมู่ 7"
      },
      {
        en: "There is a list of seven students under the name. But someone crosses out one name. \"Why does someone cross out this name?\" you ask.",
        vocab: [{ word: "crosses out", th: "ขีดฆ่า" }],
        hint: "มีอะไรแปลกเกี่ยวกับรายชื่อนักเรียนเจ็ดคนนี้?",
        thai: "มีรายชื่อนักเรียนเจ็ดคนอยู่ใต้ชื่อนั้น แต่มีคนขีดฆ่าชื่อหนึ่งทิ้งไป คุณถามว่า \"ทำไมมีคนขีดฆ่าชื่อนี้\""
      },
      {
        en: "Phum, one of the camp leaders, looks at the list. \"It's an old story,\" he says. \"Something bad happens in 1998. A teacher makes the leader of Group 7 stand in front of everyone at the campfire because he does something wrong. He is very angry. Later that night, he runs into the forest. No one sees him again.\"",
        vocab: [{ word: "runs into the forest", th: "วิ่งเข้าไปในป่า" }],
        hint: "เกิดอะไรขึ้นกับหัวหน้าหมู่ 7 ในปี 1998?",
        thai: "พุ่ม หนึ่งในหัวหน้าค่าย เล่าว่าเป็นเรื่องเก่า ครูให้หัวหน้าหมู่ 7 ยืนต่อหน้าทุกคนที่กองไฟเพราะทำผิด เขาโกรธมาก และคืนนั้นก็วิ่งเข้าป่าไป ไม่มีใครเห็นเขาอีกเลย"
      },
      {
        en: "\"Is that why the school never makes Group 7 again?\" you ask. Phum nods. \"That's what I hear. After that, the school never uses that group number again.\"",
        vocab: [],
        hint: "ทำไมโรงเรียนไม่เคยตั้งหมู่ 7 อีกเลย?",
        thai: "คุณถามว่า \"นั่นเป็นเหตุผลที่โรงเรียนไม่ตั้งหมู่ 7 อีกเลยใช่ไหม\" พุ่มพยักหน้า \"ได้ยินแบบนั้นมา หลังจากนั้นโรงเรียนก็ไม่ใช้เลขหมู่นั้นอีก\""
      },
      {
        en: "Tae looks around. Then he speaks quietly. \"There's one more thing,\" he says. \"Every year, older students tell the new students one important rule.\"",
        vocab: [{ word: "looks around", th: "มองไปรอบ ๆ" }],
        hint: "แต๊เตรียมจะเล่าอะไรให้ฟัง?",
        thai: "แต๊มองไปรอบ ๆ แล้วพูดเบา ๆ ว่า \"มีอีกเรื่องหนึ่ง ทุกปีรุ่นพี่จะบอกกฎสำคัญข้อหนึ่งให้รุ่นน้องรู้\""
      },
      {
        en: "\"What rule?\" you ask. He speaks in a low voice. \"After midnight, never answer the roll call.\"",
        vocab: [{ word: "roll call", th: "การนับจำนวน/เรียกชื่อ" }],
        hint: "กฎข้อสำคัญที่แต๊เล่าคืออะไร?",
        thai: "คุณถามว่า \"กฎอะไร\" เขาพูดเสียงต่ำว่า \"หลังเที่ยงคืน ห้ามตอบรับเวลานับจำนวนเด็ดขาด\""
      },
      {
        en: "\"Why?\" \"Because if you hear a loud sound from a scout whistle after midnight, someone may call your name. Don't answer. People say that anyone who answers becomes one of his group members.\"",
        vocab: [{ word: "scout whistle", th: "นกหวีดลูกเสือ" }],
        hint: "จะเกิดอะไรขึ้นถ้ามีคนตอบรับเสียงเรียกหลังเที่ยงคืน?",
        thai: "\"ทำไม\" \"เพราะถ้าได้ยินเสียงนกหวีดดังหลังเที่ยงคืน อาจมีคนเรียกชื่อคุณ ห้ามตอบเด็ดขาด เขาว่ากันว่าใครตอบรับจะกลายเป็นสมาชิกหมู่ของเขา\""
      },
      {
        en: "Tweet! A loud sound comes from outside the library. You and your friends stop moving. \"Is that a loud sound?\" Mook asks quietly. You look at your watch. It is still 9:00 PM.",
        quote: true,
        vocab: [{ word: "stop moving", th: "หยุดนิ่ง/ขยับไม่ได้" }],
        hint: "เสียงที่ดังขึ้นมาตอนไหน และตอนนั้นเป็นเวลาอะไร?",
        thai: "ปรื๊ด! เสียงดังมาจากนอกห้องสมุด คุณและเพื่อนหยุดนิ่ง มุกถามเบา ๆ ว่า \"นั่นเสียงดังใช่ไหม\" คุณมองนาฬิกา ยังเป็นเวลา 9 โมงเย็นเท่านั้น"
      },
      {
        en: "You look at the old diary again and start to read...",
        vocab: [],
        hint: "คุณกำลังจะทำอะไรต่อ?",
        thai: "คุณมองไดอารีเก่าอีกครั้งและเริ่มอ่าน..."
      }
    ],
    checkpoint: {
      q: "Based on the story, what rule does Tae warn you about?",
      choices: [
        "Never go to the library after dark",
        "After midnight, never answer the roll call",
        "Always carry a flashlight at night",
        "Never read old diaries"
      ],
      correct: 1,
      hint: "ดูกฎที่แต๊เล่าให้ฟังเรื่องเสียงนกหวีดหลังเที่ยงคืน"
    }
  },
  "screen-ep2-outro": {
    nextScreen: "screen-ending",
    nextLabel: "NEXT",
    passages: [
      {
        en: "\"Fire?\" Tae asks. Mook takes the flashlight and points it at the list again. The name under the black line slowly becomes clear. Tawan.",
        vocab: [{ word: "becomes clear", th: "ค่อย ๆ ชัดเจนขึ้น" }],
        hint: "ชื่อที่ถูกขีดฆ่าไว้คือชื่อใคร?",
        thai: "\"ไฟ?\" แต๊ถาม มุกเอาไฟฉายส่องไปที่รายชื่ออีกครั้ง ชื่อใต้เส้นดำค่อย ๆ ชัดขึ้น ทาวัน"
      },
      {
        en: "\"Tawan...\" she reads aloud. Then, a voice comes from behind the dark bookshelves. \"...Present.\"",
        quote: true,
        vocab: [{ word: "bookshelves", th: "ชั้นหนังสือ" }],
        hint: "มีเสียงอะไรดังขึ้นมาจากไหน หลังจากมุกอ่านชื่อทาวัน?",
        thai: "\"ทาวัน...\" เธออ่านออกเสียง แล้วมีเสียงดังขึ้นจากหลังชั้นหนังสือที่มืด \"...มา\""
      },
      {
        en: "Tae quickly looks at his watch. 11:58 PM. \"Guys...\" he says in a low voice. \"We have to go. Now.\"",
        vocab: [{ word: "we have to go", th: "เราต้องไปแล้ว" }],
        hint: "ตอนนั้นเป็นเวลาเท่าไหร่ และแต๊บอกให้ทำอะไร?",
        thai: "แต๊มองนาฬิกาอย่างเร็ว 23:58 น. เขาพูดเสียงต่ำว่า \"ทุกคน... เราต้องไปแล้ว เดี๋ยวนี้\""
      }
    ]
  },
  // ---- EP3: Three Whistles ----
  "screen-ep3-intro": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "Behind you, the old bookshelves are quiet. For a moment, nothing happens. Then... Tweet! A whistle comes from outside.",
        vocab: [{ word: "a whistle", th: "เสียงนกหวีด" }],
        hint: "มีเสียงอะไรดังขึ้นหลังความเงียบ?",
        thai: "หลังชั้นหนังสือเก่าเงียบสงัด ไม่มีอะไรเกิดขึ้นชั่วขณะ แล้ว... ปรื๊ด! เสียงนกหวีดดังมาจากข้างนอก"
      },
      {
        en: "Dong... Dong... Dong... The big grandfather clock near the stairs begins to ring. Its loud sound fills the quiet school. The clock strikes twelve. \"It's twelve o'clock...\" Mook says quietly.",
        vocab: [{ word: "strikes twelve", th: "ตีสิบสองครั้ง (เที่ยงคืน)" }],
        hint: "นาฬิกาตีกี่ครั้ง และเป็นเวลาอะไร?",
        thai: "ดง... ดง... ดง... นาฬิกาตั้งโต๊ะเรือนใหญ่ใกล้บันไดเริ่มดังขึ้น เสียงดังกึกก้องไปทั่วโรงเรียนที่เงียบสงัด นาฬิกาตีสิบสองครั้ง มุกพูดเบา ๆ ว่า \"เที่ยงคืนแล้ว...\""
      },
      {
        en: "Tae looks outside. \"That whistle came from the dormitory in Building 2,\" he says. You follow Tae to the dormitory. When you get to the hallway, a voice calls from the dark. \"Patrol Seven, fall in!\"",
        vocab: [{ word: "fall in", th: "เข้าแถว (คำสั่งทางทหาร/ลูกเสือ)" }],
        hint: "เสียงจากความมืดสั่งให้ใครทำอะไร?",
        thai: "แต๊มองออกไปข้างนอก พูดว่า \"เสียงนกหวีดนั้นมาจากหอพักตึก 2\" คุณตามแต๊ไปที่หอพัก พอถึงทางเดิน มีเสียงดังจากความมืดว่า \"หมู่เจ็ด เข้าแถว!\""
      },
      {
        en: "Without thinking, Mook answers, \"Here!\" She stops. Her eyes grow wide. \"Oh, no!\" She did not want to answer. The words just came out.",
        quote: true,
        vocab: [{ word: "grow wide", th: "(ตา) เบิกกว้าง" }],
        hint: "มุกพูดอะไรออกไปโดยไม่ได้ตั้งใจ?",
        thai: "มุกตอบออกไปโดยไม่ทันคิดว่า \"มา!\" แล้วเธอก็หยุดนิ่ง ตาเบิกกว้าง \"อุ๊ย ไม่นะ!\" เธอไม่ได้ตั้งใจจะตอบ คำพูดมันหลุดออกมาเอง"
      },
      {
        en: "Then— CLICK! All the lights go out. \"What's happening?\" Tae shouts. You quickly turn on your flashlight. But Mook is gone. Only you and Tae are there. \"Mook!!!\" Tae screams.",
        quote: true,
        vocab: [{ word: "all the lights go out", th: "ไฟดับหมด" }],
        hint: "เกิดอะไรขึ้นหลังไฟดับ?",
        thai: "แล้ว— แคลิก! ไฟดับหมดทุกดวง แต๊ตะโกนว่า \"เกิดอะไรขึ้น?\" คุณรีบเปิดไฟฉาย แต่มุกหายไปแล้ว เหลือแค่คุณกับแต๊ แต๊กรีดร้องว่า \"มุก!!!\""
      },
      {
        en: "You look around with your flashlight. Then you see something odd. One wooden floorboard next to an empty bed is not flat. You lift the board. Under it, you find some old things for a scout camp.",
        vocab: [{ word: "floorboard", th: "แผ่นไม้พื้น" }],
        hint: "คุณพบอะไรใต้พื้นไม้ที่ไม่เรียบ?",
        thai: "คุณใช้ไฟฉายส่องมองไปรอบ ๆ แล้วเห็นสิ่งแปลกตา แผ่นไม้พื้นแผ่นหนึ่งข้างเตียงว่างไม่เรียบเสมอกัน คุณงัดแผ่นไม้ขึ้น ใต้นั้นพบอุปกรณ์เข้าค่ายลูกเสือเก่า ๆ"
      }
    ]
  },
  // ---- EP4: The Witness ----
  "screen-ep4-intro": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "Under the old equipment, you find an old logbook with dust on it. Some pages are missing and out of order — they tell the story of the scout camp in 1998, and you piece them back together. Then you fill in the missing words in the last page — and the locked door of Building 1 finally opens.",
        vocab: [{ word: "piece together", th: "ปะติดปะต่อ" }],
        hint: "คุณทำอะไรสำเร็จก่อนประตูจะเปิด?",
        thai: "ใต้อุปกรณ์เก่า คุณพบสมุดบันทึกเก่าเปื้อนฝุ่น บางหน้าหายไปและเรียงสลับกัน เป็นเรื่องราวของค่ายลูกเสือปี 1998 คุณปะติดปะต่อจนครบ แล้วเติมคำที่หายไปในหน้าสุดท้าย — ประตูตึก 1 ที่ล็อกอยู่ก็เปิดออกในที่สุด"
      },
      {
        en: "01:00 AM — Staff Room, Building 1. The rain gets heavier. You and Tae follow Kru Wichai inside. Tae opens the door. Inside, Mr. Wichai is quickly putting some papers into his desk. He closes it when he hears the door.",
        vocab: [{ word: "staff room", th: "ห้องพักครู" }],
        hint: "คุณกับแต๊ตามใครเข้าไปในห้องพักครู?",
        thai: "ตีหนึ่ง ห้องพักครู ตึก 1 ฝนตกหนักขึ้น คุณกับแต๊ตามครูวิชัยเข้าไปข้างใน แต๊เปิดประตู ข้างในครูวิชัยกำลังรีบเก็บเอกสารใส่โต๊ะ เขาปิดลิ้นชักทันทีที่ได้ยินเสียงประตู"
      },
      {
        en: "\"What are you two doing here? It's one o'clock in the morning!\" Tae walks closer. \"Then what are YOU doing here, sir? Why do you have those papers? What are you hiding?\" The papers fall from his hands onto the floor.",
        quote: true,
        vocab: [{ word: "what are you hiding", th: "คุณกำลังซ่อนอะไรอยู่" }],
        hint: "แต๊ถามครูวิชัยว่าอะไร?",
        thai: "\"พวกเธอมาทำอะไรที่นี่ ตีหนึ่งแล้วนะ!\" แต๊เดินเข้าไปใกล้ \"แล้วครูมาทำอะไรที่นี่ล่ะครับ มีเอกสารอะไรซ่อนอยู่?\" เอกสารหล่นจากมือครูวิชัยลงพื้น"
      },
      {
        en: "\"Do you remember a boy named Tawan, sir? What happened 28 years ago?\" Kru Wichai stops moving. His face turns white. \"Who told you about him?\" He runs to the stairs. \"Sir! Wait!\" Tae shouts. But he is gone — only the papers are left. You pick them up.",
        vocab: [{ word: "turns white", th: "หน้าซีด" }],
        hint: "ครูวิชัยมีปฏิกิริยาอย่างไรเมื่อถูกถามถึงตะวัน?",
        thai: "\"ครูจำเด็กชื่อตะวันได้ไหมครับ เกิดอะไรขึ้นเมื่อ 28 ปีก่อน?\" ครูวิชัยหยุดนิ่ง หน้าซีดลง \"ใครบอกเรื่องเขาให้เธอรู้?\" แล้ววิ่งหนีไปทางบันได แต๊ตะโกนตาม แต่ครูวิชัยหายไปแล้ว เหลือแต่เอกสารที่ตกอยู่ คุณเก็บมันขึ้นมาอ่าน"
      }
    ]
  },
  "screen-ep4-outro": {
    nextScreen: "screen-ending",
    nextLabel: "NEXT",
    passages: [
      {
        en: "You finish reading both statements. Then Uncle Chom steps out of the dark, keys jingling in his hand. Tae looks surprised. \"Uncle Chom? What are you doing here?\" \"Don't believe everything in those papers,\" he says.",
        vocab: [{ word: "jingling", th: "เสียงกุญแจกระทบกัน" }],
        hint: "ลุงชมเดินออกมาจากความมืดพร้อมอะไรในมือ?",
        thai: "คุณอ่านคำให้การทั้งสองฉบับจบ แล้วลุงชมก็เดินออกมาจากความมืด มือถือพวงกุญแจ แต๊ทำหน้าแปลกใจ \"ลุงชม? มาทำอะไรที่นี่ครับ?\" \"อย่าเชื่อทุกอย่างในเอกสารพวกนั้น\" ลุงชมพูด"
      },
      {
        en: "\"What do you mean?\" Tae asks. Uncle Chom looks at you and Tae. He takes a deep breath. \"I was the little one.\"",
        quote: true,
        vocab: [{ word: "I was the little one", th: "ฉันคือ \"คนตัวเล็ก\" ที่พูดถึง (ชมเอง)" }],
        hint: "ลุงชมเฉลยว่าตัวเองคือใครในเรื่องราวนี้?",
        thai: "\"หมายความว่ายังไงครับ?\" แต๊ถาม ลุงชมมองมาที่คุณกับแต๊ สูดหายใจลึก ๆ \"ฉันคือคนตัวเล็กคนนั้น\""
      },
      {
        en: "Tae looks at him in surprise. Uncle Chom takes out an old paper. \"I have something to show you.\"",
        image: "images/ep4-chom-photo.jpg",
        vocab: [{ word: "takes out", th: "หยิบออกมา" }],
        hint: "ลุงชมหยิบอะไรออกมาให้ดู?",
        thai: "แต๊มองลุงชมด้วยความประหลาดใจ ลุงชมหยิบกระดาษเก่า ๆ ออกมา \"ฉันมีอะไรจะให้ดู\""
      },
      {
        en: "\"Mr. Wichai said Tawan ran away,\" you say. \"But Chom said Tawan saved him!\" Tae says. \"Who should we believe?\" Tae looks around and shouts, \"Hey! If you're here, show yourself! HERE! I'm right here! Come and get me!\"",
        quote: true,
        vocab: [{ word: "show yourself", th: "ออกมาให้เห็นตัวสิ" }],
        hint: "แต๊ตัดสินใจทำอะไรหลังฟังสองคำให้การที่ขัดกัน?",
        thai: "\"ครูวิชัยบอกว่าตะวันหนีไป\" คุณพูด \"แต่ลุงชมบอกว่าตะวันช่วยเขาไว้!\" แต๊พูด \"เราควรเชื่อใครดี?\" แต๊มองไปรอบ ๆ แล้วตะโกนว่า \"นี่! ถ้าแกอยู่ที่นี่ ออกมาให้เห็นหน้าสิ! ฉันอยู่ตรงนี้! มาเอาฉันไปเลย!\""
      },
      {
        en: "His flashlight falls from his hand and hits the floor. You look up. Tae is gone! You look down in shock. Only his flashlight is there.",
        vocab: [{ word: "in shock", th: "ตกใจสุดขีด" }],
        hint: "เกิดอะไรขึ้นกับแต๊ทันทีหลังเขาตะโกนท้าทาย?",
        thai: "ไฟฉายของแต๊หล่นจากมือลงพื้น คุณเงยหน้ามอง แต๊หายไปแล้ว! คุณก้มมองพื้นด้วยความตกใจ เหลือเพียงไฟฉายของเขาวางอยู่ตรงนั้น"
      }
    ]
  },
  // ---- EP5: The Bell Tower ----
  "screen-ep5-intro": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "02:00 AM, 3rd Floor, Bell Tower. You stand alone in the dark. Then you hear a voice counting: \"One... two... three...\" You see Mook and Tae standing in a line, eyes closed, not moving. A tall shadow in an old hat stands in front of them, counting. There is one empty place in the line.",
        vocab: [{ word: "a tall shadow", th: "เงาตัวสูง" }],
        hint: "ใครกำลังยืนเข้าแถวอยู่ และมีอะไรแปลกเกี่ยวกับแถวนั้น?",
        thai: "ตีสอง ชั้น 3 หอระฆัง คุณยืนอยู่คนเดียวในความมืด แล้วได้ยินเสียงนับ \"หนึ่ง... สอง... สาม...\" คุณเห็นมุกกับแต๊ยืนเข้าแถว หลับตา ไม่ขยับ เงาตัวสูงสวมหมวกเก่ายืนนับอยู่ตรงหน้าพวกเขา แถวนั้นมีที่ว่างอยู่หนึ่งที่"
      },
      {
        en: "\"Tae! Mook!\" you shout. But they do not move. The shadow points to the wall — a big board full of old photos, news clippings, and papers about the fire and about Tawan, connected with red lines. One old letter catches your eye. You take it and slowly open it.",
        image: "images/ep5-board.jpg",
        vocab: [{ word: "catches your eye", th: "ดึงดูดสายตาคุณ" }],
        hint: "คุณหยิบอะไรขึ้นมาอ่านจากบอร์ดปริศนา?",
        thai: "คุณตะโกนเรียกชื่อแต๊กับมุก แต่พวกเขาไม่ขยับ เงาชี้ไปที่ผนัง — บอร์ดใหญ่เต็มไปด้วยรูปเก่า ข่าว และเอกสารเรื่องไฟไหม้และตะวัน เชื่อมกันด้วยเส้นสีแดง มีจดหมายเก่าฉบับหนึ่งดึงดูดสายตาคุณ คุณหยิบมันขึ้นมาเปิดอ่านช้า ๆ"
      }
    ]
  },
  "screen-ep5-outro": {
    nextScreen: "screen-ep5-challenge",
    nextLabel: "NEXT",
    // The DING DING DING / bell-tower confrontation scene now plays as
    // Document 3's own storyEn/storyTh (it's the reference script's
    // transition INTO "Finish the Words", not an ending after it) — this
    // outro only needs the short bridge from finishing that puzzle into the
    // WHISTLE challenge.
    passages: [
      {
        en: "Your flashlight shakes in your hand. This is the last puzzle of the night — solving it is the only way to stop him and bring Tae and Mook back.",
        vocab: [{ word: "the last puzzle", th: "ปริศนาสุดท้าย" }],
        hint: "ภารกิจสุดท้ายของคืนนี้คืออะไร?",
        thai: "ไฟฉายในมือคุณสั่นเทา นี่คือปริศนาสุดท้ายของคืนนี้ การไขปริศนานี้คือทางเดียวที่จะหยุดครูวิชัยและพาแต๊กับมุกกลับมาได้"
      }
    ]
  },
  // ---- A2 EP3: The Missing Name — the story resumes after A1's bell-tower
  // ending, once the player has leveled up into A2. ----
  "screen-a2-ep3-intro": {
    nextScreen: "screen-rollcall",
    nextLabel: "NEXT",
    passages: [
      {
        en: "A few mornings have passed since the bell tower. At roll call, you notice it again — the silence where an extra voice always used to answer. It still gives you chills.",
        vocab: [{ word: "gives you chills", th: "ทำให้ขนลุก" }],
        hint: "สิ่งที่หายไปจากการเข้าแถวตอนเช้าคืออะไร?",
        thai: "ผ่านมาหลายเช้าแล้วตั้งแต่คืนที่หอระฆัง ตอนเข้าแถว คุณสังเกตเห็นมันอีกครั้ง — ความเงียบตรงที่เคยมีเสียงอีกคนตอบรับเสมอ มันยังทำให้คุณขนลุกอยู่ดี"
      },
      {
        en: "Mr. Wichai still teaches at the school, but something about him has changed. One afternoon, you pass him in the hallway. He stops you. \"You found a name missing from the records,\" he says quietly. \"Some things are better left buried.\" Then he walks away.",
        quote: true,
        vocab: [{ word: "left buried", th: "ถูกฝังไว้ (ไม่ขุดคุ้ย)" }],
        hint: "ครูวิชัยพูดถึงอะไรก่อนจะเดินจากไป?",
        thai: "ครูวิชัยยังสอนอยู่ที่โรงเรียน แต่มีบางอย่างในตัวเขาเปลี่ยนไป บ่ายวันหนึ่ง คุณเดินสวนเขาในทางเดิน เขาหยุดคุณไว้ พูดเบา ๆ ว่า \"เธอเจอชื่อที่หายไปจากทะเบียนแล้วสินะ บางเรื่องปล่อยให้มันถูกฝังไว้ก็ดีกว่า\" แล้วเขาก็เดินจากไป"
      },
      {
        en: "\"A name missing from the records...\" Tae repeats. \"That has to mean the school's old files. If someone's name was removed, there's still a paper trail somewhere — records don't just disappear by themselves.\"",
        quote: true,
        vocab: [{ word: "paper trail", th: "ร่องรอยเอกสาร" }],
        hint: "แต๊คิดว่าควรไปตามหาเบาะแสที่ไหน?",
        thai: "\"ชื่อที่หายไปจากทะเบียน...\" แต๊พูดย้ำ \"นั่นต้องหมายถึงแฟ้มเอกสารเก่าของโรงเรียนแน่ ๆ ถ้าชื่อใครถูกลบออกไป มันก็ต้องมีร่องรอยเอกสารหลงเหลืออยู่ที่ไหนสักแห่ง — บันทึกไม่หายไปเองหรอก\"",
      },
      {
        en: "At lunch break, you and Tae slip away toward the records office at the end of the admin building. The door is locked, but a side window has been left open just a crack.",
        vocab: [{ word: "slip away", th: "แอบหลบไป" }],
        hint: "คุณกับแต๊แอบไปที่ไหนตอนพักเที่ยง?",
        thai: "ตอนพักเที่ยง คุณกับแต๊แอบหลบไปที่ห้องทะเบียนปลายตึกธุรการ ประตูถูกล็อกไว้ แต่หน้าต่างด้านข้างเปิดแง้มไว้เล็กน้อย"
      }
    ]
  }
};

const MISSIONS = { A1: A1_MISSION, A2: A2_MISSION, B1: B1_MISSION, B2: B2_MISSION };

// Level-up: tiers are played in this order. Finishing a tier with
// totalGoldCoins >= its threshold unlocks a "LEVEL UP" button that jumps
// straight into the next tier (skipping the placement test). Thresholds are
// per-level — adjust the numbers below any time.
const TIER_ORDER = ["A1", "A2", "B1", "B2"];
const TIER_LEVEL_UP_THRESHOLD = { A1: 70, A2: 75, B1: 80, B2: 85 };
// How many episodes are actually built per tier lives in episodesBuiltFor()
// (near EPISODE_MISSIONS, below) — only A1 has EP3-5 so far, so level-up /
// course-complete only triggers after EP2 for the other three tiers.

// ---- EP2 (A1 only, from teacher's source file): The Scratched Name ----
const EP2_A1_MISSION = {
  type: "multi",
  episode: 2,
  code: "FIRE",
  stages: [
    {
      kind: "match",
      label: "เอกสาร 1 / Document 1",
      title: "Character Board",
      instructionTh: "อ่านไดอารี แล้วเลือกว่าคำบรรยายแต่ละอันตรงกับตัวละครคนไหน",
      instructionEn: "Read the diary, then pick which character each description matches.",
      table: {
        caption: "DIARY ENTRY — JANUARY 24, 1998",
        note: "Something terrible happened tonight. There was a fire at the school camp. It started near the old building. The night was dark, but the fire made everything bright. Thick smoke filled the air. The air was hot, and I could smell something burning. Everyone was running. Some students were crying. Others were calling their friends' names. Teachers shouted, \"Get out! Move away from the building!\" I was scared. I did not know what was happening. I saw Mr. Wichai near the old building. He looked very worried. He was looking at the building and shouting something, but I could not hear his words. Then I heard someone call, \"Tawan! Tawan!\" I looked around, but I could not see him. I asked some students if they had seen him, but no one gave me an answer. The teachers told everyone to stay together. They checked the students, one by one. But something was wrong. I could still hear people calling Tawan's name. I don't know what happened to him. I don't know why this happened tonight. I only know that something terrible happened at our camp. I will never forget this night."
      },
      images: [
        { src: "images/ep2-board-description-cards.jpg", caption: "Description Cards" },
        { src: "images/ep2-board-identify-people.jpg", caption: "Identify the People" }
      ],
      hideRulesList: true,
      listCaption: "CHARACTERS",
      itemWordTh: "ตัวละคร",
      itemWordEn: "character",
      pickInstruction: "เลือกตัวละครที่ตรงกับคำบรรยาย (ดูภาพ Description Cards และ Identify the People ประกอบ) / Pick the character that matches (use the Description Cards and Identify the People boards)",
      rules: ["Tawan", "Mr. Wichai", "The Writer", "The Teachers", "The Students"],
      situations: [
        {
          text: "People shouted his name, but nobody could find him.",
          correctRule: "Tawan",
          hint: "เกี่ยวกับคนที่หายไปในไดอารี"
        },
        {
          text: "He looked nervous and stayed close to the old building.",
          correctRule: "Mr. Wichai",
          hint: "เป็นครูที่อยู่ใกล้ตึกเก่าในคืนนั้น"
        },
        {
          text: "He felt frightened and did not understand what was happening.",
          correctRule: "The Writer",
          hint: "คือเจ้าของไดอารีที่เขียนเล่าเหตุการณ์"
        },
        {
          text: "They made sure everyone was together and checked each person.",
          correctRule: "The Teachers",
          hint: "เป็นกลุ่มที่ตรวจเช็กจำนวนนักเรียน"
        },
        {
          text: "They ran away from the fire, and some of them cried.",
          correctRule: "The Students",
          hint: "เป็นกลุ่มคนที่วิ่งหนีไฟในคืนนั้น"
        }
      ]
    },
    {
      kind: "quiz",
      label: "เอกสาร 2 / Document 2",
      title: "The Diary Entry — January 24, 1998",
      instructionTh: "อ่านบันทึกในไดอารี แล้วตอบคำถาม",
      instructionEn: "Read the diary entry, then answer the questions.",
      text: `JANUARY 24, 1998
Something terrible happened tonight.
There was a fire at the school camp. It started near the old building. The night was dark, but the fire made everything bright. Thick smoke filled the air. The air was hot, and I could smell something burning.
Everyone was running. Some students were crying. Others were calling their friends' names. Teachers shouted, "Get out! Move away from the building!" I was scared. I did not know what was happening.
I saw Mr. Wichai near the old building. He looked very worried. He was looking at the building and shouting something, but I could not hear his words.
Then I heard someone call, "Tawan! Tawan!" I looked around, but I could not see him. I asked some students if they had seen him, but no one gave me an answer.
The teachers told everyone to stay together. They checked the students, one by one. But something was wrong. I could still hear people calling Tawan's name.
I don't know what happened to him. I don't know why this happened tonight. I only know that something terrible happened at our camp.
I will never forget this night.`,
      questions: [
        {
          q: "What is the diary mainly about?",
          choices: ["A school trip to a forest.", "A fun night at a school camp.", "A day with teachers and friends.", "A fire and a boy who is not there."],
          correct: 3,
          hint: "ดูเนื้อหาโดยรวมทั้งหมดของไดอารี"
        },
        {
          q: "In the sentence \"He looked very worried. He was looking at the building and shouting something, but I could not hear his words\", who does \"He\" refer to?",
          choices: ["Tawan", "A teacher", "Mr. Wichai", "The writer"],
          correct: 2,
          hint: "ดูประโยคก่อนหน้าว่ากำลังพูดถึงใคร"
        },
        {
          q: "What does the word 'scared' mean in the diary?",
          choices: ["Happy", "Afraid", "Tired", "Angry"],
          correct: 1,
          hint: "ดูบริบทตอนที่ผู้เขียนไม่รู้ว่าเกิดอะไรขึ้น"
        },
        {
          q: "Which sentence best tells the story?",
          choices: ["A fire starts at a camp, but one boy is still not found.", "A teacher sees a fire, and all the students go to sleep.", "A boy gets lost in the forest, and his friends look for him.", "A fire starts at a school camp, and the students go home."],
          correct: 0,
          hint: "เลือกประโยคที่สรุปเนื้อหาทั้งหมดได้ตรงที่สุด"
        },
        {
          q: "Which sentence is NOT in the diary?",
          choices: ["Some students were crying.", "The police came to the camp.", "The teachers checked the students.", "The fire started near the old building."],
          correct: 1,
          hint: "ลองหาว่าข้อไหนไม่ได้ถูกเขียนไว้ในไดอารีเลย"
        }
      ]
    },
    {
      kind: "code",
      label: "เอกสาร 3 / Document 3",
      title: "Crack the Diary Code",
      instructionTh: "เติมคำตอบให้ครบทุกข้อ ช่องสีส้มที่อ่านจากบนลงล่างคือโค้ดลับที่ซ่อนอยู่",
      instructionEn: "Fill in each answer. The highlighted (orange) boxes, read top to bottom, reveal the hidden code.",
      code: "FIRE",
      downClueEn: "Read the orange boxes from top to bottom. What word do they spell?",
      downClueTh: "(อ่านช่องสีส้มจากบนลงล่าง สะกดเป็นคำว่าอะไร)",
      entries: [
        { num: 1, clueEn: "To fail to remember something.", clueTh: "(ลืม)", answer: "FORGET", highlightIndex: 0 },
        { num: 2, clueEn: "A structure with walls and a roof, such as a house or an office tower.", clueTh: "(อาคาร)", answer: "BUILDING", highlightIndex: 2 },
        { num: 3, clueEn: "To be damaged or destroyed by flames.", clueTh: "(ไหม้)", answer: "BURN", highlightIndex: 2 },
        { num: 4, clueEn: "Feeling anxious because you think something bad might happen.", clueTh: "(กังวล)", answer: "WORRIED", highlightIndex: 5 }
      ]
    }
  ]
};

// EP2 mission content, one set per CEFR tier (all four tiers now have an EP2).
const EP2_MISSIONS = { A1: EP2_A1_MISSION, A2: EP2_A2_MISSION, B1: EP2_B1_MISSION, B2: EP2_B2_MISSION };
// The secret word each tier's EP2 cipher stage reveals — used by the
// screen-unlock story text/checkpoint so it matches what the player actually solved.
const TIER_EP2_CODE = { A1: "FIRE", A2: "LIGHT", B1: "LIGHT", B2: "LIGHT" };

// ---- EP3 (A1 only, from teacher's source file): Three Whistles ----
const EP3_A1_MISSION = {
  type: "multi",
  episode: 3,
  stages: [
    {
      kind: "match",
      label: "เอกสาร 1 / Document 1",
      title: "Scout Equipment",
      instructionTh: "อ่านสถานการณ์ แล้วเลือกอุปกรณ์เข้าค่ายที่เหมาะกับสถานการณ์นั้น",
      instructionEn: "Read each situation, then pick the piece of scout equipment it needs.",
      image: "images/ep3-equipment.jpg",
      hideRulesList: true,
      listCaption: "EQUIPMENT",
      itemWordTh: "อุปกรณ์",
      itemWordEn: "item",
      pickInstruction: "เลือกอุปกรณ์ที่เหมาะกับสถานการณ์ / Pick the equipment that fits the situation",
      rules: ["Flashlight", "Compass", "First aid kit", "Whistle", "Rope"],
      situations: [
        { text: "You cannot see the way in the dark library. What do you need?", correctRule: "Flashlight", hint: "ช่วยให้มองเห็นในที่มืด" },
        { text: "You hold it in your hand. Its needle helps you know which way is north.", correctRule: "Compass", hint: "เข็มชี้ทิศเหนือ" },
        { text: "Your friend has a small cut on their hand. What do you need?", correctRule: "First aid kit", hint: "ใช้ปฐมพยาบาลเบื้องต้น" },
        { text: "You put it in your mouth and blow. It makes a sharp sound.", correctRule: "Whistle", hint: "เป่าแล้วมีเสียงดัง" },
        { text: "It is long and strong. You use it to tie things together.", correctRule: "Rope", hint: "ใช้ผูกมัดสิ่งของ" }
      ]
    },
    {
      kind: "sequence",
      label: "เอกสาร 2 / Document 2",
      title: "Tawan's Scout Camp Logbook — January 24, 1998",
      storyEn: "Under the old things, you find an old book with dust on it. You pick it up and look at the cover. \"It's the old scout camp book...\" Tae says. You open the book. Some pages are missing. The pages are not in the right order. You look at them. They tell the story of the scout camp in 1998.",
      storyTh: "ใต้อุปกรณ์เก่า ๆ คุณพบสมุดเล่มหนึ่งที่เต็มไปด้วยฝุ่น คุณหยิบมันขึ้นมาดูที่ปก \"นี่มันสมุดค่ายลูกเสือเล่มเก่านี่...\" แต๊พูด คุณเปิดสมุดออกดู บางหน้าหายไป และหน้าที่เหลือก็เรียงสลับกันหมด คุณอ่านดูแล้วพบว่ามันเล่าเรื่องราวค่ายลูกเสือเมื่อปี 1998",
      instructionTh: "สมุดบันทึกค่ายลูกเสือของตะวันหน้าขาดและเรียงสลับกัน อ่านแล้วเรียงเหตุการณ์ให้ถูกต้อง",
      instructionEn: "The pages of Tawan's camp logbook are torn out and out of order. Read them and put the events back in order.",
      hint: "สังเกตช่วงเวลาในแต่ละข้อความ: today, in the afternoon, 9:00 PM, 2:10 AM, และตอนที่กลิ่นไหม้ลอยมา",
      article: `SCOUT BADGE LOGBOOK — Name: Tawan Meesuk — Group 7 — Date: January 24, 1998
These torn pages from the logbook are not in the right order. Put them back in the order the events really happened.`,
      events: [
        "Today, we had many scout activities. We put up our tents and learned how to tie knots. Kru W. taught us how to use a compass and read a map. The little one was the youngest boy in Group 7. He was good at these activities and always helped his friends.",
        "In the afternoon, we had a scout skills test. We had to find our way in the forest. The little one found the right way first. He was very good at reading maps. But Kru W. looked angry. \"Do as I say! Don't think you know everything!\" he shouted at him. The little one looked down and said nothing. Kru W. was very hard on him.",
        "At 9:00 PM, Kru W. locked the back door of Building 1. He said it was a camp rule. Nobody could use that door. Later, at 11:30 PM, a big storm came. The rain was heavy, and suddenly all the lights went out. The whole school was dark.",
        "At 2:10 AM, Group 7 was the last group for the night test. Kru W. told us to walk through Building 1. \"Move faster! Don't waste time!\" he shouted. We followed his orders.",
        "Something smelled bad. I could smell smoke, but I didn't know where it came from. I looked around for the others. The little one was missing! I ran to the back door, but it was locked."
      ]
    },
    {
      kind: "quiz",
      label: "เอกสาร 3 / Document 3",
      title: "Crack the Locked Door — Fill in the Logbook",
      storyEn: "Tae speaks quietly. \"Do you think Kru W. is Mr. Wichai?\" Just then, you and Tae see a man walking through the rain. It is Mr. Wichai! He is going to Building 1. He has an old folder and a lighter in his hands. You and Tae run after him. But when you get to Building 1, the door is locked!",
      storyTh: "แต๊พูดเบา ๆ ว่า \"แกคิดว่าครูดับเบิลยูคืออาจารย์วิชัยรึเปล่า?\" พอดีกับที่คุณกับแต๊เห็นชายคนหนึ่งเดินฝ่าสายฝนมา เป็นอาจารย์วิชัย! เขากำลังมุ่งหน้าไปตึก 1 มือถือโฟลเดอร์เก่า ๆ กับไฟแช็ก คุณกับแต๊วิ่งตามไป แต่พอถึงตึก 1 ประตูกลับถูกล็อกไว้!",
      instructionTh: "อ่านข้อความจากสมุดบันทึก แล้วเลือกคำที่เติมลงในช่องว่างแต่ละข้อให้ถูกต้อง เพื่อปลดล็อกประตู",
      instructionEn: "Read the logbook passage, then choose the word that correctly fills each numbered blank to unlock the door.",
      text: `Today, we had many scout activities. We put up our tents and learned how to tie knots. Kru W. taught us how to use a compass 1.)___ read a map. The little one was the youngest boy in Group 7. He was good at these activities and always helped his friends.
In the afternoon, we had a scout skills test. We had to find our way in the forest. The little one found the right way first. He was very good 2.)___ reading maps. But Kru W. looked angry. "Do as I say! Don't think you know everything!" he shouted at him. The little one looked down and said nothing. Kru W. was very hard on him.
At 9:00 PM, Kru W. locked the back door of Building 1. He said it was a camp rule. Nobody could use that door. Later, at 11:30 PM, a big storm came. The rain was heavy, and suddenly all the lights went 3.)___ The whole school was dark.
At 2:10 AM, Group 7 was the last group for the night test. Kru W. told us to walk through Building 1. "Move faster! Don't waste time!" he shouted. We followed 4.)___ orders.
Something smelled bad. I could smell smoke, but I didn't know 5.)___ it came from. I looked around for the others. The little one was missing! I ran to the back door, but it was locked.`,
      questions: [
        { q: "Blank 1: \"...a compass 1.)___ read a map.\"", choices: ["A. or", "B. and", "C. but", "D. so"], correct: 1, hint: "ต้องการตัวเชื่อมที่แปลว่า \"และ\"" },
        { q: "Blank 2: \"He was very good 2.)___ reading maps.\"", choices: ["A. for", "B. in", "C. on", "D. at"], correct: 3, hint: "สำนวน good at + V-ing" },
        { q: "Blank 3: \"...all the lights went 3.)___\"", choices: ["A. out", "B. on", "C. in", "D. up"], correct: 0, hint: "ไฟดับ = the lights went out" },
        { q: "Blank 4: \"We followed 4.)___ orders.\"", choices: ["A. he", "B. him", "C. his", "D. himself"], correct: 2, hint: "ต้องใช้คำแสดงความเป็นเจ้าของหน้าคำนาม orders" },
        { q: "Blank 5: \"I didn't know 5.)___ it came from.\"", choices: ["A. who", "B. where", "C. when", "D. why"], correct: 1, hint: "ถามเรื่องสถานที่ที่กลิ่นควันมาจาก" }
      ]
    }
  ]
};
// ---- A2 continuation arc: picks up right after A1 EP5's bell-tower
// confrontation ("a name missing from the records", the extra roll-call
// voice falling silent). A2 EP3 sends the player into the school's own
// paper trail to find out whose record was tampered with. ----
const EP3_A2_MISSION = {
  type: "multi",
  episode: 3,
  stages: [
    {
      kind: "match",
      label: "เอกสาร 1 / Document 1",
      title: "The Records Office",
      instructionTh: "อ่านสถานการณ์ แล้วเลือกสิ่งที่เกี่ยวกับงานทะเบียนที่ตรงกับสถานการณ์นั้น",
      instructionEn: "Read each situation, then pick the record-office item it describes.",
      image: "images/ep3-a2-records-office.jpg",
      hideRulesList: true,
      listCaption: "RECORDS OFFICE",
      itemWordTh: "สิ่งของ",
      itemWordEn: "item",
      pickInstruction: "เลือกสิ่งที่ตรงกับสถานการณ์ / Pick the item that fits the situation",
      rules: ["Attendance sheet", "Enrollment form", "Student file", "Rubber stamp", "Filing cabinet"],
      situations: [
        { text: "You want to know which students were absent this morning. What should you check?", correctRule: "Attendance sheet", hint: "บันทึกการมา/ขาดเรียนรายวัน" },
        { text: "A new student has just arrived at the school. What must they fill in first?", correctRule: "Enrollment form", hint: "เอกสารสมัครเข้าเรียน" },
        { text: "You need every record about one particular student gathered in a single place.", correctRule: "Student file", hint: "แฟ้มรวมประวัตินักเรียนคนเดียว" },
        { text: "The registrar presses this onto a document to make it official.", correctRule: "Rubber stamp", hint: "ใช้ประทับให้เป็นทางการ" },
        { text: "Old student records from many years ago are stored inside this piece of furniture.", correctRule: "Filing cabinet", hint: "เก็บแฟ้มเอกสารเก่า ๆ" }
      ]
    },
    {
      kind: "sequence",
      label: "เอกสาร 2 / Document 2",
      title: "A Torn Page from the Old Register",
      storyEn: "The registrar's office is locked, but a side window is open. Inside, you find a single torn page, hidden between two unrelated student files. It is part of Tawan Meesuk's old record. The rest of the page is missing, and the pieces you have are not in order.",
      storyTh: "ห้องทะเบียนถูกล็อกไว้ แต่หน้าต่างด้านข้างเปิดอยู่ ข้างในคุณพบกระดาษฉีกแผ่นหนึ่งซ่อนอยู่ระหว่างแฟ้มของนักเรียนคนอื่นที่ไม่เกี่ยวข้องกัน มันคือส่วนหนึ่งของประวัติเก่าของตะวัน มีสุข ส่วนที่เหลือของหน้ากระดาษหายไป และชิ้นที่คุณมีก็เรียงสลับกัน",
      instructionTh: "อ่านข้อความแต่ละชิ้นจากทะเบียนเก่า แล้วเรียงเหตุการณ์ในประวัติของตะวันให้ถูกต้องตามลำดับเวลา",
      instructionEn: "Read each piece from the old register, then put the events in Tawan's record back in the correct order.",
      hint: "สังเกตวันที่และคำเชื่อมเวลา: May 1997, December 1997, January 24 1998, three days later, by March 1998",
      article: `OLD STUDENT REGISTER — fragment recovered from the records office
These torn pieces are not in the right order. Put them back in the order the events really happened.`,
      events: [
        "Tawan Meesuk joined Tharnthip Wittayakhom School in May 1997. The registrar wrote his name under Group 7 of the scout programme, along with his home address and his parents' names.",
        "In December 1997, a short note was added beside his name: \"Spoke with Mr. Wichai about missed classes.\" No other details were written under it.",
        "On the night of January 24, 1998, the attendance sheet marked Tawan as present at the evening roll call — the same night as the fire at the old building.",
        "Three days later, someone wrote \"Withdrawn — family reasons\" next to his name. The handwriting did not match the registrar's usual handwriting on every other page.",
        "By March 1998, Tawan's page had been removed from the main register entirely. Only this torn piece remained, hidden between two files that had nothing to do with him."
      ]
    },
    {
      kind: "quiz",
      label: "เอกสาร 3 / Document 3",
      title: "The Registrar's Memo — Fill in the Note",
      storyEn: "Under the torn page, you find a small memo, folded many times. It looks like the registrar wrote it to herself, years ago, and never sent it to anyone. Some words have faded, but you can still read most of it.",
      storyTh: "ใต้กระดาษฉีกนั้น คุณพบโน้ตแผ่นเล็ก ๆ ที่ถูกพับไว้หลายทบ ดูเหมือนเจ้าหน้าที่ทะเบียนเขียนเตือนตัวเองไว้เมื่อหลายปีก่อน และไม่เคยส่งให้ใครเลย บางคำจางหายไป แต่คุณยังอ่านส่วนใหญ่ได้",
      instructionTh: "อ่านโน้ตของเจ้าหน้าที่ทะเบียน แล้วเลือกคำที่เติมลงในช่องว่างแต่ละข้อให้ถูกต้อง",
      instructionEn: "Read the registrar's memo, then choose the word that correctly fills each numbered blank.",
      text: `I am the person 1.)___ keeps every student record in this school, so I know this page is wrong.
Tawan Meesuk's family never asked 2.)___ his file to be closed. I would remember a parent coming to this office — no parent ever did.
Someone 3.)___ have changed this page after the fire, because the ink on the last line is newer than the ink above it.
If anyone ever asks me 4.)___ this page again, I will tell them exactly what I am writing now.
I have kept this piece safe since that year, 5.)___ no one else would find it and lose it again.`,
      questions: [
        { q: "Blank 1: \"I am the person 1.)___ keeps every student record...\"", choices: ["A. who", "B. which", "C. whose", "D. what"], correct: 0, hint: "ตามหลัง person ต้องใช้ relative pronoun สำหรับคน" },
        { q: "Blank 2: \"...never asked 2.)___ his file to be closed.\"", choices: ["A. for", "B. to", "C. with", "D. about"], correct: 0, hint: "สำนวน ask for something" },
        { q: "Blank 3: \"Someone 3.)___ have changed this page after the fire...\"", choices: ["A. can", "B. must", "C. should", "D. will"], correct: 1, hint: "คาดเดาอย่างมั่นใจจากหลักฐาน = must have + V3" },
        { q: "Blank 4: \"...if anyone ever asks me 4.)___ this page again...\"", choices: ["A. about", "B. for", "C. on", "D. at"], correct: 0, hint: "สำนวน ask someone about something" },
        { q: "Blank 5: \"I have kept this piece safe since that year, 5.)___ no one else would find it...\"", choices: ["A. because", "B. so that", "C. although", "D. unless"], correct: 1, hint: "ต้องการตัวเชื่อมที่แปลว่า \"เพื่อที่จะ\"" }
      ]
    }
  ]
};
const EP3_MISSIONS = { A1: EP3_A1_MISSION, A2: EP3_A2_MISSION };

// ---- EP4 (A1 only, from teacher's source file): The Witness ----
const EP4_A1_MISSION = {
  type: "multi",
  episode: 4,
  stages: [
    {
      kind: "match",
      label: "เอกสาร 1 / Document 1",
      title: "Witness Statement — Reading Test",
      instructionTh: "อ่านประโยคแต่ละข้อ แล้วจับคู่กับภาพที่ตรงกัน",
      instructionEn: "Read each sentence, then match it to the correct picture.",
      image: "images/ep4-witness-pictures.jpg",
      table: {
        caption: "WITNESS STATEMENT — Mr. Wichai Jai-aree — January 25, 1998",
        note: "I was a teacher at the scout camp on January 24, 1998. That night, I checked the students with the other teachers. We checked them one by one. Everyone was there. At the campfire, Mr. Tawan Meesuk did something wrong. A teacher told him off in front of the other students. Tawan was angry. He did not talk to anyone. At about 2:30 AM, I saw smoke near the old building. I told the other teachers. I asked them to check the students again. I went to the back door, but it was locked. I could not open it. I heard the school bell. I thought someone rang it because of the fire. I did not see who rang it. Tawan was not with the other students. I think he left the camp because he was angry. Maybe he left before the fire started. I do not think he was in the old building during the fire. The teachers called for help. We took the other students to a safe place. We did our best to help them. We looked for Tawan, but he was gone. Maybe he left the camp alone. No one saw him again."
      },
      hideRulesList: true,
      listCaption: "PICTURES",
      itemWordTh: "ภาพ",
      itemWordEn: "picture",
      pickInstruction: "เลือกภาพ (A-E) ที่ตรงกับประโยค / Pick the picture (A-E) that matches the sentence",
      rules: ["A", "B", "C", "D", "E"],
      situations: [
        { text: "Tawan was not with the other students when the fire started.", correctRule: "C", hint: "ภาพเด็กวิ่งคนเดียวในป่า" },
        { text: "Mr. Wichai looked for Tawan, but he was gone.", correctRule: "E", hint: "ภาพคนใช้ไฟฉายส่องหาในป่า" },
        { text: "The teachers took the other students to a safe place.", correctRule: "D", hint: "ภาพครูพาเด็กกลุ่มใหญ่ออกมา" },
        { text: "Mr. Wichai saw smoke near the old building at about 2:30 AM.", correctRule: "B", hint: "ภาพตึกไฟไหม้ตอนกลางคืน" },
        { text: "A teacher told Tawan off in front of the other students.", correctRule: "A", hint: "ภาพครูชี้หน้าเด็กต่อหน้าเพื่อน ๆ" }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Mr. Wichai's Statement — Action and Motive",
      instructionTh: "อ่านคำให้การของครูวิชัย แล้วจับคู่การกระทำแต่ละข้อกับแรงจูงใจที่ตรงกัน",
      instructionEn: "Read Mr. Wichai's statement, then match each action (1-5) with the correct motive (A-E).",
      table: {
        caption: "WITNESS STATEMENT — Mr. Wichai Jai-aree — January 25, 1998",
        note: "I was a teacher at the scout camp on January 24, 1998. That night, I checked the students with the other teachers. We checked them one by one. Everyone was there. At the campfire, Mr. Tawan Meesuk did something wrong. A teacher told him off in front of the other students. Tawan was angry. He did not talk to anyone. At about 2:30 AM, I saw smoke near the old building. I told the other teachers. I asked them to check the students again. I went to the back door, but it was locked. I could not open it. I heard the school bell. I thought someone rang it because of the fire. I did not see who rang it. Tawan was not with the other students. I think he left the camp because he was angry. Maybe he left before the fire started. I do not think he was in the old building during the fire. The teachers called for help. We took the other students to a safe place. We did our best to help them. We looked for Tawan, but he was gone. Maybe he left the camp alone. No one saw him again."
      },
      hideRulesList: true,
      listCaption: "MOTIVES",
      itemWordTh: "แรงจูงใจ",
      itemWordEn: "motive",
      pickInstruction: "เลือกแรงจูงใจ (A-E) ที่ตรงกับการกระทำ / Pick the motive (A-E) that matches the action",
      rules: [
        "A. To give a reason why Tawan might leave the camp.",
        "B. To show that he tried to find all the students.",
        "C. To make Tawan look like a student who made problems.",
        "D. To make people believe Tawan was not hurt in the fire.",
        "E. To show that he told others about the danger."
      ],
      situations: [
        { text: "He says Tawan did something wrong at the campfire.", correctRule: "C. To make Tawan look like a student who made problems.", hint: "ทำให้ตะวันดูเหมือนเป็นเด็กมีปัญหา" },
        { text: "He says Tawan was angry.", correctRule: "A. To give a reason why Tawan might leave the camp.", hint: "ให้เหตุผลว่าทำไมตะวันอาจจะหนีไป" },
        { text: "He says he told the other teachers about the smoke.", correctRule: "E. To show that he told others about the danger.", hint: "แสดงว่าตนเองแจ้งอันตรายให้คนอื่นรู้" },
        { text: "He says he asked the teachers to check the students again.", correctRule: "B. To show that he tried to find all the students.", hint: "แสดงว่าพยายามตามหาเด็กทุกคน" },
        { text: "He says he does not think Tawan was in the old building.", correctRule: "D. To make people believe Tawan was not hurt in the fire.", hint: "ทำให้คนเชื่อว่าตะวันไม่ได้บาดเจ็บจากไฟไหม้" }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 3 / Document 3",
      title: "Two Statements — Who Said It?",
      instructionTh: "อ่านคำให้การทั้งสองฉบับ (ครูวิชัย และ ชม) แล้วระบุว่าข้อความแต่ละข้อเป็นของใคร (บางข้อเป็นของทั้งสองคน)",
      instructionEn: "Read both statements (Mr. Wichai's and Chom's), then identify who each statement belongs to — some belong to both.",
      tables: [
        {
          caption: "WITNESS STATEMENT — Mr. Wichai Jai-aree — January 25, 1998",
          note: "I was a teacher at the scout camp on January 24, 1998. That night, I checked the students with the other teachers. We checked them one by one. Everyone was there. At the campfire, Mr. Tawan Meesuk did something wrong. A teacher told him off in front of the other students. Tawan was angry. He did not talk to anyone. At about 2:30 AM, I saw smoke near the old building. I told the other teachers. I asked them to check the students again. I went to the back door, but it was locked. I could not open it. I heard the school bell. I thought someone rang it because of the fire. I did not see who rang it. Tawan was not with the other students. I think he left the camp because he was angry. Maybe he left before the fire started. I do not think he was in the old building during the fire. The teachers called for help. We took the other students to a safe place. We did our best to help them. We looked for Tawan, but he was gone. Maybe he left the camp alone. No one saw him again."
        },
        {
          caption: "STUDENT WITNESS STATEMENT — Chom — January 25, 1998",
          note: "That night, some boys in my group played a bad joke on me. They locked me in an old room with papers. After some time, I smelled smoke. The room got hotter and hotter. I heard people shouting outside. They were very scared. I was very scared, too. I thought I was going to die. \"Help! Please help me!\" I shouted again and again. Then, I heard a voice. \"Chom! Can you hear me?\" It was Tawan! He heard me and came to help. Tawan took me along a secret way to the bell tower. He put a rope down to me. I took the rope and went down. Then Tawan rang the school bell three times. He wanted other people to hear the bell and come to help us. I waited and waited. I looked at my watch again and again. I waited and waited. I looked at my watch again and again. 02:47 AM. Finally, the scout leaders came to help us. Then, we heard a very loud noise. The floor of the bell tower fell down. I never forgot that night."
        }
      ],
      hideRulesList: true,
      listCaption: "WHO SAID IT",
      itemWordTh: "ผู้ให้ปากคำ",
      itemWordEn: "witness",
      pickInstruction: "เลือกผู้ให้ปากคำที่ตรงกับข้อความ / Pick who the statement belongs to",
      rules: ["Mr. Wichai", "Chom", "Both"],
      situations: [
        { text: "Tawan was angry after the teacher told him off.", correctRule: "Mr. Wichai", hint: "มีอยู่ในคำให้การของครูวิชัยเท่านั้น" },
        { text: "There was a fire at the old building.", correctRule: "Both", hint: "ทั้งสองคนพูดถึงไฟไหม้" },
        { text: "The teachers checked the students at the camp.", correctRule: "Mr. Wichai", hint: "มีอยู่ในคำให้การของครูวิชัยเท่านั้น" },
        { text: "The school bell rang three times.", correctRule: "Chom", hint: "มีอยู่ในคำให้การของชมเท่านั้น" },
        { text: "The scout leaders came at 02:47 AM.", correctRule: "Chom", hint: "มีอยู่ในคำให้การของชมเท่านั้น" }
      ]
    }
  ]
};
const EP4_MISSIONS = { A1: EP4_A1_MISSION };

// ---- EP5 (A1 only, from teacher's source file): The Bell Tower ----
// Stage 3 was originally a Contexto-style semantic-guessing game (needs an
// embeddings API this sandbox can't reach), but Panida's coach revised it to
// a "Finish the words" letter-tile puzzle instead. Built as multiple-choice
// (pick the whole word) rather than true per-letter drag-fill, to ship today
// without new drag/drop engineering — same pattern as the EP3/EP4 "Crack the
// Code" blank-fill stages.
const EP5_A1_MISSION = {
  type: "multi",
  episode: 5,
  stages: [
    {
      kind: "quiz",
      label: "เอกสาร 1 / Document 1",
      title: "Tawan's Letter to Granny",
      instructionTh: "อ่านจดหมายของตะวันที่เขียนถึงคุณยาย แล้วตอบคำถาม",
      instructionEn: "Read Tawan's letter to his grandmother, then answer the questions.",
      text: `Dear Granny,
I miss you. I want to go home.
Today, Mr. Wichai was angry with me. He told me off in front of my friends. I felt so bad. Everyone looked at me. I was very angry, too.
I know I am not good at school. I like to play and have fun. Sometimes, I say things without thinking. My teachers think I am a bad boy.
But Grandma, I am not bad.
I love my friends. I don't like to see people get hurt. I never hurt smaller kids. I don't like things that are not fair. I always try to help. I wish people knew the real me.
I want to come home. I miss your food. I miss talking to you. I want to see you soon.
Love,
Tawan`,
      questions: [
        {
          q: "Which sentence gives the strongest reason to believe Tawan is a good friend?",
          choices: ["A. I love my friends.", "B. I want to go home.", "C. I am not good at school.", "D. I like to play and have fun."],
          correct: 0,
          hint: "มองหาประโยคที่พูดถึงเพื่อนโดยตรง"
        },
        {
          q: "Which sentence best supports the idea that Tawan thinks about other people's safety?",
          choices: ["A. I always try to help.", "B. I want to see you soon.", "C. I don't like to see people get hurt.", "D. Sometimes, I say things without thinking."],
          correct: 2,
          hint: "มองหาประโยคที่พูดถึงไม่อยากให้ใครเจ็บตัว"
        },
        {
          q: "Which sentence shows that Tawan's teachers may not understand his true character?",
          choices: ["A. I never hurt smaller kids.", "B. I like to play and have fun.", "C. I don't like things that are not fair.", "D. My teachers think I am a bad boy."],
          correct: 3,
          hint: "มองหาประโยคที่พูดถึงมุมมองของครูที่มีต่อตะวัน"
        },
        {
          q: "Which statement is NOT supported by Tawan's letter?",
          choices: ["A. He wants to help other people.", "B. He left the camp before the fire started.", "C. He sometimes speaks before he thinks.", "D. He feels bad when his teacher tells him off."],
          correct: 1,
          hint: "จดหมายไม่ได้พูดถึงช่วงเวลาที่ไฟไหม้เริ่มขึ้นเลย"
        },
        {
          q: "Which judgment is the fairest based on Tawan's letter?",
          choices: [
            "A. Tawan is a good boy because he loves his friends and wants to help them.",
            "B. Tawan is a bad boy because he makes mistakes and makes his teacher angry.",
            "C. Tawan is not a bad boy because his teacher does not know how he really feels.",
            "D. Tawan makes mistakes, but his letter shows that he also cares about other people."
          ],
          correct: 3,
          hint: "เลือกข้อที่มองทั้งสองด้านอย่างสมดุล ไม่เอียงไปทางใดทางหนึ่ง"
        }
      ]
    },
    {
      kind: "match",
      label: "เอกสาร 2 / Document 2",
      title: "Mr. Wichai's Second Statement — What Does the Evidence Say?",
      storyEn: "Then, you see another paper. It is a report by Mr. Wichai. The date is January 24, 1998. Something looks different.",
      storyTh: "แล้วคุณก็เห็นกระดาษอีกแผ่น เป็นรายงานของครูวิชัย ลงวันที่ 24 มกราคม 1998 มีบางอย่างดูแปลกไป",
      instructionTh: "อ่านคำให้การฉบับที่สองของครูวิชัย แล้วเลือกว่าแต่ละข้อมูลนั้น ยืนยันแล้ว (CONFIRMED) อาจเป็นจริง (POSSIBLE) หรือไม่ได้กล่าวถึง (NOT STATED)",
      instructionEn: "Read Mr. Wichai's second statement, then decide if each clue is CONFIRMED, POSSIBLE, or NOT STATED.",
      table: {
        caption: "WITNESS STATEMENT — Mr. Wichai Jai-aree — January 25, 1998",
        note: "That night, the boys in Group 7 had a fight. They said the others did it. In the end, Tawan said, \"I made the mistake.\" I told him off. After that, Tawan was quiet. He stayed with Chom, the youngest boy in his group. He did not leave Chom alone. At about 2:30 AM, I saw smoke near the old building. I told the other teachers. We checked the students again. Two boys from Group 7 were not there. They were Tawan and Chom. I went to the back door, but it was locked. I could not open it. Then, I heard the school bell ring three times. I did not see who rang it. I did not know where Tawan was. He may be in the old building. I found a letter with Tawan's name near the old building. It was a letter to his grandmother. At about 2:47 AM, the bell tower fell because of the fire. The last group of scouts came out with Chom. Some boys carried him on their backs. Chom was safe. I asked the boys about Tawan. They said they were very busy when they helped Chom. They did not know where Tawan was. We looked for Tawan, but we could not find him."
      },
      hideRulesList: true,
      listCaption: "EVIDENCE STATUS",
      itemWordTh: "สถานะ",
      itemWordEn: "status",
      pickInstruction: "เลือกสถานะของหลักฐาน / Pick the evidence status",
      rules: ["CONFIRMED", "POSSIBLE", "NOT STATED"],
      situations: [
        { text: "Tawan wanted to keep Chom safe.", correctRule: "POSSIBLE", hint: "คำให้การบอกว่าตะวันอยู่กับชมเสมอ แต่ไม่ได้บอกเหตุผลตรง ๆ" },
        { text: "Tawan rang the school bell three times.", correctRule: "NOT STATED", hint: "ครูวิชัยบอกว่าไม่เห็นว่าใครเป็นคนตีระฆัง" },
        { text: "The person who rang the bell wanted to call for help.", correctRule: "NOT STATED", hint: "คำให้การไม่ได้พูดถึงเหตุผลของคนตีระฆังเลย" },
        { text: "Tawan may have been in the old building.", correctRule: "POSSIBLE", hint: "ครูวิชัยพูดตรง ๆ ว่า \"he may be in the old building\"" },
        { text: "Mr. Wichai found Tawan's letter near the old building.", correctRule: "CONFIRMED", hint: "ครูวิชัยยืนยันตรง ๆ ว่าพบจดหมายใกล้ตึกเก่า" }
      ]
    },
    {
      kind: "quiz",
      label: "เอกสาร 3 / Document 3",
      title: "Finish the Words",
      storyEn: "DING! DING! DING! The school bell rings three times. You stop — you know this sound! You read about it in Mr. Wichai's statement. You run to the top of the bell tower. Tae and Mook go after you. Mr. Wichai is there. \"You found my board,\" he says. \"Sir, did you make it?\" you ask. \"Yes. I put all the papers here. I want to tell everyone what really happened to Tawan.\" \"But people say Tawan started the fire and ran away,\" Tae says. \"That's not true,\" Mr. Wichai says. \"Tawan saved Chom that night.\" \"Then, what happened to Tawan?\" Mook asks. Mr. Wichai is quiet for a moment. \"This year, I want everyone to know what really happened. When the third whistle sounds, I will answer it for the children. I will be the last scout in the line. Then it will all end.\" 02:55 AM. The shadow keeps counting in a low voice. Then it stops. Slowly, the shadow turns to face you. \"Patrol Seven. One more.\" Mr. Wichai walks closer. You know what he is going to do. You must stop him!",
      storyTh: "ดิ๊ง! ดิ๊ง! ดิ๊ง! ระฆังโรงเรียนดังสามครั้ง คุณหยุดชะงัก — คุณจำเสียงนี้ได้! คุณเคยอ่านเจอในคำให้การของครูวิชัย คุณวิ่งขึ้นไปบนยอดหอระฆัง แต๊กับมุกตามคุณขึ้นไปด้วย ครูวิชัยอยู่ที่นั่น \"แกเจอบอร์ดของฉันแล้วสินะ\" ครูวิชัยพูด \"ครูเป็นคนทำเหรอครับ?\" คุณถาม \"ใช่ ฉันเอาเอกสารทั้งหมดมาติดไว้ตรงนี้ ฉันอยากให้ทุกคนรู้ความจริงว่าเกิดอะไรขึ้นกับตะวัน\" \"แต่คนเขาว่าตะวันเป็นคนจุดไฟแล้วหนีไปนะ\" แต๊พูด \"ไม่จริงเลย\" ครูวิชัยพูด \"ตะวันช่วยชมไว้ในคืนนั้นต่างหาก\" \"แล้วตะวันเป็นยังไงต่อคะ?\" มุกถาม ครูวิชัยเงียบไปครู่หนึ่ง \"ปีนี้ ฉันอยากให้ทุกคนรู้ความจริง เมื่อเสียงนกหวีดที่สามดังขึ้น ฉันจะตอบรับแทนเด็ก ๆ ฉันจะเป็นลูกเสือคนสุดท้ายในแถว แล้วทุกอย่างก็จะจบลง\" ตีสองห้าสิบห้า เงานั้นยังคงนับด้วยเสียงแผ่วเบา แล้วก็หยุด เงาค่อยๆ หันมามองคุณ \"หมู่เจ็ด อีกคนเดียว\" ครูวิชัยเดินเข้ามาใกล้ คุณรู้ว่าเขากำลังจะทำอะไร คุณต้องหยุดเขาให้ได้!",
      instructionTh: "ตัวอักษรที่หายไปในแต่ละคำกระจัดกระจายอยู่บนพื้น ลองเติมในใจแล้วเลือกคำที่ถูกต้อง",
      instructionEn: "The missing letters for each word are scattered on the floor. Work out each word, then choose the correct one.",
      image: "images/ep5-lettertiles.jpg",
      text: `1. F I _ _ _ T
2. _ E T _ E _
3. _ L _ N _
4. M _ S _ _ K _
5. _ R A _ D _ O _ H E _`,
      questions: [
        {
          q: "Word 1: F I _ _ _ T",
          choices: ["FIGHT", "FRIEND", "FOREST", "FLOAT"],
          correct: 0,
          hint: "เหตุการณ์ที่เด็ก ๆ หมู่ 7 ทะเลาะกันคืนนั้น"
        },
        {
          q: "Word 2: _ E T _ E _",
          choices: ["LADDER", "LANTERN", "LETTER", "MATTER"],
          correct: 2,
          hint: "สิ่งที่ตะวันเขียนถึงคุณยาย"
        },
        {
          q: "Word 3: _ L _ N _",
          choices: ["AWAKE", "ABOVE", "ALONE", "AFRAID"],
          correct: 2,
          hint: "ตะวันไม่ยอมทิ้งชมไว้แบบนี้ในคืนนั้น"
        },
        {
          q: "Word 4: M _ S _ _ K _",
          choices: ["MESSAGE", "MIDNIGHT", "MISTAKE", "MISSING"],
          correct: 2,
          hint: "คำที่ตะวันพูดตอนรับผิดแทนเพื่อน \"I made the ___\""
        },
        {
          q: "Word 5: _ R A _ D _ O _ H E _",
          choices: ["GRANDFATHER", "GRANDPARENT", "GRANDCHILD", "GRANDMOTHER"],
          correct: 3,
          hint: "คนที่ตะวันเขียนจดหมายไปหา — \"Dear Granny\""
        }
      ]
    }
  ]
};
const EP5_MISSIONS = { A1: EP5_A1_MISSION };

// ---- Generalized episode lookup (EP1 + EP2 use the older MISSIONS/EP2_MISSIONS
// names for backward compatibility; EP3-5 are A1-only until more tiers'
// source files arrive). ----
const EPISODE_MISSIONS = { 1: MISSIONS, 2: EP2_MISSIONS, 3: EP3_MISSIONS, 4: EP4_MISSIONS, 5: EP5_MISSIONS };
function missionForEpisode(ep, tier){
  const table = EPISODE_MISSIONS[ep];
  return table ? table[tier] : undefined;
}

// ---- EP5 final challenge: word-guess puzzle (replaces the originally
// planned Contexto-style semantic-similarity game, which needs an AI/API
// backend this static game doesn't have). Letter-guess format instead,
// themed around the flashlight (losing battery bars on a wrong guess)
// rather than a literal hangman figure. ----
const EP5_WORD_PUZZLE = {
  word: "WHISTLE",
  clueEn: "You put it in your mouth and blow. Mr. Wichai used it every night at camp — and he blew it three times that night, too.",
  clueTh: "ของที่ใส่ปากแล้วเป่า ครูวิชัยใช้มันทุกคืนที่ค่าย และคืนนั้นก็เป่ามันสามครั้งด้วยเช่นกัน",
  maxWrong: 6
};
let wgGuessed = [];
let wgWrongCount = 0;
let wgSolved = false;

function renderEp5ChallengeScreen(){
  wgGuessed = [];
  wgWrongCount = 0;
  wgSolved = false;
  document.getElementById("wg-clue").innerHTML =
    `<p class="mission-instruction-en">${escapeHtml(EP5_WORD_PUZZLE.clueEn)}</p>
     <p class="mission-instruction-en is-thai">${escapeHtml(EP5_WORD_PUZZLE.clueTh)}</p>`;
  document.getElementById("wg-feedback").textContent = "";
  document.getElementById("next-area-screen-ep5-challenge").innerHTML = "";
  renderWgBattery();
  renderWgWord();
  renderWgKeyboard();
}

function renderWgBattery(){
  const left = EP5_WORD_PUZZLE.maxWrong - wgWrongCount;
  const bar = document.getElementById("wg-battery-bar");
  bar.innerHTML = Array.from({ length: EP5_WORD_PUZZLE.maxWrong }, (_, i) =>
    `<span class="wg-battery-seg${i < left ? " on" : ""}"></span>`
  ).join("");
}

function renderWgWord(){
  const row = document.getElementById("wg-word-row");
  row.innerHTML = EP5_WORD_PUZZLE.word.split("").map(ch =>
    `<span class="wg-letter-box${wgGuessed.includes(ch) ? " revealed" : ""}">${wgGuessed.includes(ch) ? ch : ""}</span>`
  ).join("");
}

function renderWgKeyboard(){
  const kb = document.getElementById("wg-keyboard");
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  kb.innerHTML = letters.map(ch => {
    const used = wgGuessed.includes(ch);
    const correct = used && EP5_WORD_PUZZLE.word.includes(ch);
    const cls = used ? (correct ? " wg-key-correct" : " wg-key-wrong") : "";
    return `<button class="wg-key${cls}" data-letter="${ch}" ${used ? "disabled" : ""}>${ch}</button>`;
  }).join("");
  kb.querySelectorAll(".wg-key").forEach(btn => {
    btn.onclick = () => guessWgLetter(btn.dataset.letter);
  });
}

function guessWgLetter(letter){
  if(wgSolved || wgGuessed.includes(letter)) return;
  wgGuessed.push(letter);
  const fb = document.getElementById("wg-feedback");
  if(EP5_WORD_PUZZLE.word.includes(letter)){
    const allRevealed = EP5_WORD_PUZZLE.word.split("").every(ch => wgGuessed.includes(ch));
    if(allRevealed){
      wgSolved = true;
      fb.textContent = "เก่งมาก! ไขคำได้แล้ว / Solved it!";
      const nextArea = document.getElementById("next-area-screen-ep5-challenge");
      nextArea.innerHTML = `<button class="btn-primary" onclick="goTo('screen-ending')">NEXT</button>`;
    } else {
      fb.textContent = "ถูกต้อง! / Correct letter!";
    }
  } else {
    wgWrongCount++;
    researchStats.missionWrong++;
    if(wgWrongCount >= EP5_WORD_PUZZLE.maxWrong){
      // Never hard-fails the player — flashlight "runs out" but the word is
      // revealed and they move on, same forgiving spirit as the rest of
      // the game's reading stages.
      wgGuessed = EP5_WORD_PUZZLE.word.split("");
      wgSolved = true;
      fb.textContent = "ไฟฉายใกล้หมดแบตแล้ว แต่เรารู้คำตอบแล้ว! / Flashlight's almost out — but we found the word!";
      const nextArea = document.getElementById("next-area-screen-ep5-challenge");
      nextArea.innerHTML = `<button class="btn-primary" onclick="goTo('screen-ending')">NEXT</button>`;
    } else {
      fb.textContent = "ยังไม่ถูก ลองตัวอื่นดู / Not quite — try another letter.";
    }
  }
  renderWgBattery();
  renderWgWord();
  renderWgKeyboard();
}
// How many episodes currently exist for a tier.
function episodesBuiltFor(tier){ return (TIER_EPISODES_BUILT[tier] !== undefined) ? TIER_EPISODES_BUILT[tier] : 2; }
const TIER_EPISODES_BUILT = { A1: 5, A2: 3 };

// All the per-episode story/content maps below (EPISODE_INTRO_SCREEN,
// EPISODE_OUTRO_SCREEN, EPISODE_ROLLCALL_TEXT, EPISODE_UNLOCK_CONTENT,
// EPISODE_TITLES) were originally written keyed by a plain episode number
// (1-5) because only A1 existed. Now that other tiers continue the SAME
// story with their OWN chapters (not just a harder version of A1's), a
// plain episode number is ambiguous — EP3 means something different in A1
// vs A2. Rather than rewrite every one of those maps and their ~15 call
// sites into a nested {tier:{ep:...}} shape, tier-specific entries use a
// composite "TIER-EP" key (e.g. "A2-3") layered on top of the existing
// plain-number keys. A1 (and anything without its own override) keeps
// resolving through the original plain-number key untouched.
function tierKey(tier, ep){ return (tier && tier !== "A1") ? `${tier}-${ep}` : ep; }
function episodeContentFor(map, tier, ep){
  const k = tierKey(tier, ep);
  return map[k] !== undefined ? map[k] : map[ep];
}
// Which screen plays the short narrative leading into each episode's mission,
// and which screen (if any) plays a cliffhanger scene right after that
// episode's "unlock" reveal and before the recap screen.
const EPISODE_INTRO_SCREEN = { 2: "screen-library", 3: "screen-ep3-intro", 4: "screen-ep4-intro", 5: "screen-ep5-intro", "A2-3": "screen-a2-ep3-intro" };
const EPISODE_OUTRO_SCREEN = { 2: "screen-ep2-outro", 4: "screen-ep4-outro", 5: "screen-ep5-outro" };

// Per-episode text for the shared screen-rollcall ("go investigate the
// documents") transition line shown just above the mission panel.
const EPISODE_ROLLCALL_TEXT = {
  1: {
    en: "Before you find out what's on that paper, you need to investigate the camp's own documents first...",
    vocab: [{ word: "investigate", th: "สืบสวน / ตรวจสอบ" }],
    hint: "ภารกิจต่อไปของคุณคืออะไร?",
    thai: "ก่อนจะรู้ว่ากระดาษนั้นเขียนว่าอะไร คุณต้องสืบจากเอกสารในค่ายก่อน"
  },
  2: {
    en: "Before anyone finds out what's in that diary, you need to look through the library documents first...",
    vocab: [{ word: "look through", th: "ค้นหา / ตรวจดู" }],
    hint: "ภารกิจต่อไปของคุณคืออะไร?",
    thai: "ก่อนจะรู้ความลับในไดอารี คุณต้องตรวจดูเอกสารในห้องสมุดก่อน"
  },
  3: {
    en: "Before you can get through that locked door, you need to go through the equipment and the old logbook first...",
    vocab: [{ word: "locked door", th: "ประตูที่ล็อกอยู่" }],
    hint: "ภารกิจต่อไปของคุณคืออะไร?",
    thai: "ก่อนจะผ่านประตูที่ล็อกอยู่ คุณต้องตรวจดูอุปกรณ์และสมุดบันทึกเก่าก่อน"
  },
  4: {
    en: "Before you can trust either of them, you need to go through both witness statements first...",
    vocab: [{ word: "witness statement", th: "คำให้การของพยาน" }],
    hint: "ภารกิจต่อไปของคุณคืออะไร?",
    thai: "ก่อนจะรู้ว่าควรเชื่อใคร คุณต้องตรวจดูคำให้การของพยานทั้งสองฝ่ายก่อน"
  },
  5: {
    en: "Before you can face what's waiting at the top of the tower, you need to go through the letter and the report first...",
    vocab: [{ word: "face", th: "เผชิญหน้ากับ" }],
    hint: "ภารกิจต่อไปของคุณคืออะไร?",
    thai: "ก่อนจะเผชิญหน้ากับสิ่งที่รออยู่บนยอดหอคอย คุณต้องตรวจดูจดหมายและรายงานก่อน"
  },
  "A2-3": {
    en: "Before you can find out who really erased that name, you need to go through the old register and the registrar's memo first...",
    vocab: [{ word: "erased", th: "ลบ / ทำให้หายไป" }],
    hint: "ภารกิจต่อไปของคุณคืออะไร?",
    thai: "ก่อนจะรู้ว่าใครเป็นคนลบชื่อนั้นออกไปจริง ๆ คุณต้องตรวจดูทะเบียนเก่าและโน้ตของเจ้าหน้าที่ทะเบียนก่อน"
  }
};

// Per-episode text for the shared screen-unlock ("mission complete / reward")
// reveal screen, plus its reading checkpoint. "reward" is the short reward
// line shown in #unlock-reward-item (see goTo() dispatch for screen-unlock).
const EPISODE_UNLOCK_CONTENT = {
  1: {
    reward: "📓 Received: Mission Notebook",
    passages: [
      {
        en: "You read the camp rules correctly. Uncle Chom hands you a mission notebook... \"Keep it safe. In case you see something strange tonight.\"",
        vocab: [{ word: "hands you", th: "ยื่นให้คุณ" }, { word: "in case", th: "เผื่อว่า" }],
        hint: "ทำไมลุงชมถึงเตือนให้เก็บสมุดไว้ดี ๆ?",
        thai: "คุณอ่านกฎค่ายได้ถูกต้อง ลุงชมเลยยื่นสมุดบันทึกภารกิจให้ พร้อมเตือนให้เก็บไว้ดี ๆ เผื่อเจอเรื่องแปลกคืนนี้"
      }
    ],
    checkpoint: {
      q: "Why does Uncle Chom tell you to keep the notebook safe?",
      choices: [
        "Because it is expensive",
        "In case something strange happens tonight",
        "Because he wants it back tomorrow",
        "Because the notebook is a prize"
      ],
      correct: 1,
      hint: "ดูประโยคสุดท้ายที่ลุงชมพูด"
    }
  },
  2: {
    reward: () => `🔑 Code cracked: ${(TIER_EP2_CODE[currentTier] || "FIRE").split("").join("-")}`,
    passages: () => [
      {
        en: `You crack the code hidden in the diary: ${(TIER_EP2_CODE[currentTier] || "FIRE").split("").join(" — ")}. The word burns itself into your mind as you close the old notebook.`,
        vocab: [{ word: "crack the code", th: "ไขรหัส" }],
        hint: "โค้ดที่ซ่อนอยู่ในไดอารีคือคำว่าอะไร?",
        thai: `คุณไขรหัสที่ซ่อนอยู่ในไดอารีได้: ${(TIER_EP2_CODE[currentTier] || "FIRE").split("").join(" — ")} คำนี้ฝังอยู่ในใจคุณตอนที่ปิดสมุดเก่าเล่มนั้น`
      }
    ],
    checkpoint: () => ({
      q: "What word did you uncover from the hidden code?",
      choices: [TIER_EP2_CODE[currentTier] || "FIRE", "WATER", "NIGHT", "DIARY"],
      correct: 0,
      hint: "ย้อนไปดูตัวอักษรที่แรเงาไว้ในภารกิจที่แล้ว"
    })
  },
  3: {
    reward: "🧭 Found: a compass and whistle",
    passages: [
      {
        en: "The last blank clicks into place. CLUNK — the lock gives way, and the back door of Building 1 swings open. Through the gap, you see Mr. Wichai disappear down the hallway, an old folder under his arm.",
        vocab: [{ word: "swings open", th: "เปิดออก" }],
        hint: "ประตูที่ล็อกอยู่เปิดออกได้อย่างไร?",
        thai: "ช่องว่างสุดท้ายถูกเติมจนครบ คลิก! กลอนประตูหลุดออก ประตูหลังตึก 1 เปิดออก ผ่านช่องประตู คุณเห็นครูวิชัยเดินลับหายไปในทางเดิน พร้อมแฟ้มเอกสารเก่าใต้แขน"
      }
    ],
    checkpoint: {
      q: "In the logbook, what happened right after the lights went out?",
      choices: [
        "Group 7 went to sleep",
        "A big storm came and the whole school went dark",
        "Kru W. unlocked the back door",
        "The students had a campfire"
      ],
      correct: 1,
      hint: "ดูข้อความช่วงเวลา 11:30 PM ในสมุดบันทึก"
    }
  },
  4: {
    reward: "📜 Found: two witness statements",
    passages: [
      {
        en: "You finish reading both statements. Mr. Wichai's words paint Tawan as a troublemaker who ran. Chom's words tell a very different story — of a boy who saved him.",
        vocab: [{ word: "troublemaker", th: "เด็กสร้างปัญหา" }],
        hint: "คำให้การสองฉบับเล่าเรื่องตะวันต่างกันอย่างไร?",
        thai: "คุณอ่านคำให้การทั้งสองฉบับจบ คำพูดของครูวิชัยวาดภาพให้ตะวันดูเหมือนเด็กสร้างปัญหาที่หนีไป ส่วนคำพูดของชมกลับเล่าเรื่องราวที่ต่างออกไปมาก — เรื่องของเด็กที่ช่วยชีวิตเขาไว้"
      }
    ],
    checkpoint: {
      q: "According to Chom's own statement, what did Tawan actually do for him that night?",
      choices: [
        "He left Chom alone in the fire",
        "He helped Chom and rang the bell to call for help",
        "He locked Chom in the old room",
        "He told a teacher on Chom"
      ],
      correct: 1,
      hint: "ดูคำให้การของชมเรื่องเชือกและเสียงระฆัง"
    }
  },
  5: {
    reward: "✉️ Found: Tawan's letter and Mr. Wichai's second statement",
    passages: [
      {
        en: "Between the letter and the second statement, the picture is clearer now — Tawan was not the troublemaker everyone remembers. But the shadow at the top of the tower isn't finished yet.",
        vocab: [{ word: "the picture is clearer", th: "ภาพรวมชัดเจนขึ้น" }],
        hint: "หลักฐานสองชิ้นนี้ทำให้คุณเข้าใจตะวันมากขึ้นอย่างไร?",
        thai: "เมื่อเทียบจดหมายกับคำให้การฉบับที่สอง ภาพรวมก็ชัดเจนขึ้น ตะวันไม่ใช่เด็กสร้างปัญหาอย่างที่ทุกคนจำได้ แต่เงาที่ยอดหอระฆังยังไม่จบภารกิจของมัน"
      }
    ],
    checkpoint: {
      q: "Based on Mr. Wichai's second statement, which two students were missing when the teachers checked again?",
      choices: [
        "Mook and Tae",
        "Tawan and Chom",
        "Tawan and Mr. Wichai",
        "Chom and Tae"
      ],
      correct: 1,
      hint: "ดูประโยค \"Two boys from Group 7 were not there\""
    }
  },
  "A2-3": {
    reward: "📒 Found: a torn page from Tawan's old record",
    passages: [
      {
        en: "You finally fit the pieces of the record together. Someone changed Tawan's file after the fire — and the registrar's own memo proves it wasn't his family who asked for it.",
        vocab: [{ word: "fit the pieces together", th: "ปะติดปะต่อเรื่องราว" }],
        hint: "เอกสารที่คุณพบพิสูจน์อะไร?",
        thai: "ในที่สุดคุณก็ปะติดปะต่อเศษกระดาษจนครบ มีคนแก้ไขแฟ้มของตะวันหลังเหตุไฟไหม้ และโน้ตของเจ้าหน้าที่ทะเบียนเองก็พิสูจน์ว่าไม่ใช่ครอบครัวของตะวันที่เป็นคนขอให้ปิดแฟ้มนี้"
      }
    ],
    checkpoint: {
      q: "According to the registrar's own memo, who asked for Tawan's file to be closed?",
      choices: [
        "Tawan's parents, in person",
        "No parent ever came — someone else changed the page",
        "Tawan himself, by letter",
        "The school principal"
      ],
      correct: 1,
      hint: "ดูประโยค \"I would remember a parent coming to this office — no parent ever did.\""
    }
  }
};

const TIER_INFO = {
  A1: { name: "Cub Scout", desc: "30–60 คำ • มีรูปช่วยอ่าน" },
  A2: { name: "Trail Scout", desc: "80–120 คำ" },
  B1: { name: "Tracker", desc: "150–250 คำ" },
  B2: { name: "Night Ranger", desc: "300–400 คำ" }
};

// ---- CEFR placement test: 8 questions, 2 per level, increasing difficulty ----
const PLACEMENT_QUESTIONS = [
  { level: "A1", q: "Which word means 'a small shelter for camping'?",
    choices: ["Tent", "Lake", "Mountain", "River"], correct: 0 },
  { level: "A1", q: "I ___ a scout.",
    choices: ["am", "is", "are", "be"], correct: 0 },
  { level: "A2", q: "She ___ to the camp every year.",
    choices: ["go", "goes", "going", "gone"], correct: 1 },
  { level: "A2", q: "Tom has a red bag. His bag is on the table. Where is Tom's bag?",
    choices: ["Under the bed", "At school", "On the table", "In his hand"], correct: 2 },
  { level: "B1", q: "If it rains tomorrow, we ___ the hike.",
    choices: ["cancel", "will cancel", "canceled", "canceling"], correct: 1 },
  { level: "B1", q: "The notice says staff 'conduct a routine headcount.' This most likely means staff ___.",
    choices: ["count students regularly", "clean the tents", "cook dinner", "play games"], correct: 0 },
  { level: "B2", q: "The old building, ___ in 1998, is still closed today.",
    choices: ["damage", "damaged", "damaging", "damages"], correct: 1 },
  { level: "B2", q: "\"Staff take it very seriously regardless of how minor it may seem\" implies that the rule ___.",
    choices: ["is not important at all", "might seem small but matters a lot", "was made as a joke", "is only for new staff"], correct: 1 }
];

// ---- Avatars (independent of CEFR tier — purely cosmetic) ----
const AVATARS = [
  { id: "owl", emoji: "🦉", name: "Owl Scout" },
  { id: "fox", emoji: "🦊", name: "Fox Scout" },
  { id: "wolf", emoji: "🐺", name: "Wolf Scout" },
  { id: "bat", emoji: "🦇", name: "Bat Scout" },
  { id: "turtle", emoji: "🐢", name: "Turtle Scout" },
  { id: "eagle", emoji: "🦅", name: "Eagle Scout" }
];

// ---- 3 endings, chosen by gold-coin ratio earned this run ----
const ENDINGS = {
  best: {
    titleTh: "ความจริงถูกเปิดเผย", titleEn: "The Truth Comes Out",
    th: "คุณปะติดปะต่อหลักฐานได้เกือบครบ ไดอารีเก่าเริ่มเผยชื่อที่หายไปจากทะเบียน และเสียง \"แปด\" ในคืนนับจำนวนก็เงียบลง... เป็นครั้งแรกในรอบ 28 ปี",
    en: "You've pieced together almost every clue. The old diary starts revealing a name missing from the records, and the mysterious \"eight\" voice during roll call falls silent — for the first time in 28 years."
  },
  mid: {
    titleTh: "เงื่อนงำที่ยังไม่สมบูรณ์", titleEn: "Loose Threads",
    th: "คุณพบหลักฐานได้หลายชิ้น แต่ยังต่อภาพไม่ครบ เสียงนับที่แปลกปลอมยังคงดังขึ้นบางคืน รอใครสักคนมาไขให้กระจ่าง",
    en: "You've found several clues, but the picture isn't complete yet. The strange extra voice during roll call still echoes some nights, waiting for someone to finish the story."
  },
  low: {
    titleTh: "ความลับยังหลับใหล", titleEn: "The Secret Still Sleeps",
    th: "คุณรอดจากคืนนี้มาได้ แต่ปริศนาของหมู่ 7 ยังไม่คลี่คลาย เสียงที่แปดในคืนนับจำนวนจะกลับมาอีกครั้ง... เมื่อไหร่ก็ไม่มีใครรู้",
    en: "You made it through the night, but Patrol 7's mystery remains unsolved. The eighth voice during roll call will return again... no one knows when."
  }
};

// ================= STATE =================
let currentTier = "A1";
let stageIndex = 0;       // for multi-stage missions
let questionIndex = 0;    // within a quiz/match stage
let placementIndex = 0;
let placementScore = 0;
let selectedAvatar = null;
let missionScore = 0;     // points earned this mission run, 0-100
let totalGoldCoins = 0;   // = rounded missionScore once the mission is complete
let hintUsedMap = {};     // key -> true once a hint has been revealed
let scoreSaved = false;
let lastSavedEntry = null;
// No longer used by the leaderboard (which now upserts one Supabase row
// per logged-in user_id instead of per-playthrough-runId — see
// saveToLeaderboard() below). Left declared, and still reset alongside
// scoreSaved/lastSavedEntry at every site below, purely so none of those
// reset call sites need touching; safe to delete once nothing reads it.
let currentRunId = null;
let readingSupportUsed = {}; // passageKey -> { vocab:bool, hint:bool } — gates Thai Support
let checkpointPassed = {};   // screenId -> bool
let lastEndingKey = null;    // "best" | "mid" | "low" — set by renderEndingScreen()
let currentEpisode = 1;      // 1-5 — picks which content screen-rollcall/screen-unlock show
// Set by loadProgressFromSupabase() just before it calls goTo("screen-rollcall")
// when resuming partway through an unfinished episode. startMission() consumes
// (and clears) this once, instead of always starting the mission at stage 0.
let pendingResume = null;    // { stageIndex, missionScore } | null
// missionScore captured right before each finished episode's screen-unlock,
// keyed by episode number — used to average the run's total gold coins.
let episodeScores = {};
let currentMission = null;         // the mission object currently being played
let missionCompleteScreen = "screen-unlock"; // where nextStageOrUnlock() sends the player when done

// Resolves a STORY_SCREENS field that may be a plain value OR a function
// (used so screen-rollcall / screen-unlock can show different content for
// EP1 vs EP2 without duplicating their HTML sections).
function resolveField(value){
  return typeof value === "function" ? value() : value;
}

// ================= PLAYER PROFILE + RESEARCH DATA COLLECTION =================
// screen-consent (now just a quick "before you start" screen, not a legal
// consent form) collects a nickname and grade-level band so gameplay stats
// can still be grouped per student/class. There is no opt-in/opt-out step
// anymore — every player who starts the game gets their data recorded the
// same way, just like score tracking in any other classroom tool.
//
// SETUP FOR THE TEACHER: paste your Google Apps Script Web App URL below.
// See RESEARCH_SETUP.md for the step-by-step Google Sheet setup.
const RESEARCH_WEBHOOK_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";

let playerProfile = {
  nickname: "", gradeLevel: ""
};

let researchStats = {
  screenTimeMs: {},        // screenId -> accumulated milliseconds spent there
  vocabClicks: 0,
  hintClicks: 0,           // "Reading Hint" button in story passages (free, no point cost)
  thaiClicks: 0,
  checkpointCorrect: 0,
  checkpointWrong: 0,
  checkpointHintClicks: 0,
  missionCorrect: 0,       // correct submissions across quiz/match/sequence stages
  missionWrong: 0,
  hintsUsedInMission: 0,   // mission hints that cost -10 points
  sessionStartMs: null,
  sentAlready: false
};
let _researchCurrentScreen = null;
let _researchScreenEnterMs = null;

function researchTrackScreenEnter(screenId){
  const now = Date.now();
  if(_researchCurrentScreen && _researchScreenEnterMs){
    const elapsed = now - _researchScreenEnterMs;
    researchStats.screenTimeMs[_researchCurrentScreen] =
      (researchStats.screenTimeMs[_researchCurrentScreen] || 0) + elapsed;
  }
  _researchCurrentScreen = screenId;
  _researchScreenEnterMs = now;
  if(researchStats.sessionStartMs === null) researchStats.sessionStartMs = now;
}

function submitProfile(){
  const nickname = document.getElementById("consent-nickname").value.trim();
  const gradeLevel = document.getElementById("consent-grade-level").value;
  const errEl = document.getElementById("consent-error");
  errEl.textContent = "";

  if(!nickname || !gradeLevel){
    errEl.textContent = "กรุณากรอกชื่อเล่น/รหัส และเลือกช่วงชั้นให้ครบก่อนนะคะ / Please fill in your nickname and school level.";
    return;
  }
  playerProfile = { nickname, gradeLevel };
  // New players (no saved character for this account yet) go through the
  // Character Creator first; players who already created one skip straight
  // to the intro video, same as before this feature existed.
  if(!playerCharacter){
    enterCharacterCreatorMainFlow();
  } else {
    goTo("screen-intro-video");
  }
}

function researchBuildPayload(){
  researchTrackScreenEnter(_researchCurrentScreen); // flush time on the current (ending) screen
  return {
    submittedAt: new Date().toISOString(),
    nickname: playerProfile.nickname,
    gradeLevel: playerProfile.gradeLevel,
    avatar: selectedAvatar,
    cefrTier: currentTier,
    missionScore: Math.round(missionScore),
    goldCoins: totalGoldCoins,
    ending: lastEndingKey,
    totalTimeMs: Object.values(researchStats.screenTimeMs).reduce((a, b) => a + b, 0),
    screenTimeMs: researchStats.screenTimeMs,
    vocabClicks: researchStats.vocabClicks,
    hintClicks: researchStats.hintClicks,
    thaiClicks: researchStats.thaiClicks,
    checkpointCorrect: researchStats.checkpointCorrect,
    checkpointWrong: researchStats.checkpointWrong,
    checkpointHintClicks: researchStats.checkpointHintClicks,
    missionCorrect: researchStats.missionCorrect,
    missionWrong: researchStats.missionWrong,
    hintsUsedInMission: researchStats.hintsUsedInMission
  };
}

function sendResearchDataIfConsented(){
  if(researchStats.sentAlready) return;
  if(!RESEARCH_WEBHOOK_URL || RESEARCH_WEBHOOK_URL.indexOf("PASTE_YOUR") === 0){
    console.warn("Research webhook URL not configured — skipping data submission. See RESEARCH_SETUP.md.");
    return;
  }
  researchStats.sentAlready = true;
  const payload = researchBuildPayload();
  fetch(RESEARCH_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors", // Google Apps Script web apps don't return CORS headers we can read
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload)
  }).catch(() => { /* best-effort — a failed network call should never block gameplay */ });
}

// ================= NAVIGATION =================
// Background music plays only during the intro narration (campfire scene) —
// it stops once the player moves on to the reading mission. The cinematic
// intro video carries its own embedded audio track, so it is excluded too.
const MUSIC_SCREENS = ["screen-campfire", "screen-library", "screen-ep3-intro", "screen-ep4-intro", "screen-ep5-intro", "screen-a2-ep3-intro"];

// "Back" is available on every screen from right after the game's intro
// cinematic onward (screen-leaderboard has its own dedicated back button —
// see item 3 — so it's left out here).
const BACK_ENABLED_SCREENS = ["screen-avatar", "screen-placement", "screen-choose-level", "screen-episode-select", "screen-campfire",
  "screen-rollcall", "screen-unlock", "screen-library", "screen-ep2-outro",
  "screen-ep3-intro", "screen-ep4-intro", "screen-ep4-outro", "screen-ep5-intro", "screen-ep5-outro",
  "screen-a2-ep3-intro", "screen-ending"];
// Same "in-game" screens as BACK_ENABLED_SCREENS, plus the leaderboard and
// boss-select/victory/defeat screens (but not screen-pet-gacha itself, and
// not screen-boss-fight — distracting to offer mid-battle).
const PET_SHOP_BUTTON_SCREENS = BACK_ENABLED_SCREENS.concat(
  ["screen-leaderboard", "screen-boss-select", "screen-boss-victory", "screen-boss-defeat"]
);
let screenHistory = [];
// Every episode-intro and episode-outro screen id, in one place, so goTo()'s
// dispatch below doesn't need one "if" per episode.
const EPISODE_INTRO_SCREEN_IDS = Object.values(EPISODE_INTRO_SCREEN);
const EPISODE_OUTRO_SCREEN_IDS = Object.values(EPISODE_OUTRO_SCREEN);

function goTo(screenId, opts){
  const isBack = !!(opts && opts.isBack);
  closeImageLightbox(); // never leave the image lightbox covering the next screen
  stopVoice();
  researchTrackScreenEnter(screenId);
  const introVideo = document.getElementById("intro-video");
  if(introVideo && screenId !== "screen-intro-video"){
    introVideo.pause();
  }

  const currentActive = document.querySelector(".screen.active");
  if(!isBack && currentActive && currentActive.id !== screenId){
    screenHistory.push(currentActive.id);
  }
  reviewingStageIndex = null; // leaving/entering any screen exits stage-review mode

  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});

  const backBtn = document.getElementById("global-back-btn");
  if(backBtn) backBtn.style.display = BACK_ENABLED_SCREENS.includes(screenId) ? "inline-flex" : "none";
  const petShopBtn = document.getElementById("pet-shop-float-btn");
  if(petShopBtn) petShopBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(screenId) ? "inline-flex" : "none";
  const vocabVaultBtn = document.getElementById("vocab-vault-float-btn");
  if(vocabVaultBtn) vocabVaultBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(screenId) ? "inline-flex" : "none";
  const characterBtn = document.getElementById("character-float-btn");
  if(characterBtn) characterBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(screenId) ? "inline-flex" : "none";

  if(screenId === "screen-intro-video") playIntroVideo();
  if(screenId === "screen-avatar") renderAvatarScreen();
  if(screenId === "screen-campfire"){ currentEpisode = 1; renderStoryScreen(screenId); }
  if(screenId === "screen-rollcall"){
    renderStoryScreen(screenId);
    startMission(missionForEpisode(currentEpisode, currentTier), "screen-unlock");
  }
  if(screenId === "screen-unlock"){
    const rewardEl = document.getElementById("unlock-reward-item");
    if(rewardEl){
      const content = episodeContentFor(EPISODE_UNLOCK_CONTENT, currentTier, currentEpisode) || EPISODE_UNLOCK_CONTENT[1];
      rewardEl.textContent = resolveField(content.reward);
    }
    // EP1 gets the Uncle Chom video (notebook hand-off + his line); every
    // other episode's reveal keeps the plain glow background.
    const chomVideo = document.getElementById("unlock-chom-video");
    const glowEl = document.querySelector("#screen-unlock .unlock-glow");
    if(chomVideo){
      if(currentEpisode === 1){
        chomVideo.style.display = "block";
        if(glowEl) glowEl.style.display = "none";
        chomVideo.currentTime = 0;
      } else {
        chomVideo.pause();
        chomVideo.style.display = "none";
        if(glowEl) glowEl.style.display = "";
      }
    }
    renderStoryScreen(screenId);
  }
  if(EPISODE_INTRO_SCREEN_IDS.includes(screenId)){
    // Key is either a plain episode number (A1, e.g. "3") or a composite
    // "TIER-EP" key (e.g. "A2-3") for a tier with its own chapter — see
    // tierKey()/episodeContentFor() above.
    const k = Object.keys(EPISODE_INTRO_SCREEN).find(key => EPISODE_INTRO_SCREEN[key] === screenId);
    if(k && k.includes("-")){
      const [t, e] = k.split("-");
      currentTier = t;
      currentEpisode = parseInt(e, 10);
    } else {
      currentEpisode = parseInt(k, 10);
    }
    renderStoryScreen(screenId);
  }
  if(EPISODE_OUTRO_SCREEN_IDS.includes(screenId)) renderStoryScreen(screenId);
  if(screenId === "screen-placement") startPlacementTest();
  if(screenId === "screen-choose-level") renderChooseLevelScreen();
  if(screenId === "screen-episode-select") renderEpisodeSelectScreen();
  if(screenId === "screen-ending"){ renderEndingScreen(); sendResearchDataIfConsented(); saveProgressToSupabase(); }
  if(screenId === "screen-levelup") startLevelUpSequence();
  if(screenId === "screen-leaderboard") renderLeaderboardScreen();
  if(screenId === "screen-boss-select"){ renderBossSelectScreen(); renderBossPetSelectGrid(); }
  if(screenId === "screen-pet-gacha") renderPetGachaScreen();
  if(screenId === "screen-vocab-vault") renderVocabVaultScreen();
  if(screenId === "screen-character-creator") renderCharacterCreatorScreen();
  if(screenId === "screen-boss-fight") startBossFight();
  if(screenId === "screen-boss-victory") launchFireworks();
  if(screenId === "screen-ep5-challenge") renderEp5ChallengeScreen();

  if(MUSIC_SCREENS.includes(screenId)) startBgMusic();
  else stopBgMusic();
}

// Swaps the active screen back WITHOUT running goTo()'s per-screen mount
// logic (same idea as cancelLogout() below) — for screen-rollcall
// especially, going through goTo() would call startMission() again and
// reset the player's in-progress stage/score. Nothing about their progress
// changed while they were looking at something else (the pet shop, the
// logout summary), so this only mirrors goTo()'s generic bookkeeping.
function reactivateScreen(screenId){
  closeImageLightbox();
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const targetEl = document.getElementById(screenId);
  if(targetEl) targetEl.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
  const backBtn = document.getElementById("global-back-btn");
  if(backBtn) backBtn.style.display = BACK_ENABLED_SCREENS.includes(screenId) ? "inline-flex" : "none";
  const petShopBtn = document.getElementById("pet-shop-float-btn");
  if(petShopBtn) petShopBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(screenId) ? "inline-flex" : "none";
  const vocabVaultBtn = document.getElementById("vocab-vault-float-btn");
  if(vocabVaultBtn) vocabVaultBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(screenId) ? "inline-flex" : "none";
  const characterBtn = document.getElementById("character-float-btn");
  if(characterBtn) characterBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(screenId) ? "inline-flex" : "none";
  if(MUSIC_SCREENS.includes(screenId)) startBgMusic(); else stopBgMusic();
  researchTrackScreenEnter(screenId);
}

// "Back" means different things depending on where the player is:
// - Reviewing a past mission stage already → step back to the live stage
//   (or, if review was opened from screen-unlock/library/etc., back to there).
// - Partway through (or just past) a mission with completed stages behind
//   them → open a read-only review of the most recent one (no re-editing —
//   it was already submitted 100% correct, since that's the only way to
//   have advanced). This applies even once the player has moved on to
//   screen-unlock/library/ep2-outro/ending, so "Back" there can't
//   accidentally re-run startMission() and wipe mission progress.
// - Otherwise → return to whichever top-level screen they came from.
let reviewReturnScreen = null;

function exitStageReview(){
  closeImageLightbox();
  reviewingStageIndex = null;
  if(reviewReturnScreen){
    const target = reviewReturnScreen;
    reviewReturnScreen = null;
    goTo(target, { isBack: true });
  } else {
    renderStage();
  }
}

function goBack(){
  closeImageLightbox();
  if(reviewingStageIndex !== null){
    exitStageReview();
    return;
  }
  const onRollcall = document.getElementById("screen-rollcall").classList.contains("active");
  if(onRollcall && stageIndex > 0){
    reviewStage(stageIndex - 1);
    return;
  }
  if(!onRollcall && currentMission && stageIndex > 0){
    reviewReturnScreen = document.querySelector(".screen.active").id;
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById("screen-rollcall").classList.add("active");
    window.scrollTo({top:0, behavior:"smooth"});
    reviewStage(stageIndex - 1);
    return;
  }
  const prev = screenHistory.pop();
  if(prev) goTo(prev, { isBack: true });
}

// ================= INTRO CINEMATIC =================
function playIntroVideo(){
  const v = document.getElementById("intro-video");
  if(!v) return;
  v.currentTime = 0;
  // Character Creator replaces the old Emoji Avatar step in the main flow —
  // screen-avatar/AVATARS/renderAvatarScreen() are kept in the codebase as a
  // fallback (per approved design) but are no longer part of this path.
  v.onended = () => goTo("screen-placement");
  v.play().catch(() => { /* autoplay with sound blocked — SKIP button still works */ });
}

function skipIntroVideo(){
  const v = document.getElementById("intro-video");
  if(v) v.pause();
  goTo("screen-placement");
}

// ================= AVATAR SELECT =================
function renderAvatarScreen(){
  const grid = document.getElementById("avatar-grid");
  grid.innerHTML = "";
  AVATARS.forEach(av => {
    const card = document.createElement("button");
    card.className = "avatar-card" + (selectedAvatar && selectedAvatar.id === av.id ? " selected" : "");
    card.innerHTML = `<span class="avatar-emoji">${av.emoji}</span><span class="avatar-name">${escapeHtml(av.name)}</span>`;
    card.onclick = () => {
      selectedAvatar = av;
      document.querySelectorAll(".avatar-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      document.getElementById("avatar-next-btn").disabled = false;
    };
    grid.appendChild(card);
  });
  document.getElementById("avatar-next-btn").disabled = !selectedAvatar;
}

// ================= PROGRESSIVE READING SUPPORT =================
// English story text is shown first. Vocabulary / Reading Hint / Thai
// Support are optional, per-passage, and never cost mission points —
// this is a separate system from the mission quiz/match hint scoring.
function renderStoryScreen(screenId){
  const cfg = STORY_SCREENS[screenId];
  if(!cfg) return;
  renderPassagesInto(`story-passages-${screenId}`, screenId, resolveField(cfg.passages));
  const nextArea = document.getElementById(`next-area-${screenId}`);
  if(nextArea) renderNextOrCheckpoint(screenId, cfg);
}

function renderPassagesInto(containerId, screenId, passages){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.innerHTML = "";
  passages.forEach((p, idx) => {
    const key = `${screenId}_${idx}`;
    readingSupportUsed[key] = readingSupportUsed[key] || { vocab: false, hint: false };
    const hasVocab = p.vocab && p.vocab.length > 0;
    const textClass = p.quote ? "story-quote story-en" : "story-en";

    const block = document.createElement("div");
    block.className = "passage-block";
    block.innerHTML = `
      ${p.image ? `<img class="passage-image" src="${escapeHtml(p.image)}" alt="">` : ""}
      <p class="${textClass}">${escapeHtml(p.en)}</p>
      <div class="reading-support-buttons">
        ${hasVocab ? `<button class="btn-support btn-vocab" id="vocabbtn-${key}">📖 Vocabulary</button>` : ""}
        <button class="btn-support btn-hintread" id="hintbtnread-${key}">💡 Reading Hint</button>
        <button class="btn-support btn-thai" id="thaibtn-${key}" disabled>🌐 Thai Support</button>
      </div>
      ${hasVocab ? `<div class="support-panel" id="vocabpanel-${key}" style="display:none;"></div>` : ""}
      <div class="support-panel" id="hintpanelread-${key}" style="display:none;"></div>
      <div class="support-panel" id="thaipanel-${key}" style="display:none;"></div>
    `;
    container.appendChild(block);

    const thaiBtn = document.getElementById(`thaibtn-${key}`);

    if(hasVocab){
      const vocabBtn = document.getElementById(`vocabbtn-${key}`);
      vocabBtn.onclick = () => {
        const panel = document.getElementById(`vocabpanel-${key}`);
        const opening = panel.style.display !== "block";
        panel.style.display = opening ? "block" : "none";
        if(opening){
          panel.innerHTML = p.vocab.map((v, vi) => {
            const saved = vocabVaultHasWord(v.word);
            return `<div class="vocab-item">
              <span><b>${escapeHtml(v.word)}</b> — ${escapeHtml(v.th)}</span>
              <button class="vocab-save-btn${saved ? " saved" : ""}" id="vocabsave-${key}-${vi}" ${saved ? "disabled" : ""}>
                ${saved ? "✅ เก็บแล้ว" : "🎒 เก็บคำนี้"}
              </button>
            </div>`;
          }).join("");
          p.vocab.forEach((v, vi) => {
            const saveBtn = document.getElementById(`vocabsave-${key}-${vi}`);
            if(saveBtn) saveBtn.onclick = () => {
              addToVocabVault(v.word, v.th, screenId, false);
              saveBtn.textContent = "✅ เก็บแล้ว";
              saveBtn.classList.add("saved");
              saveBtn.disabled = true;
            };
          });
          readingSupportUsed[key].vocab = true;
          thaiBtn.disabled = false;
          researchStats.vocabClicks++;
        }
      };
    }

    const hintBtn = document.getElementById(`hintbtnread-${key}`);
    hintBtn.onclick = () => {
      const panel = document.getElementById(`hintpanelread-${key}`);
      const opening = panel.style.display !== "block";
      panel.style.display = opening ? "block" : "none";
      if(opening){
        panel.innerHTML = `<p class="hint-text">${escapeHtml(p.hint)}</p>`;
        readingSupportUsed[key].hint = true;
        thaiBtn.disabled = false;
        researchStats.hintClicks++;
      }
    };

    thaiBtn.onclick = () => {
      if(thaiBtn.disabled) return;
      const panel = document.getElementById(`thaipanel-${key}`);
      const opening = panel.style.display !== "block";
      panel.style.display = opening ? "block" : "none";
      if(opening){
        panel.innerHTML = `<p class="thai-summary">${escapeHtml(p.thai)}</p>`;
        researchStats.thaiClicks++;
      }
      thaiBtn.textContent = opening ? "🌐 Hide Thai" : "🌐 Thai Support";
    };
  });
}

function unlockAllThaiSupport(screenId, passageCount){
  for(let i = 0; i < passageCount; i++){
    const btn = document.getElementById(`thaibtn-${screenId}_${i}`);
    if(btn) btn.disabled = false;
  }
}

function renderNextOrCheckpoint(screenId, cfg){
  const area = document.getElementById(`next-area-${screenId}`);
  if(!area) return;

  const nextScreen = resolveField(cfg.nextScreen);
  const checkpoint = resolveField(cfg.checkpoint);
  const passageCount = resolveField(cfg.passages).length;

  if(!checkpoint){
    area.innerHTML = `<button class="btn-primary" onclick="goTo('${nextScreen}')">${escapeHtml(cfg.nextLabel || "NEXT")}</button>`;
    return;
  }

  checkpointPassed[screenId] = false;
  area.innerHTML = `
    <div class="checkpoint-box">
      <div class="checkpoint-label">📝 Reading Checkpoint</div>
      <p class="mission-question">${escapeHtml(checkpoint.q)}</p>
      <div class="hint-slot" id="checkpoint-hint-${screenId}"></div>
      <div class="mission-choices" id="checkpoint-choices-${screenId}"></div>
      <button class="btn-primary small" id="checkpoint-confirm-${screenId}" disabled>ยืนยันคำตอบ / CONFIRM</button>
      <div class="mission-feedback" id="checkpoint-feedback-${screenId}"></div>
    </div>
  `;
  renderHintUI(`checkpoint-hint-${screenId}`, checkpoint.hint, `cp_${screenId}`);

  const choicesEl = document.getElementById(`checkpoint-choices-${screenId}`);
  const confirmBtn = document.getElementById(`checkpoint-confirm-${screenId}`);
  let solved = false;
  let attempted = false;
  let selectedIdx = null;
  checkpoint.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.onclick = () => {
      if(solved || btn.disabled) return;
      if(!attempted){
        attempted = true;
        unlockAllThaiSupport(screenId, passageCount);
      }
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedIdx = idx;
      confirmBtn.disabled = false;
    };
    choicesEl.appendChild(btn);
  });

  confirmBtn.onclick = () => {
    if(solved || selectedIdx === null) return;
    const chosenBtn = choicesEl.querySelectorAll(".choice-btn")[selectedIdx];
    if(selectedIdx === checkpoint.correct){
      solved = true;
      checkpointPassed[screenId] = true;
      researchStats.checkpointCorrect++;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("correct");
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      confirmBtn.disabled = true;
      document.getElementById(`checkpoint-feedback-${screenId}`).textContent = "Correct!";
      setTimeout(() => goTo(nextScreen), 900);
    } else {
      researchStats.checkpointWrong++;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("wrong");
      chosenBtn.disabled = true;
      selectedIdx = null;
      confirmBtn.disabled = true;
      document.getElementById(`checkpoint-feedback-${screenId}`).textContent = "Not quite — try again.";
    }
  };
}

// ================= BACKGROUND MUSIC =================
function startBgMusic(){
  const music = document.getElementById("bg-music");
  if(!music) return;
  music.volume = 0.4;
  if(music.paused){
    music.play().catch(() => { /* autoplay blocked — ignored, user already clicked a button */ });
  }
}

function stopBgMusic(){
  const music = document.getElementById("bg-music");
  if(!music) return;
  music.pause();
  music.currentTime = 0;
}

// ================= VOICE / SUBTITLE ENGINE =================
// Scenes listed here play a pre-recorded narration file (e.g. from ElevenLabs) instead
// of the browser's built-in Web Speech voice. Everything else falls back to Web Speech.
const SCENE_NARRATION = {
  "screen-campfire": "audio/ep1-narration.mp3",
  "screen-library": "audio/ep2-narration.mp3",
  "screen-ep3-intro": "audio/ep3-narration.mp3",
  "screen-ep4-intro": "audio/ep4-narration.mp3",
  "screen-ep4-outro": "audio/ep4-outro-narration.mp3",
  "screen-ep5-intro": "audio/ep5-narration.mp3"
};

let voiceQueue = [];
let voicePlaying = false;
let voiceButtonEl = null;

function stopVoice(){
  if("speechSynthesis" in window) window.speechSynthesis.cancel();
  const narrationAudio = document.getElementById("narration-audio");
  if(narrationAudio){
    narrationAudio.pause();
    narrationAudio.currentTime = 0;
    narrationAudio.onended = null;
  }
  const chomVideo = document.getElementById("unlock-chom-video");
  if(chomVideo){
    chomVideo.pause();
    chomVideo.onended = null;
  }
  voiceQueue = [];
  voicePlaying = false;
  if(voiceButtonEl) voiceButtonEl.classList.remove("playing");
  voiceButtonEl = null;
}

function playSceneVoice(screenId){
  const btn = document.querySelector(`#${screenId} .btn-voice`);
  if(voicePlaying && voiceButtonEl === btn){
    stopVoice();
    return;
  }
  stopVoice();
  voiceButtonEl = btn;
  if(btn) btn.classList.add("playing");

  // EP1's screen-unlock has its own recorded video (Uncle Chom handing over
  // the notebook, speaking the line out loud) — play that instead of
  // reading the passage text aloud.
  if(screenId === "screen-unlock" && currentEpisode === 1){
    const chomVideo = document.getElementById("unlock-chom-video");
    if(chomVideo){
      voicePlaying = true;
      chomVideo.currentTime = 0;
      chomVideo.onended = () => {
        voicePlaying = false;
        if(btn) btn.classList.remove("playing");
      };
      chomVideo.play().catch(() => {
        voicePlaying = false;
        if(btn) btn.classList.remove("playing");
        alert("เล่นคลิปไม่ได้ ลองกดปุ่มอีกครั้ง");
      });
      return;
    }
  }

  const screen = document.getElementById(screenId);
  const paragraphs = Array.from(screen.querySelectorAll(".story-en, .story-quote"));

  const recordedFile = SCENE_NARRATION[screenId];
  if(recordedFile){
    playRecordedNarration(recordedFile, btn);
    return;
  }

  if(!("speechSynthesis" in window)){
    alert("เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง (Web Speech API)");
    return;
  }

  voiceQueue = paragraphs.slice();
  voicePlaying = true;
  speakNextParagraph();
}

// Play a real recorded narration file (e.g. ElevenLabs export) instead of Web
// Speech. The script text is shown normally alongside the audio — no
// word-by-word highlighting.
function playRecordedNarration(fileSrc, btn){
  const audio = document.getElementById("narration-audio");
  if(!audio) return;
  audio.src = fileSrc;
  audio.currentTime = 0;
  voicePlaying = true;

  audio.onended = () => {
    voicePlaying = false;
    if(btn) btn.classList.remove("playing");
  };
  audio.play().catch(() => {
    voicePlaying = false;
    if(btn) btn.classList.remove("playing");
    alert("เล่นไฟล์เสียงไม่ได้ ลองกดปุ่มอีกครั้ง");
  });
}

function speakNextParagraph(){
  if(voiceQueue.length === 0){
    voicePlaying = false;
    if(voiceButtonEl) voiceButtonEl.classList.remove("playing");
    return;
  }
  const el = voiceQueue.shift();
  const text = el.textContent;

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.95;

  utter.onend = () => {
    speakNextParagraph();
  };

  window.speechSynthesis.speak(utter);
}

// Teacher QA shortcut: skip the placement test and let the teacher pick
// exactly which CEFR level to jump into (screen-choose-level), instead of
// always defaulting to A1.
function renderChooseLevelScreen(){
  const grid = document.getElementById("choose-level-grid");
  if(!grid) return;
  grid.innerHTML = TIER_ORDER.map(tier => {
    const info = TIER_INFO[tier];
    return `
      <button class="tier-card" onclick="chooseLevelManually('${tier}')">
        <span class="tier-level">${tier}</span>
        <span class="tier-name">${escapeHtml(info.name)}</span>
        <span class="tier-desc">${escapeHtml(info.desc)}</span>
      </button>
    `;
  }).join("");
}

function chooseLevelManually(tier){
  if(!TIER_INFO[tier]) return;
  currentTier = tier;
  currentEpisode = 1;
  episodeScores = {};
  scoreSaved = false; lastSavedEntry = null; currentRunId = null;
  goTo("screen-campfire");
}

function restartGame(){
  stageIndex = 0; questionIndex = 0;
  placementIndex = 0; placementScore = 0;
  selectedAvatar = null;
  missionScore = 0; totalGoldCoins = 0;
  hintUsedMap = {};
  readingSupportUsed = {}; checkpointPassed = {};
  scoreSaved = false; lastSavedEntry = null; currentRunId = null;
  currentEpisode = 1; episodeScores = {};
  goTo("screen-title");
}

// Jumps straight into the next CEFR tier's missions, skipping the placement
// test — used by the "LEVEL UP" button on the ending screen.
// Mr. Wichai's congratulations, keyed by the tier the player just finished.
const LEVEL_UP_MENTOR_QUOTES = {
  A1: {
    en: "\"You read every word on that board like you've been a scout for years. I think you're ready for something harder.\"",
    th: "\"เธออ่านทุกคำบนป้ายนั้นได้เหมือนเป็นลูกเสือมานานแล้ว ครูว่าเธอพร้อมสำหรับอะไรที่ยากขึ้นแล้วล่ะ\""
  },
  A2: {
    en: "\"Not many students notice when a story doesn't quite add up. You did. Keep that up.\"",
    th: "\"นักเรียนไม่กี่คนที่สังเกตได้ว่าเรื่องราวมันไม่ตรงกัน แต่เธอทำได้ รักษามาตรฐานนี้ไว้นะ\""
  },
  B1: {
    en: "\"You're reading between the lines now, not just the lines themselves. That's the hardest part — and you've got it.\"",
    th: "\"ตอนนี้เธออ่านสิ่งที่ซ่อนอยู่ระหว่างบรรทัดได้แล้ว ไม่ใช่แค่ตัวอักษร นั่นคือส่วนที่ยากที่สุด และเธอก็ทำได้แล้ว\""
  }
};

// ================= BOSS BATTLE (before leveling up to the next tier) =================
// One "magic item" per episode played so far in this tier, each tied to that
// episode's story beat. The player picks 3 of the 5 to carry into the fight;
// each can be used once per attempt.
const BOSS_ITEMS = [
  { id: "ep1", icon: "📓", name: "สมุดบันทึกภารกิจ", nameEn: "Mission Notebook", effect: "reveal",
    desc: "เฉลยคำตอบที่ถูกต้องให้ทันที (ไม่เสียหัวใจ) / Reveals the correct answer for free." },
  { id: "ep2", icon: "🔑", name: "รหัสลับที่ไขได้", nameEn: "Cracked Code", effect: "eliminate",
    desc: "ตัดตัวเลือกที่ผิดออก 1 ข้อ / Removes one wrong choice." },
  { id: "ep3", icon: "🧭", name: "เข็มทิศ & นกหวีด", nameEn: "Compass & Whistle", effect: "time",
    desc: "เพิ่มเวลาให้อีก 15 วินาที / Adds 15 seconds to the clock." },
  { id: "ep4", icon: "📜", name: "คำให้การพยาน", nameEn: "Witness Statement", effect: "hint",
    desc: "ขอคำใบ้ของข้อนี้ได้ฟรีทันที / Reveals this question's hint for free." },
  { id: "ep5", icon: "✉️", name: "จดหมายของตะวัน", nameEn: "Tawan's Letter", effect: "shield",
    desc: "ตอบผิดครั้งถัดไปจะไม่เสียหัวใจ / Your next wrong answer this fight won't cost a heart." }
];
const BOSS_QUESTION_COUNT = 8;
const BOSS_START_HEARTS = 3;
const BOSS_QUESTION_SECONDS = 20;

// ================= MOON SHARDS + PET GACHA =================
// A second, permanent currency — separate from totalGoldCoins (which is only
// an average score used for the 3 story endings / level-up threshold / boss
// unlock, and is recalculated every time, never "spent"). Moon Shards are
// earned once per finished episode based on that episode's score, they never
// get reset by restartGame(), and they persist to Supabase so a player keeps
// their collection across devices/sessions. Spending them on the gacha never
// touches totalGoldCoins or the story endings.
const PET_GACHA_COST = 20;
// 0–10 shards per finished episode, scaled to missionScore (0-100); a
// minimum of 1 keeps even a rough run worth something.
function moonShardsEarnedFor(score){ return Math.max(1, Math.round((score || 0) / 10)); }

// 8 pets across 3 rarities. Every skill here is a mechanic NOT used by any
// of the 5 BOSS_ITEMS above (which only ever reveal/eliminate/add time/hint/
// shield-one-hit) — pets add scouting, skip, economy, streak-protection,
// an extra starting heart, a full-fight reveal, and a one-time revive.
// "Haunted Pets" roster — reskinned per Panida's reference (Moon Moth,
// One-Eyed Spider, Demon Goat, Midnight Raven, Cerberus Pup are hers; Kuman
// Thong, Phi Pop Shade, and Krasue Flame are 3 more in the same spirit-camp
// flavor added to round the roster out to 8 across the same 3 rarities).
// Active pets show a button the player clicks to use their skill; passive
// pets apply automatically (and say so in the UI) — no click needed.
const PETS = [
  { id: "raven", icon: "🐦‍⬛", rarity: "common", nameTh: "อีกาดำเที่ยงคืน", nameEn: "Midnight Raven",
    skillNameTh: "จดจำเบาะแส", skillNameEn: "Remember the Clues", effect: "recall-source", active: false,
    descTh: "ก่อนเริ่มสู้ จะช่วยทบทวนว่าคำถามรอบนี้มาจาก Episode ไหนบ้าง ช่วยให้นึกเนื้อเรื่องออกง่ายขึ้น" },
  { id: "kuman", icon: "🪆", rarity: "common", nameTh: "กุมารทอง", nameEn: "Kuman Thong",
    skillNameTh: "โชคลาภ", skillNameEn: "Fortune's Blessing", effect: "bonus-shards", active: false,
    descTh: "ไม่ว่าผลการสู้จะเป็นอย่างไร จะได้เศษแสงจันทร์พิเศษเพิ่มอีก 2 หลังจบการสู้" },
  { id: "moth", icon: "🦋", rarity: "common", nameTh: "ผีเสื้อกลางคืนปีกเรืองแสง", nameEn: "Moon Moth",
    skillNameTh: "ส่องแสงเรืองรอง", skillNameEn: "Illuminate Hidden Clues", effect: "partial-hint", active: false,
    descTh: "ทุกข้อในการสู้ จะเรืองแสงเผยคำใบ้บางส่วนให้อัตโนมัติ (ไม่เต็มเหมือนของวิเศษ แต่ช่วยนำทางได้)" },
  { id: "spider", icon: "🕷️", rarity: "rare", nameTh: "แมงมุมตาเดียว", nameEn: "One-Eyed Spider",
    skillNameTh: "จับผิดจุดต่าง", skillNameEn: "Spot the Difference", effect: "eliminate-two", active: true,
    descTh: "กดใช้เพื่อตัดตัวเลือกที่ผิดออกทันที 2 ข้อ (เก่งกว่าของวิเศษที่ตัดได้แค่ 1 ข้อ) ใช้ได้ครั้งเดียวต่อการสู้" },
  { id: "goat", icon: "🐐", rarity: "rare", nameTh: "แพะปีศาจเขาแดง", nameEn: "Demon Goat",
    skillNameTh: "ฝ่าฟันอุปสรรค", skillNameEn: "Break Through", effect: "retry", active: true,
    descTh: "กดใช้เพื่อเตรียมไว้ล่วงหน้า — ถ้าตอบข้อถัดไปผิด จะไม่เสียหัวใจ และได้ลองตอบข้อเดิมใหม่อีกครั้ง" },
  { id: "pop", icon: "👻", rarity: "rare", nameTh: "เงาผีปอบ", nameEn: "Phi Pop Shade",
    skillNameTh: "เงาปอบปกป้อง", skillNameEn: "Shade's Ward", effect: "streak-shield", active: false,
    descTh: "ตอบถูกติดกัน 2 ข้อเมื่อไหร่ ครั้งถัดไปที่ตอบผิดจะไม่เสียหัวใจ (เกิดซ้ำได้ตลอดการสู้)" },
  { id: "cerberus", icon: "🐕‍🦺", rarity: "legendary", nameTh: "ลูกสุนัขสามหัวจากโลกใต้พิภพ", nameEn: "Cerberus Pup",
    skillNameTh: "ปัญญาสามเศียร", skillNameEn: "Three-Headed Wisdom", effect: "extra-heart2", active: false,
    descTh: "สามหัว สามโอกาส — เริ่มการสู้ด้วยหัวใจ 5 ดวงแทนที่จะเป็น 3 ดวง" },
  { id: "krasue", icon: "🔥", rarity: "legendary", nameTh: "ดวงไฟผีกระสือ", nameEn: "Krasue Flame",
    skillNameTh: "ฟื้นจากเงามืด", skillNameEn: "Revive from the Dark", effect: "revive", active: false,
    descTh: "ถ้าหัวใจหมดระหว่างสู้ จะไม่แพ้ทันที — ฟื้นกลับมาด้วยหัวใจ 1 ดวง (ใช้ได้ครั้งเดียวต่อการสู้)" }
];
const GACHA_RATES = { common: 0.60, rare: 0.30, legendary: 0.10 };

// ---- persistent state (also saved to/loaded from Supabase — see
// saveProgressToSupabase / loadProgressFromSupabase) ----
let moonShards = 0;
let petsOwned = {};     // pet id -> count owned (duplicates refund shards instead of stacking)
let equippedPet = null; // pet id brought into the current/next boss fight, or null

// ---- Vocabulary Vault — words the player saved (manually, via the 🎒 button
// on any passage's Vocabulary panel) or that the game auto-flagged (missed on
// a match/quiz question). Synced to its own Supabase table (vocab_vault, one
// row per user+word) — see loadVocabVault/saveVocabVaultEntry/
// removeFromVocabVault below. Kept separate from game_progress since it
// grows/shrinks one word at a time instead of being a single upsert-able row. ----
let vocabVault = []; // { word, th, source, auto, mastered }

function vocabVaultHasWord(word){
  const norm = (word || "").trim().toLowerCase();
  return vocabVault.some(v => v.word.trim().toLowerCase() === norm);
}

function addToVocabVault(word, th, source, auto){
  word = (word || "").replace(/\.$/, "").trim();
  th = (th || "").trim();
  if(!word || !th) return;
  if(vocabVaultHasWord(word)) return; // no duplicates
  const entry = { word, th, source: source || "", auto: !!auto, mastered: false };
  vocabVault.unshift(entry);
  saveVocabVaultEntry(entry);
  refreshVocabVaultFloatBadge();
  if(document.getElementById("screen-vocab-vault") && document.getElementById("screen-vocab-vault").classList.contains("active")){
    renderVocabVaultScreen();
  }
}

// Only auto-flags short, word/phrase-like answers (≤4 words) — a full camp
// "rule" sentence (EP1/EP2's match stage) isn't a vocabulary item, but a
// short noun phrase ("Rubber stamp") or a quiz blank's answer ("must") is.
function maybeAutoFlagVocab(word, th, source){
  if(!word || !th) return;
  if(word.trim().split(/\s+/).length > 4) return;
  addToVocabVault(word, th, source, true);
}

function removeFromVocabVault(word){
  vocabVault = vocabVault.filter(v => v.word.toLowerCase() !== word.toLowerCase());
  refreshVocabVaultFloatBadge();
  renderVocabVaultScreen();
  if(sb && currentUser){
    sb.from("vocab_vault").delete().eq("user_id", currentUser.id).eq("word", word)
      .then(({ error }) => { if(error) console.warn("removeFromVocabVault failed:", error); });
  }
}

function toggleVocabMastered(word){
  const entry = vocabVault.find(v => v.word === word);
  if(!entry) return;
  entry.mastered = !entry.mastered;
  renderVocabVaultScreen();
  if(sb && currentUser){
    sb.from("vocab_vault").update({ mastered: entry.mastered }).eq("user_id", currentUser.id).eq("word", word)
      .then(({ error }) => { if(error) console.warn("toggleVocabMastered failed:", error); });
  }
}

function saveVocabVaultEntry(entry){
  if(!sb || !currentUser) return;
  sb.from("vocab_vault").upsert({
    user_id: currentUser.id,
    word: entry.word,
    meaning_th: entry.th,
    source: entry.source,
    auto_flagged: entry.auto,
    mastered: entry.mastered
  }, { onConflict: "user_id,word" }).then(({ error }) => { if(error) console.warn("saveVocabVaultEntry failed:", error); });
}

function loadVocabVault(){
  if(!sb || !currentUser) return;
  sb.from("vocab_vault").select("*").eq("user_id", currentUser.id).order("created_at", { ascending: false })
    .then(({ data, error }) => {
      if(error || !data) return;
      vocabVault = data.map(r => ({ word: r.word, th: r.meaning_th, source: r.source || "", auto: !!r.auto_flagged, mastered: !!r.mastered }));
      refreshVocabVaultFloatBadge();
    });
}

function refreshVocabVaultFloatBadge(){
  const badge = document.getElementById("vocab-vault-count-badge");
  if(!badge) return;
  const n = vocabVault.length;
  badge.textContent = n > 0 ? String(n) : "";
  badge.style.display = n > 0 ? "inline-flex" : "none";
}

// ---- per-boss-fight-only state ----
let petSkillUsed = false;
let petReviveUsed = false;
let petStreakCorrect = 0;
let petRetryArmed = false; // Demon Goat: armed via its button, consumed on the next wrong answer
let petBonusShardsAwarded = false;
// Where the player was before popping open the pet shop from the floating
// button, so its BACK button returns them to the right place.
let prePetShopScreenId = null;

// Raccoon's "Lucky Stash" pays out once per fight, win or lose.
function awardPetBonusShardsIfAny(){
  if(petBonusShardsAwarded) return;
  const pet = equippedPet ? PETS.find(p => p.id === equippedPet) : null;
  if(pet && pet.effect === "bonus-shards"){
    moonShards += 2;
    petBonusShardsAwarded = true;
    saveProgressToSupabase();
  }
}

function rollGachaRarity(){
  const r = Math.random();
  if(r < GACHA_RATES.legendary) return "legendary";
  if(r < GACHA_RATES.legendary + GACHA_RATES.rare) return "rare";
  return "common";
}

function pullPetGacha(){
  if(moonShards < PET_GACHA_COST) return;
  moonShards -= PET_GACHA_COST;
  const rarity = rollGachaRarity();
  const pool = PETS.filter(p => p.rarity === rarity);
  const pet = pool[Math.floor(Math.random() * pool.length)];
  const alreadyOwned = !!petsOwned[pet.id];
  const refund = Math.round(PET_GACHA_COST / 2);
  if(alreadyOwned){
    petsOwned[pet.id]++;
    moonShards += refund; // never "waste" a duplicate — it buys a partial re-roll instead
  } else {
    petsOwned[pet.id] = 1;
    if(equippedPet === null) equippedPet = pet.id; // auto-equip the player's first pet
  }
  saveProgressToSupabase();
  renderPetGachaScreen();

  const reveal = document.getElementById("gacha-reveal");
  if(reveal){
    reveal.style.display = "flex";
    reveal.className = `gacha-reveal rarity-${rarity}`;
    reveal.innerHTML = `
      <span class="gacha-reveal-icon">${pet.icon}</span>
      <span class="gacha-reveal-rarity">${rarity === "legendary" ? "ในตำนาน" : rarity === "rare" ? "หายาก" : "ธรรมดา"}</span>
      <span class="gacha-reveal-name">${escapeHtml(pet.nameTh)} / ${escapeHtml(pet.nameEn)}</span>
      <span class="gacha-reveal-skill">✨ ${escapeHtml(pet.skillNameTh)}: ${escapeHtml(pet.descTh)}</span>
      ${alreadyOwned ? `<span class="gacha-reveal-dup">ได้ตัวซ้ำ! คืนเศษแสงจันทร์ ${refund} 🌙</span>` : ""}
    `;
  }
}

function renderPetGachaScreen(){
  const balEl = document.getElementById("shard-balance-val");
  if(balEl) balEl.textContent = Math.max(0, Math.round(moonShards));
  const pullBtn = document.getElementById("gacha-pull-btn");
  const affordNote = document.getElementById("gacha-afford-note");
  const canAfford = moonShards >= PET_GACHA_COST;
  if(pullBtn) pullBtn.disabled = !canAfford;
  if(affordNote) affordNote.style.display = canAfford ? "none" : "block";
  const reveal = document.getElementById("gacha-reveal");
  if(reveal) reveal.style.display = "none";

  const grid = document.getElementById("pet-collection-grid");
  if(grid){
    grid.innerHTML = PETS.map(p => {
      const count = petsOwned[p.id] || 0;
      if(count === 0){
        return `<div class="pet-card locked rarity-${p.rarity}">
          <span class="pet-icon">❓</span><span class="pet-name">???</span>
        </div>`;
      }
      return `<div class="pet-card rarity-${p.rarity}">
        ${count > 1 ? `<span class="pet-count-badge">x${count}</span>` : ""}
        <span class="pet-icon">${p.icon}</span>
        <span class="pet-name">${escapeHtml(p.nameTh)}</span>
        <span class="pet-skill-name">${escapeHtml(p.skillNameTh)}</span>
      </div>`;
    }).join("");
  }
}

// Pet picker shown on screen-boss-select, alongside the 3 magic items —
// at most one pet can be brought into the fight, and it's optional.
function renderBossPetSelectGrid(){
  const grid = document.getElementById("boss-pet-select-grid");
  const note = document.getElementById("boss-no-pet-note");
  if(!grid) return;
  const owned = PETS.filter(p => petsOwned[p.id]);
  if(note) note.style.display = owned.length === 0 ? "block" : "none";
  if(equippedPet && !petsOwned[equippedPet]) equippedPet = null;
  grid.innerHTML = owned.map(p => `
    <button class="pet-card rarity-${p.rarity} ${equippedPet === p.id ? "selected" : ""}" onclick="selectBossPet('${p.id}')">
      <span class="pet-icon">${p.icon}</span>
      <span class="pet-name">${escapeHtml(p.nameTh)}</span>
      <span class="pet-skill-name">${escapeHtml(p.skillNameTh)}</span>
    </button>
  `).join("") + (owned.length ? `
    <button class="pet-card none-option ${equippedPet === null ? "selected" : ""}" onclick="selectBossPet(null)">
      <span class="pet-icon">🚫</span><span class="pet-name">ไม่ใช้สัตว์เลี้ยง</span>
    </button>` : "");
}

function selectBossPet(id){
  equippedPet = id;
  renderBossPetSelectGrid();
}

// Lets the player pop their pet collection open from anywhere (to show a
// friend what they've got) without losing their place in the game.
function openPetShopFromAnywhere(){
  const current = document.querySelector(".screen.active");
  prePetShopScreenId = current ? current.id : "screen-ending";
  goTo("screen-pet-gacha");
}
function closePetShop(){
  // Must NOT go through goTo() — if the player opened the pet shop mid-
  // mission, prePetShopScreenId is "screen-rollcall", and goTo() always
  // calls startMission() for that screen, wiping their in-progress stage
  // and score as if the mission had just begun. reactivateScreen() just
  // un-hides the screen they left (its content was never torn down).
  reactivateScreen(prePetShopScreenId || "screen-ending");
  prePetShopScreenId = null;
}

// ================= VOCABULARY VAULT =================
// Same "reachable from anywhere, never loses mission progress" pattern as
// the pet shop above.
let preVocabVaultScreenId = null;
let vocabVaultMode = "list"; // "list" | "flashcards"
let vocabFlashIndex = 0;
let vocabFlashFlipped = false;

function openVocabVaultFromAnywhere(){
  const current = document.querySelector(".screen.active");
  preVocabVaultScreenId = current ? current.id : "screen-ending";
  vocabVaultMode = "list";
  goTo("screen-vocab-vault");
}
function closeVocabVault(){
  reactivateScreen(preVocabVaultScreenId || "screen-ending");
  preVocabVaultScreenId = null;
}

function setVocabVaultMode(mode){
  vocabVaultMode = mode;
  vocabFlashIndex = 0;
  vocabFlashFlipped = false;
  renderVocabVaultScreen();
}

function renderVocabVaultScreen(){
  const listBtn = document.getElementById("vocab-vault-tab-list");
  const cardBtn = document.getElementById("vocab-vault-tab-cards");
  if(listBtn) listBtn.classList.toggle("selected", vocabVaultMode === "list");
  if(cardBtn) cardBtn.classList.toggle("selected", vocabVaultMode === "flashcards");

  const countEl = document.getElementById("vocab-vault-count");
  if(countEl) countEl.textContent = `เก็บไว้แล้ว ${vocabVault.length} คำ`;

  const body = document.getElementById("vocab-vault-body");
  if(!body) return;

  if(vocabVault.length === 0){
    body.innerHTML = `<p class="section-desc">ยังไม่มีคำศัพท์ในคลัง — ระหว่างเล่น กดปุ่ม 🎒 ที่คำศัพท์ที่สนใจ หรือถ้าตอบผิดในภารกิจ ระบบจะเก็บคำนั้นให้อัตโนมัติ</p>`;
    return;
  }

  if(vocabVaultMode === "flashcards"){
    renderVocabFlashcards(body);
  } else {
    renderVocabList(body);
  }
}

let vocabEditingWord = null;

function renderVocabList(body){
  body.innerHTML = `<div class="vocab-vault-list">${vocabVault.map((v, idx) => {
    const wq = escapeHtml(v.word).replace(/'/g, "\\'");
    const editing = vocabEditingWord === v.word;
    return `
    <div class="vocab-vault-row ${v.mastered ? "mastered" : ""}">
      <div class="vocab-vault-row-main">
        <b>${escapeHtml(v.word)}</b>${editing ? "" : ` — ${escapeHtml(v.th)}`}
        ${editing ? `
          <div class="vocab-edit-row">
            <input type="text" class="vocab-edit-input" id="vocab-edit-input-${idx}" value="${escapeHtml(v.th)}">
            <button class="vocab-mini-btn" title="บันทึก" onclick="saveEditedVocabMeaning('${wq}', ${idx})">✔️</button>
            <button class="vocab-mini-btn" title="ยกเลิก" onclick="cancelEditVocabMeaning()">✖️</button>
          </div>
        ` : ""}
        <div class="vocab-vault-row-tags">
          ${v.source ? `<span class="vocab-tag">${escapeHtml(v.source)}</span>` : ""}
          <span class="vocab-tag ${v.auto ? "vocab-tag-auto" : "vocab-tag-manual"}">${v.auto ? "ระบบเก็บให้ (ตอบผิด)" : "เก็บเอง"}</span>
        </div>
      </div>
      <div class="vocab-vault-row-actions">
        ${editing ? "" : `<button class="vocab-mini-btn" title="แก้ไขความหมาย" onclick="startEditVocabMeaning('${wq}')">✏️</button>`}
        <button class="vocab-mini-btn" title="จำได้แล้ว" onclick="toggleVocabMastered('${wq}')">${v.mastered ? "⭐" : "☆"}</button>
        <button class="vocab-mini-btn" title="ลบออก" onclick="removeFromVocabVault('${wq}')">🗑️</button>
      </div>
    </div>
  `;
  }).join("")}</div>`;
  if(vocabEditingWord !== null){
    const idx = vocabVault.findIndex(v => v.word === vocabEditingWord);
    const input = idx >= 0 ? document.getElementById(`vocab-edit-input-${idx}`) : null;
    if(input) input.focus();
  }
}

function startEditVocabMeaning(word){
  vocabEditingWord = word;
  renderVocabVaultScreen();
}

function cancelEditVocabMeaning(){
  vocabEditingWord = null;
  renderVocabVaultScreen();
}

function saveEditedVocabMeaning(word, idx){
  const input = document.getElementById(`vocab-edit-input-${idx}`);
  const newTh = input ? input.value.trim() : "";
  if(!newTh) return;
  const entry = vocabVault.find(v => v.word === word);
  if(entry){
    entry.th = newTh;
    if(sb && currentUser){
      sb.from("vocab_vault").update({ meaning_th: newTh }).eq("user_id", currentUser.id).eq("word", word)
        .then(({ error }) => { if(error) console.warn("saveEditedVocabMeaning failed:", error); });
    }
  }
  vocabEditingWord = null;
  renderVocabVaultScreen();
}

function renderVocabFlashcards(body){
  if(vocabFlashIndex >= vocabVault.length) vocabFlashIndex = 0;
  const v = vocabVault[vocabFlashIndex];
  body.innerHTML = `
    <p class="quiz-progress">การ์ดที่ ${vocabFlashIndex + 1} / ${vocabVault.length}</p>
    <div class="vocab-flashcard ${vocabFlashFlipped ? "flipped" : ""}" id="vocab-flashcard" onclick="flipVocabFlashcard()">
      <div class="vocab-flashcard-face vocab-flashcard-front">${escapeHtml(v.word)}</div>
      <div class="vocab-flashcard-face vocab-flashcard-back">${escapeHtml(v.th)}</div>
    </div>
    <p class="drag-instruction">📌 แตะที่การ์ดเพื่อดูความหมาย / Tap the card to flip it</p>
    <div class="vocab-flash-nav">
      <button class="btn-secondary small" onclick="navVocabFlashcard(-1)">← ก่อนหน้า</button>
      <button class="btn-secondary small" onclick="toggleVocabMastered('${escapeHtml(v.word).replace(/'/g, "\\'")}')">${v.mastered ? "⭐ จำได้แล้ว" : "☆ จำได้แล้ว"}</button>
      <button class="btn-secondary small" onclick="navVocabFlashcard(1)">ถัดไป →</button>
    </div>
  `;
}

function flipVocabFlashcard(){
  vocabFlashFlipped = !vocabFlashFlipped;
  const card = document.getElementById("vocab-flashcard");
  if(card) card.classList.toggle("flipped", vocabFlashFlipped);
}

function navVocabFlashcard(dir){
  if(vocabVault.length === 0) return;
  vocabFlashIndex = (vocabFlashIndex + dir + vocabVault.length) % vocabVault.length;
  vocabFlashFlipped = false;
  renderVocabFlashcards(document.getElementById("vocab-vault-body"));
}

// ---- Free word/phrase selection → Vocabulary Vault ----
// Lets a player select ANY word or short phrase in the reading text (not
// just the pre-tagged Vocabulary list) and save it. Since a free selection
// has no author-supplied Thai meaning, it's translated on the fly with the
// unofficial Google Translate endpoint (no API key, works from the browser)
// — the player can always edit the result afterward in the Vault's list
// view (✏️ button, wired up above), since machine translation can be wrong
// or miss context.
const VOCAB_SELECTABLE_SELECTOR = ".story-en, .story-quote, .mission-text, .article-text, .mission-question";

function initVocabSelectionCapture(){
  document.addEventListener("mouseup", handleTextSelectionForVocab);
  document.addEventListener("touchend", handleTextSelectionForVocab);
  // Clicking anywhere else should dismiss the popup, not just another selection.
  document.addEventListener("mousedown", (e) => {
    if(!(e.target instanceof Element && e.target.closest("#vocab-select-popup"))) removeVocabSelectPopup();
  });
}

function handleTextSelectionForVocab(e){
  if(e.target instanceof Element && e.target.closest("#vocab-select-popup")) return;
  setTimeout(() => {
    const sel = window.getSelection();
    const text = sel && sel.toString().trim().replace(/\s+/g, " ");
    if(!text || text.length < 2){ removeVocabSelectPopup(); return; }

    const anchorNode = sel.anchorNode;
    const anchorEl = anchorNode && (anchorNode.nodeType === 3 ? anchorNode.parentElement : anchorNode);
    const host = anchorEl ? anchorEl.closest(VOCAB_SELECTABLE_SELECTOR) : null;
    if(!host){ removeVocabSelectPopup(); return; }

    // Keep it to a word or short phrase — a whole sentence isn't a
    // vocabulary item, and nothing stops someone from select-all'ing a
    // whole paragraph by accident.
    if(text.split(/\s+/).length > 8 || text.length > 60){ removeVocabSelectPopup(); return; }

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if(rect.width === 0 && rect.height === 0){ removeVocabSelectPopup(); return; }
    const screenEl = host.closest(".screen");
    showVocabSelectPopup(text, rect, screenEl ? screenEl.id : "");
  }, 0);
}

function removeVocabSelectPopup(){
  const existing = document.getElementById("vocab-select-popup");
  if(existing) existing.remove();
}

function showVocabSelectPopup(text, rect, sourceScreenId){
  removeVocabSelectPopup();
  const btn = document.createElement("button");
  btn.id = "vocab-select-popup";
  btn.className = "vocab-select-popup";
  btn.textContent = `➕ เก็บ "${text.length > 24 ? text.slice(0, 24) + "…" : text}"`;
  document.body.appendChild(btn);
  const top = rect.top + window.scrollY - btn.offsetHeight - 8;
  const left = Math.min(
    Math.max(8, rect.left + window.scrollX + rect.width / 2 - btn.offsetWidth / 2),
    window.scrollX + document.documentElement.clientWidth - btn.offsetWidth - 8
  );
  btn.style.top = `${Math.max(8, top)}px`;
  btn.style.left = `${left}px`;
  btn.onclick = () => confirmVocabSelectSave(text, sourceScreenId);
}

async function confirmVocabSelectSave(text, sourceScreenId){
  removeVocabSelectPopup();
  window.getSelection().removeAllRanges();
  if(vocabVaultHasWord(text)){
    showVocabToast(`🎒 "${text}" มีอยู่ในคลังแล้ว`);
    return;
  }
  showVocabToast("⏳ กำลังแปล...");
  const th = await translateEnToThai(text);
  addToVocabVault(
    text,
    th || "(ยังไม่มีคำแปล — แตะ ✏️ ในคลังคำศัพท์เพื่อพิมพ์เอง)",
    sourceScreenTitleFor(sourceScreenId),
    false
  );
  showVocabToast(`🎒 เก็บ "${text}" แล้ว`);
}

// Best-effort machine translation, no API key — just a starting guess the
// player can always correct via the vault's ✏️ edit button, since neither
// source has any idea of context.
//
// translate.googleapis.com (client=gtx) is the commonly-referenced
// "unofficial Google Translate" endpoint, but it does NOT send
// Access-Control-Allow-Origin, so a browser blocks it outright when called
// from an ordinary web page (confirmed while building this — not a network
// issue, a same-origin-policy one, so it would fail identically once this
// is live on GitHub Pages). clients5.google.com's dict-chrome-ex endpoint
// (what Chrome's own built-in page-translate feature calls) does allow
// cross-origin requests, so it's tried first; MyMemory's public REST API
// (explicitly CORS-enabled, no key) is the fallback if that ever changes or
// rate-limits.
async function translateEnToThai(text){
  const viaGoogle = await translateViaGoogleClients5(text);
  if(viaGoogle) return viaGoogle;
  return translateViaMyMemory(text);
}

async function translateViaGoogleClients5(text){
  try {
    const url = `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=en&tl=th&q=${encodeURIComponent(text)}`;
    const res = await fetch(url);
    if(!res.ok) return "";
    const data = await res.json();
    const first = Array.isArray(data) ? data[0] : null;
    if(Array.isArray(first)) return first.join("").trim();
    if(typeof first === "string") return first.trim();
    return "";
  } catch(e){
    console.warn("translateViaGoogleClients5 failed:", e);
    return "";
  }
}

async function translateViaMyMemory(text){
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|th`;
    const res = await fetch(url);
    if(!res.ok) return "";
    const data = await res.json();
    return (data && data.responseData && data.responseData.translatedText || "").trim();
  } catch(e){
    console.warn("translateViaMyMemory failed:", e);
    return "";
  }
}

function sourceScreenTitleFor(screenId){
  if(!screenId) return "เลือกเอง";
  if(screenId === "screen-rollcall" || screenId.startsWith("stage-")) return `${currentTier} EP${currentEpisode}`;
  const match = EPISODE_INTRO_SCREEN_IDS.includes(screenId) || EPISODE_OUTRO_SCREEN_IDS.includes(screenId);
  if(match) return `${currentTier} EP${currentEpisode}`;
  return screenId.replace(/^screen-/, "");
}

let vocabToastTimer = null;
function showVocabToast(msg){
  let toast = document.getElementById("vocab-toast");
  if(!toast){
    toast = document.createElement("div");
    toast.id = "vocab-toast";
    toast.className = "vocab-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(vocabToastTimer);
  vocabToastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// Pulls every quiz question and match situation out of every episode this
// tier has played (EP1-5), so the boss fight mixes content from the whole
// tier instead of introducing brand-new material.
function buildBossQuestionPool(tier){
  const pool = [];
  [1, 2, 3, 4, 5].forEach(ep => {
    const mission = missionForEpisode(ep, tier);
    if(!mission) return;
    mission.stages.forEach(stage => {
      if(stage.kind === "quiz"){
        stage.questions.forEach(q => pool.push({ q: q.q, choices: q.choices.slice(), correct: q.correct, hint: q.hint, ep }));
      } else if(stage.kind === "match" && stage.rules && stage.rules.length > 1){
        stage.situations.forEach(s => {
          const correctIdx = stage.rules.indexOf(s.correctRule);
          if(correctIdx === -1) return;
          pool.push({ q: s.text, choices: stage.rules.slice(), correct: correctIdx, hint: s.hint, ep });
        });
      }
    });
  });
  return pool;
}

function shuffleArray(arr){ return arr.map(x => x).sort(() => Math.random() - 0.5); }

let bossSelectedItems = [];
let bossQuestions = [];
let bossQuestionIndex = 0;
let bossHearts = BOSS_START_HEARTS;
let bossItemUsed = {};
let bossShieldActive = false;
let bossTimerHandle = null;
let bossTimeLeft = 0;

function renderBossSelectScreen(){
  bossSelectedItems = [];
  const grid = document.getElementById("boss-select-grid");
  const confirmBtn = document.getElementById("boss-select-confirm-btn");
  if(!grid) return;
  grid.innerHTML = BOSS_ITEMS.map(item => `
    <button class="tier-card" id="boss-item-${item.id}" onclick="toggleBossItem('${item.id}')">
      <span class="tier-level">${item.icon}</span>
      <span class="tier-name">${escapeHtml(item.name)}</span>
      <span class="tier-desc">${escapeHtml(item.desc)}</span>
    </button>
  `).join("");
  if(confirmBtn){ confirmBtn.disabled = true; confirmBtn.textContent = "เลือกของวิเศษ 3 ชิ้น (0/3) / Pick 3 items (0/3)"; }
}

function toggleBossItem(id){
  const btn = document.getElementById(`boss-item-${id}`);
  const confirmBtn = document.getElementById("boss-select-confirm-btn");
  const idx = bossSelectedItems.indexOf(id);
  if(idx > -1){
    bossSelectedItems.splice(idx, 1);
    if(btn) btn.classList.remove("selected");
  } else {
    if(bossSelectedItems.length >= 3) return;
    bossSelectedItems.push(id);
    if(btn) btn.classList.add("selected");
  }
  if(confirmBtn){
    confirmBtn.disabled = bossSelectedItems.length !== 3;
    confirmBtn.textContent = `เลือกของวิเศษ 3 ชิ้น (${bossSelectedItems.length}/3) / Pick 3 items (${bossSelectedItems.length}/3)`;
  }
}

function confirmBossItems(){
  if(bossSelectedItems.length !== 3) return;
  goTo("screen-boss-fight");
}

function startBossFight(){
  const pool = shuffleArray(buildBossQuestionPool(currentTier));
  bossQuestions = pool.slice(0, Math.min(BOSS_QUESTION_COUNT, pool.length));
  bossQuestionIndex = 0;
  bossHearts = BOSS_START_HEARTS;
  bossItemUsed = {};
  bossShieldActive = false;

  // Reset per-fight pet state.
  petSkillUsed = false;
  petReviveUsed = false;
  petStreakCorrect = 0;
  petRetryArmed = false;
  petBonusShardsAwarded = false;
  const pet = equippedPet ? PETS.find(p => p.id === equippedPet) : null;
  if(pet && pet.effect === "extra-heart2") bossHearts = BOSS_START_HEARTS + 2;

  renderBossHearts();
  renderBossItemBar();
  renderBossPetBar();

  const infoEl = document.getElementById("boss-pet-info");
  if(infoEl){
    if(pet && pet.effect === "recall-source"){
      const tally = {};
      bossQuestions.forEach(q => { tally[q.ep] = (tally[q.ep] || 0) + 1; });
      const summary = Object.keys(tally).sort().map(ep => `EP${ep}×${tally[ep]}`).join(" · ");
      infoEl.style.display = "block";
      infoEl.textContent = `${pet.icon} ${pet.skillNameTh}: คำถามรอบนี้มาจาก ${summary}`;
    } else {
      infoEl.style.display = "none";
      infoEl.textContent = "";
    }
  }

  renderBossQuestion();
}

function renderBossPetBar(){
  const bar = document.getElementById("boss-pet-bar");
  if(!bar) return;
  const pet = equippedPet ? PETS.find(p => p.id === equippedPet) : null;
  if(!pet || !pet.active){
    // Passive pets have nothing to click mid-fight — they apply automatically.
    bar.innerHTML = pet ? `<span class="pet-skill-name">${pet.icon} ${escapeHtml(pet.skillNameTh)} (ทำงานอัตโนมัติ)</span>` : "";
    return;
  }
  const armed = pet.effect === "retry" && petRetryArmed;
  const label = armed ? `${pet.icon} ${escapeHtml(pet.skillNameTh)} (พร้อมใช้)` : `${pet.icon} ${escapeHtml(pet.skillNameTh)}`;
  bar.innerHTML = `<button class="btn-secondary small" id="pet-skill-btn" ${petSkillUsed ? "disabled" : ""} onclick="usePetSkill()">${label}</button>`;
}

function usePetSkill(){
  if(petSkillUsed || !equippedPet) return;
  const pet = PETS.find(p => p.id === equippedPet);
  if(!pet || !pet.active) return;
  const choicesEl = document.getElementById("boss-choices");
  const feedbackEl = document.getElementById("boss-feedback");

  if(pet.effect === "eliminate-two"){
    const q = bossQuestions[bossQuestionIndex];
    petSkillUsed = true;
    renderBossPetBar();
    const wrongBtns = choicesEl ? Array.from(choicesEl.querySelectorAll(".choice-btn")).filter(b => +b.dataset.idx !== q.correct && !b.disabled) : [];
    shuffleArray(wrongBtns).slice(0, 2).forEach(b => { b.disabled = true; b.style.opacity = "0.35"; });
    if(feedbackEl) feedbackEl.textContent = `${pet.icon} จับผิดจุดต่าง! ตัดตัวเลือกผิดออก 2 ข้อ / Spotted the difference — 2 wrong choices removed!`;
  } else if(pet.effect === "retry"){
    petSkillUsed = true;
    petRetryArmed = true;
    renderBossPetBar();
    if(feedbackEl) feedbackEl.textContent = `${pet.icon} เตรียมพร้อมแล้ว — ถ้าตอบข้อถัดไปผิด จะไม่เสียหัวใจและได้ลองใหม่ / Armed — your next wrong answer costs nothing and you'll get a retry.`;
  }
}

// Moon Moth: passively shows a truncated "teaser" hint for every question
// (no click, no single-use limit) — deliberately weaker than the EP4 item's
// on-demand full hint text.
function applyPetPartialHintIfAny(q){
  const pet = equippedPet ? PETS.find(p => p.id === equippedPet) : null;
  if(!pet || pet.effect !== "partial-hint" || !q.hint) return;
  const slot = document.getElementById("boss-hint-slot");
  if(!slot) return;
  const teaser = q.hint.length > 18 ? q.hint.slice(0, 18) + "…" : q.hint;
  slot.innerHTML = `<p class="hint-text">${pet.icon} ${escapeHtml(teaser)}</p>`;
}

function renderBossHearts(){
  const el = document.getElementById("boss-hearts");
  if(!el) return;
  el.textContent = "❤️".repeat(Math.max(bossHearts, 0)) + "🖤".repeat(Math.max(BOSS_START_HEARTS - bossHearts, 0));
}

function renderBossItemBar(){
  const bar = document.getElementById("boss-item-bar");
  if(!bar) return;
  bar.innerHTML = bossSelectedItems.map(id => {
    const item = BOSS_ITEMS.find(i => i.id === id);
    const used = !!bossItemUsed[id];
    return `<button class="btn-secondary small" id="boss-use-${id}" ${used ? "disabled" : ""} onclick="useBossItem('${id}')">${item.icon} ${escapeHtml(item.nameEn)}</button>`;
  }).join("");
}

function clearBossTimer(){
  if(bossTimerHandle){ clearInterval(bossTimerHandle); bossTimerHandle = null; }
}

function renderBossQuestion(){
  clearBossTimer();
  if(bossQuestionIndex >= bossQuestions.length){ awardPetBonusShardsIfAny(); goTo("screen-boss-victory"); return; }
  const q = bossQuestions[bossQuestionIndex];
  const body = document.getElementById("boss-body");
  if(!body) return;
  bossTimeLeft = BOSS_QUESTION_SECONDS;
  body.innerHTML = `
    <div class="quiz-progress">ข้อที่ ${bossQuestionIndex + 1} / ${bossQuestions.length}</div>
    <p class="mission-question" id="boss-question-text">${escapeHtml(q.q)}</p>
    <div class="hint-slot" id="boss-hint-slot"></div>
    <div class="mission-choices" id="boss-choices"></div>
    <p class="drag-instruction">⏱️ เวลาที่เหลือ / Time left: <span id="boss-timer">${bossTimeLeft}</span>s</p>
    <div class="mission-feedback" id="boss-feedback"></div>
  `;
  renderBossItemBar();

  let answered = false;
  const choicesEl = document.getElementById("boss-choices");
  q.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.dataset.idx = idx;
    btn.onclick = () => {
      if(answered) return;
      answered = true;
      clearBossTimer();
      resolveBossAnswer(idx === q.correct, btn, choicesEl);
    };
    choicesEl.appendChild(btn);
  });
  applyPetPartialHintIfAny(q);

  bossTimerHandle = setInterval(() => {
    bossTimeLeft--;
    const timerEl = document.getElementById("boss-timer");
    if(timerEl) timerEl.textContent = bossTimeLeft;
    if(bossTimeLeft <= 0){
      clearBossTimer();
      if(!answered){
        answered = true;
        document.getElementById("boss-feedback").textContent = "⏰ หมดเวลา! / Time's up!";
        resolveBossAnswer(false, null, choicesEl);
      }
    }
  }, 1000);
}

function resolveBossAnswer(isCorrect, chosenBtn, choicesEl){
  if(choicesEl) choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
  const pet = equippedPet ? PETS.find(p => p.id === equippedPet) : null;
  if(isCorrect){
    if(chosenBtn) chosenBtn.classList.add("correct");
    document.getElementById("boss-feedback").textContent = "ถูกต้อง! / Correct!";
    petStreakCorrect++;
    // Phi Pop Shade: 2 correct answers in a row arms a one-hit shield for the
    // next wrong answer — distinct from the EP5 item (that one is a single
    // pre-armed use picked by the player; this re-arms itself on every streak).
    if(pet && pet.effect === "streak-shield" && petStreakCorrect >= 2){
      bossShieldActive = true;
    }
  } else {
    if(chosenBtn) chosenBtn.classList.add("wrong");
    petStreakCorrect = 0;
    if(bossShieldActive){
      bossShieldActive = false;
      document.getElementById("boss-feedback").textContent = "ของวิเศษปกป้องคุณไว้! ไม่เสียหัวใจ / Your shield absorbed that — no heart lost!";
    } else if(pet && pet.effect === "retry" && petRetryArmed){
      // Demon Goat: no heart lost, and re-ask the SAME question instead of
      // moving on — distinct from the item shield (which just skips ahead).
      petRetryArmed = false;
      renderBossPetBar();
      document.getElementById("boss-feedback").textContent = `${pet.icon} ฝ่าฟันอุปสรรค! ไม่เสียหัวใจ ลองตอบข้อนี้ใหม่ได้เลย / No heart lost — try this one again!`;
      setTimeout(() => { renderBossQuestion(); }, 1100);
      return;
    } else {
      bossHearts--;
      renderBossHearts();
      document.getElementById("boss-feedback").textContent = "ไม่ถูก เสียหัวใจไป 1 ดวง / Not quite — you lost a heart.";
    }
  }
  setTimeout(() => {
    if(bossHearts <= 0){
      // Krasue Flame's "Revive from the Dark": once per fight, survive a
      // would-be defeat.
      if(pet && pet.effect === "revive" && !petReviveUsed){
        petReviveUsed = true;
        bossHearts = 1;
        renderBossHearts();
        const infoEl = document.getElementById("boss-pet-info");
        if(infoEl){
          infoEl.style.display = "block";
          infoEl.textContent = `${pet.icon} ${pet.skillNameTh}: ฟื้นกลับมาด้วยหัวใจ 1 ดวง! / Revived with 1 heart!`;
        }
      } else {
        awardPetBonusShardsIfAny();
        goTo("screen-boss-defeat");
        return;
      }
    }
    bossQuestionIndex++;
    renderBossQuestion();
  }, 1100);
}

function useBossItem(id){
  if(bossItemUsed[id]) return;
  const item = BOSS_ITEMS.find(i => i.id === id);
  if(!item) return;
  const q = bossQuestions[bossQuestionIndex];
  bossItemUsed[id] = true;
  renderBossItemBar();

  if(item.effect === "reveal"){
    clearBossTimer();
    const choicesEl = document.getElementById("boss-choices");
    const correctBtn = choicesEl && choicesEl.querySelector(`.choice-btn[data-idx="${q.correct}"]`);
    document.getElementById("boss-feedback").textContent = "📓 เฉลยให้ฟรี! / Revealed for free!";
    resolveBossAnswer(true, correctBtn, choicesEl);
  } else if(item.effect === "eliminate"){
    const choicesEl = document.getElementById("boss-choices");
    const wrongBtns = choicesEl ? Array.from(choicesEl.querySelectorAll(".choice-btn")).filter(b => +b.dataset.idx !== q.correct && !b.disabled) : [];
    if(wrongBtns.length > 0){
      const pick = wrongBtns[Math.floor(Math.random() * wrongBtns.length)];
      pick.disabled = true;
      pick.style.opacity = "0.35";
    }
  } else if(item.effect === "time"){
    bossTimeLeft += 15;
    const timerEl = document.getElementById("boss-timer");
    if(timerEl) timerEl.textContent = bossTimeLeft;
  } else if(item.effect === "hint"){
    const slot = document.getElementById("boss-hint-slot");
    if(slot) slot.innerHTML = `<p class="hint-text">${escapeHtml(q.hint || "")}</p>`;
  } else if(item.effect === "shield"){
    bossShieldActive = true;
    document.getElementById("boss-feedback").textContent = "✉️ พร้อมป้องกันการตอบผิดครั้งถัดไปแล้ว / Ready to absorb your next wrong answer.";
  }
}

function startLevelUpSequence(){
  document.getElementById("levelup-step-1").style.display = "";
  document.getElementById("levelup-step-2").style.display = "none";
  document.getElementById("levelup-step-3").style.display = "none";

  const info = TIER_INFO[currentTier];
  document.getElementById("levelup-tier-complete-heading").innerHTML =
    `ภารกิจระดับ ${currentTier} สำเร็จ!<br><span class="en">${currentTier} Mission Complete!</span>`;
  document.getElementById("levelup-score-summary").textContent =
    `💰 เหรียญทองที่เก็บได้: ${totalGoldCoins} / 100`;
}

function advanceLevelUpStep(){
  const step1 = document.getElementById("levelup-step-1");
  const step2 = document.getElementById("levelup-step-2");
  const step3 = document.getElementById("levelup-step-3");

  if(step1.style.display !== "none"){
    step1.style.display = "none";
    step2.style.display = "";
    const quote = LEVEL_UP_MENTOR_QUOTES[currentTier] || LEVEL_UP_MENTOR_QUOTES.A1;
    document.getElementById("levelup-mentor-quote-en").textContent = quote.en;
    document.getElementById("levelup-mentor-quote-th").textContent = quote.th;
    launchFireworks();
    return;
  }
  if(step2.style.display !== "none"){
    step2.style.display = "none";
    step3.style.display = "";
    const idx = TIER_ORDER.indexOf(currentTier);
    const next = TIER_ORDER[idx + 1];
    const nextInfo = TIER_INFO[next];
    document.getElementById("levelup-unlock-heading").innerHTML =
      `ปลดล็อกระดับ ${next} แล้ว!<br><span class="en">${next} Unlocked!</span>`;
    document.getElementById("levelup-badge-desc").textContent =
      nextInfo ? `${nextInfo.name} — ${nextInfo.desc}` : "";
    return;
  }
}

function levelUpToNextTier(){
  const idx = TIER_ORDER.indexOf(currentTier);
  const next = TIER_ORDER[idx + 1];
  if(!next) return;
  currentTier = next;
  currentEpisode = 1;
  missionScore = 0; totalGoldCoins = 0; episodeScores = {};
  hintUsedMap = {}; readingSupportUsed = {}; checkpointPassed = {};
  scoreSaved = false; lastSavedEntry = null; currentRunId = null;
  goTo("screen-rollcall");
}

// ================= PLACEMENT TEST =================
function startPlacementTest(){
  placementIndex = 0;
  placementScore = 0;
  renderPlacementQuestion();
}

function renderPlacementQuestion(){
  const q = PLACEMENT_QUESTIONS[placementIndex];
  document.getElementById("placement-progress").textContent =
    `คำถามที่ ${placementIndex + 1} / ${PLACEMENT_QUESTIONS.length}`;
  document.getElementById("placement-q").textContent = q.q;

  const choicesEl = document.getElementById("placement-choices");
  choicesEl.innerHTML = "";
  let answered = false;
  q.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.onclick = () => {
      if(answered) return;
      answered = true;
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      btn.classList.add(idx === q.correct ? "correct" : "wrong");
      if(idx === q.correct) placementScore++;
      setTimeout(() => {
        if(placementIndex < PLACEMENT_QUESTIONS.length - 1){
          placementIndex++;
          renderPlacementQuestion();
        } else {
          finishPlacementTest();
        }
      }, 500);
    };
    choicesEl.appendChild(btn);
  });
}

function finishPlacementTest(){
  let tier;
  if(placementScore <= 2) tier = "A1";
  else if(placementScore <= 4) tier = "A2";
  else if(placementScore <= 6) tier = "B1";
  else tier = "B2";

  currentTier = tier;
  const info = TIER_INFO[tier];
  document.getElementById("result-name").textContent = info.name;
  document.getElementById("result-level").textContent = tier;
  document.getElementById("result-desc").textContent = info.desc;
  document.getElementById("result-score").textContent =
    `ตอบถูก ${placementScore} จาก ${PLACEMENT_QUESTIONS.length} ข้อ`;

  goTo("screen-placement-result");
}

document.addEventListener("DOMContentLoaded", () => {
  const continueBtn = document.getElementById("result-continue");
  if(continueBtn) continueBtn.onclick = () => goTo("screen-campfire");
});

// ================= SCORING / HINTS =================
// Every mission is worth 100 points total, split evenly across its items
// (a quiz question, a match situation, or one whole sequence stage).
// Using a hint costs 10 points off that item's share. Wrong answers can
// always be retried — there is no game-over, only a smaller score.
function missionTotalWeight(mission){
  return mission.stages.reduce((sum, st) => {
    if(st.kind === "quiz") return sum + st.questions.length;
    if(st.kind === "match") return sum + st.situations.length;
    if(st.kind === "code") return sum + 1; // one combined check, like the sequence stage
    return sum + 1; // sequence stage counts as one item
  }, 0);
}

function hintKey(stage, idx){
  return `${currentTier}_ep${currentEpisode}_${stageIndex}_${stage.kind}_${idx}`;
}

function awardPoints(stage, idx){
  const mission = currentMission;
  const share = 100 / missionTotalWeight(mission);
  const used = !!hintUsedMap[hintKey(stage, idx)];
  let pts = share - (used ? 10 : 0);
  if(pts < 0) pts = 0;
  missionScore += pts;
  researchStats.missionCorrect++;
  updateScoreDisplay();
}

function updateScoreDisplay(){
  const el = document.getElementById("mission-score-val");
  if(el) el.textContent = Math.round(missionScore);
}

function renderHintUI(containerId, hintText, key){
  const container = document.getElementById(containerId);
  if(!container) return;
  if(!hintText){ container.innerHTML = ""; return; }
  const used = !!hintUsedMap[key];
  container.innerHTML = `
    <button class="btn-hint" id="hintbtn-${key}" ${used ? "disabled" : ""}>💡 ขอคำใบ้ (-10 คะแนน)</button>
    <p class="hint-text" id="hinttext-${key}" style="display:${used ? "block" : "none"};">${escapeHtml(hintText)}</p>
  `;
  if(!used){
    document.getElementById(`hintbtn-${key}`).onclick = () => {
      hintUsedMap[key] = true;
      document.getElementById(`hinttext-${key}`).style.display = "block";
      document.getElementById(`hintbtn-${key}`).disabled = true;
      if(key.indexOf("cp_") === 0) researchStats.checkpointHintClicks++;
      else researchStats.hintsUsedInMission++;
    };
  }
}

// ================= MISSION ENTRY =================
// mission: the mission data object to play. completeScreen: which screen
// nextStageOrUnlock() sends the player to once every stage is done.
function startMission(mission, completeScreen){
  currentMission = mission;
  missionCompleteScreen = completeScreen || "screen-unlock";
  questionIndex = 0; hintUsedMap = {};
  if(pendingResume && pendingResume.stageIndex > 0 && pendingResume.stageIndex < mission.stages.length){
    stageIndex = pendingResume.stageIndex;
    missionScore = pendingResume.missionScore || 0;
  } else {
    stageIndex = 0;
    missionScore = 0;
  }
  pendingResume = null;
  updateScoreDisplay();
  renderStage();
}

// ---------- READ-ONLY REVIEW of a completed stage ----------
// Reached via the global "Back" button while mid-mission. Shows the
// document/reading material plus the correct answers — never the live
// interactive widget — so there's nothing to re-submit or change.
let reviewingStageIndex = null;

function buildStageReviewHtml(stage){
  const imageTag = stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : "";
  let docHtml = "";
  let answersHtml = "";

  if(stage.kind === "quiz"){
    const caption = stage.table ? `<div class="doc-caption">${escapeHtml(stage.table.caption)}</div>` : "";
    const note = (stage.table && stage.table.note) ? `<div class="doc-note">${escapeHtml(stage.table.note)}</div>` : "";
    docHtml = caption + note + (stage.table ? buildTableHtml(stage.table) : `<div class="mission-text">${escapeHtml(stage.text)}</div>`) + imageTag;
    answersHtml = stage.questions.map((q, i) =>
      `<div class="review-qa"><b>${i + 1}. ${escapeHtml(q.q)}</b><br>✅ ${escapeHtml(q.choices[q.correct])}</div>`
    ).join("");
  } else if(stage.kind === "match"){
    docHtml = `<div class="doc-caption">${escapeHtml(stage.title)}</div>${imageTag}
      <ol class="rules-list">${stage.rules.map(r => `<li>${escapeHtml(r)}</li>`).join("")}</ol>`;
    answersHtml = stage.situations.map(s =>
      `<div class="review-qa"><b>${escapeHtml(s.text)}</b><br>✅ ${escapeHtml(s.correctRule)}</div>`
    ).join("");
  } else if(stage.kind === "sequence"){
    docHtml = `<div class="doc-caption">${escapeHtml(stage.title)}</div>${imageTag}
      <div class="article-text">${escapeHtml(stage.article)}</div>`;
    answersHtml = `<div class="review-qa"><b>ลำดับที่ถูกต้อง / Correct order:</b>
      <ol>${stage.events.map(e => `<li>${escapeHtml(e)}</li>`).join("")}</ol></div>`;
  } else if(stage.kind === "code"){
    docHtml = `<div class="doc-caption">${escapeHtml(stage.title)}</div>${imageTag}`;
    answersHtml = `<div class="review-qa">
      ${stage.entries.map(e => `<div>${e.num}. ${escapeHtml(e.clueEn)} → <b>${escapeHtml(e.answer)}</b></div>`).join("")}
      <div>🔓 โค้ดที่ไขได้: <b>${escapeHtml(stage.code)}</b></div></div>`;
  }

  return `
    <div class="mission-label">📋 ${escapeHtml(stage.title)}</div>
    <div class="review-banner">✓ ทำสำเร็จแล้ว — ดูได้อย่างเดียว / Already completed — view only</div>
    ${docHtml}
    <div class="review-answers">${answersHtml}</div>
  `;
}

function reviewStage(idx){
  const mission = currentMission;
  if(!mission || idx < 0 || idx >= mission.stages.length) return;
  closeImageLightbox();
  reviewingStageIndex = idx;
  const stage = mission.stages[idx];
  const body = document.getElementById("mission-body");
  updateMissionLevelBadge();
  document.getElementById("mission-progress").textContent =
    `${stage.label} (${idx + 1}/${mission.stages.length}) — ย้อนดู / Review`;
  body.innerHTML = `
    ${buildStageReviewHtml(stage)}
    <div class="review-nav">
      <button class="btn-secondary small" id="review-prev-btn" ${idx <= 0 ? "disabled" : ""}>← ก่อนหน้า</button>
      <button class="btn-secondary small" id="review-next-btn" ${idx >= stageIndex - 1 ? "disabled" : ""}>ถัดไป →</button>
    </div>
    <button class="btn-primary small" id="review-back-btn">กลับไปทำต่อ (ข้อปัจจุบัน) / Back to current</button>
  `;
  const prevBtn = document.getElementById("review-prev-btn");
  const nextBtn = document.getElementById("review-next-btn");
  const backBtn = document.getElementById("review-back-btn");
  if(prevBtn) prevBtn.onclick = () => reviewStage(idx - 1);
  if(nextBtn) nextBtn.onclick = () => reviewStage(idx + 1);
  if(backBtn) backBtn.onclick = exitStageReview;
}

// "ระดับ A1 · EP.01" — stays the same across every document in the episode,
// so it only needs setting once per stage render rather than tracked as
// separate state. Zero-padded episode number, per Panida's request.
function updateMissionLevelBadge(){
  const badge = document.getElementById("mission-level-badge");
  if(!badge) return;
  const epNum = String(currentEpisode).padStart(2, "0");
  badge.textContent = `ระดับ ${currentTier} · EP.${epNum}`;
}

// ---------- MULTI-STAGE mission (all tiers / both episodes) ----------
function renderStage(){
  const mission = currentMission;
  const stage = mission.stages[stageIndex];
  updateMissionLevelBadge();
  document.getElementById("mission-progress").textContent =
    `${stage.label} (${stageIndex + 1}/${mission.stages.length})`;

  if(stage.kind === "quiz") renderQuizStage(stage);
  else if(stage.kind === "match") renderMatchStage(stage);
  else if(stage.kind === "sequence") renderSequenceStage(stage);
  else if(stage.kind === "code") renderCodeStage(stage);
}

// Mission Instructions get a small EN/TH toggle (English shown by default).
// This applies ONLY to the instruction line — story text, dialogue, clues,
// puzzles and answers are never auto-translated.
function stageHeader(stage, stageKey){
  const storyBlock = stage.storyEn ? `
    <div class="stage-story-row">
      <p class="stage-story-line" id="story-text-${stageKey}">${escapeHtml(stage.storyEn)}</p>
      <button class="btn-lang-toggle" id="story-toggle-${stageKey}" data-lang="en">TH</button>
    </div>
  ` : "";
  return `
    ${storyBlock}
    <div class="mission-label">📋 ${escapeHtml(stage.title)}</div>
    <div class="instruction-row">
      <p class="mission-instruction-en" id="instr-text-${stageKey}">${escapeHtml(stage.instructionEn)}</p>
      <button class="btn-lang-toggle" id="instr-toggle-${stageKey}" data-lang="en">TH</button>
    </div>
  `;
}

function wireInstructionToggle(stage, stageKey){
  const btn = document.getElementById(`instr-toggle-${stageKey}`);
  const textEl = document.getElementById(`instr-text-${stageKey}`);
  if(btn && textEl){
    btn.onclick = () => {
      const showingEn = btn.dataset.lang === "en";
      if(showingEn){
        textEl.textContent = stage.instructionTh;
        textEl.classList.add("is-thai");
        btn.textContent = "EN";
        btn.dataset.lang = "th";
      } else {
        textEl.textContent = stage.instructionEn;
        textEl.classList.remove("is-thai");
        btn.textContent = "TH";
        btn.dataset.lang = "en";
      }
    };
  }

  if(stage.storyEn){
    const storyBtn = document.getElementById(`story-toggle-${stageKey}`);
    const storyEl = document.getElementById(`story-text-${stageKey}`);
    if(storyBtn && storyEl){
      storyBtn.onclick = () => {
        const showingEn = storyBtn.dataset.lang === "en";
        if(showingEn){
          storyEl.textContent = stage.storyTh;
          storyEl.classList.add("is-thai");
          storyBtn.textContent = "EN";
          storyBtn.dataset.lang = "th";
        } else {
          storyEl.textContent = stage.storyEn;
          storyEl.classList.remove("is-thai");
          storyBtn.textContent = "TH";
          storyBtn.dataset.lang = "en";
        }
      };
    }
  }
}

function nextStageOrUnlock(){
  const mission = currentMission;
  if(stageIndex < mission.stages.length - 1){
    stageIndex++;
    questionIndex = 0;
    saveProgressToSupabase(); // save sub-stage progress too, not just at episode end
    renderStage();
  } else {
    totalGoldCoins = Math.round(missionScore);
    episodeScores[currentEpisode] = missionScore;
    // Moon Shards: a separate, permanent reward for finishing this episode —
    // never affects totalGoldCoins or the 3 story endings above.
    const shardsEarned = moonShardsEarnedFor(missionScore);
    moonShards += shardsEarned;
    const scoreEl = document.getElementById("unlock-score-val");
    const goldEl = document.getElementById("unlock-gold-val");
    const shardLineEl = document.getElementById("unlock-shard-line");
    if(scoreEl) scoreEl.textContent = totalGoldCoins;
    if(goldEl) goldEl.textContent = totalGoldCoins;
    if(shardLineEl) shardLineEl.textContent = `🌙 ได้รับเศษแสงจันทร์ +${shardsEarned} (สะสมได้ ${Math.round(moonShards)} ไว้สุ่มสัตว์เลี้ยงที่ร้าน)`;
    saveProgressToSupabase();
    goTo(missionCompleteScreen);
  }
}

// --- Quiz stage (schedule table or reading text + MC questions) ---
function renderQuizStage(stage){
  const stageKey = `${currentTier}_${stageIndex}`;
  const body = document.getElementById("mission-body");
  const imageTag = stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : "";
  const isDiary = !!(stage.title && /diary/i.test(stage.title));
  const docBlock = stage.table ? buildTableHtml(stage.table) + imageTag :
    `<div class="mission-text${isDiary ? " diary-text" : ""}">${escapeHtml(stage.text)}</div>` + imageTag;
  const caption = stage.table ? stage.table.caption : "READING MISSION";
  const noteBlock = (stage.table && stage.table.note) ? `<div class="doc-note">${escapeHtml(stage.table.note)}</div>` : "";
  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    <div class="doc-caption">${escapeHtml(caption)}</div>
    ${noteBlock}
    ${docBlock}
    <div class="quiz-progress" id="quiz-progress"></div>
    <div class="mission-question" id="quiz-q"></div>
    <div class="hint-slot" id="quiz-hint-slot"></div>
    <div class="mission-choices" id="quiz-choices"></div>
    <button class="btn-primary small" id="quiz-confirm-btn" disabled>ยืนยันคำตอบ / CONFIRM</button>
    <div class="mission-feedback" id="quiz-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  renderQuizQuestion(stage);
}

function renderQuizQuestion(stage){
  const q = stage.questions[questionIndex];
  const key = hintKey(stage, questionIndex);
  document.getElementById("quiz-progress").textContent =
    `คำถามที่ ${questionIndex + 1} / ${stage.questions.length}`;
  document.getElementById("quiz-q").textContent = q.q;
  document.getElementById("quiz-feedback").textContent = "";
  renderHintUI("quiz-hint-slot", q.hint, key);

  const choicesEl = document.getElementById("quiz-choices");
  const confirmBtn = document.getElementById("quiz-confirm-btn");
  choicesEl.innerHTML = "";
  confirmBtn.disabled = true;
  let selectedIdx = null;
  let solved = false;

  q.choices.forEach((choiceText, idx) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.onclick = () => {
      if(solved || btn.disabled) return;
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedIdx = idx;
      confirmBtn.disabled = false;
    };
    choicesEl.appendChild(btn);
  });

  confirmBtn.onclick = () => {
    if(solved || selectedIdx === null) return;
    const chosenBtn = choicesEl.querySelectorAll(".choice-btn")[selectedIdx];
    if(selectedIdx === q.correct){
      solved = true;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("correct");
      choicesEl.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      confirmBtn.disabled = true;
      document.getElementById("quiz-feedback").textContent = "ถูกต้อง! / Correct!";
      awardPoints(stage, questionIndex);
      setTimeout(() => {
        if(questionIndex < stage.questions.length - 1){
          questionIndex++;
          renderQuizQuestion(stage);
        } else {
          nextStageOrUnlock();
        }
      }, 1000);
    } else {
      researchStats.missionWrong++;
      chosenBtn.classList.remove("selected");
      chosenBtn.classList.add("wrong");
      chosenBtn.disabled = true;
      selectedIdx = null;
      confirmBtn.disabled = true;
      document.getElementById("quiz-feedback").textContent = "ยังไม่ถูก ลองข้ออื่นดูนะ / Not quite — try again.";
      const correctAnswerText = (q.choices[q.correct] || "").replace(/^[A-D]\.\s*/, "");
      maybeAutoFlagVocab(correctAnswerText, q.hint, `${currentTier} EP${currentEpisode}`);
    }
  };
}

// --- Match stage (rules + situations) ---
// Uses a number-select dropdown instead of drag-and-drop: the rules are shown
// as a numbered list, and the player picks the rule NUMBER that matches each
// situation. Simple, reliable on every device (no pointer/touch tracking).
function renderMatchStage(stage){
  const stageKey = `${currentTier}_${stageIndex}`;
  const body = document.getElementById("mission-body");
  const rulesHtml = stage.rules.map(r => `<li>${escapeHtml(r)}</li>`).join("");
  const imageHtml = stage.images && stage.images.length ?
    `<div class="doc-image-row">${stage.images.map(img =>
      `<figure class="doc-image-item"><img class="doc-image" src="${escapeHtml(img.src)}" alt="">${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}</figure>`
    ).join("")}</div>` :
    (stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : "");
  // Some match stages (e.g. a full witness statement to read before sorting
  // evidence) carry their reading passage in stage.table (caption + note),
  // the same shape used by quiz stages — render it here too, or the player
  // never sees the document and can't actually answer the situations below.
  // A stage that compares TWO statements side by side (e.g. "who said it")
  // instead uses stage.tables — an array of the same {caption, note} shape.
  // The reference picture (stage.image) and this reading passage used to
  // sit one tall block after another — a long statement pushed the picture
  // (and the matching question below, which needs both) far out of view at
  // the same time, so the player could never see the statement and the
  // picture together without scrolling back and forth. Capping the
  // passage's own height and letting it scroll internally (match-doc-text)
  // keeps the whole document + picture within view together.
  const docTextClass = stage.image ? "mission-text diary-text match-doc-text" : "mission-text diary-text";
  const tableBlock = stage.table ? `
    <div class="doc-caption">${escapeHtml(stage.table.caption)}</div>
    ${stage.table.note ? `<div class="${docTextClass}">${escapeHtml(stage.table.note)}</div>` : ""}
    ${stage.table.rows ? buildTableHtml(stage.table) : ""}
  ` : (stage.tables ? stage.tables.map(t => `
    <div class="doc-caption">${escapeHtml(t.caption)}</div>
    ${t.note ? `<div class="${docTextClass}">${escapeHtml(t.note)}</div>` : ""}
  `).join("") : "");
  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    ${imageHtml}
    ${tableBlock}
    ${stage.hideRulesList ? "" : `<div class="doc-caption">${escapeHtml(stage.listCaption || "RULES")}</div><ol class="rules-list">${rulesHtml}</ol>`}
    <div class="quiz-progress" id="match-progress"></div>
    <div id="match-situation-image"></div>
    <div class="mission-question" id="match-situation"></div>
    <div class="hint-slot" id="match-hint-slot"></div>
    <p class="drag-instruction">📌 ${escapeHtml(stage.pickInstruction || "เลือกข้อที่ตรงกับสถานการณ์ / Pick the one that matches")}</p>
    <select class="match-select" id="match-select"></select>
    <button class="btn-primary small" id="match-check-btn">ตรวจคำตอบ / CHECK</button>
    <div class="mission-feedback" id="match-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  renderMatchSituation(stage);
}

let matchSolved = false;

function renderMatchSituation(stage){
  matchSolved = false;
  const situation = stage.situations[questionIndex];
  const key = hintKey(stage, questionIndex);
  document.getElementById("match-progress").textContent =
    `สถานการณ์ที่ ${questionIndex + 1} / ${stage.situations.length}`;
  document.getElementById("match-situation-image").innerHTML = situation.image ?
    `<img class="doc-image situation-image" src="${escapeHtml(situation.image)}" alt="">` : "";
  document.getElementById("match-situation").textContent = situation.text;
  document.getElementById("match-feedback").textContent = "";
  renderHintUI("match-hint-slot", situation.hint, key);

  const select = document.getElementById("match-select");
  const itemWordTh = stage.itemWordTh || "กฎ";
  const itemWordEn = stage.itemWordEn || "Rule";
  select.innerHTML = `<option value="">— เลือก${itemWordTh} / choose a ${itemWordEn.toLowerCase()} —</option>` +
    stage.rules.map((r, i) => `<option value="${i}">${escapeHtml(r)}</option>`).join("");
  select.value = "";
  select.disabled = false;

  const checkBtn = document.getElementById("match-check-btn");
  checkBtn.disabled = false;
  checkBtn.onclick = () => {
    if(matchSolved) return;
    const idx = parseInt(select.value, 10);
    if(isNaN(idx)){
      document.getElementById("match-feedback").textContent = `กรุณาเลือก${itemWordTh}ก่อนนะ / Please make a choice first.`;
      return;
    }
    if(stage.rules[idx] === situation.correctRule){
      matchSolved = true;
      select.disabled = true;
      checkBtn.disabled = true;
      document.getElementById("match-feedback").textContent = "ถูกต้อง! / Correct!";
      awardPoints(stage, questionIndex);
      setTimeout(() => {
        if(questionIndex < stage.situations.length - 1){
          questionIndex++;
          renderMatchSituation(stage);
        } else {
          nextStageOrUnlock();
        }
      }, 1000);
    } else {
      researchStats.missionWrong++;
      document.getElementById("match-feedback").textContent = "ยังไม่ถูก ลองเลือกหมายเลขอื่นดูนะ / Not quite — try another number.";
      maybeAutoFlagVocab(situation.correctRule, situation.hint, `${currentTier} EP${currentEpisode}`);
    }
  };
}

// --- Sequence stage (newspaper / notes + event ordering) ---
// Each event gets a number-select dropdown (1 → N) instead of drag-and-drop:
// the player assigns a position number to every event, then checks the whole
// set at once. Simple, reliable on every device.
function renderSequenceStage(stage){
  const stageKey = `${currentTier}_${stageIndex}`;
  const key = hintKey(stage, 0);
  const body = document.getElementById("mission-body");
  const shuffled = stage.events.map((e, i) => i).sort(() => Math.random() - 0.5);

  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    <div class="doc-caption">${escapeHtml(stage.title)}</div>
    ${stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : ""}
    <div class="article-text">${escapeHtml(stage.article)}</div>
    <p class="mission-question">📌 ใส่หมายเลขลำดับ (1 → ${stage.events.length}) ให้แต่ละเหตุการณ์ตามที่เกิดขึ้นจริง</p>
    <div class="hint-slot" id="seq-hint-slot"></div>
    <div class="sequence-numbered" id="seq-numbered"></div>
    <button class="btn-primary small" id="seq-check-btn">ตรวจคำตอบ / CHECK</button>
    <div class="mission-feedback" id="seq-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  renderHintUI("seq-hint-slot", stage.hint, key);

  const container = document.getElementById("seq-numbered");
  container.innerHTML = "";
  shuffled.forEach(idx => {
    const row = document.createElement("div");
    row.className = "seq-num-row";
    const options = stage.events.map((e, n) => `<option value="${n + 1}">${n + 1}</option>`).join("");
    row.innerHTML = `
      <select class="seq-num-select" data-idx="${idx}">
        <option value="">—</option>
        ${options}
      </select>
      <span class="seq-num-text">${escapeHtml(stage.events[idx])}</span>
    `;
    container.appendChild(row);
  });

  document.getElementById("seq-check-btn").onclick = () => checkSequenceNumbers(stage);
}

function checkSequenceNumbers(stage){
  const selects = Array.from(document.querySelectorAll(".seq-num-select"));
  const fb = document.getElementById("seq-feedback");
  const values = selects.map(s => s.value);

  if(values.some(v => v === "")){
    fb.textContent = "กรุณาใส่หมายเลขให้ครบทุกข้อก่อนนะ / Please fill in a number for every event.";
    return;
  }
  const nums = values.map(Number);
  if(new Set(nums).size !== nums.length){
    fb.textContent = "แต่ละหมายเลขใช้ได้แค่ครั้งเดียว ห้ามซ้ำกันนะ / Each number can only be used once.";
    return;
  }

  const allCorrect = selects.every(s => {
    const eventIdx = parseInt(s.dataset.idx, 10);
    return parseInt(s.value, 10) - 1 === eventIdx;
  });

  if(allCorrect){
    fb.textContent = "เรียงถูกต้องทั้งหมด! / Correct order!";
    document.getElementById("seq-check-btn").disabled = true;
    selects.forEach(s => s.disabled = true);
    awardPoints(stage, 0);
    setTimeout(() => nextStageOrUnlock(), 1200);
  } else {
    researchStats.missionWrong++;
    fb.textContent = "ลำดับยังไม่ถูก ลองแก้หมายเลขดูใหม่นะ (ลองใหม่ได้ไม่จำกัด)";
  }
}

// --- Code stage: a real crossword-style puzzle (matches the teacher's
// "Crack the Diary Code" worksheet). Each entry is a word the player types
// letter-by-letter into boxes; one column (entry.highlightIndex) lines up
// across every row and, read top to bottom, spells stage.code.
const CODE_CELL_PX = 38; // .code-cell width (34px) + .code-row gap (4px), so the
                          // highlighted column lines up across every row

function renderCodeStage(stage){
  const stageKey = `${currentTier}_ep${currentEpisode}_${stageIndex}`;
  const body = document.getElementById("mission-body");

  const rowsHtml = stage.entries.map((entry, r) => {
    const offset = entry.highlightIndex * CODE_CELL_PX;
    const cells = entry.answer.split("").map((_, c) => {
      const hl = c === entry.highlightIndex ? " code-cell-hl" : "";
      return `<input type="text" maxlength="1" class="code-cell${hl}" data-row="${r}" data-col="${c}" autocomplete="off" autocapitalize="characters">`;
    }).join("");
    return `
      <div class="code-clue-line">
        <strong>${entry.num}.</strong> ${escapeHtml(entry.clueEn)} <span class="code-clue-th">${escapeHtml(entry.clueTh)}</span>
      </div>
      <div class="code-row" style="margin-left:${offset}px">${cells}</div>
    `;
  }).join("");

  body.innerHTML = `
    ${stageHeader(stage, stageKey)}
    <div class="doc-caption">${escapeHtml(stage.title)}</div>
    ${stage.image ? `<img class="doc-image" src="${escapeHtml(stage.image)}" alt="">` : ""}
    <div class="code-grid" id="code-grid">${rowsHtml}</div>
    <div class="code-clue-line code-down-clue">
      <strong>${stage.entries.length + 1}↓.</strong> ${escapeHtml(stage.downClueEn)} <span class="code-clue-th">${escapeHtml(stage.downClueTh)}</span>
    </div>
    <button class="btn-primary small" id="code-check-btn">ตรวจคำตอบ / CHECK</button>
    <div class="mission-feedback" id="code-feedback"></div>
  `;
  wireInstructionToggle(stage, stageKey);
  wireCodeGridInputs(stage);
  document.getElementById("code-check-btn").onclick = () => checkCodeGrid(stage);
}

function wireCodeGridInputs(stage){
  const cells = Array.from(document.querySelectorAll("#code-grid .code-cell"));
  cells.forEach((input, flatIdx) => {
    input.addEventListener("input", () => {
      input.value = input.value.toUpperCase().replace(/[^A-Z]/g, "");
      if(input.value && flatIdx < cells.length - 1){
        const row = input.dataset.row;
        // move to the next cell in the SAME row, if there is one
        const next = cells.find((c, i) => i > flatIdx && c.dataset.row === row);
        if(next) next.focus();
      }
    });
    input.addEventListener("keydown", (e) => {
      if(e.key === "Backspace" && !input.value){
        const row = input.dataset.row;
        const idx = cells.indexOf(input);
        for(let i = idx - 1; i >= 0; i--){
          if(cells[i].dataset.row === row){ cells[i].focus(); break; }
        }
      }
    });
  });
}

function checkCodeGrid(stage){
  const fb = document.getElementById("code-feedback");
  let allCorrect = true;

  stage.entries.forEach((entry, r) => {
    const rowCells = Array.from(document.querySelectorAll(`#code-grid .code-cell[data-row="${r}"]`));
    const typed = rowCells.map(c => c.value).join("");
    const rowCorrect = typed === entry.answer;
    rowCells.forEach(c => c.classList.toggle("wrong", typed.length === entry.answer.length && !rowCorrect));
    if(!rowCorrect) allCorrect = false;
  });

  if(!allCorrect){
    researchStats.missionWrong++;
    fb.textContent = "ยังไม่ถูกทุกข้อ ลองตรวจดูอีกครั้งนะ / Not all correct yet — check your spelling and try again.";
    return;
  }

  document.querySelectorAll("#code-grid .code-cell").forEach(c => { c.disabled = true; c.classList.remove("wrong"); });
  document.getElementById("code-check-btn").disabled = true;
  fb.innerHTML = `🔓 โค้ดที่ไขได้คือ: <strong>${escapeHtml(stage.code)}</strong>`;
  awardPoints(stage, 0);
  setTimeout(() => nextStageOrUnlock(), 1500);
}

// ================= ENDING =================
// Lightweight CSS-driven fireworks for the "course complete" (passed B2) ending.
function launchFireworks(){
  const layer = document.getElementById("fireworks-layer");
  if(!layer) return;
  layer.innerHTML = "";
  const colors = ["#e8c267", "#ff6b6b", "#4ecdc4", "#ffe66d", "#a29bfe", "#fd79a8"];
  for(let burst = 0; burst < 6; burst++){
    setTimeout(() => {
      const cx = 15 + Math.random() * 70;
      const cy = 15 + Math.random() * 50;
      for(let i = 0; i < 24; i++){
        const p = document.createElement("div");
        p.className = "firework-particle";
        const angle = (Math.PI * 2 * i) / 24;
        const dist = 60 + Math.random() * 60;
        p.style.left = cx + "%";
        p.style.top = cy + "%";
        p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
        p.style.setProperty("--dy", Math.sin(angle) * dist + "px");
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        layer.appendChild(p);
        setTimeout(() => p.remove(), 1200);
      }
    }, burst * 350);
  }
}

// Short title + "what's next" teaser text for every built episode, used by
// renderEndingScreen() below. Only episode 1's and 2's numbers are fixed in
// Thai digits for flavor consistency with the original copy; 3-5 are new.
const EPISODE_TITLES = {
  1: "Episode 1",
  2: "Episode 2 — The Scratched Name",
  3: "Episode 3 — Three Whistles",
  4: "Episode 4 — The Witness",
  5: "Episode 5 — The Bell Tower",
  // A2+ continues the same story with its own chapters — see tierKey().
  "A2-3": "Episode 3 — The Missing Name"
};

// Called by the ending screen's "CONTINUE TO EP.N" button — goes to whichever
// screen plays that next episode's intro narrative.
function continueToNextEpisode(){
  const nextScreen = episodeContentFor(EPISODE_INTRO_SCREEN, currentTier, currentEpisode + 1);
  if(nextScreen) goTo(nextScreen);
}

function renderEndingScreen(){
  // Every finished episode's score (including this one) gets averaged into
  // the run's total gold coins.
  episodeScores[currentEpisode] = missionScore;
  const scores = Object.values(episodeScores);
  totalGoldCoins = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  let ending;
  if(totalGoldCoins >= 80){ ending = ENDINGS.best; lastEndingKey = "best"; }
  else if(totalGoldCoins >= 50){ ending = ENDINGS.mid; lastEndingKey = "mid"; }
  else { ending = ENDINGS.low; lastEndingKey = "low"; }

  document.getElementById("ending-title").textContent = `${ending.titleEn} / ${ending.titleTh}`;
  document.getElementById("ending-gold").textContent = totalGoldCoins;

  const headingEl = document.getElementById("ending-heading");
  const teaserEl = document.getElementById("ending-teaser");
  const continueBtn = document.getElementById("ending-continue-ep2-btn");
  const builtCount = episodesBuiltFor(currentTier);
  const canContinueNext = currentEpisode < builtCount;
  const nextEpisodeTitle = episodeContentFor(EPISODE_TITLES, currentTier, currentEpisode + 1) || `Episode ${currentEpisode + 1}`;
  const thisEpisodeTitle = episodeContentFor(EPISODE_TITLES, currentTier, currentEpisode) || `Episode ${currentEpisode}`;

  if(headingEl) headingEl.innerHTML = `จบ ${thisEpisodeTitle}<br><span class="en">End of ${thisEpisodeTitle}</span>`;
  if(continueBtn){
    continueBtn.style.display = canContinueNext ? "inline-block" : "none";
    continueBtn.textContent = `ไปต่อ EP.${currentEpisode + 1} / CONTINUE TO EP.${currentEpisode + 1} →`;
  }

  // Level up / course complete — only after the tier's LAST built episode is
  // done, and only if the score passes this tier's threshold.
  const tierIdx = TIER_ORDER.indexOf(currentTier);
  const hasNextTier = tierIdx > -1 && tierIdx < TIER_ORDER.length - 1;
  const passedThreshold = totalGoldCoins >= (TIER_LEVEL_UP_THRESHOLD[currentTier] ?? 999);
  const finishedAllEpisodes = currentEpisode >= builtCount;
  const canLevelUp = finishedAllEpisodes && hasNextTier && passedThreshold;
  const isCourseComplete = finishedAllEpisodes && !hasNextTier && passedThreshold;
  // A boss battle (mixing content from every episode of this tier) gates
  // level-up whenever the tier has all 5 episodes built — right now that's
  // A1 only. Tiers still stuck at EP2 keep the old direct-to-level-up flow.
  const bossReady = canLevelUp && builtCount === 5;

  // The teaser line only ever used to say "next episode coming soon" once
  // the tier's last built episode was done — wrong and confusing once
  // there IS a real next step (boss battle, or a direct level-up for the
  // tiers that don't have one): it must reflect whichever of those applies,
  // falling back to "coming soon" only when none of them do (score too low
  // to move on, or no next episode/tier exists at all).
  if(teaserEl){
    if(canContinueNext){
      teaserEl.textContent = `ตอนต่อไป: ${nextEpisodeTitle} — กดปุ่มด้านล่างเพื่อเล่นต่อได้เลย`;
    } else if(bossReady){
      teaserEl.textContent = "ถึงเวลาปราบบอสก่อนขึ้นระดับแล้ว! กดปุ่มด้านล่างเพื่อเลือกของวิเศษ / Boss battle time — pick your items below!";
    } else if(canLevelUp){
      teaserEl.textContent = "พร้อมเลื่อนระดับแล้ว! กดปุ่มด้านล่างได้เลย / Ready to level up — tap the button below!";
    } else if(isCourseComplete){
      teaserEl.textContent = "";
    } else if(finishedAllEpisodes){
      teaserEl.textContent = `คะแนนเฉลี่ยยังไม่ถึงเกณฑ์เลื่อนระดับ (${TIER_LEVEL_UP_THRESHOLD[currentTier] ?? "-"}) ลองเล่นด่านที่ยังไม่แม่นซ้ำเพื่อเพิ่มคะแนนได้ / Average score hasn't hit the level-up bar yet — replay a weaker episode to raise it.`;
    } else {
      teaserEl.textContent = `${nextEpisodeTitle} — เร็ว ๆ นี้ / Coming soon`;
    }
  }

  const levelUpBtn = document.getElementById("ending-levelup-btn");
  const levelUpLabel = document.getElementById("levelup-next-tier");
  if(levelUpBtn){
    levelUpBtn.style.display = (canLevelUp && !bossReady) ? "inline-block" : "none";
    if(canLevelUp && levelUpLabel) levelUpLabel.textContent = TIER_ORDER[tierIdx + 1];
  }
  const bossBtn = document.getElementById("ending-boss-btn");
  if(bossBtn) bossBtn.style.display = bossReady ? "inline-block" : "none";

  const courseBanner = document.getElementById("course-complete-banner");
  if(courseBanner){
    courseBanner.style.display = isCourseComplete ? "block" : "none";
    if(isCourseComplete){
      if(headingEl) headingEl.innerHTML = `🎉 จบคอร์ส<br><span class="en">COURSE COMPLETE</span> 🎉`;
      if(teaserEl) teaserEl.textContent = "ยินดีด้วย! คุณผ่านทุกระดับของเกมนี้แล้ว / Congratulations — you've completed every level!";
      launchFireworks();
      const cheer = document.getElementById("cheer-audio");
      if(cheer){ cheer.currentTime = 0; cheer.play().catch(() => {}); }
    }
  }

  // Last-built-episode completion reward — a badge payoff instead of landing
  // with nothing when there's no next episode yet (unless the bigger
  // course-complete celebration above is already showing).
  const ep2Badge = document.getElementById("ep2-reward-badge");
  if(ep2Badge){
    const showFinalBadge = finishedAllEpisodes && !isCourseComplete;
    ep2Badge.style.display = showFinalBadge ? "flex" : "none";
    if(showFinalBadge) launchFireworks();
  }

  renderPassagesInto("story-passages-screen-ending", "screen-ending", [
    {
      en: ending.en,
      vocab: [],
      hint: `เรื่องราวจะไปต่อยังไงใน Episode ${currentEpisode + 1}?`,
      thai: ending.th
    }
  ]);

  scoreSaved = false;
  const box = document.getElementById("leaderboard-save-box");
  box.style.display = "flex";
  box.innerHTML = `
    <input type="text" id="nickname-input" maxlength="16" placeholder="ตั้งชื่อเล่นผู้เล่น (ไม่ต้องใช้ชื่อจริง)">
    <button class="btn-primary small" onclick="saveToLeaderboard()">บันทึกคะแนน / SAVE SCORE</button>
  `;
}

// ================= LEADERBOARD (shared — Supabase table, see supabase/leaderboard.sql) =================
// The SAVE SCORE box appears again on every episode's ending screen (so a
// player can save without waiting for the whole course to finish), and
// totalGoldCoins is already the running average across every episode
// played so far — so one playthrough should end up as ONE leaderboard row
// that gets updated in place, not a new row per episode. Now that this
// table is shared across every player's device (not per-browser
// localStorage), "one row per playthrough" is simply "one row per
// user_id" — login is mandatory to play (see screen-login), so
// currentUser is always set here, and upserting on user_id naturally
// replaces this player's previous save instead of adding a duplicate row.
function saveToLeaderboard(){
  const box = document.getElementById("leaderboard-save-box");
  if(!sb || !currentUser){
    // Shouldn't happen in practice (login is mandatory before any mission
    // can be played), but fail safely rather than silently losing the
    // player's score if it ever does.
    if(box) box.innerHTML = `<p class="saved-note">⚠️ ต้องเข้าสู่ระบบก่อนจึงจะบันทึกคะแนนได้</p>`;
    return;
  }

  const nicknameInput = document.getElementById("nickname-input");
  let nickname = (nicknameInput ? nicknameInput.value : "").trim();
  if(!nickname) nickname = (lastSavedEntry && lastSavedEntry.nickname) || ("Scout" + Math.floor(Math.random() * 900 + 100));

  const entry = {
    user_id: currentUser.id,
    nickname: nickname.slice(0, 16),
    avatar: selectedAvatar ? selectedAvatar.emoji : "🏕️",
    score: Math.round(totalGoldCoins || 0),
    tier: currentTier,
    updated_at: new Date().toISOString()
  };

  sb.from("leaderboard").upsert(entry).then(({ error }) => {
    if(error){
      console.warn("saveToLeaderboard failed:", error);
      if(box) box.innerHTML = `<p class="saved-note">⚠️ บันทึกคะแนนไม่สำเร็จ ลองใหม่อีกครั้ง</p>`;
      return;
    }
    scoreSaved = true;
    lastSavedEntry = entry;
    if(box) box.innerHTML = `<p class="saved-note">✅ บันทึกคะแนนแล้ว</p>`;
  });
}

function renderLeaderboardScreen(){
  const listEl = document.getElementById("leaderboard-list");
  if(!listEl) return;
  listEl.innerHTML = `<p class="empty-note">กำลังโหลดคะแนน...</p>`;

  if(!sb){
    listEl.innerHTML = `<p class="empty-note">ไม่สามารถโหลด Leaderboard ได้ในขณะนี้</p>`;
    return;
  }

  sb.from("leaderboard").select("*").order("score", { ascending: false }).limit(50)
    .then(({ data, error }) => {
      // The player may have navigated away from screen-leaderboard before
      // this resolved — don't overwrite whatever's on screen now.
      if(document.getElementById("screen-leaderboard") && !document.getElementById("screen-leaderboard").classList.contains("active")) return;
      if(error){
        console.warn("renderLeaderboardScreen failed:", error);
        listEl.innerHTML = `<p class="empty-note">โหลด Leaderboard ไม่สำเร็จ ลองใหม่อีกครั้ง</p>`;
        return;
      }

      const board = data || [];
      if(board.length === 0){
        listEl.innerHTML = `<p class="empty-note">ยังไม่มีคะแนนบันทึกไว้ — เล่นให้จบแล้วบันทึกคะแนนดูสิ!</p>`;
        return;
      }

      const myId = currentUser && currentUser.id;
      const top10 = board.slice(0, 10);
      let html = top10.map((e, i) => `
        <div class="leaderboard-row${myId && e.user_id === myId ? " me" : ""}">
          <span class="lb-rank">#${i + 1}</span>
          <span class="lb-avatar">${e.avatar}</span>
          <span class="lb-name">${escapeHtml(e.nickname)}</span>
          <span class="lb-score">${e.score} 💰</span>
        </div>`).join("");

      if(myId){
        const myRank = board.findIndex(e => e.user_id === myId) + 1;
        if(myRank > 10){
          const mine = board[myRank - 1];
          html += `
          <div class="leaderboard-row me lb-own-rank">
            <span class="lb-rank">#${myRank}</span>
            <span class="lb-avatar">${mine.avatar}</span>
            <span class="lb-name">${escapeHtml(mine.nickname)} (คุณ)</span>
            <span class="lb-score">${mine.score} 💰</span>
          </div>`;
        }
      }
      listEl.innerHTML = html;
    });
}

// ================= HELPERS =================
function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function buildTableHtml(table){
  const head = table.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
  const rows = table.rows.map(r =>
    `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`
  ).join("");
  return `<div class="table-wrap"><table class="schedule-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

// ================= OPTIONAL LOGIN + PROGRESS SYNC (Supabase) =================
// Login is entirely optional — logged-out players play normally with no
// interruption. Logging in (username + password, like a typical mobile game —
// no email ever sent) lets progress sync to Supabase so the player can resume
// on another device/session. Internally each username is mapped to a fake
// email (username@scoutcamp.local) because Supabase Auth's email/password
// provider requires an email-shaped identifier; the player never sees this.
// IMPORTANT: this only works once "Confirm email" is turned OFF in the
// Supabase Dashboard under Authentication > Providers > Email — otherwise
// signUp() will succeed but return no session (no email is sent to confirm).
const SUPABASE_URL = "https://yodjtxintftakmulupfj.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvZGp0eGludGZ0YWttdWx1cGZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwNjU1MDYsImV4cCI6MjExMDY0MTUwNn0.3E5Lp7jzhhclHUPC6tNv4P_R-xhlGsodU9B0qyB2Izo";

let sb = null;          // Supabase client (null until the library + keys are ready)
let currentUser = null; // logged-in Supabase user, or null when logged out

function initSupabaseAuth(){
  if(typeof supabase === "undefined"){
    console.warn("Supabase library did not load — login/save will be unavailable.");
    return;
  }
  sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  sb.auth.getSession().then(({ data }) => {
    if(data && data.session) onLoggedIn(data.session.user);
  });
  sb.auth.onAuthStateChange((_event, session) => {
    if(session && session.user) onLoggedIn(session.user);
    else onLoggedOut();
  });
}

// Tracks whether this is the very first time we've resolved an auth state in
// this page load — so a returning, already-logged-in player is sent straight
// to the title screen, but logging back in later (after an explicit logout)
// also lands there, without re-triggering on every unrelated auth event.
let hasEnteredGameAfterLogin = false;

function onLoggedIn(user){
  currentUser = user;
  const loggedInBox = document.getElementById("auth-bar-logged-in");
  if(loggedInBox) loggedInBox.style.display = "flex";
  const nameEl = document.getElementById("auth-user-email");
  if(nameEl){
    // Prefer the username we stored at sign-up; fall back to stripping the
    // "@scoutcamp.local" fake-email suffix for older accounts.
    const uname = (user.user_metadata && user.user_metadata.username) || (user.email || "").split("@")[0];
    nameEl.textContent = uname;
  }
  // Login is mandatory and is the first screen — once it succeeds (fresh
  // login, signup, or a restored session on page load), move the player
  // past it into the game. loadProgressFromSupabase() may still redirect
  // further (into a resumed episode) once its async lookup resolves.
  // Supabase re-fires this callback (TOKEN_REFRESHED, and a re-checked
  // session on tab/window focus) long after the real login — not just on an
  // actual sign-in. Only the first resolution of this page load should pull
  // saved progress and show the "welcome back" dialog; every later firing
  // must be a no-op, or it would yank a mid-session player back to their
  // last checkpoint and pop the dialog over whatever they were doing.
  if(!hasEnteredGameAfterLogin){
    hasEnteredGameAfterLogin = true;
    goTo("screen-title");
    loadProgressFromSupabase();
    loadVocabVault();
    loadCharacterForCurrentUser();
  }
}

function onLoggedOut(){
  currentUser = null;
  vocabVault = [];
  refreshVocabVaultFloatBadge();
  clearCharacterState();
  const loggedInBox = document.getElementById("auth-bar-logged-in");
  if(loggedInBox) loggedInBox.style.display = "none";
  // No guest play — logging out (or never having logged in) always means
  // the mandatory login screen.
  hasEnteredGameAfterLogin = false;
  const statusEl = document.getElementById("auth-login-status");
  if(statusEl) statusEl.textContent = "";
  goTo("screen-login");
}

// Turns a player-chosen username into the fake email Supabase Auth needs
// internally. Keeps only safe characters so the result is always a valid
// email local-part.
function usernameToFakeEmail(rawUsername){
  const clean = rawUsername.trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
  return `${clean}@scoutcamp.local`;
}

// Single button for both login and signup, like a typical mobile game:
// try to log in first; if there's no account with that username yet (or the
// password is simply wrong), attempt to create one. No email is ever sent.
function loginOrSignUp(){
  if(!sb) return;
  const userInput = document.getElementById("auth-username-input");
  const passInput = document.getElementById("auth-password-input");
  const statusEl = document.getElementById("auth-login-status");
  const rawUsername = userInput ? userInput.value.trim() : "";
  const password = passInput ? passInput.value : "";

  if(rawUsername.length < 3){
    if(statusEl) statusEl.textContent = "ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร (a-z, 0-9, _)";
    return;
  }
  if(password.length < 6){
    if(statusEl) statusEl.textContent = "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร";
    return;
  }

  const email = usernameToFakeEmail(rawUsername);
  if(statusEl) statusEl.textContent = "กำลังเข้าสู่ระบบ...";

  sb.auth.signInWithPassword({ email, password }).then(({ error: signInError }) => {
    if(!signInError) return; // onAuthStateChange fires onLoggedIn automatically

    // No matching account (or wrong password) — try creating a new one.
    if(statusEl) statusEl.textContent = "กำลังสร้างบัญชีใหม่...";
    sb.auth.signUp({ email, password, options: { data: { username: rawUsername } } })
      .then(({ data, error: signUpError }) => {
        if(!statusEl) return;
        if(signUpError){
          statusEl.textContent = signUpError.message && signUpError.message.toLowerCase().includes("already registered")
            ? "ชื่อผู้ใช้นี้มีคนใช้แล้ว หรือรหัสผ่านไม่ถูกต้อง"
            : `สมัครไม่สำเร็จ: ${signUpError.message || "ลองใหม่อีกครั้ง"}`;
          return;
        }
        if(!data || !data.session){
          // signUp succeeded but returned no session — almost always means
          // "Confirm email" is still ON in the Supabase Dashboard.
          statusEl.textContent = "สมัครสำเร็จ แต่เข้าสู่ระบบอัตโนมัติไม่ได้ — ต้องปิด \"Confirm email\" ใน Supabase Dashboard ก่อน";
          return;
        }
        statusEl.textContent = "สมัครสมาชิกสำเร็จ!";
      });
  });
}

// Friendly flavor lines for the session-summary screen's exit message — one
// is picked at random each time so a player who signs out often doesn't see
// the exact same line every time.
const EXIT_FRIENDLY_MESSAGES = [
  "ทุกบรรทัดที่คุณอ่าน คือแสงไฟฉายที่ส่องให้ความลับคืนนี้ชัดเจนขึ้น พักสายตาสักนิด แล้วค่อยกลับมาไขปริศนาต่อด้วยกันนะ",
  "กองไฟยังไม่มอดนะ เบาะแสที่เก็บไว้ยังอยู่ครบ รอคุณกลับมาสืบต่อเมื่อพร้อมเลย",
  "สมุดบันทึกภารกิจของคุณปลอดภัยดี ปิดเล่มไว้ก่อนได้ แล้วค่อยเปิดอ่านต่อเมื่อพร้อมสวมบทนักสืบอีกครั้ง"
];

// Remembers which screen the player was on right before they opened the
// session-summary checkpoint, so "กลับเข้าสู่ระบบเดิมอีกครั้ง" can put them
// back exactly there — without re-running that screen's mount logic (which,
// for screen-rollcall especially, would otherwise restart the mission and
// wipe their in-progress score).
let preLogoutScreenId = null;

// Called by the "ออกจากระบบ" button — instead of signing out immediately,
// show a friendly recap of where the player is and what's next, so leaving
// feels like a deliberate pause in the story rather than an abrupt cutoff.
function openSessionSummaryBeforeLogout(){
  const active = document.querySelector(".screen.active");
  preLogoutScreenId = active ? active.id : "screen-title";
  renderSessionSummaryScreen();
  goTo("screen-session-summary");
}

function renderSessionSummaryScreen(){
  const uname = (currentUser && ((currentUser.user_metadata && currentUser.user_metadata.username) || (currentUser.email || "").split("@")[0])) || "นักผจญภัย";
  const unameEl = document.getElementById("session-summary-username");
  if(unameEl) unameEl.textContent = uname;

  const episodeTitle = episodeContentFor(EPISODE_TITLES, currentTier, currentEpisode) || `Episode ${currentEpisode}`;
  const mission = currentMission;
  let stageText = episodeTitle;
  let nextText;

  if(mission && mission.stages && mission.stages[stageIndex]){
    const stage = mission.stages[stageIndex];
    stageText = `${episodeTitle} — ${stage.label}: ${stage.title}`;
    if(stageIndex < mission.stages.length - 1){
      nextText = `เอกสารถัดไป: "${mission.stages[stageIndex + 1].title}"`;
    } else {
      nextText = `อ่านเอกสารนี้ให้ครบ แล้วไปเผชิญหน้ากับด่านปราบบอสของ ${episodeTitle} ได้เลย!`;
    }
  } else {
    const nextEpTitle = episodeContentFor(EPISODE_TITLES, currentTier, currentEpisode + 1);
    nextText = nextEpTitle ? `${nextEpTitle} — ตอนถัดไปของเรื่องรออยู่` : "ภารกิจตอนถัดไปกำลังจะมาเร็ว ๆ นี้";
  }

  const stageEl = document.getElementById("session-summary-stage");
  if(stageEl) stageEl.textContent = stageText;
  const nextEl = document.getElementById("session-summary-next");
  if(nextEl) nextEl.textContent = nextText;

  const scoreEl = document.getElementById("session-summary-score");
  if(scoreEl) scoreEl.textContent = Math.round(missionScore || 0);
  const goldEl = document.getElementById("session-summary-gold");
  if(goldEl) goldEl.textContent = totalGoldCoins > 0 ? `(เหรียญทองสะสม ${Math.round(totalGoldCoins)})` : "";

  const pct = Math.max(0, Math.min(100, Math.round(missionScore || 0)));
  const fillEl = document.getElementById("session-summary-progress-fill");
  if(fillEl) fillEl.style.width = pct + "%";
  const pctEl = document.getElementById("session-summary-progress-pct");
  if(pctEl) pctEl.textContent = pct + "%";

  const msgEl = document.getElementById("session-summary-message");
  if(msgEl) msgEl.textContent = EXIT_FRIENDLY_MESSAGES[Math.floor(Math.random() * EXIT_FRIENDLY_MESSAGES.length)];
}

// "กลับเข้าสู่ระบบเดิมอีกครั้ง" — the player changed their mind. Restore the
// screen they were on WITHOUT going through goTo()'s per-screen mount logic:
// goTo("screen-rollcall") would call startMission() again and reset their
// in-progress stage/score, since nothing marks this as a resume. Nothing
// about their progress changed while the summary was open, so just swap
// visibility back, mirroring goTo()'s generic bookkeeping only.
function cancelLogout(){
  closeImageLightbox();
  const target = preLogoutScreenId || "screen-title";
  preLogoutScreenId = null;
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const targetEl = document.getElementById(target);
  if(targetEl) targetEl.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
  const backBtn = document.getElementById("global-back-btn");
  if(backBtn) backBtn.style.display = BACK_ENABLED_SCREENS.includes(target) ? "inline-flex" : "none";
  const petShopBtn = document.getElementById("pet-shop-float-btn");
  if(petShopBtn) petShopBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(target) ? "inline-flex" : "none";
  const vocabVaultBtn = document.getElementById("vocab-vault-float-btn");
  if(vocabVaultBtn) vocabVaultBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(target) ? "inline-flex" : "none";
  const characterBtn = document.getElementById("character-float-btn");
  if(characterBtn) characterBtn.style.display = PET_SHOP_BUTTON_SCREENS.includes(target) ? "inline-flex" : "none";
  if(MUSIC_SCREENS.includes(target)) startBgMusic(); else stopBgMusic();
  researchTrackScreenEnter(target);
}

// "กลับไปหน้าเข้าสู่ระบบ / สลับผู้เล่น" — confirmed: actually sign out now.
// onAuthStateChange fires onLoggedOut(), which sends the player to screen-login.
function confirmLogoutNow(){
  if(!sb) return;
  preLogoutScreenId = null;
  sb.auth.signOut();
}

// Called at natural checkpoints (finishing a mission, an episode, or a tier)
// — not on every click, so it stays light.
//
// Saves are chained strictly in call order (see saveProgressQueue below):
// without that, two saves fired close together — e.g. a mission sub-stage
// autosave going out right as the player buys a pet in the shop — can reach
// Supabase out of order over the network, and whichever one's write lands
// LAST wins even if it was requested first. That silently reverted moon
// shards and pets the player had just bought back to an older snapshot.
// Now every save waits for the previous one's request to finish before its
// own goes out, so the last save requested is always the last to land.
let saveProgressQueue = Promise.resolve();
function saveProgressToSupabase(){
  if(!sb || !currentUser) return;
  const payload = {
    user_id: currentUser.id,
    tier: currentTier,
    episode: currentEpisode,
    stage_index: stageIndex,
    mission_score: Math.round(missionScore || 0),
    gold_coins_total: Math.round(totalGoldCoins || 0),
    moon_shards: Math.round(moonShards || 0),
    pets_owned: petsOwned,
    equipped_pet: equippedPet,
    updated_at: new Date().toISOString()
  };
  saveProgressQueue = saveProgressQueue
    .catch(() => {}) // one failed save must not block every save queued after it
    .then(() => sb.from("game_progress").upsert(payload))
    .then(({ error }) => { if(error) console.warn("saveProgressToSupabase failed:", error); });
  return saveProgressQueue;
}

// Called right after login — offers to resume from the last saved tier/episode.
function loadProgressFromSupabase(){
  if(!sb || !currentUser) return;
  sb.from("game_progress").select("*").eq("user_id", currentUser.id).maybeSingle()
    .then(({ data, error }) => {
      if(error || !data) return;

      // Moon Shards + pet collection are account-level and persistent —
      // restore them regardless of whether the player resumes or restarts
      // the mission progress below.
      moonShards = data.moon_shards || 0;
      try {
        petsOwned = typeof data.pets_owned === "string" ? JSON.parse(data.pets_owned) : (data.pets_owned || {});
      } catch(e) { petsOwned = {}; }
      equippedPet = data.equipped_pet || null;

      let resumeTier = data.tier || "A1";
      let resumeEpisode = data.episode || 1;
      // The save at the end of an episode's last stage still records that
      // same episode number (the player hasn't clicked "Continue to EP.2"
      // yet) — so a saved stage_index sitting on the final stage means
      // the episode was actually finished. Resume into the next episode
      // instead of replaying the one that's already done.
      const finishedMission = missionForEpisode(resumeEpisode, resumeTier);
      const lastStageIdx = finishedMission ? finishedMission.stages.length - 1 : null;
      const episodeWasFinished = lastStageIdx !== null && typeof data.stage_index === "number" && data.stage_index >= lastStageIdx;
      let resumeTargetScreen = "screen-rollcall";
      let resumePending = null;
      const nextIntroScreen = episodeContentFor(EPISODE_INTRO_SCREEN, resumeTier, resumeEpisode + 1);

      if(episodeWasFinished && nextIntroScreen && missionForEpisode(resumeEpisode + 1, resumeTier)){
        // Finished that episode already — move on to the next episode's
        // intro/narrative screen first, same as the normal "ไปต่อ EP.N"
        // button flow — NOT straight into the next episode's mission stages.
        resumeEpisode = resumeEpisode + 1;
        resumeTargetScreen = nextIntroScreen;
      } else if(episodeWasFinished){
        // Finished the tier's LAST built episode — there's no next episode
        // to send them to, so land back on the ending screen (which offers
        // the boss battle / level-up) instead of falling into the
        // mid-episode branch below, which would otherwise re-open the
        // already-finished final stage as if it were still in progress.
        // episodeScores only remembers the current page-load's run, so
        // seed it with the already-correct saved average (gold_coins_total)
        // instead of recomputing from a blank slate — renderEndingScreen()
        // will just reproduce that same number.
        resumeTargetScreen = "screen-ending";
        missionScore = data.gold_coins_total || data.mission_score || 0;
        episodeScores = { [resumeEpisode]: missionScore };
      } else if(typeof data.stage_index === "number" && data.stage_index > 0){
        // Mid-episode save (player quit partway through) — pick up at the
        // exact sub-stage and score they were on, instead of restarting
        // the whole episode. startMission() reads and clears this.
        resumePending = { stageIndex: data.stage_index, missionScore: data.mission_score || 0 };
      }

      // Describe where the player actually left off (the episode that was
      // saved, not the resume target) for the "welcome back" dialog's status
      // line — same "Episode — label: title" shape used on the session-summary
      // checkpoint, so the two screens read consistently.
      const savedEpisodeTitle = episodeContentFor(EPISODE_TITLES, resumeTier, data.episode || 1) || `Episode ${data.episode || 1}`;
      let statusText = savedEpisodeTitle;
      if(episodeWasFinished){
        statusText = `${savedEpisodeTitle} (ไขจบแล้ว)`;
      } else if(finishedMission && finishedMission.stages && typeof data.stage_index === "number" && finishedMission.stages[data.stage_index]){
        const st = finishedMission.stages[data.stage_index];
        statusText = `${savedEpisodeTitle} — ${st.label}: ${st.title}`;
      }

      // How many episodes of THIS tier the player has actually reached —
      // the episode picker only ever offers these, never ones not yet
      // played. data.episode (pre-increment) is the right ceiling in both
      // cases: mid-episode, they've reached that episode; finished, they've
      // reached it too (replaying it is fine, just not EP.N+1 which they
      // haven't started).
      const reachedEpisodeCeiling = data.episode || 1;

      showResumeDialog(statusText, () => {
        currentTier = resumeTier;
        currentEpisode = resumeEpisode;
        pendingResume = resumePending;
        goTo(resumeTargetScreen);
      }, () => {
        currentTier = resumeTier;
        openEpisodeSelect(reachedEpisodeCeiling);
      });
    });
}

// Friendly "welcome back" checkpoint shown right after login when a saved
// session is found — replaces the old plain window.confirm() popup, which
// couldn't be styled and read as a generic browser alert rather than part of
// the game. onResume runs if the player chooses to continue; onRestart runs
// if they choose "เริ่มภารกิจใหม่" — which opens the episode picker (see
// openEpisodeSelect) rather than forcing them all the way back to EP.1.
function showResumeDialog(statusText, onResume, onRestart){
  const uname = (currentUser && ((currentUser.user_metadata && currentUser.user_metadata.username) || (currentUser.email || "").split("@")[0])) || "นักผจญภัย";
  const overlay = document.getElementById("resume-dialog-overlay");
  const textEl = document.getElementById("resume-dialog-text");
  const resumeBtn = document.getElementById("resume-dialog-resume-btn");
  const restartBtn = document.getElementById("resume-dialog-restart-btn");
  if(!overlay || !textEl || !resumeBtn || !restartBtn) return;

  textEl.innerHTML =
    `ยินดีต้อนรับกลับมา <b>${escapeHtml(uname)}</b> 🌙<br>` +
    `คุณไขปริศนาไว้ถึง “${escapeHtml(statusText)}” แล้ว ไฟฉายของคุณยังพร้อมส่องทางต่อเสมอ<br><br>` +
    `อยากไปต่อจากจุดเดิมไหมคะ?`;

  overlay.classList.add("active");

  const cleanup = () => {
    overlay.classList.remove("active");
    resumeBtn.onclick = null;
    restartBtn.onclick = null;
  };
  resumeBtn.onclick = () => { cleanup(); onResume(); };
  restartBtn.onclick = () => { cleanup(); if(onRestart) onRestart(); };
}

// ---------------- Episode picker (replayable episodes only) ----------------
// Reached via the "welcome back" dialog's "เริ่มภารกิจใหม่" button. Only
// offers episodes 1..episodeSelectCeiling of the CURRENT tier — episodes the
// player has actually reached — never ones they haven't started yet.
let episodeSelectCeiling = 1;

function openEpisodeSelect(ceiling){
  episodeSelectCeiling = Math.max(1, ceiling || 1);
  goTo("screen-episode-select");
}

function renderEpisodeSelectScreen(){
  const grid = document.getElementById("episode-select-grid");
  if(!grid) return;
  const items = [];
  for(let ep = 1; ep <= episodeSelectCeiling; ep++){
    const title = episodeContentFor(EPISODE_TITLES, currentTier, ep) || `Episode ${ep}`;
    items.push(`
      <button class="tier-card" onclick="startReplayEpisode(${ep})">
        <span class="tier-level">EP.${String(ep).padStart(2, "0")}</span>
        <span class="tier-name">${escapeHtml(title)}</span>
      </button>
    `);
  }
  grid.innerHTML = items.join("");
}

// Starts a fresh run of one specific already-reached episode, keeping the
// player's tier, pets, and moon shards — only this run's score/stage state
// resets, same fields restartGame() clears for a full EP.1 restart.
function startReplayEpisode(epNum){
  stageIndex = 0; questionIndex = 0;
  missionScore = 0; totalGoldCoins = 0;
  hintUsedMap = {}; readingSupportUsed = {}; checkpointPassed = {};
  scoreSaved = false; lastSavedEntry = null; currentRunId = null;
  // Only clear this one episode's recorded score — the others (from the
  // player's earlier full run) must survive so the tier-average used for
  // the boss-battle/level-up threshold is still correct once they finish
  // this replay and land back on the ending screen.
  delete episodeScores[epNum];
  currentEpisode = epNum;
  if(epNum === 1) goTo("screen-campfire");
  else goTo(episodeContentFor(EPISODE_INTRO_SCREEN, currentTier, epNum) || "screen-campfire");
}

// ---------------- Click-to-enlarge image lightbox ----------------
// Mission/document images (Character Board, Description Cards, newspaper
// clippings, etc.) are rendered into innerHTML dynamically, so a single
// delegated listener on the document catches every one of them, present or
// future, rather than wiring an onclick per render function. Mobile can
// already pinch-zoom these images natively; this just adds a tap/click
// option everywhere (most useful on desktop, where pinch-zoom isn't available).
document.addEventListener("click", (e) => {
  const img = e.target.closest("img.doc-image, img.passage-image");
  if(img) openImageLightbox(img.src);
});

function openImageLightbox(src){
  if(!src) return;
  const overlay = document.getElementById("image-lightbox");
  const img = document.getElementById("image-lightbox-img");
  if(!overlay || !img) return;
  img.src = src;
  overlay.classList.add("active");
}

function closeImageLightbox(e){
  if(e) e.stopPropagation();
  const overlay = document.getElementById("image-lightbox");
  if(overlay) overlay.classList.remove("active");
}

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeImageLightbox();
});

document.addEventListener("DOMContentLoaded", initSupabaseAuth);
document.addEventListener("DOMContentLoaded", initVocabSelectionCapture);
