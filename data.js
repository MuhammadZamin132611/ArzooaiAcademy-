const AARZOOAI_DATA = {
    disciplines: [
        {
            id: 1,
            group: "agri",
            title: "Agriculture & Allied Sciences",
            courses: [
                "Agriculture Science and Technology", "Horticulture", "Organic and Natural Farming",
                "Agricultural Engineering", "Seed Science, Plant Breeding and Genetics", "Agricultural Biotechnology",
                "Agri-business Management and Entrepreneurship", "Protected Cultivation and Greenhouse Technology",
                "Agricultural Drone Applications", "Agricultural Supply Chain Management", "Agronomy",
                "Floriculture and Landscaping", "Precision Agriculture and Smart Farming", "Soil Science and Soil Health",
                "Plant Pathology", "Agricultural Economics", "Agricultural Meteorology",
                "Hydroponics, Aquaponics and Vertical Farming", "Post-Harvest Technology and Storage",
                "Climate-Smart Agriculture and Food Security"
            ]
        },
        {
            id: 2,
            group: "agri",
            title: "Animal Husbandry, Veterinary & Livestock Sciences",
            courses: [
                "Animal Husbandry and Livestock Management", "Veterinary Surgery and Diagnostics",
                "Goat and Sheep Farming", "Pig Farming and Management", "Animal Nutrition and Feed Technology",
                "Livestock Healthcare and Biosecurity", "Wildlife Health and Conservation",
                "Livestock Entrepreneurship", "Veterinary Science and Veterinary Medicine",
                "Dairy Science and Dairy Technology", "Poultry Science and Farm Management",
                "Animal Genetics and Breeding", "Animal Biotechnology",
                "Pet Care and Companion Animal Management", "Veterinary Laboratory Technology"
            ]
        },
        {
            id: 3,
            group: "env",
            title: "Forestry, Wildlife & Biodiversity",
            courses: [
                "Forestry Science and Forest Management", "Silviculture", "Biodiversity Management",
                "Forest Economics", "Ecological Restoration", "Natural Resource Management",
                "Agroforestry and Social Forestry", "Wildlife Science and Conservation",
                "Forest Biotechnology", "Medicinal and Aromatic Plants", "Forest Fire Management"
            ]
        },
        {
            id: 4,
            group: "agri",
            title: "Fisheries & Aquaculture",
            courses: [
                "Fisheries Science", "Marine Aquaculture", "Aquatic Animal Health",
                "Aquaculture Engineering", "Fisheries Economics and Business", "Freshwater Aquaculture",
                "Fish Breeding and Hatchery Management", "Fish Processing and Quality Assurance",
                "Ornamental Fisheries", "Sustainable Fisheries Management"
            ]
        },
        {
            id: 5,
            group: "env",
            title: "Water Resources & Hydrological Sciences",
            courses: [
                "Water Resource Management", "Groundwater Science", "River Basin and Watershed Management",
                "Water Treatment and Purification", "Desalination Technology", "Flood and Drought Management",
                "Hydrology and Hydrogeology", "Irrigation and Drainage Engineering",
                "Rainwater Harvesting and Water Conservation", "Wastewater and Sewage Treatment",
                "Water Quality Monitoring", "Smart Water Systems"
            ]
        },
        {
            id: 6,
            group: "space",
            title: "Space Science, Astronomy & Aerospace Technology",
            courses: [
                "Space Science and Astronomy", "Aerospace and Aeronautical Engineering",
                "Satellite Design and Technology", "Space Robotics and Autonomous Systems",
                "Planetary Science", "Space Agriculture and Life Sciences", "Astrophysics and Cosmology",
                "Rocket Propulsion Systems", "Satellite Communication", "Remote Sensing and GIS",
                "Space Materials and Manufacturing", "Space Law, Policy and Entrepreneurship"
            ]
        },
        {
            id: 7,
            group: "tech",
            title: "Engineering & Advanced Manufacturing",
            courses: [
                "Civil Engineering", "Electrical Engineering", "Computer Science and Information Technology",
                "Industrial and Production Engineering", "Robotics and Mechatronics", "Aerospace Engineering",
                "Environmental Engineering", "Semiconductor and VLSI Design", "Marine Engineering",
                "Construction Technology and BIM", "Mechanical Engineering",
                "Electronics and Communication Engineering", "Chemical Engineering",
                "Automobile and Electric Vehicle Engineering", "Automation and Control Systems",
                "Biomedical Engineering", "Materials and Metallurgical Engineering",
                "Mining and Petroleum Engineering", "Additive Manufacturing and 3D Printing"
            ]
        },
        {
            id: 8,
            group: "humanities",
            title: "Home Science, Family & Human Development",
            courses: [
                "Home Science", "Child Development and Early Childhood Care", "Textile and Apparel Science",
                "Interior and Home Environment", "Family and Community Wellbeing",
                "Human Development and Family Studies", "Family Resource Management",
                "Nutrition and Community Nutrition", "Consumer Studies"
            ]
        },
        {
            id: 9,
            group: "env",
            title: "Marine Science & Blue Economy",
            courses: [
                "Marine Science", "Marine Biology and Ecology", "Marine Engineering",
                "Coastal Zone Management", "Maritime Logistics", "Ocean Energy",
                "Oceanography", "Marine Biotechnology", "Naval Architecture",
                "Port and Harbour Management", "Underwater Robotics", "Blue Economy and Marine Conservation"
            ]
        },
        {
            id: 10,
            group: "business",
            title: "Commerce, Finance & Economics",
            courses: [
                "Commerce and Accounting", "Banking and Financial Services", "Financial Technology (FinTech)",
                "Investment and Wealth Management", "Taxation and Compliance",
                "Microfinance and Financial Inclusion", "Economics and Business Economics",
                "Digital Banking and Payments", "Insurance and Risk Management",
                "Corporate Finance and Auditing", "International Trade and Foreign Exchange",
                "Securities Markets and Financial Literacy"
            ]
        },
        {
            id: 11,
            group: "humanities",
            title: "Humanities, Languages & Liberal Arts",
            courses: [
                "History and Civilisation Studies", "Sociology", "Philosophy and Ethics",
                "Anthropology", "English, Hindi, Urdu and Sanskrit Studies",
                "Literature and Comparative Cultural Studies", "Indian Knowledge Systems",
                "Political Science", "Psychology", "Geography",
                "Linguistics and Language Studies", "Foreign Languages", "International Relations"
            ]
        },
        {
            id: 12,
            group: "business",
            title: "Skill Development & Vocational Education",
            courses: [
                "Vocational Education and Training", "Digital and AI Literacy",
                "Entrepreneurship and Self-Employment", "Recognition of Prior Learning",
                "Green Skills", "Trainer and Assessor Development",
                "Technical and Employability Skills", "Industry 4.0 and 5.0 Skills",
                "Apprenticeship and Work-Based Learning", "Communication and Life Skills",
                "Job-Role-Based Training and Assessment"
            ]
        },
        {
            id: 13,
            group: "humanities",
            title: "Archaeology, Heritage & Museum Studies",
            courses: [
                "Archaeology and Excavation Methods", "Epigraphy and Numismatics",
                "Heritage Conservation and Restoration", "Underwater Archaeology",
                "Manuscript Studies", "Heritage Tourism", "Ancient and Medieval History",
                "Museology and Museum Management", "Architectural Conservation",
                "Digital Archaeology and 3D Documentation", "Cultural Resource Management"
            ]
        },
        {
            id: 14,
            group: "humanities",
            title: "Jyotish & Traditional Knowledge Studies",
            courses: [
                "Jyotish and Traditional Astral Knowledge", "Siddhanta and Ganita Jyotish Text Studies",
                "Vastu Shastra as a Cultural Knowledge System", "Sanskrit Textual Research",
                "History of Indian Astronomy", "Traditional Calendars and Panchanga Studies",
                "Vedic Mathematics", "Comparative Studies of Astronomy and Astrology"
            ]
        },
        {
            id: 15,
            group: "health",
            title: "Medical, Health & Life Sciences",
            courses: [
                "Medical and Biomedical Sciences", "Nursing Science", "Physiotherapy and Rehabilitation",
                "Radiology and Medical Imaging", "Genetics and Genomics", "Nutrition and Dietetics",
                "Digital Health and Telemedicine", "Public Health and Epidemiology",
                "Pharmacy and Pharmaceutical Sciences", "Medical Laboratory Technology",
                "Pathology and Microbiology", "Immunology and Neuroscience",
                "Healthcare and Hospital Management", "Medical Devices and Health Technology"
            ]
        },
        {
            id: 16,
            group: "health",
            title: "Ayurveda & Integrative Health Studies",
            courses: [
                "Ayurveda and Ayurvedic Pharmacology", "Yoga Science",
                "Unani and Siddha Knowledge Studies", "Integrative and Preventive Health",
                "Medicinal Plants and Herbal Science", "Naturopathy and Wellness Studies",
                "Traditional Medicine Research", "Herbal Product Quality and Safety"
            ]
        },
        {
            id: 17,
            group: "health",
            title: "Homeopathy Studies",
            courses: [
                "Foundations and History of Homeopathy", "Homeopathic Pharmacy Studies",
                "Healthcare Ethics and Patient Safety", "Homeopathic Materia Medica Studies",
                "Research Methods and Evidence Evaluation"
            ]
        },
        {
            id: 18,
            group: "health",
            title: "Sports Science, Fitness & Human Performance",
            courses: [
                "Sports Science and Physical Education", "Sports Biomechanics", "Sports Nutrition",
                "Strength and Conditioning", "Sports Analytics and Technology", "Exercise Physiology",
                "Sports Psychology", "Sports Medicine and Rehabilitation",
                "Coaching and Talent Identification", "Sports Management and Entrepreneurship"
            ]
        },
        {
            id: 19,
            group: "tech",
            title: "Fundamental & Applied Sciences",
            courses: [
                "Physics and Applied Physics", "Mathematics and Statistics", "Biology and Microbiology",
                "Genetics and Genomics", "Quantum Science", "Chemistry and Applied Chemistry",
                "Botany and Zoology", "Biochemistry and Molecular Biology",
                "Nanoscience and Materials Science", "Computational and Interdisciplinary Science"
            ]
        },
        {
            id: 20,
            group: "env",
            title: "Geology, Earth & Planetary Sciences",
            courses: [
                "Geology and Applied Geology", "Mineralogy and Petrology",
                "Seismology and Earthquake Studies", "Engineering Geology", "Planetary Geology",
                "Geophysics and Geochemistry", "Palaeontology", "Geomatics, GIS and Remote Sensing",
                "Hydrogeology", "Natural Hazards and Risk Assessment"
            ]
        },
        {
            id: 21,
            group: "humanities",
            title: "Social Sciences & Development Studies",
            courses: [
                "Social Work", "Development Studies", "Panchayati Raj and Local Governance",
                "Tribal and Indigenous Studies", "Human Rights Studies", "CSR and Social Impact Assessment",
                "Rural and Urban Development", "Public Policy and Governance",
                "Gender and Women's Studies", "Labour and Industrial Relations",
                "NGO and Non-Profit Management", "Cooperative and Community Development"
            ]
        },
        {
            id: 22,
            group: "business",
            title: "Management, Leadership & Administration",
            courses: [
                "Business Administration and General Management", "Operations and Project Management",
                "Strategic Management and Leadership", "Healthcare and Hospital Administration",
                "Rural and Agribusiness Management", "Corporate Governance and Compliance",
                "Human Resource Management", "Supply Chain and Logistics Management",
                "Public Administration", "Educational Management",
                "Hospitality and Tourism Management", "Start-up and Innovation Management"
            ]
        },
        {
            id: 23,
            group: "tech",
            title: "Artificial Intelligence, IT & Hi-Tech",
            courses: [
                "Artificial Intelligence and Machine Learning", "Data Science and Data Analytics",
                "Cybersecurity and Digital Forensics", "Internet of Things (IoT)",
                "Computer Vision and Natural Language Processing", "AR, VR and Extended Reality",
                "Semiconductors, VLSI and Embedded Systems", "5G/6G and Advanced Communications",
                "Generative AI and Applied AI", "Big Data and Cloud Computing",
                "Blockchain and Distributed Ledger Technology", "Robotics and Autonomous Systems",
                "Quantum Computing", "Digital Twins and Industrial IoT",
                "Software Engineering and Enterprise SaaS"
            ]
        },
        {
            id: 24,
            group: "env",
            title: "Renewable Energy & Green Technology",
            courses: [
                "Solar Energy Systems", "Hydropower", "Bioenergy and Biomass",
                "Electric Mobility and EV Infrastructure", "Energy Auditing and Management",
                "Green Buildings and Sustainable Infrastructure", "Wind Energy Technology",
                "Green Hydrogen and Fuel Cells", "Battery Technology and Energy Storage",
                "Smart Grids and Microgrids", "Carbon Capture and Low-Carbon Technologies"
            ]
        },
        {
            id: 25,
            group: "env",
            title: "Environment, Climate & Sustainability",
            courses: [
                "Environmental Science and Engineering", "Environmental Impact Assessment",
                "Solid Waste and E-Waste Management", "Carbon Accounting and Carbon Markets",
                "Biodiversity and Ecosystem Conservation", "Environmental Law and Policy",
                "Climate Science and Climate Change", "Air and Water Pollution Monitoring",
                "Circular Economy and Recycling", "ESG and Sustainability Management",
                "Disaster Risk Reduction"
            ]
        },
        {
            id: 26,
            group: "env",
            title: "Petroleum, Mining & Energy Resources",
            courses: [
                "Petroleum Engineering and Geology", "Drilling and Well Technology",
                "Natural Gas, LNG and CNG Systems", "Mineral Exploration and Processing",
                "Energy Resources Management", "Oil and Gas Exploration",
                "Refinery and Petrochemical Technology", "Mining Engineering and Mine Safety",
                "Critical Minerals and Rare Earth Elements"
            ]
        },
        {
            id: 27,
            group: "agri",
            title: "Food Science, Nutrition & Food Technology",
            courses: [
                "Food Science and Food Technology", "Food Safety and Quality Assurance",
                "Dairy and Fermentation Technology", "Food Packaging and Supply Chains",
                "Food Business and Entrepreneurship", "Food Processing and Preservation",
                "Food Microbiology and Biotechnology", "Bakery and Confectionery Technology",
                "Functional Foods and Nutraceuticals"
            ]
        },
        {
            id: 28,
            group: "space",
            title: "Law, Justice & Strategic Studies",
            courses: [
                "Constitutional and Administrative Law", "Corporate and Commercial Law",
                "Intellectual Property Rights", "International Law",
                "Defence, Security and Strategic Studies", "Criminal Justice and Criminology",
                "Cyber Law and Digital Evidence", "Environmental and Human Rights Law",
                "Forensic Science and Digital Forensics", "Disaster Management and Emergency Response Technology"
            ]
        },
        {
            id: 29,
            group: "space",
            title: "Defence & Advanced Security",
            courses: [
                "Defence Engineering and Systems", "Cyber Defence", "Unmanned Systems and Robotics",
                "Defence Materials and Manufacturing", "Defence Logistics and Systems Management",
                "Defence Aerospace and Electronics", "Radar and Secure Communications",
                "Autonomous Systems and Simulation", "Naval and Maritime Security Technology"
            ]
        },
        {
            id: 30,
            group: "humanities",
            title: "Education, Teacher Development & Learning Technology",
            courses: [
                "Education Studies and Educational Psychology", "Educational Leadership and School Management",
                "Educational Technology and AI in Education", "Early Childhood Education",
                "Vocational and Lifelong Learning", "Teacher Education and Professional Development",
                "Curriculum Design and Assessment", "Inclusive and Special Education",
                "Digital Pedagogy and Instructional Design"
            ]
        },
        {
            id: 31,
            group: "humanities",
            title: "Media, Journalism & Creative Industries",
            courses: [
                "Journalism and Mass Communication", "Broadcasting, Radio and Podcasting",
                "Public Relations and Corporate Communication", "Graphic Design and Visual Communication",
                "Animation, VFX and Game Design", "Digital and Investigative Journalism",
                "Film, Documentary and Television Production", "Digital Marketing and Advertising",
                "Photography and Cinematography", "AI-Assisted Media Production"
            ]
        },
        {
            id: 32,
            group: "tech",
            title: "Architecture, Design & Urban Development",
            courses: [
                "Architecture and Landscape Architecture", "Urban and Regional Planning",
                "Sustainable and Green Architecture", "Industrial and Transportation Design",
                "Interior and Product Design", "Smart City and Infrastructure Planning",
                "Construction Management and BIM", "Heritage Architecture and Conservation"
            ]
        },
        {
            id: 33,
            group: "space",
            title: "Aviation, Transport & Logistics",
            courses: [
                "Aviation and Airport Management", "Air Traffic and Ground Operations Studies",
                "Automotive and Electric Mobility", "Maritime Transport and Port Logistics",
                "Intelligent Transport Systems", "Aircraft Maintenance and Aviation Safety",
                "Railway and Transport Technology", "Drone Operations and Applications",
                "Warehousing and Freight Management"
            ]
        },
        {
            id: 34,
            group: "business",
            title: "Tourism, Hospitality & Cultural Industries",
            courses: [
                "Tourism and Travel Management", "Culinary Arts", "Heritage and Cultural Tourism",
                "Hotel and Hospitality Management", "Eco-, Rural and Adventure Tourism",
                "Event and Convention Management", "Cultural Diplomacy and International Studies"
            ]
        }
    ],

    interdisciplinary: [
        { programme: "Space Agriculture", disciplines: ["Space Science", "Agriculture", "Biotechnology"] },
        { programme: "AI-enabled Healthcare", disciplines: ["Artificial Intelligence", "Medicine", "Data Science"] },
        { programme: "Smart Livestock Farming", disciplines: ["Veterinary Science", "IoT", "Analytics"] },
        { programme: "Climate-Smart Agriculture", disciplines: ["Agriculture", "Climate Science", "Water Management"] },
        { programme: "Agri-FinTech", disciplines: ["Agriculture", "Finance", "Digital Platforms"] },
        { programme: "Bioinformatics", disciplines: ["Biology", "Computing", "Statistics"] },
        { programme: "Neurotechnology", disciplines: ["Neuroscience", "Electronics", "Computing"] },
        { programme: "Green Hydrogen Systems", disciplines: ["Chemistry", "Materials", "Energy Engineering"] },
        { programme: "Smart Cities", disciplines: ["AI", "Civil Engineering", "Urban Planning"] },
        { programme: "Digital Archaeology", disciplines: ["Archaeology", "GIS", "3D Technologies"] },
        { programme: "Marine Robotics", disciplines: ["Ocean Science", "Robotics", "Engineering"] },
        { programme: "Precision Medicine", disciplines: ["Genomics", "AI", "Healthcare"] },
        { programme: "FoodTech", disciplines: ["Food Science", "Biotechnology", "Automation"] },
        { programme: "Space Law and Policy", disciplines: ["Space Technology", "Law", "International Relations"] },
        { programme: "Disaster Technology", disciplines: ["AI", "Geology", "Emergency Management"] },
        { programme: "Sustainable Finance", disciplines: ["Finance", "ESG", "Climate Science"] },
        { programme: "RuralTech", disciplines: ["Rural Development", "AI", "Entrepreneurship"] },
        { programme: "Quantum Materials", disciplines: ["Quantum Science", "Physics", "Materials Engineering"] }
    ],

    coes: [
        { name: "AI, Data Science & Superintelligence Research Centre", cluster: "Frontier Tech" },
        { name: "Space Science & Technology Research Centre", cluster: "Space & Defence" },
        { name: "Defence Technology & Cybersecurity Centre", cluster: "Space & Defence" },
        { name: "Agriculture & AgriTech Innovation Centre", cluster: "Bio & Agri" },
        { name: "Veterinary & Animal Husbandry Centre", cluster: "Bio & Agri" },
        { name: "Biotechnology & Life Sciences Centre", cluster: "Health & Bio" },
        { name: "Medical Technology & Digital Health Centre", cluster: "Health & Bio" },
        { name: "Renewable & Green Energy Centre", cluster: "Climate & Earth" },
        { name: "Robotics & Advanced Engineering Centre", cluster: "Frontier Tech" },
        { name: "Quantum Computing & Semiconductor Centre", cluster: "Frontier Tech" },
        { name: "Marine, Fisheries & Blue Economy Centre", cluster: "Climate & Earth" },
        { name: "Water Conservation & Hydrology Centre", cluster: "Climate & Earth" },
        { name: "Climate, Environment & Sustainability Centre", cluster: "Climate & Earth" },
        { name: "Food Technology & Nutrition Centre", cluster: "Bio & Agri" },
        { name: "Archaeology, Heritage & Cultural Research Centre", cluster: "Society & Heritage" },
        { name: "Rural Innovation & Entrepreneurship Centre", cluster: "Society & Heritage" },
        { name: "FinTech & Digital Banking Centre", cluster: "Economy & Policy" },
        { name: "Advanced Manufacturing & Industry 4.0 Centre", cluster: "Frontier Tech" },
        { name: "Sports Science & Human Performance Centre", cluster: "Health & Bio" },
        { name: "Education Technology & Future Learning Centre", cluster: "Society & Heritage" },
        { name: "Social Policy, Governance & Development Centre", cluster: "Economy & Policy" },
        { name: "Media, Communication & Creative Technology Centre", cluster: "Society & Heritage" },
        { name: "Geology, Mining & Critical Minerals Centre", cluster: "Climate & Earth" }
    ],

    deliveryLevels: [
        {
            level: "Foundation / Awareness",
            pathway: "Short introductory modules and exposure programmes",
            duration: "2–4 weeks"
        },
        {
            level: "Certificate",
            pathway: "Entry-level knowledge and practical skills",
            duration: "1–6 months"
        },
        {
            level: "Advanced Certificate",
            pathway: "Specialised applied learning",
            duration: "3–9 months"
        },
        {
            level: "Professional Skill Programme",
            pathway: "Occupation- or industry-aligned competencies",
            duration: "6–12 months"
        },
        {
            level: "Diploma / Advanced Diploma",
            pathway: "Structured vocational or technical learning",
            duration: "1–2 years"
        },
        {
            level: "Degree / Postgraduate Study",
            pathway: "Academic programmes through appropriately authorised institutions",
            duration: "As per applicable regulations"
        },
        {
            level: "Research / Executive Education",
            pathway: "Research collaboration, continuing education and professional development",
            duration: "Modular / as approved"
        }
    ],
    phases: [
        {
            phase: "Phase 1",
            title: "Initial Flagship Verticals",
            verticals: [
                "AI, Data Science & Hi-Tech",
                "Agriculture & Animal Sciences",
                "Engineering & Green Energy",
                "Business, Finance & Management",
                "Education, Skills & Social Innovation"
            ]
        },
        {
            phase: "Phase 2",
            title: "Domain Expansion",
            verticals: [
                "Space and Defence Technology",
                "Biotechnology and Life Sciences",
                "Food Technology",
                "Water and Environment",
                "Media, Heritage and Tourism"
            ]
        },
        {
            phase: "Phase 3",
            title: "Research & Global Partnerships",
            verticals: [
                "Centres of Excellence (23 Specialist Hubs)",
                "Joint Research & Domain Laboratories",
                "Industry Co-Innovation Projects",
                "International Academic Collaborations"
            ]
        }
    ],

    phases: [
        {
            phase: "Phase 1",
            title: "Initial Flagship Verticals",
            verticals: [
                "AI, Data Science & Hi-Tech",
                "Agriculture & Animal Sciences",
                "Engineering & Green Energy",
                "Business, Finance & Management",
                "Education, Skills & Social Innovation"
            ]
        },
        {
            phase: "Phase 2",
            title: "Domain Expansion",
            verticals: [
                "Space and Defence Technology",
                "Biotechnology and Life Sciences",
                "Food Technology",
                "Water and Environment",
                "Media, Heritage and Tourism"
            ]
        },
        {
            phase: "Phase 3",
            title: "Research & Global Partnerships",
            verticals: [
                "Centres of Excellence (23 Specialist Hubs)",
                "Joint Research & Domain Laboratories",
                "Industry Co-Innovation Projects",
                "International Academic Collaborations"
            ]
        }
    ]
};