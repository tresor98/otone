/*
  Otone — 2027 university offers.
  All amounts in CNY. Each offer has a public code (OT-xx).
*/
window.OTONE_OFFERS = [
  {
    code: "OT-01",
    city: "Jinzhou", province: "Liaoning",
    kind: "Medicine & health",
    tags: ["Internationally recognised degree", "English-taught", "Scholarships"],
    fields: ["medicine"],
    levels: ["Foundation", "Bachelor", "Master"],
    intakes: "March & September",
    csca: true,
    from: 10000,
    programs: [
      { level: "Foundation", note: "English-taught · March & September · one semester or one year. Prepares you for bachelor entry and the CSCA exam.", items: [] },
      { level: "Bachelor", note: "4 years · English-taught · September", items: ["Clinical Medicine (6 years)", "Dentistry (5 years)", "General Pharmacy", "Nursing", "Food Nutrition and Health"] },
      { level: "Master", note: "3 years · English-taught · September", items: ["Internal Medicine", "Pediatrics", "General Medicine", "Oncology", "Obstetrics and Gynecology", "Surgery", "Geriatrics", "Physiology", "Nursing", "Anesthesiology", "Stomatology", "Pathology Biology", "Orthopaedics", "Dermatology and Venereology", "…and more"] }
    ],
    tuition: [
      ["Foundation", "10,000 / year"],
      ["Bachelor — Medicine & Dentistry", "38,000 / year"],
      ["Bachelor — other programs", "22,000 / year"],
      ["Master", "32,000 / year"]
    ],
    housing: ["Single room: 6,500 / year", "Double room: 3,500 / year (3,000 with shared bathroom)", "Triple room: 1,000 / semester (shared bathroom)"],
    otherFees: [],
    scholarships: [
      "Foundation: CNY 5,000 if you complete the foundation course, pass the CSCA and continue to a bachelor here.",
      "Bachelor: one-time award of CNY 6,000 for MBBS and BDS (paid within a month of registration). Pharmacy & Nursing: 50% off tuition every year.",
      "Master: 50% tuition waiver — pay in full, refunded within a month of registration."
    ],
    documents: ["Valid passport", "Highest diploma & transcripts", "Medical check-up certificate", "Non-criminal record", "Bank statement", "English proficiency proof", "CSCA exam scores (mandatory)", "Recommendation letters & study plan of 800+ words (master only)"],
    eligibility: ["Under 30 for bachelor, 40 or under for master", "Good English for English-taught programs"],
    deadline: "Ask us for the current deadline"
  },
  {
    code: "OT-02",
    city: "Beijing", province: "China's capital",
    kind: "Engineering & business",
    tags: ["Strong industry links", "Good graduate jobs", "Capital city"],
    fields: ["engineering", "business"],
    levels: ["Language", "Foundation", "Bachelor"],
    intakes: "September",
    csca: true,
    from: 18000,
    programs: [
      { level: "Language & preparatory", note: "One semester or one year", items: [] },
      { level: "Bachelor", note: "4 years · English-taught · September", items: ["Electrical Engineering and Automation", "Business Administration", "New Energy Science and Engineering", "Mechanical Engineering"] }
    ],
    tuition: [
      ["Chinese language", "10,000 / semester or 18,000 / year"],
      ["Preparatory program", "22,000 / year"],
      ["Bachelor", "22,000 / year"]
    ],
    housing: ["4-bed room: 25 / person / day, plus 500 deposit"],
    otherFees: [["Residence permit", "400 / year"], ["Insurance", "800 / year"]],
    scholarships: ["Bachelor: 100% or 50% tuition off"],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "CSCA scores (mandatory for bachelor)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)"],
    eligibility: ["18–40 for language, 18–22 for bachelor", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate from your current university"],
    deadline: "30 May 2027"
  },
  {
    code: "OT-03",
    city: "Shenyang", province: "Liaoning (provincial capital)",
    kind: "Architecture, engineering & business",
    tags: ["Modern campus", "Affordable", "No CSCA"],
    fields: ["engineering", "business", "it", "arts"],
    levels: ["Language", "Bachelor"],
    intakes: "March & September",
    csca: false,
    from: 11000,
    programs: [
      { level: "Language", note: "One semester or one year", items: [] },
      { level: "Bachelor", note: "4 years · English-taught · March & September", items: ["Architecture (5 years)", "Civil Engineering", "Business Administration", "Computer Science and Technology"] }
    ],
    tuition: [
      ["Architecture", "17,000 / year"],
      ["Civil Engineering", "15,000 / year"],
      ["Business Administration", "14,000 / year"],
      ["Computer Science and Technology", "16,000 / year"],
      ["Language", "11,000 / year"]
    ],
    housing: ["Twin room: 5,000 / year"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "Bank statement (CNY 30,000 or more)", "Medical check-up certificate (all items)", "University application form (we provide the template)"],
    eligibility: ["Age 18–30", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "Admits all year — your start date depends on arrival"
  },
  {
    code: "OT-04",
    city: "Xuzhou", province: "Jiangsu",
    kind: "Engineering, IT, business & law",
    tags: ["Long experience with foreign students", "Low cost, high value", "Scholarships"],
    fields: ["engineering", "business", "it", "education", "law"],
    levels: ["Language", "Foundation", "Bachelor", "Master"],
    intakes: "March & September",
    csca: true,
    from: 12500,
    programs: [
      { level: "Non-degree", note: "March & September", items: ["One-year Chinese language course", "Preparatory course (by major)"] },
      { level: "Bachelor", note: "4 years · English-taught · September", items: ["International Economy and Trade", "International Education in Chinese", "Electrical Engineering", "Computer Science & Technology", "Software Engineering", "Mechanical Design, Manufacturing & Automation"] },
      { level: "Master", note: "3 years · English-taught · September", items: ["International Trade", "Biology", "Mechanical Engineering", "Business Administration", "Comparative Law", "Area Studies"] }
    ],
    tuition: [
      ["Bachelor", "14,000 / year"],
      ["Master", "16,000 / year"],
      ["Language", "6,200 / semester or 12,500 / year"]
    ],
    housing: ["Single room: 6,000 / year", "Twin room: 3,000 / year", "Quad room: 1,500 / year"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [
      "Provincial government scholarship: CNY 20,000 for undergraduates, CNY 30,000 for master students",
      "University scholarship: 100% or 50% tuition off",
      "No scholarship for language students"
    ],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "CSCA (required for undergraduates)", "Bank statement (CNY 30,000 or more)", "Medical check-up certificate (all items)", "Study plan (800+ words)", "Two recommendation letters from a professor or associate professor"],
    eligibility: ["Age 18–35", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "24 June (September intake) · 3 January (March intake)"
  },
  {
    code: "OT-05",
    city: "Daqing", province: "Heilongjiang",
    kind: "Engineering, IT & business",
    tags: ["Friendly, quiet city", "Affordable", "No CSCA"],
    fields: ["engineering", "business", "it"],
    levels: ["Language", "Foundation", "Bachelor"],
    intakes: "March & September",
    csca: false,
    from: 9000,
    programs: [
      { level: "Non-degree", note: "", items: ["University preparatory program", "Chinese language — one year or one semester"] },
      { level: "Bachelor", note: "4 years · English-taught · September", items: ["Computer Science and Technology", "Petroleum Engineering", "Mechanical Design, Manufacturing and Automation", "Business Administration", "Oil and Gas Storage and Transportation Engineering"] }
    ],
    tuition: [
      ["Bachelor", "10,000 / year"],
      ["Master", "13,000 / year"],
      ["Language / preparatory", "4,500 / semester or 9,000 / year"]
    ],
    housing: ["Single room: 6,000 / year", "Twin room: 3,000 / year"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [
      "University scholarship: CNY 4,500 per person per year. Tuition is paid after admission and the scholarship is refunded the next semester.",
      "No scholarship for Chinese language students"
    ],
    documents: ["Valid passport (all pages)", "Highest diploma & transcripts", "English proficiency proof", "Bank statement", "Medical check-up certificate (all items)", "Non-criminal record"],
    eligibility: ["Over 18", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "15 July (September intake) · end of February (March intake)",
    interview: true
  },
  {
    code: "OT-06",
    city: "Ganzhou", province: "Jiangxi",
    kind: "Medicine (MBBS)",
    tags: ["Well ranked in China", "Very international", "No CSCA"],
    fields: ["medicine"],
    levels: ["Foundation", "Bachelor"],
    intakes: "September",
    csca: false,
    from: 12000,
    programs: [
      { level: "Non-degree", note: "", items: ["One-year preparatory course"] },
      { level: "Bachelor", note: "6 years · English-taught · September", items: ["Clinical Medicine (MBBS)"] }
    ],
    tuition: [
      ["Clinical Medicine", "26,000 / year"],
      ["Clinical Medicine — first year (Chinese language year)", "20,000"],
      ["Preparatory", "6,000 / semester"]
    ],
    housing: ["Medicine: double room 4,000 / year", "Preparatory: double room 2,000 / semester", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [],
    documents: ["Valid passport with 2 blank visa pages", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "University application form (template provided)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)"],
    eligibility: ["Age 18–30 for bachelor", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "30 December (medicine) · 15 March (preparatory)"
  },
  {
    code: "OT-07",
    city: "Nanjing", province: "Jiangsu (provincial capital)",
    kind: "Master's in engineering, IT & more",
    tags: ["Large, developed city", "International campus", "Generous scholarships"],
    fields: ["engineering", "it", "business", "arts"],
    levels: ["Master"],
    intakes: "March & September",
    csca: false,
    from: 24000,
    programs: [
      { level: "Master", note: "3 years · English-taught · March & September", items: ["Mechanical Engineering", "Materials & Chemical Engineering", "Electrical Engineering", "Electronic Information", "Computer Technology", "Civil and Hydraulic Engineering", "Power Engineering", "Control Engineering", "Transportation Engineering", "Resources and Environment", "Accounting", "Library and Information Science", "Social Work", "Design"] }
    ],
    tuition: [["Master", "24,000 / year"]],
    housing: ["Four-person room: 2,000 / year", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"], ["Enrolment deposit", "5,000 — counted toward tuition, non-refundable, needed before the JW202 is issued"]],
    scholarships: [
      "First-year scholarship — Type A: all fees free + CNY 10,000 living allowance; Type B: all fees free + CNY 5,000; Type C: all fees free + CNY 3,000",
      "President's scholarship from the second year, depending on results"
    ],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "Study plan (800+ words)", "Two recommendation letters from a professor or associate professor", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "First-year scholarship form (template provided)"],
    eligibility: ["Age 18–35", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "31 December 2026 (March 2027 intake)"
  },
  {
    code: "OT-08",
    city: "Weifang", province: "Shandong",
    kind: "Engineering, trade & pharmacy",
    tags: ["Pleasant, affordable city", "Low tuition", "No CSCA"],
    fields: ["engineering", "business", "medicine"],
    levels: ["Language", "Bachelor"],
    intakes: "March & September",
    csca: false,
    from: 10000,
    programs: [
      { level: "Non-degree", note: "", items: ["Chinese language — one year or one semester"] },
      { level: "Bachelor", note: "4 years · English-taught · March & September", items: ["International Economics & Trade", "Mechanical Manufacture & Automation", "Civil Engineering", "Pharmaceutical Engineering"] }
    ],
    tuition: [
      ["Bachelor", "14,000 / year — about 8,000 to 11,000 after the scholarship waiver"],
      ["Language", "10,000 / year"]
    ],
    housing: ["Triple room (boys): 3,000 / year", "Double room (girls): 5,000 / year", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: ["Tuition waiver brings bachelor tuition to roughly 8,000–11,000. You pay tuition after pre-admission and the waiver is refunded in the second semester, based on your performance."],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "University application form (template provided)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)", "CV", "Two recommendation letters and a study plan"],
    eligibility: ["18–30 for bachelor, under 40 for language", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "Admits all year — classes start based on arrival",
    interview: true
  },
  {
    code: "OT-09",
    city: "Shenyang", province: "Liaoning (provincial capital)",
    kind: "Medicine & dentistry",
    tags: ["Accredited medical program", "Internship options", "No CSCA"],
    fields: ["medicine"],
    levels: ["Bachelor"],
    intakes: "March & September",
    csca: false,
    from: 15000,
    programs: [
      { level: "Bachelor", note: "English-taught · March & September", items: ["Clinical Medicine (6 years)", "Stomatology / Dentistry (5 years)"] }
    ],
    tuition: [
      ["Clinical Medicine", "25,000 / year"],
      ["Dentistry (BDS)", "20,000 / year"],
      ["Medicine — first year (Chinese language year)", "15,000"]
    ],
    housing: ["Double room: 5,000 / year", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [],
    documents: ["Valid passport with 2 blank visa pages", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)"],
    eligibility: ["Age 18–30", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "30 December 2026"
  },
  {
    code: "OT-10",
    city: "Fushun", province: "Liaoning",
    kind: "Business, AI & engineering",
    tags: ["Long-running English programs", "Very international", "Fast admission"],
    fields: ["business", "it", "engineering"],
    levels: ["Language", "Bachelor", "Master"],
    intakes: "March & September",
    csca: true,
    from: 7000,
    programs: [
      { level: "Non-degree", note: "", items: ["Chinese language — one year or one semester"] },
      { level: "Bachelor", note: "4 years · English-taught · March & September", items: ["Business Administration", "Artificial Intelligence"] },
      { level: "Master", note: "English-taught · March & September", items: ["MBA (2 years)", "Oil & Gas Well Engineering (3 years)"] }
    ],
    tuition: [
      ["Bachelor", "16,000 / year — 8,000 after scholarship"],
      ["Master", "19,000–22,000 / year — 9,500–11,000 after scholarship"],
      ["Language", "12,000 / year — 7,000 after scholarship"]
    ],
    housing: ["Double room: about 4,200–4,500 / year"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [
      "Degree students: 50% tuition off in the first year; later years are reviewed",
      "Language students: CNY 5,000 off one year of tuition",
      "All fees (tuition and room) are paid before the JW202 is released; the scholarship is deducted once you register"
    ],
    documents: ["Valid passport + copies of the first ten pages", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "CSCA (required for bachelor)", "Two recommendation letters (master only)", "Study plan of 800+ words (master only)"],
    eligibility: ["18–28 for bachelor, under 30 for master", "Maths average of 70 or more for bachelor", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "15 February (March intake) · 30 July (September intake)"
  },
  {
    code: "OT-11",
    city: "Dalian", province: "Liaoning (coastal city)",
    kind: "Diplomas in nursing, IT & trade",
    tags: ["High acceptance", "Coastal city", "International campus"],
    fields: ["medicine", "it", "business"],
    levels: ["Language", "Diploma"],
    intakes: "March & September",
    csca: false,
    from: 6000,
    programs: [
      { level: "Non-degree", note: "March & September", items: ["Chinese language — 6 months or one year"] },
      { level: "Diploma", note: "3 years · English & Chinese taught · September", items: ["Nursing", "Computer Network Technology", "Customs Services", "International Trade"] }
    ],
    tuition: [
      ["Language", "5,000 / semester"],
      ["Diploma", "6,000 / year"]
    ],
    housing: ["Quad room: 2,500 / year", "Double room: 5,000 / year", "Every room has air conditioning and a private bathroom; canteen on campus, self-catering allowed", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [],
    documents: ["Valid passport", "Highest diploma & transcripts", "High school diploma & transcripts", "English proficiency proof", "Non-criminal record", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)"],
    eligibility: ["18–25 for diploma, 18–40 for language", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "Language closes as soon as seats are full"
  },
  {
    code: "OT-12",
    city: "Zibo", province: "Shandong",
    kind: "Engineering, IT & trade",
    tags: ["Affordable living", "Strong engineering", "Special Otone price"],
    fields: ["engineering", "business", "it"],
    levels: ["Language", "Bachelor", "Master"],
    intakes: "March & September",
    csca: true,
    from: 6600,
    otonePrice: true,
    programs: [
      { level: "Language", note: "March & September · one semester or one year", items: [] },
      { level: "Bachelor", note: "4 years · English-taught · March & September", items: ["Mechanical Design, Manufacturing & Automation", "International Economy and Trade (International Logistics)", "Civil Engineering", "Resource Exploration Engineering", "Computer Science & Technology", "Electrical Engineering & Automation", "Energy and Power Engineering"] },
      { level: "Master", note: "3 years · English-taught · March & September", items: ["Transportation Engineering", "Civil Engineering (professional degree)", "Materials Science and Engineering"] }
    ],
    tuition: [
      ["Bachelor — tuition + quad room", "8,800 / year"],
      ["Master", "22,000 / year"],
      ["Language — tuition + quad room", "6,600 / year (or 4,000 / semester)"]
    ],
    housing: ["Quad room included in bachelor & language price", "Upgrade to twin room: +5,200 / year", "Upgrade to single room: +10,400 / year"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: ["Prices shown are the special rate for Otone students", "Provincial government scholarship: full, partial or special, depending on your profile"],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "CV (from middle school to now)", "CSCA (required for undergraduates)", "Bank statement (USD 3,000 or more)", "Medical check-up certificate (all items, including blood test)", "Work certificate (if you have worked full time)", "Two recommendation letters and a study plan of 800+ words (graduates only)"],
    eligibility: ["18–25 for bachelor, 35 or under for master, 18–35 for language", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "Ask us for the current deadline"
  },
  {
    code: "OT-13",
    city: "Guangzhou", province: "Guangdong (provincial capital)",
    kind: "Chinese language",
    tags: ["High acceptance, fast admission", "Big international city", "Language only"],
    fields: ["language"],
    levels: ["Language"],
    intakes: "March & September",
    csca: false,
    from: 14000,
    programs: [
      { level: "Language", note: "March & September", items: ["Chinese language — 6 months or one year"] }
    ],
    tuition: [["Language", "7,500 / semester or 14,000 / year"]],
    housing: ["No campus housing — students rent nearby on their own"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [],
    documents: ["Valid passport", "Highest diploma & transcripts", "High school diploma & transcripts", "English proficiency proof", "Non-criminal record", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)"],
    eligibility: ["Age 18–45", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "Closes as soon as seats are full",
    interview: true
  },
  {
    code: "OT-14",
    city: "Hangzhou", province: "Zhejiang (provincial capital)",
    kind: "Business, IT, engineering & agriculture",
    tags: ["Well ranked in China", "Very international", "No CSCA"],
    fields: ["business", "it", "engineering", "agriculture", "arts", "medicine"],
    levels: ["Language", "Foundation", "Bachelor"],
    intakes: "March & September",
    csca: false,
    from: 14000,
    programs: [
      { level: "Non-degree", note: "March & September", items: ["One-year preparatory course (self-funded only)", "Chinese language — one year or one semester"] },
      { level: "Bachelor", note: "4 years · English-taught · September", items: ["International Economy and Trade", "Computer Science and Technology", "Civil Engineering", "Digital Economy", "Veterinary Medicine", "Accounting", "Tea Science", "Mechanical Design, Manufacturing and Automation", "Electronic and Information Engineering", "Urban and Rural Planning", "Wood Science and Engineering", "Forestry", "Furniture Design and Engineering", "Horticulture"] }
    ],
    tuition: [
      ["Bachelor", "20,000 / year"],
      ["Master", "22,000 / year"],
      ["Language", "14,000 / year"]
    ],
    housing: ["About 700–1,500 / month", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [
      "Provincial government scholarship: CNY 20,000 for undergraduates, CNY 30,000 for graduates",
      "University scholarship (degree): 100%, 50%, 25% or CNY 1,000 off tuition per year",
      "University scholarship (language): 100%, CNY 6,000, 3,000 or 1,000 off one year of tuition"
    ],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "University application form (template provided)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Family information form (template provided)", "Self-introduction video (at least 2 minutes)", "Non-drug statement (template provided, signed by hand)"],
    eligibility: ["18–28 for bachelor and language, under 30 for master", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "30 June (September intake) · 10 January (March intake)"
  },
  {
    code: "OT-15",
    city: "Shenyang", province: "Liaoning (provincial capital)",
    kind: "Design, media & business",
    tags: ["Long-running English programs", "Fast admission", "No CSCA"],
    fields: ["arts", "business", "it", "language"],
    levels: ["Language", "Diploma", "Bachelor"],
    intakes: "March",
    csca: false,
    from: 10000,
    programs: [
      { level: "Non-degree", note: "", items: ["Chinese language — one year or one semester"] },
      { level: "Bachelor", note: "4 years · English-taught · March", items: ["International Trade", "Animation Design", "Visual Communication Design", "Network & Multimedia Applications", "Multimedia Marketing & Management", "Fashion Design", "Chinese Language"] },
      { level: "Diploma", note: "3 years", items: [] }
    ],
    tuition: [
      ["Bachelor", "18,000 / year"],
      ["Diploma (3 years)", "10,000 / year"],
      ["Language", "10,000 / year"]
    ],
    housing: ["Double room: 6,000 or 7,200 / year", "Single room: 12,000 or 14,400 / year", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"], ["Tuition deposit", "3,000 at pre-admission (part of tuition)"], ["Room deposit", "200, refundable"]],
    scholarships: [],
    documents: ["Valid passport with 2 blank visa pages (students in China: all visa pages)", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "University application form (template provided)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)"],
    eligibility: ["18–30 for bachelor, under 40 for language", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "30 December 2026"
  },
  {
    code: "OT-16",
    city: "Qingdao", province: "Shandong (coastal city)",
    kind: "Energy, engineering & IT",
    tags: ["Top national university", "Coastal campus", "Big scholarships"],
    fields: ["engineering", "it", "arts"],
    levels: ["Language", "Foundation", "Bachelor", "Master"],
    intakes: "March & September",
    csca: true,
    from: 14000,
    programs: [
      { level: "Non-degree", note: "March & September", items: ["Chinese language — one year or one semester", "Foundation program (Maths, Physics, Chemistry, Chinese)"] },
      { level: "Bachelor", note: "4–5 years · English-taught · September", items: ["Petroleum Engineering", "Big Data Management and Application", "New Energy Materials and Devices", "Geology", "Resource Exploration Engineering", "Mechanical Engineering", "Software Engineering", "Civil Engineering", "Architecture"] },
      { level: "Master", note: "3 years · English-taught · September", items: ["Chemical Engineering and Technology", "Oil and Natural Gas Engineering", "Geological Resources & Geological Engineering"] }
    ],
    tuition: [
      ["Bachelor", "18,000–20,000 / year"],
      ["Master", "24,000 / year"],
      ["Language", "14,000 / year or 7,000 / semester"],
      ["Foundation", "20,000 / year or 10,000 / semester"]
    ],
    housing: ["Double room: about 5,000–7,500 / year depending on room type"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [
      "Bachelor: free tuition + room, free tuition, or 50% tuition waiver",
      "Master: free tuition + room + stipend, free tuition + room, free tuition, or 50% tuition waiver",
      "Final scholarship type is confirmed after document check and interview"
    ],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "Supervisor acceptance letter (master, if available)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "CSCA (required for bachelor)", "Two recommendation letters from a professor or associate professor (master only)", "Study plan of 1,000+ words (master only)"],
    eligibility: ["18–25 for bachelor & foundation, under 35 for master, 18–45 for language", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "31 December (March intake) · 31 May (September intake)"
  },
  {
    code: "OT-17",
    city: "Jiujiang", province: "Jiangxi",
    kind: "Computer science & Chinese",
    tags: ["Fast admission, high acceptance", "Low cost", "No CSCA"],
    fields: ["it", "language"],
    levels: ["Language", "Bachelor"],
    intakes: "September (winter language: Jan–Mar)",
    csca: false,
    from: 4800,
    programs: [
      { level: "Non-degree", note: "English & Chinese taught · September", items: ["Chinese language — one year", "Winter Chinese program, 15 January – 15 March (mainly for students already in China)"] },
      { level: "Bachelor", note: "4 years · English & Chinese taught · September", items: ["Computer Science and Technology"] }
    ],
    tuition: [
      ["Bachelor", "8,000 / year — 6,000 in the first year after the waiver"],
      ["Language", "4,800 / year"],
      ["Winter program", "3,800"]
    ],
    housing: ["2,600, 3,400 or 4,000 / year depending on room type", "All first-year students live on campus"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: ["Degree students: CNY 2,000 tuition waiver in the first year"],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof", "Non-criminal record", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "Passport photo (white background)"],
    eligibility: ["18–25 for bachelor, 18–40 for language", "Good English for English-taught programs", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "Language closes as soon as seats are full",
    interview: true
  },
  {
    code: "OT-18",
    city: "Beijing", province: "China's capital, plus a coastal campus in Guangdong",
    kind: "Engineering, IT & business",
    tags: ["Top national university", "Two campuses", "Big scholarships"],
    fields: ["engineering", "it", "business"],
    levels: ["Language", "Foundation", "Bachelor"],
    intakes: "March & September",
    csca: true,
    from: 20000,
    programs: [
      { level: "Non-degree", note: "March & September", items: ["Chinese language — one year or one semester", "Pre-university program (coastal campus) — one year or one semester, one semester starts in March"] },
      { level: "Bachelor — Beijing", note: "4 years · English-taught · September", items: ["International Economics and Trade", "Mechatronic / Mechanical Engineering", "Materials Science and Engineering", "Information and Electronics", "Automation", "Computer Science and Technology"] },
      { level: "Bachelor — coastal campus", note: "4 years · English-taught · September", items: ["Artificial Intelligence", "Intelligent Manufacturing Engineering", "Financial Technology", "Accounting"] }
    ],
    tuition: [
      ["Bachelor", "30,000 / year"],
      ["Language", "10,000 / semester"],
      ["Foundation", "15,000 / semester"]
    ],
    housing: ["Double room: 900 or 1,350 / month", "Triple room: 700 or 1,200 / month", "Quad room: 500 or 900 / month"],
    otherFees: [["Insurance", "800 / year"]],
    scholarships: [
      "University scholarship: free tuition + room + living stipend + insurance; free tuition + room; free tuition; 50% or 25% tuition waiver",
      "City government scholarship — A: free tuition + room + stipend + insurance; B: free tuition + room + insurance; C: free tuition + insurance",
      "Coastal campus: CNY 10,000 tuition waiver per year",
      "Scholarship length (one year or the whole degree) is confirmed after interview"
    ],
    documents: ["Valid passport", "Highest diploma & transcripts", "English proficiency proof (IELTS, TOEFL or Duolingo)", "Non-criminal record", "Study plan / statement (template provided)", "Bank statement (USD 5,000 or more)", "Medical check-up certificate (all items)", "CSCA (required for bachelor)", "Self-introduction video", "Scholarship application form (template provided)", "Guardian in Beijing if under 18"],
    eligibility: ["18–25 for bachelor, 18–24 for foundation, 18–45 for language", "Already in China: character letter and transfer letter with attendance rate"],
    deadline: "31 December (March intake) · 15 June (September intake) · scholarships by 10 May"
  }
];
