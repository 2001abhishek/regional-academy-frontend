import { Metadata } from "next"
import { Search, SlidersHorizontal, GraduationCap } from "lucide-react"
import { CollegeWideCard, CollegeCardData } from "@/components/popular-colleges/college-wide-card"

export const metadata: Metadata = {
    title: "Popular Colleges & Universities | Regional Academy",
    description:
        "Explore top colleges and universities across India. Compare courses, fees, placements, and more. Find the right institution for your career.",
}

// All colleges data — will grow as you add more
const allColleges: CollegeCardData[] = [
    {
        name: "KIIT University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "30,000+ Students",
        salary: "Avg. 6-8 LPA",
        image: "/popular-colleges/KIIT-UNIVERSITY.png",
        slug: "kiit-university-bhubaneswar",
        country: "india",
        type: "university",
        rating: 4.5,
        affiliation: "NAAC A++",
        description:
            "Kalinga Institute of Industrial Technology (KIIT) is a premier deemed-to-be university ranked 27th overall by NIRF 2025, offering world-class education across engineering, management, law, and medical sciences.",
        tags: ["Deemed University", "NIRF #27"],
    },
    {
        name: "SOA University (Siksha 'O' Anusandhan)",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "20,000+ Students",
        salary: "Avg. 4-6 LPA",
        image: "/popular-colleges/SOA-UNIVERSITY.png",
        slug: "soa-university-bhubaneswar",
        country: "india",
        type: "university",
        rating: 4.2,
        affiliation: "NAAC A++",
        description:
            "Siksha 'O' Anusandhan (SOA) is a deemed-to-be university known for its strong emphasis on research and innovation, offering programs in engineering, medicine, pharmacy, and management.",
        tags: ["Deemed University", "Research Focused"],
    },
    {
        name: "Birla Global University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "5,000+ Students",
        salary: "Avg. 5-7 LPA",
        image: "/popular-colleges/BIRLA-GLOBAL-UNIVERSITY.png",
        slug: "birla-global-university",
        country: "india",
        type: "university",
        rating: 4.0,
        affiliation: "NAAC B",
        description:
            "Birla Global University (BGU), Bhubaneswar focuses on management, law, communication, and engineering with a fully residential campus and strong corporate connections.",
        tags: ["Private University"],
    },
    {
        name: "C V Raman Global University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "10,000+ Students",
        salary: "Avg. 4.5-6.5 LPA",
        image: "/popular-colleges/C-V-RAMANA-GLOBAL-UNIVERSITY.png",
        slug: "c-v-raman-global-university",
        country: "india",
        type: "university",
        rating: 3.8,
        affiliation: "UGC",
        description:
            "C.V. Raman Global University offers a wide range of technical and management programs with a focus on building industry-ready professionals.",
        tags: ["Private University"],
    },
    {
        name: "Silicon University",
        location: "Bhubaneswar, Odisha | UGC",
        duration: "4 Years",
        students: "8,000+ Students",
        salary: "Avg. 5-8 LPA",
        image: "/popular-colleges/SILICON-UNIVERSITY.png",
        slug: "silicon-university",
        country: "india",
        type: "university",
        rating: 4.1,
        affiliation: "UGC",
        description:
            "Silicon University is a well-regarded technology-focused institution in Odisha known for strong placement records and modern campus facilities.",
        tags: ["Private University", "Tech Focused"],
    },
    {
        name: "DRIEMS University",
        location: "Cuttack, Odisha | UGC",
        duration: "4 Years",
        students: "5,000+ Students",
        salary: "Avg. 3.5-5 LPA",
        image: "/popular-colleges/DRIMS-UNIVERSITY.png",
        slug: "driems-university",
        country: "india",
        type: "university",
        rating: 4.0,
        affiliation: "NAAC A",
        description:
            "DRIEMS University is a premier private technical university in Cuttack with a sprawling 160-acre campus, known for its Knowledge Garden library and Career Advisory Cell.",
        tags: ["Private University", "NAAC A"],
    },
    {
        name: "Lovely Professional University",
        location: "Jalandhar, Punjab | UGC",
        duration: "4 Years",
        students: "50,000+ Students",
        salary: "Avg. 6-10 LPA",
        image: "/popular-colleges/LPU.png",
        slug: "lovely-professional-university",
        country: "india",
        type: "university",
        rating: 4.3,
        affiliation: "NAAC A++",
        description:
            "Lovely Professional University (LPU) is one of the largest single-campus universities in India, offering 150+ programs across engineering, management, design, sciences, and more. Known for its vibrant campus life and world-class placement record.",
        tags: ["Private University", "NIRF Ranked", "Mega Campus"],
    },
    {
  name: "GIET Khordha",
  location: "Khordha, Odisha | AICTE",
  duration: "4 Years",
  students: "5,000+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/giet-khordha.png",
  slug: "giet-khordha",
  country: "india",
  type: "college",
  rating: 4.0,
  affiliation: "AICTE Approved",
  description:
    "GIET Khordha is a leading engineering institution in Odisha offering undergraduate and postgraduate programs in engineering, management and applied sciences with strong industry exposure.",
  tags: ["Engineering College", "AICTE Approved", "Odisha"],
},
{
  name: "Government Engineering College (GEC) Autonomous",
  location: "Bhubaneswar, Odisha | BPUT",
  duration: "4 Years",
  students: "4,000+ Students",
  salary: "Avg. 4-7 LPA",
  image: "/popular-colleges/gec-autonomous.png",
  slug: "gec-autonomous",
  country: "india",
  type: "college",
  rating: 4.1,
  affiliation: "Autonomous | AICTE Approved",
  description:
    "Government Engineering College (GEC) Autonomous is a reputed public engineering institution in Odisha offering undergraduate and postgraduate programs in core engineering disciplines. The college is known for academic excellence, experienced faculty, and consistent placement performance.",
  tags: ["Government College", "Autonomous", "Engineering"],
},
{
  name: "Aryan Institute of Engineering & Technology",
  location: "Bhubaneswar, Odisha | BPUT",
  duration: "4 Years",
  students: "3,000+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/aryan-bhubaneswar.png",
  slug: "aryan-bhubaneswar",
  country: "india",
  type: "college",
  rating: 4.0,
  affiliation: "AICTE Approved | BPUT Affiliated",
  description:
    "Aryan Institute of Engineering & Technology, Bhubaneswar is a recognized private engineering institution offering undergraduate programs in core technical disciplines. The institute focuses on practical learning, industry exposure, and skill-based education to prepare students for competitive careers.",
  tags: ["Private College", "Engineering", "AICTE Approved"],
},
{
  name: "Ajay Binay Institute of Technology (ABIT)",
  location: "Cuttack, Odisha | BPUT",
  duration: "4 Years",
  students: "4,000+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/abit-cuttack.png",
  slug: "abit-cuttack",
  country: "india",
  type: "college",
  rating: 4.1,
  affiliation: "AICTE Approved | BPUT Affiliated",
  description:
    "Ajay Binay Institute of Technology (ABIT), Cuttack is a well-known private engineering college offering undergraduate programs in engineering and technology. The institute emphasizes practical learning, innovation, and industry-oriented training to enhance students’ career opportunities.",
  tags: ["Private College", "Engineering", "AICTE Approved"],
},
{
  name: "GIET University",
  location: "Gunupur, Odisha | UGC",
  duration: "4 Years",
  students: "8,000+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/giet-university.png",
  slug: "giet-university",
  country: "india",
  type: "university",
  rating: 4.2,
  affiliation: "UGC Approved | NAAC Accredited",
  description:
    "GIET University, Gunupur is a recognized private university in Odisha offering undergraduate, postgraduate, and doctoral programs in engineering, management, pharmacy, agriculture, and sciences. The university is known for its academic excellence, modern infrastructure, and strong placement support.",
  tags: ["Private University", "Engineering", "NAAC Accredited"],
},
{
  name: "XIM University",
  location: "Bhubaneswar, Odisha | UGC",
  duration: "2-4 Years",
  students: "5,000+ Students",
  salary: "Avg. 8-15 LPA",
  image: "/popular-colleges/xim-university.png",
  slug: "xim-university",
  country: "india",
  type: "university",
  rating: 4.5,
  affiliation: "UGC Approved | NAAC A++",
  description:
    "XIM University, Bhubaneswar is a premier private university known for excellence in management, business, law, communications, and allied disciplines. With strong industry connections, experienced faculty, and consistent placement records, the university ranks among top institutions in Eastern India.",
  tags: ["Private University", "Management", "NAAC A++"],
},
{
  name: "IMI Bhubaneswar",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "2 Years",
  students: "600+ Students",
  salary: "Avg. 8-12 LPA",
  image: "/popular-colleges/imi-bhubaneswar.png",
  slug: "imi-bhubaneswar",
  country: "india",
  type: "institute",
  rating: 4.4,
  affiliation: "AICTE Approved",
  description:
    "International Management Institute (IMI) Bhubaneswar is a leading business school in Eastern India offering AICTE-approved PGDM programs. Known for its rigorous curriculum, corporate interface, and strong placement performance, IMI Bhubaneswar provides quality management education with global exposure.",
  tags: ["Business School", "PGDM", "AICTE Approved"],
},
{
  name: "United School of Business Management (USBM)",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "2-3 Years",
  students: "1,000+ Students",
  salary: "Avg. 5-8 LPA",
  image: "/popular-colleges/usb-m.png",
  slug: "usb-m",
  country: "india",
  type: "institute",
  rating: 4.1,
  affiliation: "AICTE Approved",
  description:
    "United School of Business Management (USBM) is a reputed management institute in Bhubaneswar offering MBA, PGDM, and other professional programs. The institute is known for its industry-oriented curriculum, experienced faculty, and consistent placement support across various sectors.",
  tags: ["Management Institute", "MBA", "AICTE Approved"],
},
{
  name: "ODM Business School",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "2 Years",
  students: "1,500+ Students",
  salary: "Avg. 4-7 LPA",
  image: "/popular-colleges/odm.png",
  slug: "odm-business-school",
  country: "india",
  type: "institute",
  rating: 4.0,
  affiliation: "AICTE Approved",
  description:
    "ODM Business School, Bhubaneswar is a growing management institute offering MBA and other professional programs. The institute focuses on skill-based education, corporate exposure, personality development, and strong industry connections to enhance student placements.",
  tags: ["MBA", "Management Institute", "AICTE Approved"],
},
{
  name: "Raajdhani Engineering College",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "4 Years",
  students: "2,500+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/rec.png",
  slug: "raajdhani-engineering-college",
  country: "india",
  type: "college",
  rating: 3.8,
  affiliation: "BPUT & AICTE Approved",
  description:
    "Raajdhani Engineering College (REC), Bhubaneswar is a reputed private engineering institution offering undergraduate programs in various engineering disciplines. The college focuses on industry-oriented curriculum, practical exposure, and placement training to enhance student career growth.",
  tags: ["Engineering College", "BPUT Affiliated", "AICTE Approved"],
},
{
  name: "GIET Bhubaneswar",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "2-4 Years",
  students: "1,500+ Students",
  salary: "Avg. 4-7 LPA",
  image: "/popular-colleges/giet-bbsr.png",
  slug: "giet-bhubaneswar",
  country: "india",
  type: "college",
  rating: 4.0,
  affiliation: "BPUT & AICTE Approved",
  description:
    "GIET Bhubaneswar is a professional institute offering programs in engineering, management, and technology. The campus focuses on practical learning, industry exposure, skill development, and placement-oriented training to prepare students for competitive careers.",
  tags: ["Engineering", "Management", "AICTE Approved"],
},
{
  name: "Biju Patnaik Institute of Information Technology & Management (BIITM)",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "2-4 Years",
  students: "1,000+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/biitm-bhubaneswar.png",
  slug: "biitm-bhubaneswar",
  country: "india",
  type: "institute",
  rating: 3.9,
  affiliation: "BPUT & AICTE Approved",
  description:
    "Biju Patnaik Institute of Information Technology & Management (BIITM), Bhubaneswar is a professional institute offering programs in engineering, computer applications, and management. The institute focuses on technical skill development, practical learning, and industry-oriented training.",
  tags: ["Engineering", "Management", "AICTE Approved"],
},
{
  name: "NIIS Institute of Business Administration (NIIS)",
  location: "Bhubaneswar, Odisha | AICTE",
  duration: "2-3 Years",
  students: "2,000+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/niis-bhubaneswar.png",
  slug: "niis-bhubaneswar",
  country: "india",
  type: "institute",
  rating: 4.0,
  affiliation: "Utkal University & AICTE Approved",
  description:
    "NIIS Institute of Business Administration, Bhubaneswar is a reputed institute offering programs in management, commerce, computer applications, and allied fields. The institute emphasizes practical exposure, industry collaboration, and holistic student development.",
  tags: ["Management", "Commerce", "AICTE Approved"],
},
{
  name: "Amity University",
  location: "Noida, Uttar Pradesh | UGC",
  duration: "3-4 Years",
  students: "1,00,000+ Students",
  salary: "Avg. 5-12 LPA",
  image: "/popular-colleges/amity-university.png",
  slug: "amity-university",
  country: "india",
  type: "university",
  rating: 4.3,
  affiliation: "UGC Approved | NAAC A+",
  description:
    "Amity University is a leading private university in India offering a wide range of undergraduate, postgraduate, and doctoral programs across engineering, management, law, design, and sciences. Known for its global exposure, modern infrastructure, and strong placement network.",
  tags: ["Private University", "NAAC A+", "Global Exposure"],
},
{
  name: "SRM Institute of Science and Technology (SRM University)",
  location: "Chennai, Tamil Nadu | UGC",
  duration: "3-4 Years",
  students: "50,000+ Students",
  salary: "Avg. 6-12 LPA",
  image: "/popular-colleges/srm-university.png",
  slug: "srm-university",
  country: "india",
  type: "university",
  rating: 4.4,
  affiliation: "UGC Approved | NAAC A++",
  description:
    "SRM Institute of Science and Technology (SRM University) is a leading private university in India offering programs in engineering, management, medicine, science, and humanities. The university is known for its strong placement record, global collaborations, research focus, and modern campus infrastructure.",
  tags: ["Private University", "NAAC A++", "NIRF Ranked"],
},
{
  name: "Birla Institute of Technology",
  location: "Ranchi, Jharkhand | UGC",
  duration: "3-4 Years",
  students: "10,000+ Students",
  salary: "Avg. 7-14 LPA",
  image: "/popular-colleges/birla-institute-of-technology.png",
  slug: "birla-institute-of-technology",
  country: "india",
  type: "university",
  rating: 4.5,
  affiliation: "UGC Approved | NAAC A",
  description:
    "Birla Institute of Technology (BIT Mesra) is one of India’s premier engineering and technology institutes offering undergraduate, postgraduate, and doctoral programs in engineering, management, sciences, and architecture. Known for academic excellence, strong alumni network, and excellent placement records.",
  tags: ["Engineering", "Deemed University", "NIRF Ranked"],
},
{
  name: "Manipal Academy of Higher Education (Manipal University)",
  location: "Manipal, Karnataka | UGC",
  duration: "3-4 Years",
  students: "30,000+ Students",
  salary: "Avg. 6-12 LPA",
  image: "/popular-colleges/manipal-university.png",
  slug: "manipal-university",
  country: "india",
  type: "university",
  rating: 4.5,
  affiliation: "UGC Approved | NAAC A++",
  description:
    "Manipal Academy of Higher Education (MAHE), popularly known as Manipal University, is a leading deemed-to-be university in India offering programs in engineering, medicine, management, sciences, and humanities. The university is recognized for academic excellence, global collaborations, and strong placement opportunities.",
  tags: ["Deemed University", "NAAC A++", "Global Campus"],
},
{
  name: "KL University (KLEF)",
  location: "Vijayawada, Andhra Pradesh | UGC",
  duration: "3-4 Years",
  students: "20,000+ Students",
  salary: "Avg. 5-10 LPA",
  image: "/popular-colleges/kl-university.png",
  slug: "kl-university",
  country: "india",
  type: "university",
  rating: 4.3,
  affiliation: "Deemed to be University | NAAC A++",
  description:
    "KL University (Koneru Lakshmaiah Education Foundation) is a renowned deemed-to-be university offering programs in engineering, management, pharmacy, law, and sciences. The university focuses on innovation, research-driven learning, industry exposure, and strong placement support.",
  tags: ["Deemed University", "NAAC A++", "Engineering & Management"],
},
{
  name: "NMIMS (Narsee Monjee Institute of Management Studies)",
  location: "Mumbai, Maharashtra | UGC",
  duration: "3-4 Years",
  students: "25,000+ Students",
  salary: "Avg. 8-18 LPA",
  image: "/popular-colleges/nmims.png",
  slug: "nmims",
  country: "india",
  type: "university",
  rating: 4.6,
  affiliation: "Deemed to be University | NAAC A+",
  description:
    "Narsee Monjee Institute of Management Studies (NMIMS) is one of India’s leading private deemed-to-be universities, known for excellence in management, engineering, law, commerce, and other professional programs. NMIMS is highly regarded for its strong corporate connections, academic rigor, and impressive placement records.",
  tags: ["Deemed University", "Top MBA College", "Corporate Exposure"],
},
{
  name: "Parul University",
  location: "Vadodara, Gujarat | UGC",
  duration: "3-4 Years",
  students: "35,000+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/parul-university.png",
  slug: "parul-university",
  country: "india",
  type: "university",
  rating: 4.2,
  affiliation: "UGC Approved | NAAC A++",
  description:
    "Parul University is a multidisciplinary private university offering programs in engineering, management, pharmacy, medical sciences, design, and humanities. The university is known for its modern infrastructure, global collaborations, diverse student community, and strong industry exposure.",
  tags: ["Private University", "NAAC A++", "Multidisciplinary Campus"],
},
{
  name: "JSS Academy of Higher Education & Research (JSS University)",
  location: "Mysuru, Karnataka | UGC",
  duration: "3-5 Years",
  students: "12,000+ Students",
  salary: "Avg. 5-9 LPA",
  image: "/popular-colleges/jss-university.png",
  slug: "jss-university",
  country: "india",
  type: "university",
  rating: 4.3,
  affiliation: "Deemed to be University | NAAC A+",
  description:
    "JSS Academy of Higher Education & Research (JSS University) is a reputed deemed-to-be university known for excellence in medical sciences, pharmacy, health sciences, management, and life sciences programs. The institution focuses on research, innovation, and quality education with strong academic standards.",
  tags: ["Deemed University", "Health Sciences", "NAAC A+"],
},
{
  name: "XIMB University",
  location: "Bhubaneswar, Odisha | UGC",
  duration: "2-4 Years",
  students: "3,000+ Students",
  salary: "Avg. 8-18 LPA",
  image: "/popular-colleges/ximb.png",
  slug: "ximb-university",
  country: "india",
  type: "university",
  rating: 4.5,
  affiliation: "NAAC A++",
  description:
    "Xavier Institute of Management, Bhubaneswar (XIMB) is one of India’s premier management institutions, known for excellence in MBA and executive programs with strong corporate placements.",
  tags: ["Private University", "Top MBA College", "NAAC A++"],
},
{
  name: "Dreams University",
  location: "Cuttack, Odisha | UGC",
  duration: "3-4 Years",
  students: "2,000+ Students",
  salary: "Avg. 4-7 LPA",
  image: "/popular-colleges/dreams.png",
  slug: "dreams-university",
  country: "india",
  type: "university",
  rating: 3.9,
  affiliation: "UGC Approved",
  description:
    "Dreams University offers engineering, management and applied science programs with a focus on career-oriented education and industry exposure.",
  tags: ["Private University", "Engineering", "Management"],
},
{
  name: "RCM Bhubaneswar",
  location: "Bhubaneswar, Odisha | UGC",
  duration: "3 Years",
  students: "1,500+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/rcm.png",
  slug: "rcm-bhubaneswar",
  country: "india",
  type: "institute",
  rating: 4.0,
  affiliation: "UGC Approved",
  description:
    "Regional College of Management (RCM) Bhubaneswar is known for quality management and IT programs with strong placement assistance.",
  tags: ["Management College", "MBA", "IT Programs"],
},
{
  name: "GITA University",
  location: "Bhubaneswar, Odisha | UGC Approved",
  duration: "4 Years",
  students: "4,500+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/gita-university.png",
  slug: "gita-university",
  country: "india",
  type: "university",
  rating: 4.2,
  affiliation: "UGC | NAAC Accredited",
  description:
    "GITA University, Bhubaneswar is a leading private university offering undergraduate and postgraduate programs in engineering, management, computer applications, and sciences. The university is known for its modern campus infrastructure, industry-oriented curriculum, and strong placement support.",
  tags: ["Private University", "Engineering", "NAAC Accredited"],
},
{
  name: "Sparsh Hospital",
  location: "Bhubaneswar, Odisha",
  duration: "Medical Programs",
  students: "500+ Students",
  salary: "Industry Based",
  image: "/popular-colleges/sparsh.png",
  slug: "sparsh-hospital",
  country: "india",
  type: "medical",
  rating: 4.1,
  affiliation: "Healthcare Institution",
  description:
    "Sparsh Hospital provides advanced healthcare services and practical medical training facilities.",
  tags: ["Healthcare", "Medical", "Hospital Training"],
},
{
  name: "KIT Berhampur",
  location: "Berhampur, Odisha | BPUT",
  duration: "4 Years",
  students: "2,500+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/kit-berhampur.png",
  slug: "kit-berhampur",
  country: "india",
  type: "college",
  rating: 4.0,
  affiliation: "BPUT Affiliated",
  description:
    "Kalam Institute of Technology (KIT), Berhampur offers engineering and technical education with modern campus facilities.",
  tags: ["Engineering College", "BPUT", "Technical Education"],
},
{
  name: "Srusti Academy of Management",
  location: "Bhubaneswar, Odisha | UGC",
  duration: "2-3 Years",
  students: "1,200+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/srusti-academy.png",
  slug: "srusti-academy-of-management",
  country: "india",
  type: "institute",
  rating: 4.1,
  affiliation: "UGC Approved",
  description:
    "Srusti Academy of Management is a reputed institute in Bhubaneswar offering MBA and management programs with industry-oriented curriculum and strong placement support.",
  tags: ["Management Institute", "MBA", "UGC Approved"],
},
{
  name: "Einstein Academy of Technology and Management",
  location: "Bhubaneswar, Odisha | BPUT",
  duration: "4 Years",
  students: "1,000+ Students",
  salary: "Avg. 3-6 LPA",
  image: "/popular-colleges/einstein-academy.png",
  slug: "einstein-academy-of-technology-and-management",
  country: "india",
  type: "college",
  rating: 3.9,
  affiliation: "BPUT Affiliated",
  description:
    "Einstein Academy of Technology and Management is a technical institution in Bhubaneswar offering undergraduate engineering programs with a focus on practical learning, skill development, and industry exposure.",
  tags: ["Engineering College", "BPUT Affiliated", "Technical Institute"],
},
{
  name: "GITA Autonomous College",
  location: "Bhubaneswar, Odisha | Autonomous",
  duration: "4 Years",
  students: "3,000+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/gita-autonomous.png",
  slug: "gita-autonomous-college",
  country: "india",
  type: "college",
  rating: 4.2,
  affiliation: "Autonomous | BPUT",
  description:
    "GITA Autonomous College (Gandhi Institute for Technological Advancement) is a reputed engineering institution in Bhubaneswar offering undergraduate and postgraduate programs with strong industry collaboration and placement support.",
  tags: ["Autonomous College", "Engineering", "BPUT Affiliated"],
},
{
  name: "Silicon Institute of Technology",
  location: "Bhubaneswar, Odisha | Autonomous",
  duration: "4 Years",
  students: "4,000+ Students",
  salary: "Avg. 5-10 LPA",
  image: "/popular-colleges/silicon-institute.png",
  slug: "silicon-institute-of-technology",
  country: "india",
  type: "college",
  rating: 4.4,
  affiliation: "Autonomous | NAAC A",
  description:
    "Silicon Institute of Technology is a leading autonomous engineering institution in Bhubaneswar known for academic excellence, strong placement records, and industry-oriented programs in engineering and technology.",
  tags: ["Autonomous College", "Engineering", "NAAC Accredited"],
},
{
  name: "NIST University, Berhampur",
  location: "Berhampur, Odisha | Private University",
  duration: "4 Years",
  students: "6,000+ Students",
  salary: "Avg. 4-9 LPA",
  image: "/popular-colleges/nist-university.png",
  slug: "nist-university-berhampur",
  country: "india",
  type: "university",
  rating: 4.3,
  affiliation: "UGC Approved | NAAC Accredited",
  description:
    "NIST University, Berhampur is a well-established private university known for its strong foundation in engineering, management, and science programs. The university emphasizes research, innovation, and industry-focused education with consistent placement performance.",
  tags: ["Private University", "Engineering", "Research Focused"],
},
{
  name: "ASBM University",
  location: "Bhubaneswar, Odisha | Private University",
  duration: "3-4 Years",
  students: "2,500+ Students",
  salary: "Avg. 4-8 LPA",
  image: "/popular-colleges/asbm-university.png",
  slug: "asbm-university",
  country: "india",
  type: "university",
  rating: 4.2,
  affiliation: "UGC Approved | AICTE Approved",
  description:
    "ASBM University, Bhubaneswar is a reputed private university known for its strong focus on management, business analytics, and commerce programs. The university emphasizes industry-oriented education, corporate exposure, and professional skill development.",
  tags: ["Private University", "Management", "Business Analytics"],
},
{
  name: "Trident Academy of Technology",
  location: "Bhubaneswar, Odisha | AICTE Approved",
  duration: "4 Years",
  students: "3,000+ Students",
  salary: "Avg. 3-7 LPA",
  image: "/popular-colleges/trident-academy.png",
  slug: "trident-academy-of-technology",
  country: "india",
  type: "college",
  rating: 4.0,
  affiliation: "BPUT | NAAC Accredited",
  description:
    "Trident Academy of Technology, Bhubaneswar is a leading private engineering college offering undergraduate and postgraduate programs in engineering and management. The institute is known for quality technical education, campus infrastructure, and placement support.",
  tags: ["Engineering College", "Private College", "BPUT Affiliated"],
},
{
  name: "Indian Institute of Management (IIM)",
  location: "Multiple Campuses Across India | Government of India",
  duration: "2 Years",
  students: "5,000+ Students",
  salary: "Avg. 20-35 LPA",
  image: "/popular-colleges/iim-india.png",
  slug: "indian-institute-of-management",
  country: "india",
  type: "institute",
  rating: 4.9,
  affiliation: "Autonomous | Government Institution",
  description:
    "Indian Institutes of Management (IIMs) are premier public business schools in India established by the Government of India. Known for world-class faculty, global reputation, and top-tier placements, IIMs are among the most prestigious management institutions in Asia.",
  tags: ["Government Institute", "Top MBA", "Premium Business School"],
}
















]

export default function PopularCollegesPage() {
    return (
        <section className="min-h-screen bg-[var(--section-bg)]">
            {/* Hero Banner */}
            <div className="relative bg-gradient-to-br from-[var(--navy)] via-[var(--dark-blue)] to-[var(--deep-blue)] overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-72 h-72 bg-primary rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-20 w-96 h-96 bg-secondary rounded-full blur-[150px]" />
                </div>

                <div className="container max-w-screen-xl mx-auto px-4 py-16 md:py-24 relative z-10">
                    <div className="max-w-3xl">
                        <div className="flex items-center gap-2 mb-4">
                            <GraduationCap className="w-5 h-5 text-secondary" />
                            <span className="text-secondary text-sm font-medium tracking-wide uppercase">
                                College Directory
                            </span>
                        </div>
                        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white font-bold mb-4 leading-tight">
                            Popular Colleges &amp; Universities
                        </h1>
                        <p className="text-white/70 text-base md:text-lg max-w-2xl leading-relaxed">
                            Discover top institutions across India. Compare courses, fees,
                            placements, and campus life — all in one place.
                        </p>

                        {/* Search bar (visual for now) */}
                        <div className="mt-8 flex items-center gap-3 max-w-xl">
                            <div className="flex-1 flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-3">
                                <Search className="w-5 h-5 text-white/50 shrink-0" />
                                <input
                                    type="text"
                                    placeholder="Search colleges by name, location..."
                                    className="bg-transparent text-white placeholder:text-white/40 text-sm w-full outline-none"
                                    readOnly
                                />
                            </div>
                            <button className="shrink-0 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <SlidersHorizontal className="w-5 h-5 text-white/70" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results header */}
            <div className="container max-w-screen-xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-muted-foreground text-sm">
                        Showing <span className="font-semibold text-foreground">{allColleges.length}</span> institutions
                    </p>
                </div>

                {/* College cards list */}
                <div className="flex flex-col gap-6">
                    {allColleges.map((college, index) => (
                        <CollegeWideCard key={index} college={college} index={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}
