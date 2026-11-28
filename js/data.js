// Season Guard - Structured Health Knowledge Base & Advisories

window.SEASON_GUARD_DATA = {
  seasons: {
    winter: {
      id: "winter",
      name: "Winter",
      icon: "❄️",
      months: "Nov – Feb",
      tagline: "Cold air, low humidity & respiratory vigilance",
      description: "Cold temperatures and indoor crowding increase transmission of respiratory viruses and worsen airway sensitivity.",
      kit: [
        "Digital thermometer & pulse oximeter",
        "Prescribed inhalers & throat lozenges",
        "Humidifier & saline nasal spray",
        "Warm layered clothing & alcohol-based hand sanitizer"
      ]
    },
    summer: {
      id: "summer",
      name: "Summer",
      icon: "☀️",
      months: "Mar – Jun",
      tagline: "High UV, heat stress & food/water hygiene",
      description: "Rising heat, UV radiation, and faster food spoilage heighten risks of heat exhaustion, sunburn, and gastrointestinal infections.",
      kit: [
        "Oral Rehydration Salts (ORS) & insulated water bottle",
        "Broad-spectrum SPF 30+ sunscreen & UV sunglasses",
        "Aloe vera gel & calamine lotion",
        "Breathable cotton clothing & wide-brim hat"
      ]
    },
    rainy: {
      id: "rainy",
      name: "Rainy (Monsoon)",
      icon: "🌧️",
      months: "Jul – Oct",
      tagline: "Mosquito-borne & waterborne disease prevention",
      description: "Stagnant water and high humidity create breeding grounds for mosquitoes and contaminate drinking water sources.",
      kit: [
        "DEET / picaridin mosquito repellent & bed nets",
        "Water purification tablets or portable filter",
        "Antifungal dusting powder & quick-dry footwear",
        "ORS packets & waterproof first-aid pouch"
      ]
    }
  },

  diseases: [
    // ================= WINTER (7) =================
    {
      id: "common-cold",
      name: "Common Cold",
      season: "winter",
      category: "Respiratory",
      severity: "Low",
      contagious: true,
      symptoms: ["Runny nose", "Sore throat", "Cough", "Congestion", "Body aches", "Mild headache"],
      medicationAndCure: "OTC antihistamines, decongestants, saline nasal sprays; rest, hydration, and warm liquids.",
      prevention: ["Wash hands frequently with soap", "Avoid close contact with sick people", "Strengthen immunity with balanced nutrition"],
      whenToSeeDoctor: "Fever above 101.3°F (38.5°C), symptoms lasting over 10 days, or severe sinus pain."
    },
    {
      id: "influenza",
      name: "Influenza (Flu)",
      season: "winter",
      category: "Respiratory",
      severity: "Moderate",
      contagious: true,
      symptoms: ["High fever", "Chills", "Muscle aches", "Cough", "Congestion", "Runny nose", "Fatigue"],
      medicationAndCure: "Prescription antiviral medications (e.g., oseltamivir within 48 hours); rest, fluids, and fever/pain relievers.",
      prevention: ["Get an annual flu vaccination", "Practice strict hand & cough hygiene", "Stay warm and avoid crowded poorly-ventilated spaces"],
      whenToSeeDoctor: "Difficulty breathing, persistent chest pain, dizziness, or worsening fever after initial improvement."
    },
    {
      id: "pneumonia",
      name: "Pneumonia",
      season: "winter",
      category: "Respiratory",
      severity: "High",
      contagious: true,
      symptoms: ["Chest pain", "Cough", "Fever", "Chills", "Difficulty breathing", "Fatigue"],
      medicationAndCure: "Antibiotics for bacterial pneumonia or antivirals for viral causes; oxygen/supportive care under medical supervision.",
      prevention: ["Pneumococcal & flu vaccinations", "Good hand hygiene", "Avoid smoking and secondhand smoke"],
      whenToSeeDoctor: "Seek immediate medical care for shortness of breath, bluish lips, confusion, or high fever with chest pain."
    },
    {
      id: "bronchitis",
      name: "Bronchitis",
      season: "winter",
      category: "Respiratory",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Persistent cough", "Mucus production", "Fatigue", "Shortness of breath", "Mild fever", "Chills"],
      medicationAndCure: "Cough suppressants, bronchodilators if wheezing, rest, and fluids; antibiotics only if bacterial.",
      prevention: ["Avoid smoke and air pollutants", "Use a clean humidifier indoors", "Protect against colds and flu"],
      whenToSeeDoctor: "Cough lasting more than 3 weeks, coughing up blood, or fever above 100.4°F (38°C)."
    },
    {
      id: "strep-throat",
      name: "Strep Throat",
      season: "winter",
      category: "Respiratory",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Sore throat", "Difficulty swallowing", "Swollen tonsils", "Fever", "Red spots in mouth"],
      medicationAndCure: "Prescribed antibiotics (to prevent complications), warm saltwater gargles, warm liquids, and pain relievers.",
      prevention: ["Avoid close contact with infected individuals", "Wash hands frequently", "Never share utensils or water bottles"],
      whenToSeeDoctor: "Sore throat with fever, swollen lymph nodes, or white patches on tonsils."
    },
    {
      id: "norovirus",
      name: "Norovirus",
      season: "winter",
      category: "Gastrointestinal",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Nausea", "Vomiting", "Diarrhea", "Stomach pain", "Fever"],
      medicationAndCure: "Aggressive hydration with fluids and oral electrolytes; typically resolves in 1–3 days without specific antivirals.",
      prevention: ["Wash hands thoroughly with soap (alcohol gels are less effective)", "Disinfect contaminated surfaces", "Avoid contaminated food and water"],
      whenToSeeDoctor: "Signs of severe dehydration (dark urine, dizziness, dry mouth) or inability to keep fluids down for 24 hours."
    },
    {
      id: "asthma-exacerbation",
      name: "Asthma Exacerbation",
      season: "winter",
      category: "Respiratory",
      severity: "High",
      contagious: false,
      symptoms: ["Shortness of breath", "Wheezing", "Cough", "Chest tightness"],
      medicationAndCure: "Quick-relief rescue inhalers, corticosteroids, and bronchodilators strictly as prescribed by a doctor.",
      prevention: ["Wear a scarf over nose and mouth in cold air", "Avoid smoke, dust, and indoor allergens", "Keep rescue inhaler accessible"],
      whenToSeeDoctor: "Emergency care if rescue inhaler does not relieve wheezing or speaking in full sentences becomes difficult."
    },

    // ================= SUMMER (10) =================
    {
      id: "chickenpox",
      name: "Chickenpox",
      season: "summer",
      category: "Viral & Skin",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Itchy red spots", "Fever", "Fatigue", "Loss of appetite", "Headache"],
      medicationAndCure: "Rest, calamine lotion, cool oatmeal baths, and prescribed antivirals for high-risk or severe cases.",
      prevention: ["Varicella vaccination", "Isolate and avoid close contact with infected individuals"],
      whenToSeeDoctor: "Rash spreads to eyes, blisters become warm/pus-filled, or high fever with confusion."
    },
    {
      id: "sunburn",
      name: "Sunburn",
      season: "summer",
      category: "Heat & Skin",
      severity: "Low",
      contagious: false,
      symptoms: ["Red painful skin", "Swelling", "Blistering", "Peeling"],
      medicationAndCure: "Aloe vera gel, cool compresses, gentle moisturizers, hydration, and OTC pain relievers.",
      prevention: ["Apply broad-spectrum SPF 30+ sunscreen", "Avoid peak sun (10 AM – 4 PM)", "Wear UV-protective clothing and hats"],
      whenToSeeDoctor: "Extensive blistering, severe pain, fever, chills, or nausea (sun poisoning)."
    },
    {
      id: "typhoid-summer",
      name: "Typhoid Fever",
      season: "summer",
      category: "Waterborne",
      severity: "High",
      contagious: true,
      symptoms: ["High fever", "Stomach pain", "Fatigue", "Diarrhea", "Constipation", "Headache"],
      medicationAndCure: "Targeted antibiotics prescribed after diagnostic testing, combined with hydration and medical monitoring.",
      prevention: ["Drink boiled or purified water", "Avoid raw street food and unwashed produce", "Consider typhoid vaccination in endemic areas"],
      whenToSeeDoctor: "Persistent high fever lasting more than 2–3 days with abdominal pain or weakness."
    },
    {
      id: "prickly-heat",
      name: "Prickly Heat",
      season: "summer",
      category: "Heat & Skin",
      severity: "Low",
      contagious: false,
      symptoms: ["Itchy red skin", "Small blisters", "Prickling sensation"],
      medicationAndCure: "Cool showers, loose breathable clothing, air-dried skin, and mild anti-itch creams.",
      prevention: ["Stay in cool, ventilated spaces", "Wear loose cotton fabrics", "Avoid heavy occlusive lotions in hot weather"],
      whenToSeeDoctor: "Rash lasts more than a few days, worsens, or shows signs of skin infection (pus, swelling)."
    },
    {
      id: "food-poisoning",
      name: "Food Poisoning",
      season: "summer",
      category: "Gastrointestinal",
      severity: "Moderate",
      contagious: false,
      symptoms: ["Stomach cramps", "Nausea", "Vomiting", "Diarrhea", "Fever"],
      medicationAndCure: "Rest, gradual hydration with ORS/broths, bland diet; antibiotics only if bacterial and prescribed.",
      prevention: ["Refrigerate perishables within 2 hours", "Cook meat and eggs thoroughly", "Wash hands and kitchen surfaces"],
      whenToSeeDoctor: "Bloody stools, fever over 102°F (38.9°C), or dehydration symptoms."
    },
    {
      id: "heat-rash",
      name: "Heat Rash",
      season: "summer",
      category: "Heat & Skin",
      severity: "Low",
      contagious: false,
      symptoms: ["Red bumps", "Itchy skin", "Prickling sensation"],
      medicationAndCure: "Keep skin cool and dry, apply soothing calamine or light powder, and wear loose clothing.",
      prevention: ["Avoid excessive sweating", "Take cool showers after outdoor activity", "Use fans or air conditioning"],
      whenToSeeDoctor: "Fever, chills, or increasing pain and swelling around the rash."
    },
    {
      id: "acute-gastroenteritis",
      name: "Acute Gastroenteritis",
      season: "summer",
      category: "Gastrointestinal",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Severe stomach pain", "Diarrhea", "Vomiting", "Dehydration"],
      medicationAndCure: "Oral Rehydration Solution (ORS), zinc/electrolytes, rest, and medical evaluation for severe cases.",
      prevention: ["Ensure clean drinking water", "Practice strict hand hygiene", "Avoid unhygienic street food and ice"],
      whenToSeeDoctor: "Inability to keep fluids down, sunken eyes, rapid heartbeat, or bloody diarrhea."
    },
    {
      id: "conjunctivitis",
      name: "Conjunctivitis (Pink Eye)",
      season: "summer",
      category: "Viral & Bacterial",
      severity: "Low",
      contagious: true,
      symptoms: ["Red eyes", "Itchy eyes", "Eye discharge", "Watery eyes"],
      medicationAndCure: "Lubricating eye drops, clean cool compresses, and antibiotic drops if bacterial.",
      prevention: ["Avoid touching or rubbing eyes", "Wash hands frequently", "Never share towels, pillows, or eye cosmetics"],
      whenToSeeDoctor: "Eye pain, blurred vision, sensitivity to light, or thick yellow-green discharge."
    },
    {
      id: "heat-exhaustion",
      name: "Heat Exhaustion",
      season: "summer",
      category: "Heat & Skin",
      severity: "High",
      contagious: false,
      symptoms: ["Heavy sweating", "Weakness", "Dizziness", "Nausea", "Muscle cramps"],
      medicationAndCure: "Move immediately to shade/AC, loosen clothing, apply cool wet cloths, and sip electrolyte drinks.",
      prevention: ["Drink water before feeling thirsty", "Avoid strenuous outdoor work at midday", "Take frequent shaded breaks"],
      whenToSeeDoctor: "Call emergency services if confusion, fainting, or body temp above 104°F (40°C) occurs (heat stroke)."
    },
    {
      id: "allergic-reactions",
      name: "Seasonal Allergies",
      season: "summer",
      category: "Allergy",
      severity: "Low",
      contagious: false,
      symptoms: ["Sneezing", "Runny nose", "Itchy eyes", "Skin rash", "Swelling"],
      medicationAndCure: "Second-generation antihistamines, steroid nasal sprays, and allergen avoidance.",
      prevention: ["Keep windows closed during high pollen", "Use HEPA air filters", "Shower after outdoor exposure"],
      whenToSeeDoctor: "Urgent care if facial/throat swelling or difficulty breathing develops."
    },

    // ================= RAINY / MONSOON (10) =================
    {
      id: "malaria",
      name: "Malaria",
      season: "rainy",
      category: "Vector-Borne",
      severity: "High",
      contagious: false,
      symptoms: ["High fever", "Chills", "Sweating", "Headache", "Nausea", "Fatigue"],
      medicationAndCure: "Prompt blood test confirmation followed by doctor-prescribed antimalarial therapy.",
      prevention: ["Sleep under insecticide-treated mosquito nets", "Use EPA-approved mosquito repellents", "Eliminate standing water around home"],
      whenToSeeDoctor: "Any cyclical high fever with chills during or after monsoon travel requires immediate testing."
    },
    {
      id: "dengue-fever",
      name: "Dengue Fever",
      season: "rainy",
      category: "Vector-Borne",
      severity: "High",
      contagious: false,
      symptoms: ["High fever", "Severe headache", "Joint and muscle pain", "Skin rash"],
      medicationAndCure: "Supportive care, strict hydration, and acetaminophen/paracetamol (avoid NSAIDs like aspirin/ibuprofen due to bleeding risk).",
      prevention: ["Wear long sleeves and pants", "Empty flower pots, tires, and water trays weekly", "Use window screens and repellents"],
      whenToSeeDoctor: "Severe abdominal pain, persistent vomiting, bleeding gums, or sudden drop in platelets."
    },
    {
      id: "leptospirosis",
      name: "Leptospirosis",
      season: "rainy",
      category: "Waterborne",
      severity: "High",
      contagious: false,
      symptoms: ["Fever", "Muscle pain", "Headache", "Red eyes", "Abdominal pain", "Vomiting"],
      medicationAndCure: "Early antibiotic therapy (e.g., doxycycline/penicillin) and supportive hospital care if severe.",
      prevention: ["Avoid wading through floodwaters", "Wear waterproof boots and cover cuts", "Keep food away from rodents"],
      whenToSeeDoctor: "Fever and calf muscle pain or red eyes after floodwater exposure."
    },
    {
      id: "cholera",
      name: "Cholera",
      season: "rainy",
      category: "Waterborne",
      severity: "High",
      contagious: true,
      symptoms: ["Severe watery diarrhea", "Vomiting", "Dehydration", "Muscle cramps"],
      medicationAndCure: "Immediate Oral Rehydration Solution (ORS), IV fluids in severe cases, and prescribed antibiotics.",
      prevention: ["Drink only boiled, bottled, or chlorinated water", "Eat thoroughly cooked hot food", "Wash hands with soap after toilet use"],
      whenToSeeDoctor: "Profuse watery diarrhea can cause life-threatening dehydration within hours—seek urgent care."
    },
    {
      id: "jaundice",
      name: "Jaundice (Hepatitis A/E)",
      season: "rainy",
      category: "Waterborne",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Yellow skin and eyes", "Fatigue", "Dark urine", "Nausea"],
      medicationAndCure: "Rest, adequate hydration, nutritious low-fat diet, and avoidance of alcohol/unprescribed liver-taxing drugs.",
      prevention: ["Avoid contaminated water and raw shellfish", "Hepatitis A vaccination", "Strict hand hygiene"],
      whenToSeeDoctor: "Yellowing of eyes/skin, severe drowsiness, or persistent vomiting."
    },
    {
      id: "viral-fever",
      name: "Viral Fever",
      season: "rainy",
      category: "Viral",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Fever", "Body aches", "Fatigue", "Chills", "Runny nose", "Cough"],
      medicationAndCure: "Rest, warm fluids, balanced nutrition, and OTC antipyretics as advised.",
      prevention: ["Avoid getting drenched and prolonged damp clothing", "Practice hand hygiene", "Stay hydrated"],
      whenToSeeDoctor: "Fever persisting beyond 3 days or rising above 103°F (39.4°C)."
    },
    {
      id: "cold-and-flu-rainy",
      name: "Monsoon Cold & Flu",
      season: "rainy",
      category: "Respiratory",
      severity: "Low",
      contagious: true,
      symptoms: ["Runny nose", "Sore throat", "Fever", "Body aches", "Cough"],
      medicationAndCure: "Rest, warm fluids, steam inhalation, and OTC cold remedies.",
      prevention: ["Dry off promptly after rain", "Maintain hand hygiene", "Avoid close contact with infected individuals"],
      whenToSeeDoctor: "Wheezing, ear pain, or fever lasting more than 4 days."
    },
    {
      id: "typhoid-rainy",
      name: "Monsoon Typhoid",
      season: "rainy",
      category: "Waterborne",
      severity: "High",
      contagious: true,
      symptoms: ["High fever", "Weakness", "Stomach pain", "Headache", "Diarrhea"],
      medicationAndCure: "Full course of prescribed antibiotics and hydration.",
      prevention: ["Ensure safe, filtered/boiled drinking water", "Avoid uncooked street foods during monsoon"],
      whenToSeeDoctor: "Step-ladder rising fever with abdominal discomfort."
    },
    {
      id: "fungal-infections",
      name: "Fungal Skin Infections",
      season: "rainy",
      category: "Skin",
      severity: "Low",
      contagious: true,
      symptoms: ["Itchy red patches", "Peeling skin", "Skin rash", "Small blisters"],
      medicationAndCure: "Topical antifungal creams or oral antifungals prescribed by a doctor.",
      prevention: ["Keep skin folds dry", "Change out of wet clothes/socks immediately", "Avoid sharing towels or footwear"],
      whenToSeeDoctor: "Infection spreads rapidly, cracks/bleeds, or shows pus."
    },
    {
      id: "stomach-infections",
      name: "Stomach Infections",
      season: "rainy",
      category: "Gastrointestinal",
      severity: "Moderate",
      contagious: true,
      symptoms: ["Abdominal pain", "Diarrhea", "Vomiting", "Fever", "Dehydration"],
      medicationAndCure: "ORS hydration, probiotics, light diet, and prescribed antibiotics if bacterial/parasitic.",
      prevention: ["Drink clean boiled/filtered water", "Wash raw vegetables thoroughly", "Eat freshly cooked hot meals"],
      whenToSeeDoctor: "Severe cramps, persistent vomiting, or signs of dehydration."
    }
  ],

  dailyChecklist: [
    { id: "water", label: "Drink at least 2–3L of clean, safe water" },
    { id: "hands", label: "Wash hands with soap before meals & after returning home" },
    { id: "produce", label: "Wash fruits/vegetables thoroughly & eat freshly cooked food" },
    { id: "sleep", label: "Get 7–8 hours of quality sleep for immune resilience" },
    { id: "season-prep", label: "Check today's weather & carry seasonal protection (mask/SPF/repellent)" }
  ],

  advisories: [
    {
      id: "adv-1",
      title: "Monsoon Vector-Borne Surge: Eliminate Standing Water Weekly",
      season: "rainy",
      level: "Alert",
      date: "Updated Weekly",
      source: "NCDC Seasonal Guidelines",
      summary: "Aedes mosquitoes breed in clean stagnant water inside coolers, plant trays, and open containers. Weekly emptying breaks the 7-day breeding cycle.",
      url: "https://ncdc.mohfw.gov.in/"
    },
    {
      id: "adv-2",
      title: "Heatwave & Hydration Protocol: Recognise Early Heat Exhaustion",
      season: "summer",
      level: "Advisory",
      date: "Seasonal Brief",
      source: "WHO Heat-Health Action",
      summary: "Limit outdoor exertion between 11 AM and 4 PM. Keep ORS packets handy and watch for dizziness, heavy sweating, or muscle cramps.",
      url: "https://www.who.int/health-topics/heatwaves"
    },
    {
      id: "adv-3",
      title: "Winter Respiratory Protection: Annual Flu Shot & Indoor Ventilation",
      season: "winter",
      level: "Advisory",
      date: "Seasonal Brief",
      source: "CDC Respiratory Guidance",
      summary: "Annual influenza vaccination significantly reduces severe illness. Maintain indoor airflow and wear a scarf over nose/mouth in cold dry air.",
      url: "https://www.cdc.gov/flu/"
    },
    {
      id: "adv-4",
      title: "Safe Drinking Water & Food Hygiene During Extreme Weather",
      season: "all",
      level: "Prevention Tip",
      date: "Year-Round",
      source: "NCDC & WHO WASH",
      summary: "Boiling water for 1 minute (or using certified filtration) prevents cholera, typhoid, and hepatitis A/E outbreaks after heavy rains or heat spoilage.",
      url: "https://ncdc.mohfw.gov.in/"
    }
  ]
};
