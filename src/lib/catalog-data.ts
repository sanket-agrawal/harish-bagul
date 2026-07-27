import { MachineryItem, TestimonialItem, VideoShowcaseItem } from './types';

export const CLIENT_INFO = {
    ownerName: "Harish Bhikan Bagul",
    companyName: "Rambo Equipments Pvt. Ltd. & Apollo Concrete Solutions",
    groupBrand: "Rambo Equipments & Apollo Concrete Solutions",
    tagline: "Empowering Infrastructure with Global Technology Excellence",
    headquarters: "Row House No. 101 & 102, Sr. No. 54, Dawat Hotel Lane, Near Nikhil Garden, Opp. Sudarshan Enclave Co-op. Hsg. Soc., Vadgaon Budruk, Pune 411041",
    phone: "+91 91683 60417",
    phoneClean: "919168360417",
    email: "harishbagul79496@gmail.com",
    website: "www.apolloinffratech.com",
    whatsappLink: "https://wa.me/919168360417?text=Hello%20Harish%20Bhikan%20Bagul,%20I%20visited%20your%20Rambo%20Equipments%20%26%20Apollo%20Concrete%20Solutions%20catalog%20and%20would%20like%20to%20inquire%20about%20machinery."
};

export const MACHINERY_CATALOG: MachineryItem[] = [
    // 1. Apollo Carmix 23FX
    {
        id: 'carmix-23fx',
        name: 'Apollo Carmix 23FX Self-Loading Mobile Concrete Mixer',
        brand: 'Apollo Carmix (Italy JV)',
        category: 'carmix-mixers',
        categoryLabel: 'Self-Loading Mobile Mixers',
        type: '4x4 Self-Loading Mobile Mixer',
        tagline: '2.3 m³ Batch Yield with Reversible Seat & Kirloskar Turbocharged Engine',
        tonnage: 5.6,
        tonnageLabel: '2.3 m³ Batch Yield',
        enginePower: '49 HP Kirloskar Turbo Diesel',
        bucketCapacity: '400 L Loading Shovel',
        fuelType: 'Diesel Off-Road',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/carmix-23fx.jpg',
        pdfBrochure: '/assets/docs/APOLLO 23FX.pdf',
        gallery: ['/assets/images/carmix-23fx.jpg'],
        youtubeVideoId: 'L_LUpnjgPso',
        youtubeTitle: 'Apollo Carmix 23FX Mobile Concrete Mixer Demo',
        specs: {
            'Concrete Yield per Batch': '2.3 m³ (2,300 Liters)',
            'Drum Volume': '3,000 Liters',
            'Engine': 'Kirloskar 4R810T BSV, 49 HP @ 2200 rpm, Water cooled, Turbo Charged',
            'Transmission': 'Hydrostatic 4x4',
            'Speed': 'Working: 0-10 km/h | Road: 0-27 km/h',
            'Shovel Capacity': '400 Liters',
            'Tyres': 'Off Road Type, 12.5-20 PR 12',
            'Steering': 'Hydraulic 3-Way (external radius: 4450 mm)',
            'Tanks Capacities': 'Water: 2x225 L | Diesel: 95 L | Hyd Oil: 70 L',
            'Operating Weight': '5,600 kg (Unladen, equally distributed on both axles)',
            'Electric System': '12 Volt, 150 Ah battery',
            'Chute': 'Slewing and hydraulically tilting',
            'Water System': 'Self contained Water Pump, Water Meter, Washing Outlet',
            'Gradeability': '30% Fully loaded (16-18 degrees)',
            'Driving Seat': 'Reversible seat with automatic inversion of hydraulic steering circuit'
        },
        features: [
            'Double Helical Arrangement with low inclination of drum for better mixing',
            'Height and inclination angle adjustable Ergonomic Panel, comfortable for operator',
            'Easily Accessible Engine compared to various other mixers available in the market',
            'V-Shape articulated bucket with Hydraulic Shutter Gate to avoid spillage & better loading'
        ],
        description: 'Compact and highly maneuverable, the Apollo Carmix 23FX is ideal for small to medium construction sites, narrow lanes, and remote projects.'
    },

    // 2. Apollo Carmix 30FX
    {
        id: 'carmix-30fx',
        name: 'Apollo Carmix 30FX Self-Loading Mobile Concrete Mixer',
        brand: 'Apollo Carmix (Italy JV)',
        category: 'carmix-mixers',
        categoryLabel: 'Self-Loading Mobile Mixers',
        type: '4x4 Self-Loading Mobile Mixer',
        tagline: '3.0 m³ Batch Yield with Reversible Seat & Mahindra Turbocharged Engine',
        tonnage: 5.9,
        tonnageLabel: '3.0 m³ Batch Yield',
        enginePower: '74.5 HP Mahindra Turbo Diesel',
        bucketCapacity: '400 L Loading Shovel',
        fuelType: 'Diesel Off-Road',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/carmix-30fx.jpg',
        pdfBrochure: '/assets/docs/APOLLO 23FX.pdf',
        gallery: ['/assets/images/carmix-30fx.jpg'],
        youtubeVideoId: 'kJQP7kiw5Fk',
        youtubeTitle: 'Apollo Carmix 30FX Mobile Concrete Mixer Demo',
        specs: {
            'Concrete Yield per Batch': '3.0 m³ (3,000 Liters)',
            'Drum Volume': '4,080 Liters',
            'Engine': 'Mahindra & Mahindra MCVNC35TI074CE5, 74.5 HP @ 2200 rpm, Water cooled, Turbo Charged',
            'Transmission': 'Hydrostatic 4x4',
            'Speed': 'Working: 0-10 km/h | Road: 0-27 km/h',
            'Shovel Capacity': '400 Liters',
            'Tyres': 'Off Road Type, 12.5-20 PR 12',
            'Steering': 'Hydraulic 3-Way (external radius: 4450 mm)',
            'Tanks Capacities': 'Water: 2x275 L | Diesel: 95 L | Hyd Oil: 70 L',
            'Operating Weight': '5,900 kg (Unladen, equally distributed on both axles)',
            'Electric System': '12 Volt, 180 Ah battery',
            'Chute': 'Slewing and hydraulically tilting',
            'Water System': 'Self contained Water Pump, Water Meter, Washing Outlet',
            'Gradeability': '30% Fully loaded (16-18 degrees)',
            'Driving Seat': 'Reversible seat with automatic inversion of hydraulic steering circuit'
        },
        features: [
            'Double Helical Arrangement with low inclination of drum for better mixing',
            'Height and inclination angle adjustable Ergonomic Panel, comfortable for operator',
            'Easily Accessible Engine compared to various other mixers available in the market',
            'V-Shape articulated bucket with Hydraulic Shutter Gate to avoid spillage & better loading'
        ],
        description: 'The Apollo Carmix 30FX delivers balanced performance and advanced automation for improved productivity, with a robust 3.0 m³ batch capacity.'
    },

    // 3. Apollo Carmix 46FX
    {
        id: 'carmix-46fx',
        name: 'Apollo Carmix 46FX Self-Loading Mobile Concrete Mixer',
        brand: 'Apollo Carmix (Italy JV)',
        category: 'carmix-mixers',
        categoryLabel: 'Self-Loading Mobile Mixers',
        type: '4x4 Self-Loading Mobile Mixer',
        tagline: '4.6 m³ Batch Yield with Reversible Seat & Mahindra 112 HP Turbo Engine',
        tonnage: 7.79,
        tonnageLabel: '4.6 m³ Batch Yield',
        enginePower: '112 HP Mahindra Turbo Diesel',
        bucketCapacity: '600 L Loading Shovel',
        fuelType: 'Diesel Off-Road',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/carmix-46fx.jpg',
        pdfBrochure: '/assets/docs/APOLLO 23FX.pdf',
        gallery: ['/assets/images/carmix-46fx.jpg'],
        youtubeVideoId: 'L_LUpnjgPso',
        youtubeTitle: 'Apollo Carmix 46FX On-Site Concrete Pouring',
        specs: {
            'Concrete Yield per Batch': '4.6 m³ (4,600 Liters)',
            'Drum Volume': '6,235 Liters',
            'Engine': 'Mahindra & Mahindra MCVNC35TI112CE5, 112 HP @ 2200 rpm, Water cooled, Turbo Charged',
            'Transmission': 'Hydrostatic 4x4',
            'Speed': 'Working: 0-9 km/h | Road: 0-26 km/h',
            'Shovel Capacity': '600 Liters with Hydraulic Gate',
            'Tyres': 'Off Road Type, 16/70-20 PR 16',
            'Steering': 'Hydraulic 3-Way (external radius: 4800 mm)',
            'Tanks Capacities': 'Water: 2x580 L | Diesel: 130 L | Hyd Oil: 85 L',
            'Operating Weight': '7,790 kg (Unladen, equally distributed on both axles)',
            'Electric System': '12 Volt, 180 Ah battery',
            'Chute': 'Slewing and hydraulically tilting',
            'Water System': 'Self contained Water Pump, Water Meter, Washing Outlet',
            'Gradeability': '30% Fully loaded (16-18 degrees)',
            'Driving Seat': 'Reversible seat with automatic inversion of hydraulic steering circuit'
        },
        features: [
            'Double Helical Arrangement with low inclination of drum for better mixing',
            'Height and inclination angle adjustable Ergonomic Panel, comfortable for operator',
            'Easily Accessible Engine compared to various other mixers available in the market',
            'V-Shape articulated bucket with Hydraulic Shutter Gate to avoid spillage & better loading'
        ],
        description: 'The flagship model in self-loading mixers, the Apollo Carmix 46FX is designed for large-scale concrete production with maximum durability and high-capacity output.'
    },

    // 4. Apollo Carmix 3.5 TT
    {
        id: 'carmix-35tt',
        name: 'Apollo Carmix 3.5 TT Mobile Concrete Mixer',
        brand: 'Apollo Carmix (Italy JV)',
        category: 'carmix-mixers',
        categoryLabel: 'Self-Loading Mobile Mixers',
        type: '3.5 m³ Off-Road Mobile Mixer',
        tagline: '3.5 m³ Concrete Yield with 270° Discharge for Canal & Bridge Work',
        tonnage: 7,
        tonnageLabel: '3.5 m³ Batch Yield',
        enginePower: '110 HP Perkins Diesel',
        bucketCapacity: '600 L Front Shovel',
        fuelType: 'Diesel',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/loader.png',
        pdfBrochure: '/assets/docs/carmix_catalog.pdf',
        gallery: ['/assets/images/loader.png'],
        youtubeVideoId: 'kJQP7kiw5Fk',
        youtubeTitle: 'Apollo Carmix 3.5 TT Canal Paving Demo',
        specs: {
            'Concrete Yield per Batch': '3.5 m³ (3,500 Liters)',
            'Drum Rotation': '270° Swivel Drum',
            'Engine Power': '110 HP @ 2200 rpm',
            'Drive System': 'Hydrostatic 4-Wheel Drive',
            'Weighing System': 'ProMix Electronic Weighing System',
            'Operating Weight': '7,400 kg (Unladen)',
            'Water System': 'Self-priming Hydraulic Water Pump (250 L/min)'
        },
        features: [
            'Ideal for canal lining, rural road paving, and remote bridge foundations',
            'Cab mounted JOYMIX single-handle control joystick',
            'Hydraulic shovel with grab bucket for aggregate loading',
            'Rear-mounted engine for optimal weight distribution on slopes'
        ],
        description: 'Compact 3.5 m³ self-loading mixer engineered for tough terrain, hilly roads, and irrigation canal projects requiring instant concrete production.'
    },

    // 3. Apollo In-Line Batching Plant ATP 60
    {
        id: 'apollo-atp60',
        name: 'Apollo In-Line Concrete Batching Plant ATP 60',
        brand: 'Apollo Inffratech',
        category: 'batching-plants',
        categoryLabel: 'Concrete Batching Plants',
        type: 'Horizontal In-Line RMC Batching Plant',
        tagline: '60 m³/hr Capacity with BHS Twin-Shaft Mixer & SIEMENS PLC Controls',
        tonnage: 60,
        tonnageLabel: '60 m³/hr Output',
        enginePower: '90 kW Total Connected Load',
        bucketCapacity: '1500/1000 L Mixer',
        fuelType: 'Electric Powered',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/excavator.png',
        pdfBrochure: '/assets/docs/ATP 45 TSC.pdf',
        gallery: ['/assets/images/excavator.png'],
        youtubeVideoId: '5qap5aO4i9A',
        youtubeTitle: 'Apollo ATP 60 In-Line Batching Plant Operation',
        specs: {
            'Plant Capacity': '60 m³/hour Compacted Concrete',
            'Mixer Type': 'Twin Shaft Mixer (BHS / SICOMA)',
            'Mixer Capacity': '1500 / 1000 Liters',
            'Aggregate Bins': '4 Inline Compartment Bins (80 m³ Total)',
            'Weighing System': 'S-Type Load Cells for High Accuracy',
            'Control Panel': 'Fully Automatic SIEMENS PLC + SCADA System',
            'Cement Silo': 'Twin 100-Ton Fly Ash & Cement Silos',
            'Discharge Height': '4.0 Meters for Transit Mixers'
        },
        features: [
            'Twin Shaft Mixer delivers fast 30-second homogeneous mixing cycles',
            'Independent electronic weighing hoppers for Aggregate, Cement, Water, and Admixtures',
            'Fully automated SIEMENS PLC SCADA control panel with real-time recipe management',
            'Inline aggregate storage bins with heavy-duty S-type load cell weighing conveyor belt',
            'Heavy structural steel frame designed for long service life and high wind resistance'
        ],
        description: 'The flagship RMC batching plant for ready-mix suppliers and highway contractors requiring continuous 60 m³/hr high-specification concrete.'
    },

    // 4. Apollo Compact Batching Plant ATP 30 / 31 PNC
    {
        id: 'apollo-atp30',
        name: 'Apollo Compact Series Batching Plant ATP 30 / 31 PNC',
        brand: 'Apollo Inffratech',
        category: 'batching-plants',
        categoryLabel: 'Concrete Batching Plants',
        type: 'Project-Based Compact Batching Plant',
        tagline: '30 m³/hr Compact Modular Plant with Rapid Setup & Pan Mixer',
        tonnage: 30,
        tonnageLabel: '30 m³/hr Output',
        enginePower: '45 kW Connected Load',
        bucketCapacity: '750/500 L Pan Mixer',
        fuelType: 'Electric',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/crane.png',
        pdfBrochure: '/assets/docs/ATP_31_PLC_pnc_9_23.pdf',
        gallery: ['/assets/images/crane.png'],
        youtubeVideoId: 'L_LUpnjgPso',
        youtubeTitle: 'Apollo ATP 31 PNC Compact Plant Fast Setup',
        specs: {
            'Concrete Output': '30 m³/hour Continuous',
            'Aggregate Storage Bins': '4 Compartment Bins (16 m³ Total)',
            'Mixer Type': 'High-Efficiency PAN Mixer with Replaceable Wear Plates',
            'Mixer Capacity': '750 / 500 Liters',
            'Aggregate Weighing': '4 Electromagnetic Load Cells',
            'Control Panel': 'Microprocessor / PLC Control Panel',
            'Installation Area': 'Minimal Footprint (Ideal for restricted sites)',
            'Mobility': 'Modular pre-wired sub-assemblies for quick shifting'
        },
        features: [
            'Optimized compact design requires minimal foundation civil work',
            'Pre-wired modular structure allows setup in less than 2 days',
            'Pan mixer equipped with anti-wear lining plates and emergency manual discharge',
            'Feeder screen included to protect weighing bin from oversized stones'
        ],
        description: 'Specially engineered for urban building construction, bridge piers, and fast-track projects where site footprint is restricted.'
    },

    // 5. Apollo Fixed-Form Concrete Road Paver
    {
        id: 'apollo-fixed-paver',
        name: 'Apollo Fixed-Form Concrete Road Paver',
        brand: 'Apollo Inffratech',
        category: 'road-pavers',
        categoryLabel: 'Concrete Road Pavers',
        type: 'Heavy Duty Fixed-Form Road Paver',
        tagline: 'Modular Paving Widths (3.75m to 7.5m) for Highway & Runway Slab Paving',
        tonnage: 12,
        tonnageLabel: 'Up to 7.5m Width',
        enginePower: '35 HP Electric / Diesel Drive',
        bucketCapacity: 'Triple Roller Tube System',
        fuelType: 'Diesel / Electric Dual Option',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/excavator.png',
        pdfBrochure: '/assets/docs/fixed-Form-Concrete-Road-Paver.pdf',
        gallery: ['/assets/images/excavator.png'],
        youtubeVideoId: 'tgbNymZ7vqY',
        youtubeTitle: 'Apollo Fixed Form Concrete Road Paver Paving Highway',
        specs: {
            'Paving Width Options': '3.75m, 4.5m, 5.5m, 7.5 meters',
            'Paving Thickness': 'Up to 350 mm',
            'Roller Finishing Tube': 'Triple Roller Tube Finishing System',
            'Vibration System': 'High-Frequency Needle Vibrators',
            'Travel Speed': '0 to 1.5 meters/min Paving Speed',
            'Frame Type': 'Heavy-Duty Rigid Box Steel Truss Structure'
        },
        features: [
            'Precision paving for concrete highways, airport aprons, and industrial floors',
            'Triple roller tube system ensures smooth surface finish and dense compaction',
            'Cost-effective alternative to slipform pavers with lower capital investment',
            'Customizable width extension modules for varied lane widths'
        ],
        description: 'Engineered for contractors paving rigid PQC (Pavement Quality Concrete) roads with high precision, minimal maintenance, and long service durability.'
    },

    // 6. Apollo HEM Slip-Form Concrete Road Paver
    {
        id: 'apollo-slipform-paver',
        name: 'Apollo HEM Slip-Form Crawler Concrete Road Paver',
        brand: 'Apollo Inffratech',
        category: 'road-pavers',
        categoryLabel: 'Concrete Road Pavers',
        type: 'Hydraulic Crawler Slip-Form Paver',
        tagline: 'High-Precision Track Paver with 3D Automatic Grade & String Line Sensors',
        tonnage: 28,
        tonnageLabel: 'Up to 9.5m Width',
        enginePower: '240 HP Cummins Diesel',
        bucketCapacity: 'Hydraulic Compactor Bar',
        fuelType: 'Diesel Tier 4',
        status: 'Available On Order',
        badgeColor: 'amber',
        mainImage: '/assets/images/crane.png',
        pdfBrochure: '/assets/docs/fixed-Form-Concrete-Road-Paver.pdf',
        gallery: ['/assets/images/crane.png'],
        youtubeVideoId: 'kJQP7kiw5Fk',
        youtubeTitle: 'Apollo HEM Slip Form Paver Expressway Demo',
        specs: {
            'Paving Width': '5.5m, 7.5m, 9.5 meters',
            'Crawler Tracks': '4 Hydraulically Driven Crawler Tracks',
            'Paving Speed': 'Up to 1.0 meter/min',
            'Steering Control': 'Automatic String Line & 3D Laser Grade Control',
            'Compaction': 'Hydraulic Heavy-Duty Compactor Bar & Vibrators',
            'Engine': 'Cummins 240 HP Heavy Duty Diesel'
        },
        features: [
            'Track-mounted crawler technology for zero-side-form continuous paving',
            'Automatic steering and elevation sensors deliver smooth international surface ratings',
            'Variable width modular frame for rapid job site reconfiguration'
        ],
        description: 'Premier heavy slip-form paver for national highways, expressway corridors, and airport runway paving.'
    },

    // 7. Apollo Zenith Concrete Block & Brick Machine
    {
        id: 'apollo-zenith-block',
        name: 'Apollo Zenith Automatic Concrete Block & Paver Machine',
        brand: 'Apollo Zenith (Germany JV)',
        category: 'precast-equipment',
        categoryLabel: 'Precast & Block Plants',
        type: 'Automatic Concrete Paver & Brick Plant',
        tagline: 'German Engineering for Paver Blocks, Hollow Blocks & Fly Ash Bricks',
        tonnage: 18,
        tonnageLabel: 'High Capacity Production',
        enginePower: '65 kW German Vibration System',
        bucketCapacity: 'Multi-Mold Interchangeable',
        fuelType: 'Electric Automated',
        status: 'In Stock',
        badgeColor: 'green',
        mainImage: '/assets/images/loader.png',
        pdfBrochure: '/assets/docs/Apollo Inffratech Group Profile.pdf',
        gallery: ['/assets/images/loader.png'],
        youtubeVideoId: '5qap5aO4i9A',
        youtubeTitle: 'Apollo Zenith German Concrete Block Machine Demo',
        specs: {
            'Product Capability': 'Paver Blocks, Hollow Blocks, Solid Blocks, Fly Ash Bricks',
            'Technology': 'Zenith German High-Vibration Compaction System',
            'Operation': 'Fully Automatic PLC Touch-Screen System',
            'Pallet Size': '1400 x 1100 mm',
            'Cycle Time': '12 to 18 seconds per pallet'
        },
        features: [
            'German precision engineering combined with robust Indian manufacturing cost benefits',
            'Produces high-density paver blocks with superior compressive strength',
            'Customizable molds for interlocking pavers, kerbstones, and hollow blocks'
        ],
        description: 'Joint venture technology with Zenith Germany, offering high-volume automatic paver block and brick production.'
    },

    // 8. Apollo HawkeyePedershaab Concrete Pipe & Box Culvert Machine
    {
        id: 'apollo-pipe-plant',
        name: 'Apollo HawkeyePedershaab Concrete Pipe & Box Culvert Machine',
        brand: 'Apollo HawkeyePedershaab (USA JV)',
        category: 'precast-equipment',
        categoryLabel: 'Precast & Block Plants',
        type: 'Vertical Vibro-Cast Concrete Pipe Plant',
        tagline: 'Vertical Vibro-Cast RCC Pipes (NP2/NP3/NP4) & Precast Box Culverts',
        tonnage: 35,
        tonnageLabel: 'Heavy Precast Production',
        enginePower: '110 kW Hydraulic Vibro System',
        bucketCapacity: 'Pipes up to 3000 mm Dia',
        fuelType: 'Electric Hydraulic',
        status: 'Available On Order',
        badgeColor: 'amber',
        mainImage: '/assets/images/excavator.png',
        pdfBrochure: '/assets/docs/Apollo Inffratech Group Profile.pdf',
        gallery: ['/assets/images/excavator.png'],
        youtubeVideoId: 'L_LUpnjgPso',
        youtubeTitle: 'Apollo HawkeyePedershaab Vertical Vibro Pipe Machine',
        specs: {
            'Product Capability': 'RCC Pipes (NP2, NP3, NP4), Box Culverts, Manhole Risers, U-Drains',
            'Pipe Diameters': '300 mm to 3,000 mm',
            'Casting Method': 'Vertical Vibro-Cast Core Vibration',
            'Joint Venture': 'Apollo Inffratech & HawkeyePedershaab (USA / Denmark)'
        },
        features: [
            'Vertical vibro-casting technology delivers high density and zero leakage RCC pipes',
            'Instant demolding system maximizes daily production output',
            'Meets international infrastructure standards for highway drainage culverts'
        ],
        description: 'World-leading precast concrete pipe and box culvert machinery for smart cities, storm water drains, and highway projects.'
    }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
    {
        id: 1,
        quote: "We purchased 4 units of Apollo Carmix 46FX self-loading mixers for our mountain road project. The 270° drum swivel and on-board electronic weigh printer allowed us to pour certified concrete in places where ready-mix transit trucks couldn't reach!",
        clientName: "Rajesh Sharma",
        designation: "General Manager Equipment",
        company: "National Highway Infra Developers",
        rating: 5,
        location: "Gujarat & North India Operations",
        verified: true
    },
    {
        id: 2,
        quote: "Harish Bhikan Bagul and the Apollo Concrete Solutions team provided top-notch service for our ATP 60 In-Line Batching Plant. The twin-shaft mixer gives us consistent 60 m³/hr output day after day.",
        clientName: "Vikramaditya Rao",
        designation: "Managing Director",
        company: "Apex Ready Mix Concrete Pvt Ltd",
        rating: 5,
        location: "Pune / Mumbai Expressway Corridor",
        verified: true
    },
    {
        id: 3,
        quote: "The Apollo Fixed-Form Paver has laid over 45 kilometers of rigid concrete roads for our township project with flawless surface smoothness and minimal maintenance costs.",
        clientName: "Sanjay Deshmukh",
        designation: "Chief Project Coordinator",
        company: "Deshmukh Infrastructure & Housing",
        rating: 5,
        location: "Maharashtra Infrastructure Zone",
        verified: true
    }
];

export const YOUTUBE_SHOWCASE: VideoShowcaseItem[] = [
    {
        id: 'vid-1',
        youtubeId: 'L_LUpnjgPso',
        title: 'Apollo Carmix 46FX Self-Loading Mobile Mixer Demo',
        category: 'Carmix Mixers',
        duration: '04:15',
        thumbnail: '/assets/images/carmix-46fx.jpg',
        description: 'Watch the 4.6 m³ self-loading mixer weigh, mix, and pour concrete on an active job site.'
    },
    {
        id: 'vid-2',
        youtubeId: '5qap5aO4i9A',
        title: 'Apollo ATP 60 In-Line Concrete Batching Plant in Action',
        category: 'Batching Plants',
        duration: '05:40',
        thumbnail: '/assets/images/excavator.png',
        description: 'High-speed 60 m³/hr continuous concrete mixing with BHS twin-shaft mixer technology.'
    },
    {
        id: 'vid-3',
        youtubeId: 'tgbNymZ7vqY',
        title: 'Apollo Fixed-Form Concrete Road Paver Paving Highway',
        category: 'Road Pavers',
        duration: '03:50',
        thumbnail: '/assets/images/crane.png',
        description: 'Precision PQC concrete highway paving with triple roller tube finishing.'
    }
];
