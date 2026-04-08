import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  School, 
  GraduationCap, 
  BrainCircuit, 
  Users, 
  MapPin, 
  Mail, 
  Phone, 
  ArrowUp,
  ArrowRight, 
  Quote,
  Menu,
  X,
  Send,
  Globe,
  AtSign,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  CheckCircle2,
  AlertCircle,
  Search,
  Calendar,
  Image as ImageIcon,
  Video,
  ChevronDown,
  ChevronUp,
  Newspaper,
  ExternalLink,
  FileText,
  Trash2,
  Loader2
} from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import { 
  HashRouter as Router, 
  Routes, 
  Route, 
  useLocation, 
  NavLink, 
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

// --- Constants & Data ---

const SEARCHABLE_DATA = [
  { title: "Academic Excellence", category: "Programs", link: "/programs/academic-excellence", description: "Grades 9-12 SSLC & CBSE preparation." },
  { title: "Advanced Coaching", category: "Programs", link: "/programs/advanced-coaching", description: "Competitive exam preparation and mentorship." },
  { title: "Holistic Development", category: "Programs", link: "/programs/holistic-development", description: "Language, communication, and personality training." },
  { title: "Foundation Schooling", category: "Offerings", link: "/offerings/foundation-schooling", description: "Grades 3-8 primary and middle school education." },
  { title: "Board Exam Excellence", category: "Offerings", link: "/offerings/board-excellence", description: "Focused Secondary Level Preparation for Grades 9-10." },
  { title: "Science & Medical Pathway", category: "Offerings", link: "/offerings/science-medical", description: "Physics, Chemistry, Maths/Biology stream." },
  { title: "Technology & Computing Pathway", category: "Offerings", link: "/offerings/technology-computing", description: "Computer Science stream." },
  { title: "Commerce & Business Pathway", category: "Offerings", link: "/offerings/commerce-business", description: "Accounts, Business, Economics stream." },
  { title: "Language Mastery", category: "Offerings", link: "/offerings/language-mastery", description: "Hindi, English, French, Tamil training." },
  { title: "Dr. Aruna Iyer", category: "Faculty", link: "/faculty", description: "Head of Sciences." },
  { title: "Prof. Samuel David", category: "Faculty", link: "/faculty", description: "Dean of Admissions." },
  { title: "Ms. Elena Rodriguez", category: "Faculty", link: "/faculty", description: "Humanities Lead." },
  { title: "Admissions 2026-27", category: "Admissions", link: "/admissions", description: "Applications are now open for the academic year 2026-27." },
  { title: "Our Vision", category: "About", link: "/about", description: "To nurture excellence in every student by combining strong academics, practical skills, and character development." },
  { title: "Our Mission", category: "About", link: "/about", description: "Offer student-focused learning with high academic standards and real-world skills." },
  { title: "Contact Us", category: "Contact", link: "/contact", description: "Get in touch with us via phone, email, or visit our campus." },
  { title: "Our Location", category: "Contact", link: "/contact", description: "No 116, M G Road, Muthialpet, Pondicherry-605003." },
  { title: "Careers", category: "Careers", link: "/careers", description: "Join our team of educators and shape the future." },
  { title: "Blog & News", category: "News", link: "/blog", description: "Latest updates, achievements, and stories from SF Academy." },
  { title: "Events Calendar", category: "Events", link: "/events", description: "Upcoming school events, workshops, and seminars." },
  { title: "Photo Gallery", category: "Gallery", link: "/gallery", description: "Explore our campus and student life through photos." },
  { title: "Frequently Asked Questions", category: "Support", link: "/about", description: "Find answers to common questions about admissions, curriculum, and more." },
];

// --- Hooks ---

const useSEO = (title: string, description: string) => {
  useEffect(() => {
    document.title = `${title} | SF Academy of Excellence`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
  }, [title, description]);
};

// --- Components ---

const SearchModal = ({ onClose }: { onClose: () => void }) => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    if (inputRef.current) inputRef.current.focus();
    
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [onClose]);

  const results = query.trim() === "" 
    ? [] 
    : SEARCHABLE_DATA.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-primary/95 backdrop-blur-xl flex flex-col items-center justify-start pt-10 md:pt-20 px-4"
    >
      <div className="w-full max-w-4xl flex flex-col h-[85vh]">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-secondary/20">
              <Search className="text-white w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white text-2xl font-headline font-bold">Global Search</h2>
              <p className="text-white/40 text-sm">Find anything across the academy</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="relative mb-10">
          <input 
            ref={inputRef}
            type="text"
            placeholder="Search for programs, faculty, news, contact info..."
            className="w-full bg-white/5 border border-white/10 rounded-3xl focus:border-secondary focus:ring-4 focus:ring-secondary/10 text-white text-xl md:text-2xl py-6 px-8 transition-all placeholder:text-white/20 font-headline"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex-grow overflow-y-auto custom-scrollbar pr-2">
          {results.length > 0 ? (
            <div className="space-y-4">
              {results.map((item, idx) => (
                <motion.div 
                  key={`${item.link}-${idx}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={() => {
                    navigate(item.link);
                    onClose();
                  }}
                  className="group cursor-pointer bg-white/5 hover:bg-white/10 p-6 rounded-2xl border border-white/5 transition-all hover:border-secondary/30 flex items-center gap-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary transition-colors">
                    <ArrowRight className="text-secondary w-5 h-5 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-white font-bold group-hover:text-secondary transition-colors">{item.title}</h3>
                      <span className="text-[9px] font-label uppercase tracking-widest text-white/30 bg-white/5 px-3 py-1 rounded-full border border-white/10">{item.category}</span>
                    </div>
                    <p className="text-white/40 text-sm leading-relaxed line-clamp-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : query.trim() !== "" ? (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="text-white/20 w-10 h-10" />
              </div>
              <p className="text-white/40 text-xl font-headline">No results found for "{query}"</p>
              <p className="text-white/20 text-sm mt-2">Try searching for different keywords</p>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-8">
                <BrainCircuit className="text-white w-12 h-12" />
              </div>
              <h3 className="text-white text-2xl font-headline font-bold mb-4">Start Typing to Search</h3>
              <p className="text-white/60 max-w-md">Search for programs, faculty members, admission details, contact information, or latest news.</p>
            </div>
          )}
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] text-white/20 font-label uppercase tracking-[0.2em]">
          <span>SF Academy of Excellence Search Engine</span>
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><kbd className="bg-white/5 px-2 py-1 rounded border border-white/10">ESC</kbd> to close</span>
            <span className="flex items-center gap-2"><kbd className="bg-white/5 px-2 py-1 rounded border border-white/10">ENTER</kbd> to select</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProgressBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const timer = setTimeout(() => setProgress(100), 100);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-secondary z-[100] origin-left"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: progress / 100 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    />
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Our Programs", href: "/programs" },
    { name: "Our Offerings", href: "/offerings" },
    { name: "Admissions", href: "/admissions" },
    { name: "Faculty", href: "/faculty" },
    { name: "Contact", href: "/contact" },
  ];

  const isHome = location.pathname === "/";
  const navigate = useNavigate();

  const handleApplyNow = () => {
    navigate("/admissions");
    setTimeout(() => {
      const element = document.getElementById("apply-form");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <>
      <AnimatePresence>
        {isSearchOpen && <SearchModal onClose={() => setIsSearchOpen(false)} />}
      </AnimatePresence>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled || !isHome ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-4 md:gap-6 group min-w-0">
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-secondary/20 blur-xl rounded-full group-hover:bg-secondary/30 transition-all"></div>
            <img 
              src="/logo.png" 
              alt="SF Academy of Excellence Logo" 
              className="relative w-14 h-14 md:w-20 md:h-20 object-contain rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500 border-2 border-white/10" 
              referrerPolicy="no-referrer" 
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className={`text-xl md:text-3xl font-bold font-headline tracking-tighter leading-none truncate ${isScrolled || !isHome ? "text-primary" : "text-white"}`}>
              SF Academy
            </span>
            <span className={`text-[10px] md:text-xs font-label uppercase tracking-[0.3em] mt-1.5 font-bold ${isScrolled || !isHome ? "text-secondary" : "text-secondary-container"}`}>
              of Excellence
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          <div className="flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) => `font-headline font-bold text-xs lg:text-sm tracking-wide transition-all hover:text-secondary relative group/link whitespace-nowrap ${isActive ? "text-secondary" : (isScrolled || !isHome ? "text-primary" : "text-white")}`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover/link:w-full"></span>
              </NavLink>
            ))}
          </div>
          
          <div className="h-8 w-[1px] bg-outline-variant/20 hidden lg:block"></div>

          <div className="flex items-center gap-4 lg:gap-6">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className={`p-2 lg:p-3 rounded-full hover:bg-secondary/10 transition-all hover:text-secondary ${isScrolled || !isHome ? "text-primary" : "text-white"}`}
              title="Search"
            >
              <Search className="w-5 h-5 lg:w-6 h-6" />
            </button>
            <button 
              onClick={handleApplyNow}
              className="bg-secondary text-white px-5 lg:px-8 py-2.5 lg:py-3.5 rounded-full font-bold hover:scale-[1.02] hover:shadow-secondary/30 active:scale-[0.98] transition-all shadow-xl text-xs lg:text-sm cursor-pointer whitespace-nowrap"
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className={isScrolled || !isHome ? "text-primary" : "text-white"}
          >
            <Search className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className={isScrolled || !isHome ? "text-primary" : "text-white"} /> : <Menu className={isScrolled || !isHome ? "text-primary" : "text-white"} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-12 flex flex-col gap-4 md:hidden overflow-hidden"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) => `font-headline font-semibold ${isActive ? "text-secondary" : "text-primary"}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </NavLink>
            ))}
            <button className="bg-secondary text-white px-6 py-3 rounded-full font-semibold w-full mt-4">
              Apply Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  );
};

const PROGRAMS_DETAILS: Record<string, any> = {
  "academic-excellence": {
    title: "Academic Excellence (Grades 9–12 | SSLC & CBSE)",
    description: "A refined learning ecosystem focused on deep conceptual clarity, consistent performance tracking, and academic mastery—guiding students to achieve outstanding results with confidence and discipline.",
    curriculum: [
      "Core Subjects: Mathematics, Physics, Chemistry, Biology",
      "Language Arts: English Literature & Grammar",
      "Social Sciences: History, Geography, Economics",
      "Regular Mock Exams & Performance Analysis",
      "Doubt Clearing Sessions & One-on-One Support"
    ],
    outcomes: [
      "Exceptional Board Exam Results",
      "Strong Foundation for Competitive Exams",
      "Critical Thinking & Problem Solving Skills",
      "Disciplined Study Habits & Time Management"
    ],
    faculty: [
      { name: "Dr. Aruna Iyer", role: "Head of Sciences" },
      { name: "Prof. Samuel David", role: "Dean of Admissions" }
    ]
  },
  "advanced-coaching": {
    title: "Advanced Coaching & Mentorship",
    description: "Strategic, exam-focused training powered by expert guidance, smart study methodologies, and personalized mentoring to maximize every student’s potential and performance.",
    curriculum: [
      "Competitive Exam Preparation (NEET, JEE, etc.)",
      "Advanced Problem Solving Techniques",
      "Time-Bound Practice Tests",
      "Personalized Mentorship & Career Counseling",
      "Stress Management & Mental Preparation"
    ],
    outcomes: [
      "High Ranking in Competitive Exams",
      "Strategic Approach to Complex Problems",
      "Increased Confidence & Mental Resilience",
      "Clear Career Roadmap & Guidance"
    ],
    faculty: [
      { name: "Dr. Aruna Iyer", role: "Head of Sciences" },
      { name: "Ms. Elena Rodriguez", role: "Humanities Lead" }
    ]
  },
  "holistic-development": {
    title: "Holistic Development Programs",
    description: "A curated blend of French language training, communication skills, personality development, and value-added courses—designed to shape confident, future-ready individuals beyond academics.",
    curriculum: [
      "French Language Training (Basic to Advanced)",
      "Communication & Public Speaking Workshops",
      "Personality Development & Leadership Skills",
      "Value-Added Courses (Ethics, Social Responsibility)",
      "Creative Arts & Cultural Appreciation"
    ],
    outcomes: [
      "Multilingual Proficiency",
      "Enhanced Communication & Interpersonal Skills",
      "Confident & Well-Rounded Personality",
      "Global Perspective & Cultural Awareness"
    ],
    faculty: [
      { name: "Ms. Elena Rodriguez", role: "Humanities Lead" }
    ]
  }
};

const OFFERINGS_DETAILS: Record<string, any> = {
  "science-medical": {
    title: "Science & Medical Pathway (Group A)",
    description: "A rigorous stream designed for students aspiring for careers in medicine, research, and pure sciences. Focused on building a strong foundation in Physics, Chemistry, and Biology/Mathematics.",
    curriculum: [
      "Physics: Mechanics, Thermodynamics, Electromagnetism",
      "Chemistry: Organic, Inorganic, and Physical Chemistry",
      "Biology: Genetics, Physiology, Ecology",
      "Mathematics: Calculus, Algebra, Trigonometry",
      "Practical Lab Sessions & Research Projects"
    ],
    outcomes: [
      "Readiness for NEET and other Medical Entrance Exams",
      "Strong Analytical and Scientific Reasoning Skills",
      "Foundation for Higher Education in Life Sciences",
      "Practical Laboratory Experience"
    ],
    faculty: [
      { name: "Dr. Aruna Iyer", role: "Head of Sciences" },
      { name: "Mr. Rajesh Kumar", role: "Science Coordinator" }
    ]
  },
  "technology-computing": {
    title: "Technology & Computing Pathway (Group B)",
    description: "Tailored for the innovators of tomorrow. This stream focuses on Computer Science, Mathematics, and Physical Sciences to prepare students for engineering and tech-driven careers.",
    curriculum: [
      "Computer Science: Python, C++, Data Structures",
      "Mathematics: Discrete Math, Calculus, Statistics",
      "Physics: Electronics, Modern Physics",
      "Chemistry: Materials Science, Chemical Bonding",
      "Project-Based Learning in Software Development"
    ],
    outcomes: [
      "Proficiency in Multiple Programming Languages",
      "Logical Thinking and Algorithmic Problem Solving",
      "Preparation for JEE and Engineering Entrance Exams",
      "Understanding of Modern Technological Infrastructure"
    ],
    faculty: [
      { name: "Mr. Rajesh Kumar", role: "Lead Computer Science Faculty" },
      { name: "Dr. Aruna Iyer", role: "Head of Sciences" }
    ]
  },
  "commerce-business": {
    title: "Commerce & Business Pathway (Group C)",
    description: "Designed for future entrepreneurs, accountants, and business leaders. This stream provides deep insights into economics, business management, and financial accounting.",
    curriculum: [
      "Accountancy: Financial Statements, Partnership, Auditing",
      "Business Studies: Management Principles, Marketing",
      "Economics: Micro, Macro, and Indian Economic Development",
      "Business Mathematics & Statistics",
      "Case Studies on Global Business Trends"
    ],
    outcomes: [
      "Strong Financial Literacy and Accounting Skills",
      "Understanding of Market Dynamics and Economics",
      "Foundation for CA, CS, and Management Degrees",
      "Entrepreneurial Mindset and Business Acumen"
    ],
    faculty: [
      { name: "Ms. Elena Rodriguez", role: "Humanities & Commerce Lead" },
      { name: "Prof. Samuel David", role: "Dean of Admissions" }
    ]
  },
  "foundation-schooling": {
    title: "Foundation Schooling (Grades 3–8)",
    description: "Nurturing young minds during their most formative years. Our foundation program focuses on core literacy, numeracy, and a curiosity-driven approach to learning.",
    curriculum: [
      "Integrated Science & Social Studies",
      "Language Mastery: English & Vernacular Languages",
      "Mathematics: Logic and Mental Math",
      "Creative Arts: Music, Painting, and Drama"
    ],
    outcomes: [
      "Strong Foundational Literacy and Numeracy",
      "Development of Social and Emotional Intelligence",
      "Curiosity and Love for Lifelong Learning",
      "Confidence in Self-Expression"
    ],
    faculty: [
      { name: "Ms. Sarah Thompson", role: "Primary Education Specialist" }
    ]
  },
  "board-excellence": {
    title: "Board Exam Excellence (Grades 9–10)",
    description: "A focused program to ensure students excel in their secondary board examinations. We emphasize conceptual clarity and rigorous practice.",
    curriculum: [
      "Intensive Subject Review: Science, Math, Social",
      "Language Proficiency: English & Second Language",
      "Regular Mock Exams & Time Management Drills",
      "Doubt Clearing & Personalized Feedback",
      "Stress Management & Exam Strategies"
    ],
    outcomes: [
      "Outstanding Performance in Board Examinations",
      "Strong Conceptual Clarity in Core Subjects",
      "Effective Study and Exam-Taking Techniques",
      "Readiness for Senior Secondary Streams"
    ],
    faculty: [
      { name: "Dr. Aruna Iyer", role: "Head of Sciences" },
      { name: "Ms. Elena Rodriguez", role: "Humanities Lead" }
    ]
  },
  "language-mastery": {
    title: "Multilingual Communication Training",
    description: "Breaking barriers through language. Our program offers comprehensive training in Hindi, English, French, and Tamil to foster global communication.",
    curriculum: [
      "Conversational Skills & Phonetics",
      "Grammar & Vocabulary Building",
      "Cultural Immersion & Literature Study",
      "Business & Professional Communication",
      "Language Certification Preparation"
    ],
    outcomes: [
      "Fluency in Multiple Languages",
      "Enhanced Cross-Cultural Communication Skills",
      "Global Career and Educational Opportunities",
      "Confidence in Diverse Social Settings"
    ],
    faculty: [
      { name: "Ms. Elena Rodriguez", role: "Language & Humanities Lead" },
      { name: "Mr. Jean-Pierre", role: "French Language Expert" }
    ]
  }
};

const OfferingDetail = () => {
  const { id } = useParams();
  const offering = id ? OFFERINGS_DETAILS[id] : null;
  const navigate = useNavigate();

  if (!offering) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-3xl font-headline font-bold text-primary mb-6">Offering Not Found</h2>
        <button onClick={() => navigate("/offerings")} className="text-secondary font-bold hover:underline">Back to Offerings</button>
      </div>
    );
  }

  useSEO(offering.title, offering.description);

  return (
    <section className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => navigate("/offerings")}
          className="flex items-center gap-2 text-secondary font-bold mb-12 hover:gap-3 transition-all"
        >
          <ArrowRight className="w-5 h-5 rotate-180" /> Back to All Offerings
        </button>

        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-8 leading-tight">{offering.title}</h1>
          <p className="text-xl text-on-surface-variant leading-relaxed max-w-3xl">{offering.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/10"
          >
            <h2 className="text-2xl font-headline font-bold text-primary mb-8 flex items-center gap-3">
              <BookOpen className="text-secondary w-6 h-6" /> Curriculum
            </h2>
            <ul className="space-y-4">
              {offering.curriculum.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-on-surface-variant">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/10"
          >
            <h2 className="text-2xl font-headline font-bold text-primary mb-8 flex items-center gap-3">
              <GraduationCap className="text-secondary w-6 h-6" /> Learning Outcomes
            </h2>
            <ul className="space-y-4">
              {offering.outcomes.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-on-surface-variant">
                  <CheckCircle2 className="text-green-500 w-5 h-5 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-primary mb-10">Program Faculty</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {offering.faculty.map((member: any, i: number) => (
              <div key={i} className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/5">
                <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center">
                  <Users className="text-primary w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">{member.name}</h3>
                  <p className="text-on-surface-variant text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 bg-primary text-white p-12 rounded-3xl text-center">
          <h2 className="text-3xl font-headline font-bold mb-6">Ready to start your journey?</h2>
          <p className="text-white/70 mb-10 max-w-xl mx-auto text-lg">Join the SF Academy of Excellence and experience a learning environment that shapes future leaders.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="bg-secondary text-white px-10 py-4 rounded-full font-bold hover:bg-secondary/90 transition-all shadow-xl">
              Apply Now
            </Link>
            <Link to="/contact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white/20 transition-all">
              Inquire Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProgramDetail = () => {
  const { id } = useParams();
  const program = id ? PROGRAMS_DETAILS[id] : null;
  const navigate = useNavigate();

  if (!program) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-3xl font-headline font-bold text-primary mb-6">Program Not Found</h2>
        <button onClick={() => navigate("/programs")} className="text-secondary font-bold hover:underline">Back to Programs</button>
      </div>
    );
  }

  useSEO(program.title, program.description);

  return (
    <section className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => navigate("/programs")}
          className="flex items-center gap-2 text-secondary font-bold mb-12 hover:gap-3 transition-all"
        >
          <ArrowRight className="w-5 h-5 rotate-180" /> Back to All Programs
        </button>

        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-8 leading-tight">{program.title}</h1>
          <p className="text-xl text-on-surface-variant leading-relaxed max-w-3xl">{program.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/10"
          >
            <h2 className="text-2xl font-headline font-bold text-primary mb-8 flex items-center gap-3">
              <BookOpen className="text-secondary w-6 h-6" /> Curriculum
            </h2>
            <ul className="space-y-4">
              {program.curriculum.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-on-surface-variant">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/10"
          >
            <h2 className="text-2xl font-headline font-bold text-primary mb-8 flex items-center gap-3">
              <GraduationCap className="text-secondary w-6 h-6" /> Learning Outcomes
            </h2>
            <ul className="space-y-4">
              {program.outcomes.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-on-surface-variant">
                  <CheckCircle2 className="text-green-500 w-5 h-5 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div>
          <h2 className="text-3xl font-headline font-bold text-primary mb-10">Program Faculty</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {program.faculty.map((member: any, i: number) => (
              <div key={i} className="flex items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/5">
                <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center">
                  <Users className="text-primary w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">{member.name}</h3>
                  <p className="text-on-surface-variant text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 bg-primary text-white p-12 rounded-3xl text-center">
          <h2 className="text-3xl font-headline font-bold mb-6">Ready to start your journey?</h2>
          <p className="text-white/70 mb-10 max-w-xl mx-auto text-lg">Join the SF Academy of Excellence and experience a learning environment that shapes future leaders.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions" className="bg-secondary text-white px-10 py-4 rounded-full font-bold hover:bg-secondary/90 transition-all shadow-xl">
              Apply Now
            </Link>
            <Link to="/contact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white/20 transition-all">
              Inquire Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Hero = () => {
  useSEO("Home", "SF Academy of Excellence – Shaping Future Leaders through innovative learning and holistic development in Pondicherry.");
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Academy Campus" 
          className="w-full h-full object-cover scale-105" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9mrkfYbA6rdZX8ooF9Dux_tpj65bAJrUU7Y1SaTsJclc3p3q5LEP2rYOUYuCKf61phbk5INxfGEQwm4mJs06yGlea4d_7PvdrSFfvON8mUsVRS7CJQvXKShL2b2x7aPvqG_UYweVrUmt5V9OngS2Lz22RUBz3uB5XeWv5Y_RtJ-Po6-R8v3Cdo7a5sS53XD3f22iVkdIKRpOZMhLuQ4pFz2kir703-voFe3Dd1PGvL0AdXr53NuO0sMrtgwKmpiMh2xjZtQhGtgc"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-white text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-headline font-bold leading-[1.1] mb-8 tracking-tight">
            SF Academy of Excellence – Shaping Future Leaders
          </h1>
          <p className="text-white/90 text-lg md:text-2xl font-light mb-12 max-w-2xl leading-relaxed">
            Empowering young learners with a balance of strong discipline, progressive teaching methods, and well-rounded character formation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link to="/admissions" className="bg-secondary text-white px-10 py-5 rounded-full text-lg font-bold hover:translate-y-[-4px] active:translate-y-0 transition-all shadow-2xl text-center">
              Enroll Now
            </Link>
            <Link to="/programs" className="border-2 border-white/40 backdrop-blur-xl text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white/10 transition-all text-center">
              Explore Programs
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What are the admission requirements for the academic year 2026-27?",
      answer: "Admission requirements include a completed application form, previous academic transcripts, a brief aptitude review, and a personal interaction with the student and parents to align on academic goals."
    },
    {
      question: "Does the center offer transportation facilities?",
      answer: "No, we do not provide transportation facilities. As a specialized coaching center, we focus our resources on providing the highest quality academic instruction and mentoring."
    },
    {
      question: "What is the student-teacher ratio at SF Academy?",
      answer: "We maintain a student-teacher ratio of 30:1, which allows for dynamic classroom interaction while ensuring that our expert faculty can provide effective guidance to all students."
    },
    {
      question: "Are there any sports or extracurricular activities available?",
      answer: "SF Academy is a specialized coaching center focused on academic excellence. We do not provide sports-related extracurricular activities, as our primary mission is to ensure students excel in their board exams and competitive entrance tests."
    },
    {
      question: "How does the academy support students for board exams?",
      answer: "Our 'Board Exam Excellence' program provides focused preparation, conceptual clarity, regular mock tests, and strategic study methodologies specifically for Grades 9-10."
    }
  ];

  return (
    <div className="mt-24">
      <h3 className="text-primary text-3xl font-headline font-bold mb-12 text-center">Frequently Asked Questions</h3>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-outline-variant/10 overflow-hidden shadow-sm">
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between items-center p-6 text-left hover:bg-surface-container-low transition-colors"
            >
              <span className="font-headline font-bold text-primary">{faq.question}</span>
              {openIndex === idx ? <ChevronUp className="text-secondary w-5 h-5" /> : <ChevronDown className="text-secondary w-5 h-5" />}
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 pt-0 text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  useSEO("About Us", "Learn about the legacy of SF Academy of Excellence, our vision, mission, and commitment to quality education in Pondicherry.");
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-white/10"
          >
            <img 
              alt="Puducherry Landmark" 
              className="w-full h-full object-cover" 
              src="/about-vision.jpg"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-8 -right-8 w-64 h-64 bg-secondary rounded-3xl flex flex-col justify-center p-10 text-white shadow-2xl hidden md:flex"
          >
            <span className="text-4xl font-headline font-bold mb-2">New Era</span>
            <span className="text-xs font-label uppercase tracking-widest leading-relaxed">
              Of Excellence in Pondicherry
            </span>
          </motion.div>
        </div>
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary text-4xl md:text-6xl font-headline font-bold mb-8 leading-tight">
              A New Vision for Learning in Pondicherry
            </h2>
            <div className="text-on-surface-variant text-lg leading-relaxed mb-8 space-y-4">
              <p>SF Academy of Excellence is emerging as a premier center for quality education and meaningful growth.</p>
              <p>We are dedicated to combining academic excellence with skill-based learning to build confident, future-ready learners from day one.</p>
              <p>Our supportive environment encourages knowledge, discipline, and lifelong success for every student.</p>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex gap-6 items-start"
            >
              <div className="w-14 h-14 bg-surface-container-low rounded-full flex items-center justify-center shrink-0">
                <Globe className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="text-primary font-headline font-bold text-xl mb-2">Our Vision</h3>
                <p className="text-on-surface-variant">To nurture excellence in every student by combining strong academics, practical skills, and character development for a successful and meaningful future.</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex gap-6 items-start"
            >
              <div className="w-14 h-14 bg-surface-container-low rounded-full flex items-center justify-center shrink-0">
                <School className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="text-primary font-headline font-bold text-xl mb-2">Our Mission</h3>
                <ul className="text-on-surface-variant space-y-2 list-disc pl-5">
                  <li>Offer student-focused learning with high academic standards.</li>
                  <li>Integrate real-world skills with classroom education.</li>
                  <li>Empower students through guidance, mentoring, and confidence building.</li>
                  <li>Foster a supportive environment that encourages growth and innovation.</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
        <FAQ />
      </div>
    </section>
  );
};

const Programs = () => {
  useSEO("Our Programs", "Explore our academic programs including Foundation Schooling, Board Exam Excellence, and Advanced Mentorship.");
  const programs = [
    {
      id: "academic-excellence",
      title: "Academic Excellence (Grades 9–12 | SSLC & CBSE)",
      description: "A refined learning ecosystem focused on deep conceptual clarity, consistent performance tracking, and academic mastery—guiding students to achieve outstanding results with confidence and discipline.",
      icon: School,
    },
    {
      id: "advanced-coaching",
      title: "Advanced Coaching & Mentorship",
      description: "Strategic, exam-focused training powered by expert guidance, smart study methodologies, and personalized mentoring to maximize every student’s potential and performance.",
      icon: GraduationCap,
    },
    {
      id: "holistic-development",
      title: "Holistic Development Programs",
      description: "A curated blend of French language training, communication skills, personality development, and value-added courses—designed to shape confident, future-ready individuals beyond academics.",
      icon: BrainCircuit,
    },
  ];

  return (
    <section id="programs" className="py-24 px-6 md:px-12 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-secondary font-label uppercase tracking-widest font-bold text-sm">Curated Paths</span>
          <h2 className="text-primary text-4xl md:text-5xl font-headline font-bold mt-4">Academic Programs</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container-lowest p-10 rounded-2xl group hover:bg-primary transition-all duration-500 shadow-sm hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-surface-container-low rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-container transition-colors">
                <program.icon className="text-primary group-hover:text-secondary-container w-8 h-8" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4 group-hover:text-white">
                {program.title}
              </h3>
              <p className="text-on-surface-variant group-hover:text-white/80 mb-8 leading-relaxed">
                {program.description}
              </p>
              <Link to={`/programs/${program.id}`} className="inline-flex items-center gap-2 text-secondary font-bold group-hover:text-secondary-container transition-colors">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Faculty = () => {
  const faculty = [
    {
      name: "Dr. Aruna Iyer",
      title: "Head of Sciences",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5C8AU-h1sjdJhVdmD4daAI6zLNBgwwH-UHzrRsyFchsHN2_fx3SQqn_JCuMXfCSAePBTF_lU9wm6Dd_DETgV4uviKYjoe1rMAZyHwxeNzvf3rRIbnpaZKYTlW1r3wXaGX-y9paDFbjpwRYl7u5TtOJ4jG3X9o1_9zkTf4iRoHAQ6rupmA4mZj0oorXxcX0GfY5xWab1SJwklyjnAUm0PAz-FvFTFP80e4VbcFUxbCzPU2POmTOeMHdOKznMJq0gXa0Sy6MOW7Lx8",
    },
    {
      name: "Prof. Samuel David",
      title: "Dean of Admissions",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPGhB1TG5IUi6BzlQ1VKhRNeX_3VatFYVbVP2Wk_6emcgedFnxdQuk2kBEQnWLxSP7td0nqweSnbv73QtRrSVYHNDdaMtQdU3uyG2j6jAko45d5KO9R7eqoMt37mi9eFWQ7x_4V_p8zg9tlb9Y0oSuo91tHjP_5FKAtxnS9egLd4HhGcTcmLOONnRTUS5oRye3GiNE7eoslrcnW89wBZY12tMv2jfgw1epD1rC6JmM-ih11TZAdXXVkspOXs7jeE5afpZQcKsiaFU",
    },
    {
      name: "Ms. Elena Rodriguez",
      title: "Humanities Lead",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnxqovLwAyfNdHWVxh7CayuD27265ScDzQPR-Id1fyCfZ3X_LCBWbRN17QlURmMk0MIblTIsmBTQgdO-cARN7-bz_dj7ZEMVezNH-yGkI894vWAzREHVj2zdqF2a7jRNolAaDBC3sQcqVXXE8omGTSRpA8DbXoPijmzwavhhW-F-9XekcUIoU4zRNqghLooNDpcQJEMGyrpYOpXXD6_rbI6kFiN701OyEzOUlJxX4f5ypvONg3-GYUuzHvdlU-qN_CGqwPnUCeeQk",
    },
  ];

  return (
    <section id="faculty" className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-primary text-4xl md:text-5xl font-headline font-bold mb-6">Our Distinguished Faculty</h2>
            <p className="text-on-surface-variant text-lg">Guided by mentors from prestigious global institutions, our students receive more than just an education—they receive a compass for life.</p>
          </div>
          <button className="border-b-2 border-secondary text-primary font-bold py-2 px-4 hover:bg-secondary/5 transition-all">
            Meet All Mentors
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {faculty.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-6 group"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-lg">
                <img 
                  alt={member.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  src={member.image}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-xl font-headline font-bold text-primary">{member.name}</h4>
                <p className="text-secondary font-medium text-sm uppercase tracking-widest mt-1">{member.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};



const Offerings = () => {
  useSEO("Our Offerings", "Discover our diverse educational offerings from Higher Secondary streams to Language Mastery and Future-Ready skills.");
  const categories = [
    {
      title: "Academic Programs",
      icon: BookOpen,
      items: [
        { name: "Foundation Schooling (Grades 3–8)", detail: "Covers Primary & Middle School – SSLC & CBSE", slug: "foundation-schooling" },
        { name: "Board Exam Excellence (Grades 9–10)", detail: "Focused Secondary Level Preparation", slug: "board-excellence" },
      ]
    },
    {
      title: "Higher Secondary Streams",
      icon: GraduationCap,
      items: [
        { name: "Science & Medical Pathway", detail: "Group A – Physics, Chemistry, Maths/Biology", slug: "science-medical" },
        { name: "Technology & Computing Pathway", detail: "Group B – Computer Science Stream", slug: "technology-computing" },
        { name: "Commerce & Business Pathway", detail: "Group C – Accounts, Business, Economics", slug: "commerce-business" },
      ]
    },
    {
      title: "Language Mastery",
      icon: Globe,
      items: [
        { name: "Multilingual Communication Training", detail: "Hindi, English, French, Tamil", slug: "language-mastery" },
      ]
    },
    {
      title: "Core Learning Skills",
      icon: BrainCircuit,
      items: [
        { name: "Academic Excellence Skills", detail: "Reading, Writing, Note-taking, Exam Strategies", slug: "academic-excellence-skills" },
        { name: "Cognitive Development Skills", detail: "Critical Thinking, Problem Solving, Memory, Decision Making", slug: "cognitive-development" },
      ]
    },
    {
      title: "Personal & Communication Development",
      icon: Users,
      items: [
        { name: "Communication & Presentation Skills", detail: "Speaking, Listening, Public Speaking, Presentation", slug: "communication-skills" },
        { name: "Self-Management & Discipline", detail: "Time Management, Goal Setting, Stress Management", slug: "self-management" },
      ]
    },
    {
      title: "Future-Ready Skills",
      icon: AtSign,
      items: [
        { name: "Digital & Technology Skills", detail: "Computer Basics, Internet, Typing, Coding", slug: "digital-skills" },
        { name: "Creative Expression Skills", detail: "Drawing, Writing, Music, Dance", slug: "creative-expression" },
      ]
    },
    {
      title: "Holistic Development",
      icon: School,
      items: [
        { name: "Life Skills & Discipline", detail: "Health, Hygiene, Life Readiness", slug: "life-readiness" },
      ]
    }
  ];

  return (
    <section id="offerings" className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-secondary font-label uppercase tracking-widest font-bold text-sm">Our Courses</span>
          <h2 className="text-primary text-4xl md:text-5xl font-headline font-bold mt-4">Our Offerings</h2>
          <p className="text-on-surface-variant mt-6 max-w-2xl mx-auto text-lg">
            We provide a diverse range of courses designed to meet the academic needs and skill requirements of modern students.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-outline-variant/10 hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
                  <cat.icon className="text-primary w-6 h-6" />
                </div>
                <h3 className="text-xl font-headline font-bold text-primary leading-tight">{cat.title}</h3>
              </div>
              <div className="space-y-5 flex-grow">
                {cat.items.map((item) => (
                  <Link key={item.name} to={`/offerings/${item.slug}`} className="group block">
                    <h4 className="text-md font-bold text-on-surface mb-1 group-hover:text-secondary transition-colors flex items-center gap-2">
                      {item.name}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed">{item.detail}</p>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-[60] bg-secondary text-white p-4 rounded-full shadow-2xl hover:bg-secondary/90 transition-all active:scale-90 group"
          aria-label="Back to top"
        >
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

const Admissions = () => {
  useSEO("Admissions", "Join our journey. Follow our simple admission process and apply online for the academic year 2026-27.");
  const [admissionForm, setAdmissionForm] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    program: "Foundation Schooling (Grades 3–8)",
    message: ""
  });
  const [admissionErrors, setAdmissionErrors] = useState<Record<string, string>>({});
  const [isAdmissionSubmitting, setIsAdmissionSubmitting] = useState(false);
  const [isAdmissionSuccess, setIsAdmissionSuccess] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validateAdmission = () => {
    const newErrors: Record<string, string> = {};
    if (!admissionForm.studentName.trim()) {
      newErrors.studentName = "Please enter the student's full name";
    } else if (admissionForm.studentName.trim().length < 3) {
      newErrors.studentName = "Name must be at least 3 characters long";
    }

    if (!admissionForm.parentName.trim()) {
      newErrors.parentName = "Please enter the parent or guardian's name";
    }

    if (!admissionForm.email.trim()) {
      newErrors.email = "Email address is required for communication";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(admissionForm.email)) {
      newErrors.email = "Please enter a valid email address (e.g., name@example.com)";
    }

    if (!admissionForm.phone.trim()) {
      newErrors.phone = "A contact number is required";
    } else if (!/^\+?[\d\s-]{10,}$/.test(admissionForm.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number (at least 10 digits)";
    }

    return newErrors;
  };

  const handleAdmissionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAdmission();
    if (Object.keys(validationErrors).length > 0) {
      setAdmissionErrors(validationErrors);
      return;
    }

    setAdmissionErrors({});
    setApiError(null);
    setIsAdmissionSubmitting(true);
    
    try {
      const response = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(admissionForm),
      });

      const data = await response.json();

      if (response.ok) {
        setIsAdmissionSuccess(true);
        setAdmissionForm({ studentName: "", parentName: "", email: "", phone: "", program: "Foundation Schooling (Grades 3–8)", message: "" });
        setTimeout(() => setIsAdmissionSuccess(false), 5000);
      } else {
        setApiError(data.error || "Failed to submit admission application. Please check your email configuration.");
        console.error("Failed to submit admission application:", data.error);
      }
    } catch (error) {
      setApiError("A network error occurred. Please try again later.");
      console.error("Error submitting admission form:", error);
    } finally {
      setIsAdmissionSubmitting(false);
    }
  };

  const handleAdmissionChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAdmissionForm(prev => ({ ...prev, [name]: value }));
    if (admissionErrors[name]) {
      setAdmissionErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const steps = [
    {
      num: "01",
      title: "Inquiry & Visit",
      text: "Schedule a campus tour or attend an open house to experience our environment first-hand.",
    },
    {
      num: "02",
      title: "Application Filing",
      text: "Submit your detailed application form along with previous academic transcripts.",
    },
    {
      num: "03",
      title: "Aptitude Review",
      text: "A brief assessment and personal interaction to understand the student's potential.",
    },
  ];

  return (
    <section id="admissions" className="py-24 px-6 md:px-12 bg-primary text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="lg:w-1/2">
          <span className="text-secondary-container font-label uppercase tracking-widest font-bold text-sm">Admissions 2026-27</span>
          <h2 className="text-5xl md:text-6xl font-headline font-bold mt-6 mb-12 leading-tight">Simple Steps to Your Future</h2>
          <div className="space-y-12">
            {steps.map((step) => (
              <div key={step.num} className="flex gap-8">
                <span className="text-5xl font-headline text-secondary-container opacity-40 font-bold">{step.num}</span>
                <div>
                  <h4 className="text-2xl font-headline font-bold mb-3">{step.title}</h4>
                  <p className="text-white/70 text-lg leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="apply-form" className="lg:w-1/2 bg-white p-10 md:p-14 rounded-3xl text-primary shadow-2xl">
          {isAdmissionSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="text-green-600 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">Application Submitted!</h3>
              <p className="text-on-surface-variant">Thank you for applying. Our admissions team will contact you shortly.</p>
              <button 
                onClick={() => setIsAdmissionSuccess(false)}
                className="mt-8 text-secondary font-bold hover:underline"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleAdmissionSubmit}>
              <div className="flex items-center gap-4 mb-8">
                <img 
                  src="/logo.png" 
                  alt="SF Academy Logo" 
                  className="w-14 h-14 object-contain rounded-lg shadow-md" 
                  referrerPolicy="no-referrer" 
                />
                <h3 className="text-3xl font-headline font-bold">Admission Form</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-label font-bold uppercase tracking-widest">Student Name</label>
                  <input 
                    name="studentName"
                    value={admissionForm.studentName}
                    onChange={handleAdmissionChange}
                    className={`w-full bg-surface-container-lowest border-0 border-b-2 ${admissionErrors.studentName ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-2 px-0 text-lg`} 
                    placeholder="Student's Name" 
                    type="text" 
                  />
                  {admissionErrors.studentName && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {admissionErrors.studentName}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label font-bold uppercase tracking-widest">Parent/Guardian Name</label>
                  <input 
                    name="parentName"
                    value={admissionForm.parentName}
                    onChange={handleAdmissionChange}
                    className={`w-full bg-surface-container-lowest border-0 border-b-2 ${admissionErrors.parentName ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-2 px-0 text-lg`} 
                    placeholder="Parent's Name" 
                    type="text" 
                  />
                  {admissionErrors.parentName && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {admissionErrors.parentName}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-label font-bold uppercase tracking-widest">Email Address</label>
                  <input 
                    name="email"
                    value={admissionForm.email}
                    onChange={handleAdmissionChange}
                    className={`w-full bg-surface-container-lowest border-0 border-b-2 ${admissionErrors.email ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-2 px-0 text-lg`} 
                    placeholder="email@example.com" 
                    type="email" 
                  />
                  {admissionErrors.email && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {admissionErrors.email}</p>}
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-label font-bold uppercase tracking-widest">Phone Number</label>
                  <input 
                    name="phone"
                    value={admissionForm.phone}
                    onChange={handleAdmissionChange}
                    className={`w-full bg-surface-container-lowest border-0 border-b-2 ${admissionErrors.phone ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-2 px-0 text-lg`} 
                    placeholder="+91 0000000000" 
                    type="tel" 
                  />
                  {admissionErrors.phone && <p className="text-red-500 text-[10px] flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {admissionErrors.phone}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label font-bold uppercase tracking-widest">Program of Interest</label>
                <select 
                  name="program"
                  value={admissionForm.program}
                  onChange={handleAdmissionChange}
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-2 px-0 text-lg appearance-none"
                >
                  <optgroup label="Academic Programs">
                    <option>Foundation Schooling (Grades 3–8)</option>
                    <option>Board Exam Excellence (Grades 9–10)</option>
                  </optgroup>
                  <optgroup label="Higher Secondary Streams">
                    <option>Science & Medical Pathway</option>
                    <option>Technology & Computing Pathway</option>
                    <option>Commerce & Business Pathway</option>
                  </optgroup>
                  <optgroup label="Language Mastery">
                    <option>Language Mastery (Hindi, English, French, Tamil)</option>
                  </optgroup>
                  <optgroup label="Core Learning Skills">
                    <option>Academic Excellence Skills</option>
                    <option>Cognitive Development Skills</option>
                  </optgroup>
                  <optgroup label="Personal & Communication Development">
                    <option>Communication & Presentation Skills</option>
                    <option>Self-Management & Discipline</option>
                  </optgroup>
                  <optgroup label="Future-Ready Skills">
                    <option>Digital & Technology Skills</option>
                    <option>Creative Expression Skills</option>
                  </optgroup>
                  <optgroup label="Holistic Development">
                    <option>Physical Fitness & Life Skills</option>
                  </optgroup>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label font-bold uppercase tracking-widest">Additional Message (Optional)</label>
                <textarea 
                  name="message"
                  value={admissionForm.message}
                  onChange={handleAdmissionChange}
                  className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-2 px-0 text-lg min-h-[80px] resize-none" 
                  placeholder="Tell us more about your requirements..."
                />
              </div>
              {apiError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p>{apiError}</p>
                </div>
              )}
              <button 
                disabled={isAdmissionSubmitting}
                className="w-full bg-secondary text-white py-4 rounded-full font-bold text-lg hover:bg-secondary/90 transition-all active:scale-95 shadow-xl mt-4 disabled:opacity-70" 
                type="submit"
              >
                {isAdmissionSubmitting ? "Submitting..." : "Apply Now"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Lawrence Jaykumar SS",
      role: "Former HOD, Loyola College",
      text: "SF Academy of Excellence focuses on empowering students through skill-based learning. A great platform to discover talent, creativity, and confidence. Shaping individuals to become future-ready with excellence.",
      image: "https://picsum.photos/seed/lawrence/200/200",
    },
    {
      name: "Rev. Sr. Dr. A. Fathima",
      role: "Secretary & Principal, Idhaya College",
      text: "SF Academy of Excellence is a commendable initiative that promotes holistic education and skill enrichment. Such platforms play an important role in guiding students to discover their potential with confidence and clarity. I appreciate this effort in nurturing disciplined, capable, and future-ready individuals.",
      image: "https://picsum.photos/seed/fathima/200/200",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-primary text-4xl md:text-5xl font-headline font-bold mb-20 text-center">Voices of our Excellence</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface-container-low p-10 rounded-2xl relative shadow-sm"
            >
              <Quote className="text-secondary w-12 h-12 opacity-10 absolute top-8 right-8" fill="currentColor" />
              <p className="text-on-surface-variant italic mb-10 leading-relaxed text-lg">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-surface-variant rounded-full overflow-hidden shadow-md">
                  <img alt={t.name} className="w-full h-full object-cover" src={t.image} referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h5 className="font-bold text-primary text-lg">{t.name}</h5>
                  <p className="text-xs text-secondary font-bold uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  useSEO("Contact Us", "Get in touch with SF Academy of Excellence. Visit our campus in Pondicherry or reach out via our contact form.");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    program: "Foundation Schooling (Grades 3–8)",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = "Please tell us your name";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name is too short";
    }

    if (!formData.email.trim()) {
      newErrors.email = "We need your email to get back to you";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "This doesn't look like a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message or inquiry";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Your message should be at least 10 characters long";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setApiError(null);
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", program: "Schooling (K-12)", message: "" });
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        setApiError(data.error || "Failed to send message. Please check your email configuration.");
        console.error("Failed to send message:", data.error);
      }
    } catch (error) {
      setApiError("A network error occurred. Please try again later.");
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-primary text-4xl md:text-5xl font-headline font-bold mb-8">Connect With Us</h2>
            <p className="text-on-surface-variant text-lg mb-12 leading-relaxed">Visit our campus for a personalized counseling session or reach out to us via the form.</p>
            <div className="space-y-10 mb-12">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <span className="text-on-surface font-medium">No 116, M G Road, Muthialpet, Pondicherry-605003 (1st Floor of Anand Studio)</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <span className="text-on-surface font-medium">sfacademy.2026@gmail.com</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-md">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <span className="text-on-surface font-medium">+91 9443440135</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden h-72 shadow-inner bg-surface-container-high relative border border-outline-variant/20 group">
              <iframe
                src="https://maps.google.com/maps?q=No%20116,%20M%20G%20Road,%20Muthialpet,%20Pondicherry-605003&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
                className="grayscale hover:grayscale-0 transition-all duration-700"
                title="SF Academy of Excellence Location"
              ></iframe>
              <a 
                href="https://maps.app.goo.gl/YgkfLwBub8rPpPUi8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-xs font-bold shadow-lg hover:bg-secondary hover:text-white transition-all flex items-center gap-2 z-10"
              >
                <MapPin className="w-3 h-3" />
                View on Google Maps
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-14 rounded-3xl shadow-2xl border border-outline-variant/10"
          >
            {isSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="text-green-600 w-10 h-10" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">Message Sent!</h3>
                <p className="text-on-surface-variant">Thank you for reaching out. We will get back to you shortly.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-secondary font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Full Name</label>
                    <input 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-surface-container-lowest border-0 border-b-2 ${errors.name ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-3 px-0 text-lg`} 
                      placeholder="John Doe" 
                      type="text" 
                    />
                    {errors.name && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.name}</p>}
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Email Address</label>
                    <input 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full bg-surface-container-lowest border-0 border-b-2 ${errors.email ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-3 px-0 text-lg`} 
                      placeholder="john@example.com" 
                      type="email" 
                    />
                    {errors.email && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Program of Interest</label>
                  <select 
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 transition-all py-3 px-0 text-lg appearance-none"
                  >
                    <optgroup label="Academic Programs">
                      <option>Foundation Schooling (Grades 3–8)</option>
                      <option>Board Exam Excellence (Grades 9–10)</option>
                    </optgroup>
                    <optgroup label="Higher Secondary Streams">
                      <option>Science & Medical Pathway</option>
                      <option>Technology & Computing Pathway</option>
                      <option>Commerce & Business Pathway</option>
                    </optgroup>
                    <optgroup label="Language Mastery">
                      <option>Language Mastery (Hindi, English, French, Tamil)</option>
                    </optgroup>
                    <optgroup label="Core Learning Skills">
                      <option>Academic Excellence Skills</option>
                      <option>Cognitive Development Skills</option>
                    </optgroup>
                    <optgroup label="Personal & Communication Development">
                      <option>Communication & Presentation Skills</option>
                      <option>Self-Management & Discipline</option>
                    </optgroup>
                    <optgroup label="Future-Ready Skills">
                      <option>Digital & Technology Skills</option>
                      <option>Creative Expression Skills</option>
                    </optgroup>
                    <optgroup label="Holistic Development">
                      <option>Life Skills & Discipline</option>
                    </optgroup>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Message</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full bg-surface-container-lowest border-0 border-b-2 ${errors.message ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-0 transition-all py-3 px-0 text-lg resize-none`} 
                    placeholder="How can we help you?" 
                    rows={4}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.message}</p>}
                </div>
                {apiError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{apiError}</p>
                  </div>
                )}
                <button 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white py-5 rounded-full font-bold text-xl hover:bg-primary-container transition-all active:scale-95 shadow-xl mt-6 flex items-center justify-center gap-3 disabled:opacity-70" 
                  type="submit"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary pt-24 pb-12 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <img 
                src="/logo.png" 
                alt="SF Academy of Excellence Logo" 
                className="w-14 h-14 object-contain rounded-lg" 
                referrerPolicy="no-referrer" 
              />
              <span className="text-2xl font-headline font-bold">SF Academy of Excellence</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              An innovative learning academy dedicated to developing confident, capable, and future-ready individuals.
            </p>
            <div className="flex gap-4">
              <a href="https://www.youtube.com/@SFAcademy-u6v" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-all" title="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/sfacademy_official/#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-all" title="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/sf-academy-undefined-7605b73ba/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-all" title="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://x.com/sfacademy_26" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary transition-all" title="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-headline font-bold mb-8 text-lg">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: "Home", to: "/" },
                { name: "About Us", to: "/about" },
                { name: "Our Programs", to: "/programs" },
                { name: "Our Offerings", to: "/offerings" },
                { name: "Faculty", to: "/faculty" }
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.to} className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-secondary transition-all"></span> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-headline font-bold mb-8 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: "Blog & News", to: "/blog" },
                { name: "Events Calendar", to: "/events" },
                { name: "Photo Gallery", to: "/gallery" },
                { name: "Privacy Policy", to: "/privacy" },
                { name: "Terms of Service", to: "/terms" },
                { name: "Careers", to: "/careers" }
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.to} className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 h-[1px] bg-secondary transition-all"></span> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-12 text-center">
          <p className="text-white/40 text-sm font-medium">© 2026 SF Academy of Excellence. Pondicherry, India.</p>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

const Blog = () => {
  useSEO("Blog & News", "Stay updated with the latest news, achievements, and educational articles from SF Academy of Excellence.");
  const posts = [
    {
      id: 1,
      title: "Celebrating Our 2024 Board Exam Achievers",
      date: "March 15, 2024",
      category: "Achievement",
      image: "https://picsum.photos/seed/achievement/800/600",
      excerpt: "We are proud to announce that our students have achieved a 100% pass rate in the recent board examinations."
    },
    {
      id: 2,
      title: "The Importance of Holistic Development in Modern Education",
      date: "February 28, 2024",
      category: "Education",
      image: "https://picsum.photos/seed/education/800/600",
      excerpt: "Education is more than just textbooks. Discover how we integrate skill-based learning into our curriculum."
    },
    {
      id: 3,
      title: "New French Language Mastery Program Launched",
      date: "January 10, 2024",
      category: "Program Update",
      image: "https://picsum.photos/seed/language/800/600",
      excerpt: "Our new multilingual communication training now includes advanced French language modules for all grades."
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-secondary font-label uppercase tracking-widest font-bold text-sm">News & Updates</span>
          <h1 className="text-primary text-4xl md:text-6xl font-headline font-bold mt-4">Academy Blog</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, idx) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group"
            >
              <div className="aspect-video overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <span className="absolute top-4 left-4 bg-secondary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">{post.category}</span>
              </div>
              <div className="p-8">
                <p className="text-secondary font-bold text-xs uppercase tracking-widest mb-4">{post.date}</p>
                <h3 className="text-xl font-headline font-bold text-primary mb-4 group-hover:text-secondary transition-colors">{post.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{post.excerpt}</p>
                <button className="text-primary font-bold inline-flex items-center gap-2 hover:gap-4 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EventRegistrationModal = ({ event, onClose }: { event: any; onClose: () => void }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSuccess(true);
    setIsSubmitting(false);
    setTimeout(() => onClose(), 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-primary/60 backdrop-blur-sm flex items-center justify-center p-6"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
      >
        <div className="bg-primary p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-white/60 hover:text-white">
            <X className="w-6 h-6" />
          </button>
          <span className="text-secondary-container text-xs font-label uppercase tracking-widest font-bold mb-2 block">Registration</span>
          <h3 className="text-2xl font-headline font-bold">{event.title}</h3>
        </div>
        
        <div className="p-8">
          {isSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="text-green-600 w-8 h-8" />
              </div>
              <h4 className="text-xl font-headline font-bold text-primary mb-2">Registration Successful!</h4>
              <p className="text-on-surface-variant">We've received your registration for {event.title}. See you there!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Full Name</label>
                <input 
                  type="text"
                  required
                  className="w-full bg-surface-container-low border-2 border-outline-variant focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-3 px-4 rounded-xl"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
                {errors.name && <p className="text-red-500 text-[10px]">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Email Address</label>
                <input 
                  type="email"
                  required
                  className="w-full bg-surface-container-low border-2 border-outline-variant focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-3 px-4 rounded-xl"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
                {errors.email && <p className="text-red-500 text-[10px]">{errors.email}</p>}
              </div>
              <div className="space-y-2">
                <label className="text-xs font-label font-bold text-primary uppercase tracking-widest">Phone Number</label>
                <input 
                  type="tel"
                  required
                  className="w-full bg-surface-container-low border-2 border-outline-variant focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-3 px-4 rounded-xl"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
                {errors.phone && <p className="text-red-500 text-[10px]">{errors.phone}</p>}
              </div>
              <button 
                disabled={isSubmitting}
                className="w-full bg-secondary text-white py-4 rounded-xl font-bold hover:bg-secondary/90 transition-all shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? "Registering..." : "Confirm Registration"}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Events = () => {
  useSEO("Events Calendar", "Join us for upcoming workshops, seminars, and academy events. Stay connected with our community.");
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const events = [
    {
      id: 1,
      title: "Annual Science & Innovation Fair",
      date: "April 25, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Main Campus Hall",
      description: "Showcasing creative projects and innovative solutions developed by our students.",
      type: "Workshop"
    },
    {
      id: 2,
      title: "Open House & Admissions Seminar",
      date: "May 12, 2024",
      time: "11:00 AM - 1:00 PM",
      location: "Seminar Room A",
      description: "A detailed session for parents and students about our academic programs and admission process.",
      type: "Seminar"
    },
    {
      id: 3,
      title: "Multilingual Communication Workshop",
      date: "June 05, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "Language Lab",
      description: "Enhance your public speaking and presentation skills in multiple languages.",
      type: "Workshop"
    }
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-secondary font-label uppercase tracking-widest font-bold text-sm">Stay Connected</span>
          <h1 className="text-primary text-4xl md:text-6xl font-headline font-bold mt-4">Event Calendar</h1>
        </div>
        <div className="space-y-8">
          {events.map((event, idx) => (
            <motion.div 
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-outline-variant/10 flex flex-col md:flex-row gap-8 items-center hover:shadow-xl transition-all duration-500"
            >
              <div className="w-32 h-32 bg-primary/5 rounded-2xl flex flex-col items-center justify-center shrink-0 border border-primary/10">
                <Calendar className="text-primary w-8 h-8 mb-2" />
                <span className="text-primary font-bold text-sm">{event.date.split(",")[0]}</span>
              </div>
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-label uppercase tracking-widest text-secondary font-bold">{event.type}</span>
                  <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                  <span className="text-xs text-on-surface-variant">{event.time}</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-3">{event.title}</h3>
                <p className="text-on-surface-variant text-sm flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-secondary" /> {event.location}
                </p>
                <p className="text-on-surface-variant leading-relaxed max-w-2xl">{event.description}</p>
              </div>
              <button 
                onClick={() => setSelectedEvent(event)}
                className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-primary-container transition-all shadow-lg whitespace-nowrap"
              >
                Register Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selectedEvent && (
          <EventRegistrationModal 
            event={selectedEvent} 
            onClose={() => setSelectedEvent(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const Gallery = () => {
  useSEO("Gallery", "Explore our campus, facilities, and student activities through our photo and video gallery.");
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  const photos = [
    { id: 1, src: "https://picsum.photos/seed/campus1/800/600", title: "Main Entrance" },
    { id: 2, src: "https://picsum.photos/seed/campus2/800/600", title: "Modern Science Lab" },
    { id: 3, src: "https://picsum.photos/seed/campus3/800/600", title: "Interactive Classroom" },
    { id: 4, src: "https://picsum.photos/seed/campus4/800/600", title: "Advanced Study Hall" },
    { id: 5, src: "https://picsum.photos/seed/campus5/800/600", title: "Library & Study Center" },
    { id: 6, src: "https://picsum.photos/seed/campus6/800/600", title: "Student Art Exhibition" },
  ];

  const videos = [
    { id: 1, src: "https://picsum.photos/seed/video1/800/600?blur=2", title: "Academy Overview 2026" },
    { id: 2, src: "https://picsum.photos/seed/video2/800/600?blur=2", title: "Annual Day Highlights" },
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-secondary font-label uppercase tracking-widest font-bold text-sm">Visual Journey</span>
          <h1 className="text-primary text-4xl md:text-6xl font-headline font-bold mt-4">Photo & Video Gallery</h1>
        </div>

        <div className="flex justify-center gap-6 mb-16">
          <button 
            onClick={() => setActiveTab("photos")}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all ${activeTab === "photos" ? "bg-primary text-white shadow-xl" : "bg-white text-primary border border-outline-variant/20 hover:bg-surface-container-low"}`}
          >
            <ImageIcon className="w-5 h-5" /> Photos
          </button>
          <button 
            onClick={() => setActiveTab("videos")}
            className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all ${activeTab === "videos" ? "bg-primary text-white shadow-xl" : "bg-white text-primary border border-outline-variant/20 hover:bg-surface-container-low"}`}
          >
            <Video className="w-5 h-5" /> Videos
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {activeTab === "photos" ? (
              photos.map((photo, idx) => (
                <motion.div 
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05 }}
                  className="aspect-square rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg"
                >
                  <img src={photo.src} alt={photo.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <p className="text-white font-bold text-lg">{photo.title}</p>
                  </div>
                </motion.div>
              ))
            ) : (
              videos.map((video, idx) => (
                <motion.div 
                  key={video.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05 }}
                  className="aspect-video rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg bg-black"
                >
                  <img src={video.src} alt={video.title} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-white font-bold">{video.title}</p>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const PrivacyPolicy = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">Privacy Policy</h1>
        <div className="prose prose-lg text-on-surface-variant space-y-8">
          <p>Last updated: April 2026</p>
          <p>At SF Academy of Excellence, we are committed to protecting the privacy and security of our students, parents, and staff. This Privacy Policy outlines how we collect, use, and safeguard your personal information.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">1. Information Collection</h2>
          <p>We collect information that you provide to us directly, such as when you fill out an admission form, contact us via our website, or enroll in our programs. This may include names, contact details, academic history, and other relevant information.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">2. Use of Information</h2>
          <p>The information collected is used solely for educational and administrative purposes, including processing admissions, providing academic support, and communicating important updates about the academy.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">3. Data Security</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">4. Contact Us</h2>
          <p>If you have any questions regarding this privacy policy, you may contact us using the information on our contact page.</p>
        </div>
      </div>
    </section>
  );
};

const TermsOfService = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-12">Terms of Service</h1>
        <div className="prose prose-lg text-on-surface-variant space-y-8">
          <p>Last updated: April 2026</p>
          <p>Welcome to SF Academy of Excellence. By accessing or using our website and services, you agree to comply with and be bound by the following terms and conditions.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">1. Acceptance of Terms</h2>
          <p>By using this website, you signify your acceptance of these terms. If you do not agree to these terms, please do not use our site.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">2. Use of Content</h2>
          <p>All content on this website, including text, graphics, logos, and images, is the property of SF Academy of Excellence and is protected by copyright laws.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">3. Admission Policy</h2>
          <p>Enrollment in our programs is subject to our admission criteria and availability. The academy reserves the right to modify program details and schedules as necessary.</p>
          
          <h2 className="text-2xl font-headline font-bold text-primary">4. Limitation of Liability</h2>
          <p>SF Academy of Excellence shall not be liable for any direct, indirect, or incidental damages arising out of the use or inability to use our services.</p>
        </div>
      </div>
    </section>
  );
};

const Careers = () => {
  useSEO("Careers", "Join our team at SF Academy of Excellence. Explore current vacancies and apply to become a part of our innovative learning community.");
  const [vacancies, setVacancies] = useState([
    {
      id: 1,
      role: "Senior Mathematics Educator",
      type: "Full-time",
      location: "Pondicherry",
      description: "We are looking for an experienced Mathematics teacher for our Higher Secondary streams (Grades 11-12). The ideal candidate should be able to simplify complex concepts and prepare students for competitive exams like JEE.",
      requirements: [
        "Master's degree in Mathematics (M.Sc / M.Phil)",
        "B.Ed or equivalent teaching qualification",
        "Minimum 5 years of experience in teaching Higher Secondary students",
        "Strong conceptual clarity in Calculus, Algebra, and Trigonometry",
        "Excellent communication and classroom management skills"
      ],
    },
    {
      id: 2,
      role: "Communication Skills Trainer",
      type: "Part-time / Consultant",
      location: "Pondicherry",
      description: "Seeking a dynamic trainer to lead our Personal & Communication Development workshops. You will be responsible for enhancing students' public speaking, presentation, and interpersonal skills.",
      requirements: [
        "Bachelor's or Master's degree in English, Communications, or related field",
        "Proven experience in soft skills training or corporate training",
        "Ability to design engaging workshop modules for different age groups",
        "Passion for student development and mentoring",
        "Fluency in English and Tamil is preferred"
      ],
    },
    {
      id: 3,
      role: "Admin Coordinator",
      type: "Full-time",
      location: "Pondicherry",
      description: "Managing daily operations and student inquiries at our Muthialpet campus. You will be the first point of contact for parents and students, ensuring smooth administrative processes.",
      requirements: [
        "Graduate degree in any discipline",
        "Minimum 2 years of experience in office administration or front office",
        "Proficiency in Microsoft Office Suite and basic database management",
        "Strong organizational and multitasking abilities",
        "Excellent verbal and written communication in English & Tamil"
      ],
    }
  ]);

  const [careerForm, setCareerForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Senior Mathematics Educator",
    resume: null as File | null
  });
  const [careerErrors, setCareerErrors] = useState<Record<string, string>>({});
  const [isCareerSubmitting, setIsCareerSubmitting] = useState(false);
  const [isCareerSuccess, setIsCareerSuccess] = useState(false);
  const [careerApiError, setCareerApiError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateCareer = () => {
    const newErrors: Record<string, string> = {};
    if (!careerForm.name.trim()) {
      newErrors.name = "Please enter your full name";
    } else if (careerForm.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters long";
    }

    if (!careerForm.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(careerForm.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!careerForm.phone.trim()) {
      newErrors.phone = "Phone number is required for contact";
    } else if (!/^\+?[\d\s-]{10,}$/.test(careerForm.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!careerForm.resume) {
      newErrors.resume = "Please upload your resume to proceed";
    }

    return newErrors;
  };

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCareer();
    if (Object.keys(validationErrors).length > 0) {
      setCareerErrors(validationErrors);
      return;
    }

    setCareerErrors({});
    setCareerApiError(null);
    setIsCareerSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append("name", careerForm.name);
      formData.append("email", careerForm.email);
      formData.append("phone", careerForm.phone);
      formData.append("role", careerForm.role);
      if (careerForm.resume) {
        formData.append("resume", careerForm.resume);
      }

      const response = await fetch("/api/careers", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setIsCareerSuccess(true);
        setCareerForm({ name: "", email: "", phone: "", role: "Senior Mathematics Educator", resume: null });
        if (fileInputRef.current) fileInputRef.current.value = "";
        setTimeout(() => setIsCareerSuccess(false), 5000);
      } else {
        setCareerApiError(data.error || "Failed to submit career application. Please check your email configuration.");
        console.error("Failed to submit career application:", data.error);
      }
    } catch (error) {
      setCareerApiError("A network error occurred. Please try again later.");
      console.error("Error submitting career form:", error);
    } finally {
      setIsCareerSubmitting(false);
    }
  };

  const handleCareerChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCareerForm(prev => ({ ...prev, [name]: value }));
    if (careerErrors[name]) {
      setCareerErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        setCareerErrors(prev => ({ ...prev, resume: "File size must be less than 5MB" }));
        return;
      }
      setCareerForm(prev => ({ ...prev, resume: file }));
      if (careerErrors.resume) {
        setCareerErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors.resume;
          return newErrors;
        });
      }
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCareerForm(prev => ({ ...prev, resume: null }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <section className="py-32 px-6 md:px-12 bg-surface min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-6">Join Our Team</h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Become a part of an innovative learning community dedicated to shaping the future leaders of tomorrow.
          </p>
        </div>

        <div className="space-y-8 mb-24">
          <h2 className="text-3xl font-headline font-bold text-primary mb-8">Current Vacancies</h2>
          {vacancies.length > 0 ? (
            vacancies.map((job) => (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-outline-variant/10 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{job.type}</span>
                      <span className="text-on-surface-variant text-sm flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                    </div>
                    <h3 className="text-2xl font-headline font-bold text-primary mb-4">{job.role}</h3>
                    <p className="text-on-surface-variant mb-8 leading-relaxed">{job.description}</p>
                    <div className="space-y-4 mb-8">
                      <h4 className="text-sm font-label font-bold text-primary uppercase tracking-widest">Key Requirements:</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="flex items-start gap-3 text-on-surface-variant text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setCareerForm(prev => ({ ...prev, role: job.role }));
                      document.getElementById("career-form")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary-container transition-all shrink-0 shadow-lg shadow-primary/20 active:scale-95"
                  >
                    Apply for this Position
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-outline-variant">
              <p className="text-on-surface-variant text-lg italic">No current vacancies. Please check back later or send your resume to sfacademy.2026@gmail.com</p>
            </div>
          )}
        </div>

        <div id="career-form" className="bg-surface-container-low p-10 md:p-16 rounded-3xl border border-outline-variant/20 shadow-xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold text-primary mb-4">Application Form</h2>
            <p className="text-on-surface-variant">Fill out the form below to apply for a position.</p>
          </div>

          {isCareerSuccess ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-green-600 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary mb-4">Application Submitted!</h3>
              <p className="text-on-surface-variant">Thank you for your interest. Our HR team will review your application and contact you soon.</p>
              <button 
                onClick={() => setIsCareerSuccess(false)}
                className="mt-8 text-secondary font-bold hover:underline"
              >
                Submit another application
              </button>
            </div>
          ) : (
            <form className="space-y-8" onSubmit={handleCareerSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-label font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                    <Users className="w-3 h-3" /> Full Name
                  </label>
                  <input 
                    name="name"
                    value={careerForm.name}
                    onChange={handleCareerChange}
                    className={`w-full bg-white border-2 ${careerErrors.name ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-4 px-6 rounded-2xl text-lg placeholder:text-on-surface-variant/20`} 
                    placeholder="Jane Doe" 
                    type="text" 
                  />
                  {careerErrors.name && <p className="text-red-500 text-xs flex items-center gap-1 px-2"><AlertCircle className="w-3 h-3" /> {careerErrors.name}</p>}
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-label font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                    <Mail className="w-3 h-3" /> Email Address
                  </label>
                  <input 
                    name="email"
                    value={careerForm.email}
                    onChange={handleCareerChange}
                    className={`w-full bg-white border-2 ${careerErrors.email ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-4 px-6 rounded-2xl text-lg placeholder:text-on-surface-variant/20`} 
                    placeholder="jane@example.com" 
                    type="email" 
                  />
                  {careerErrors.email && <p className="text-red-500 text-xs flex items-center gap-1 px-2"><AlertCircle className="w-3 h-3" /> {careerErrors.email}</p>}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-label font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                    <Phone className="w-3 h-3" /> Phone Number
                  </label>
                  <input 
                    name="phone"
                    value={careerForm.phone}
                    onChange={handleCareerChange}
                    className={`w-full bg-white border-2 ${careerErrors.phone ? "border-red-500" : "border-outline-variant"} focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-4 px-6 rounded-2xl text-lg placeholder:text-on-surface-variant/20`} 
                    placeholder="+91 98765 43210" 
                    type="tel" 
                  />
                  {careerErrors.phone && <p className="text-red-500 text-xs flex items-center gap-1 px-2"><AlertCircle className="w-3 h-3" /> {careerErrors.phone}</p>}
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-label font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                    <GraduationCap className="w-3 h-3" /> Applying For
                  </label>
                  <div className="relative">
                    <select 
                      name="role"
                      value={careerForm.role}
                      onChange={handleCareerChange}
                      className="w-full bg-white border-2 border-outline-variant focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all py-4 px-6 rounded-2xl text-lg appearance-none cursor-pointer"
                    >
                      {vacancies.map(v => <option key={v.id} value={v.role}>{v.role}</option>)}
                      <option value="Other">Other / General Application</option>
                    </select>
                    <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-on-surface-variant/40 pointer-events-none w-5 h-5" />
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-label font-bold text-primary uppercase tracking-widest flex items-center gap-2">
                  <FileText className="w-3 h-3" /> Upload Resume (PDF/DOC)
                </label>
                <div className={`relative border-2 border-dashed ${careerErrors.resume ? "border-red-500 bg-red-50" : careerForm.resume ? "border-green-500 bg-green-50/30" : "border-outline-variant bg-white"} rounded-3xl p-10 text-center transition-all hover:border-primary group cursor-pointer`}>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="space-y-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto transition-all duration-500 ${careerForm.resume ? "bg-green-500 text-white scale-110 shadow-lg" : "bg-surface-container-low text-primary group-hover:bg-primary group-hover:text-white"}`}>
                      {careerForm.resume ? <CheckCircle2 className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
                    </div>
                    <div className="space-y-1">
                      <p className={`text-lg font-bold transition-colors ${careerForm.resume ? "text-green-700" : "text-primary"}`}>
                        {careerForm.resume ? careerForm.resume.name : "Click or drag to upload resume"}
                      </p>
                      <p className="text-on-surface-variant text-sm">
                        {careerForm.resume ? `${(careerForm.resume.size / 1024 / 1024).toFixed(2)} MB` : "PDF, DOC, DOCX up to 5MB"}
                      </p>
                    </div>
                    {careerForm.resume && (
                      <button 
                        onClick={removeFile}
                        className="relative z-20 bg-white text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 mx-auto border border-red-200 shadow-sm"
                      >
                        <Trash2 className="w-3 h-3" /> Remove File
                      </button>
                    )}
                  </div>
                </div>
                {careerErrors.resume && <p className="text-red-500 text-xs flex items-center gap-1 px-2"><AlertCircle className="w-3 h-3" /> {careerErrors.resume}</p>}
              </div>

              {careerApiError && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl text-sm flex items-start gap-3 shadow-sm"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="font-medium">{careerApiError}</p>
                </motion.div>
              )}

              <button 
                disabled={isCareerSubmitting}
                className="w-full bg-primary text-white py-6 rounded-full font-bold text-xl hover:bg-primary-container transition-all active:scale-95 shadow-xl mt-6 flex items-center justify-center gap-3 disabled:opacity-70 group overflow-hidden relative" 
                type="submit"
              >
                {isCareerSubmitting ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" /> Submitting Application...
                  </>
                ) : (
                  <>
                    Submit Application <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="mt-24 bg-primary text-white p-12 rounded-3xl text-center">
          <h3 className="text-2xl font-headline font-bold mb-4">Don't see a perfect fit?</h3>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">We are always looking for passionate educators and administrators. Send your CV to our talent pool.</p>
          <a href="mailto:sfacademy.2026@gmail.com" className="inline-flex items-center gap-2 bg-secondary text-white px-10 py-4 rounded-full font-bold hover:bg-secondary/90 transition-all">
            Send Resume <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={location.pathname}
        initial={{ opacity: 0, y: 10, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 1.01 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full ${location.pathname !== "/" ? "pt-24 md:pt-32" : ""}`}
      >
        <Routes location={location}>
          <Route path="/" element={
            <>
              <Hero />
              <Testimonials />
            </>
          } />
          <Route path="/about" element={
            <>
              <About />
            </>
          } />
          <Route path="/programs" element={
            <Programs />
          } />
          <Route path="/programs/:id" element={
            <ProgramDetail />
          } />
          <Route path="/offerings" element={
            <Offerings />
          } />
          <Route path="/offerings/:id" element={
            <OfferingDetail />
          } />
          <Route path="/faculty" element={
            <Faculty />
          } />
          <Route path="/admissions" element={
            <Admissions />
          } />
          <Route path="/contact" element={
            <Contact />
          } />
          <Route path="/blog" element={
            <Blog />
          } />
          <Route path="/events" element={
            <Events />
          } />
          <Route path="/gallery" element={
            <Gallery />
          } />
          <Route path="/privacy" element={
            <PrivacyPolicy />
          } />
          <Route path="/terms" element={
            <TermsOfService />
          } />
          <Route path="/careers" element={
            <Careers />
          } />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen selection:bg-secondary selection:text-white flex flex-col">
        <ProgressBar />
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}
