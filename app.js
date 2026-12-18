function loadScript(url) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function initPortfolio() {
  const twUrl = 'https://' + ['cdn', 'tailwindcss', 'com'].join('.');
  const vueUrl = 'https://' + ['unpkg', 'com'].join('.') + '/vue@3/dist/vue.global.js';

  await loadScript(twUrl);
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: { sans: ['Inter', 'sans-serif'], mono: ['Fira Code', 'monospace'] },
        colors: { midnight: '#0B1120' }
      }
    }
  };

  await loadScript(vueUrl);

  const { createApp, ref, computed,onMounted } = Vue;

  createApp({
    setup() {
      const activeNav = ref('home');
      const activeTab = ref('profile');
      const searchQuery = ref('');
      const selectedCategory = ref('All');
      const categories = ['All', 'Data & BI', 'AI & Web','Desktop & Automation','Mobile'];

      const navItems = [
        { id: 'home', label: 'HOME' },
        { id: 'about', label: 'ABOUT' },
        { id: 'resume', label: 'RESUME' },
        { id: 'services', label: 'SERVICES' },
        { id: 'skills', label: 'SKILLS' },
        { id: 'projects', label: 'PROJECTS' },
        { id: 'contact', label: 'CONTACT' }
      ];

      const profile = ref({
        name: "Khadija Elmabrouky",
        headline: "From clean code to actionable data.",
        bio: "Full-Stack / Mobile Developer and Data Engineer. I build scalable web applications and automated data pipelines that turn raw datasets into clear business decisions.",
        aboutText: "My name's Khadija Elmabrouky, I'am 25 old, I'm from Morocco ! Before I explore the world of technology I had no idea of what was these revolutions, I tried many things to find out my way, to find out what I can really do. And then I heard from someone about 'THE SOFTWARE ENGINEERING', that person has shown me a code of an application he was programming and I was like 'lol this is magic !' Yes it's really magic, and then I decide to dive deep and deep in this world of technology. Passionate in software engineering, data / big data & AI solutions (Agents). Driven by the curiosity on the world of technology, I built my career at the intersection of code and analytics. With a bachelor's degree in software development, I learned to think in algorithms before diving into the world of data. Today, I design solutions that turn raw data into actionable decisions — using Python, SQL, Power BI, and Excel. What drives me isn't just the final output, but the logic behind it: clean code, sound reasoning, and the satisfaction of turning an abstract idea into something real. Curious and self-taught, I enjoy exploring new languages, automating the tedious, and telling stories through numbers.This portfolio reflects both sides of who I am: a developer who codes, and an analyst who analyzes.",
        email: "elmaboukykhadija1995@gmail.com",
        github: "https://github.com/el-khadija",
        linkedin: "https://linkedin.com",
        whatsapp:"21265602101"
      });

      const codeSamples = computed(() => ({
        dev: [
          "export default {",
          "  name: '" + profile.value.name + "',",
          "  role: 'Full-Stack / Mobile Dev & Data / Big Data',",
          "  stack: {",
          "    web: ['Django', 'JS', 'Java EE','HTML','CSS','Bootstrap']",
          "    Mobile: ['Kotlin', 'Java', 'Flutter','Swift','Dart','Android','iOS']",
          "    Desktop:['JAVA','Python Tkinter','C++',JavaFX]",
          "    data: ['Python', 'Pandas', 'SQL', 'Streamlit']",
          "  },",
          "  available: true",
          "}"
        ].join("\n"),
        data: [
          "import pandas as pd",
          "",
          "def transform_business_data(raw_df):",
          "    clean_df = raw_df.dropna().pipe(normalize)",
          "    insights = clean_df.groupby('kpi').agg('sum')",
          "    return insights.to_dashboard('Vue + Streamlit')"
        ].join("\n")
      }));

       const resumeTab = ref('experience');

      const experienceList = ref([
        {
          date: "Oct 2024 — PRESENT",
          title: "Data Analyst",
          organization: "Myopla - Morocco, Tangier (In Site) / RS Group - France, Bauvais (Distant)",
          details: [
            "Analyze and clean databases using Python (pandas) and SQL.",
            "Create Power BI dashboards and Excel visualisations to track KPIs, reducing reporting time by 40%.",
            "Automate reporting processes using Power Query and Excel.",
            "Presente data insights to business teams to guide strategic decisions."
        ].join("\n")},
        {
          date: "Apr 2022 — Sep 2022",
          title: "Injection Assistant",
          organization: "Myopla - Morocco, Tangier (In Site)",
          details: "Recieving Unstructured Data From Clients. \n Clean, Analyze and verify customer data using Excel's Formula and sales tunnels.\n Importing customer records into Hermes.\n Verification of customer call recordings."
        },
         {
          date: "Mar 2021 — Apr 2022",
          title: "Verification Assistant",
          organization: "Myopla - Morocco, Tangier (In Site)",
          details: "Customer Data Quality & Verification Assistant – QVF Department. \n I was charged of extracting data from APEX and Sales Force, transforming these data into structured informations, and creating a visualisations and dashboards in Excel"
        }
      ]);

      const educationList = ref([
        {
          date: "2026 — Present",
          title: "Civil Engineering Degree in Data Science, AI & IoT",
          organization: "SUP MTI",
          details: "Data & Big Data Systems, Hadoop, SSH, Spark, AI, Computer vision, IoT"
        },
        {
          date: "2025 — 2026",
          title: "Bachelor’s Degree in Information Systems",
          organization: "SUP MTI",
          details: "Software Engineering, Relational Databases, Statistical Analysis, Networking"
        },
        {
          date: "2022 — 2024",
          title: "Diploma in the development of web & mobile applications.",
          organization: "ISMONTIC",
          details: "Basics of programming Languages, DATABASES, SQL, FrontEnd, BackEnd, SE (Linux Commands, Windows Commands, Android, IOS)"
        },
        {
          date: "2019-2022",
          title: "DEUG in economics and management.",
          organization: "FSJEST",
          details: "Macro-Economic, Micro-Economic, Statistics, Probabilities, Management"
        },
        {
          date: "2019",
          title: "Baccalaureate in experimental sciences option physical sciences.",
          organization: "High School Mansour Eddahbi",
          details: "Maths, Physics, Chimestry"
        }
      ]);

      const certificationList = ref([
        {
          date: "2024",
          title: "Introduction to Cybersecurity",
          organization: "CISCO",
          details: "Types of Attacks, How to manage cyber Attacks ..."
        },
        {
          date: "2024",
          title: "Python Essentials 1",
          organization: "CISCO",
          details: "Loops, Conditions ..."
        },
        {
          date: "2024",
          title: "PIE Entrepreneurship and Innovation Program",
          organization: "OFPPT",
          details: "Essentiels of Entreprenariat"
        }
      ]);

      const currentResumeItems = computed(() => {
        if (resumeTab.value === 'experience') return experienceList.value;
        if (resumeTab.value === 'education') return educationList.value;
        return certificationList.value;
      });


      const services = ref([
        {
          title: "Data Analytics & BI Reporting",
          description: "Transforming raw datasets into actionable insights using Advanced Excel (Power Query), Power BI, Tableau, and Python (Pandas, NumPy)."
        },
        {
          title: "Full-Stack Web Development",
          description: "Designing and building responsive, scalable web applications and REST APIs using Vue.js, Django, Java, PHP, and relational databases."
        },
        {
          title: "Mobile App Development (Android & iOS)",
          description: "Developing native and cross-platform mobile applications with smooth user interfaces using Flutter, Dart, Kotlin, and Swift."
        },
        {
          title: "Desktop Software Development",
          description: "Building reliable cross-platform desktop applications and internal business tools tailored to automate daily operational workflows."
        },
        {
          title: "ETL & Workflow Automation",
          description: "Automating complex data cleaning, multi-source merging, and repetitive reporting tasks with Python scripts and Power Query pipelines."
        },
        {
          title: "Machine Learning, AI & Big Data",
          description: "Developing predictive ML models (Scikit-Learn) and exploring distributed data architectures (Hadoop, Apache Spark) and IoT analytics."
        }
      ]);
      const projects = ref([
{
          id: 1,
          title: "SmartHire AI — Intelligent Recruitment Platform",
          category: "AI & Web",
          description: "AI-driven recruitment platform automating CV parsing, skill extraction (NLP), and candidate-job compatibility scoring, with interactive HR analytics dashboards and automated notifications.",
          stack: ["Python", "Django", "REST API", "PostgreSQL", "spaCy", "Scikit-Learn", "Chart.js", "Bootstrap"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 2,
          title: "Sales & CRM Decision-Making Dashboard (PRIMEX)",
          category: "Data & BI",
          description: "Extracted, cleaned, and blended SAP transactional data with Salesforce CRM records using Power Query to build a dynamic KPI dashboard identifying cross-selling opportunities.",
          stack: ["Excel", "Power Query", "SAP Analysis", "Salesforce CRM", "ETL"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 3,
          title: "National vs. Regional Sales Strategic Analysis",
          category: "Data & BI",
          description: "Consolidated multi-level financial datasets from SAP using Python (Pandas) and Power Query pipelines, delivering dual-axis performance charts and product family rankings.",
          stack: ["Python", "Pandas", "SAP", "Power Query", "Advanced Excel"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 4,
          title: "INSEE SIRENE API — French Company Data Extractor",
          category: "Data & BI",
          description: "Automated Python application querying the official French INSEE SIRENE REST API to fetch, filter, and structure company registry datasets directly into clean Excel reports.",
          stack: ["Python", "Pandas", "REST API", "Excel"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 5,
          title: "OCR Image-to-Excel Data Collector",
          category: "Desktop & Automation",
          description: "Python pipeline built in Jupyter Notebook using Optical Character Recognition (OCR) to extract text from PNG screenshots and automatically structure collected records into Excel spreadsheets.",
          stack: ["Python", "OCR", "Pandas", "Jupyter Notebook", "Excel"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 6,
          title: "SmartTask — Enterprise Task & KPI Management",
          category: "Desktop & Automation",
          description: "Role-based desktop application (Manager & Employee views) replacing manual spreadsheets with real-time task tracking, time logging, KPI analytics, and PDF/Excel report exports.",
          stack: ["Java", "JavaFX", "MySQL", "PDF/Excel Export"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 7,
          title: "Restaurant Billing & Operations System",
          category: "AI & Web",
          description: "Interactive web application featuring dedicated Admin and Employee views to manage restaurant orders, automated billing, daily revenue tracking, and operational analytics.",
          stack: ["Python", "Streamlit", "Pandas", "SQLite"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 8,
          title: "Desktop Excel Data Cleaner & ISMONTIC Club Manager",
          category: "Desktop & Automation",
          description: "Suite of local Python Tkinter GUI desktop tools: an automated data preprocessing app (handling missing values, dropna, string replacement) and a club management system backed by Excel.",
          stack: ["Python", "Tkinter GUI", "Pandas", "Excel"],
          github: "",
          demo: "",
          isPrivate: true
        },
        {
          id: 9,
          title: "Pizza Recipes — Native Android App",
          category: "Mobile",
          description: "Native Java Android mobile application featuring a smooth customizable recipe list built with RecyclerView and seamless inter-activity data transfer using Android Intents.",
          stack: ["Java", "Android SDK", "RecyclerView", "XML"],
          github: "https://github.com/el-khadija/Pizza-recipes.git",
          demo: "",
          isPrivate: false
        }
      ]);
       

      const filteredProjects = computed(() => {
        return projects.value.filter(project => {
          const matchCat = selectedCategory.value === 'All' || project.category === selectedCategory.value;
          const q = searchQuery.value.toLowerCase();
          const matchSearch = !q ||
            project.title.toLowerCase().includes(q) ||
            project.description.toLowerCase().includes(q) ||
            project.stack.some(s => s.toLowerCase().includes(q));
          return matchCat && matchSearch;
        });
      });

            const skills = ref([
        {
          title: "Data Science & Analytics",
          subtitle: "Data wrangling, visualization, BI & ML",
          items: [
            "Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", 
            "Scikit-Learn", "Power BI", "Power Query", "Tableau", 
            "Excel", "ETL", "Data Modeling", "Machine Learning"
          ]
        },
        {
          title: "Backend & Web Development",
          subtitle: "Full-stack web apps, APIs & CMS",
          items: [
            "Java", "PHP", "JavaScript", "Django", "REST APIs", 
            "AJAX", "jQuery", "HTML5", "CSS3", "Bootstrap", "WordPress"
          ]
        },
        {
          title: "Mobile Development",
          subtitle: "Cross-platform & native mobile apps",
          items: ["JAVA","Kotlin", "Flutter", "Dart", "Swift"]
        },
        {
          title: "Databases",
          subtitle: "Relational database design & querying",
          items: ["MySQL", "PostgreSQL", "SQL Server", "Oracle", "SQLite"]
        },
        {
          title: "Cloud, DevOps & Networking",
          subtitle: "Deployment, version control & infrastructure",
          items: [
            "AWS EC2", "Docker", "Git & GitHub", "Google Colab", 
            "SSH (Learning)", "Cisco Packet Tracer (Learning)"
          ]
        },
        {
          title: "Big Data, Platforms & Methods",
          subtitle: "Distributed systems, CRM & software modeling",
          items: [
            "Hadoop (Learning)", "Apache Spark (Learning)", 
            "Salesforce", "Sparklane Predict", "UML", "Merise", 
            "Agile / Scrum", "Figma", "Canva"
          ]
        }
      ]);
      onMounted(() => {
        const updateActiveNav = () => {
          const scrollPosition = window.scrollY + 250;
          
          // Si on est tout en bas de la page, activer CONTACT
          if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
            activeNav.value = 'contact';
            return;
          }

          for (let i = navItems.length - 1; i >= 0; i--) {
            const section = document.getElementById(navItems[i].id);
            if (section && section.offsetTop <= scrollPosition) {
              activeNav.value = navItems[i].id;
              break;
            }
          }
        };

        window.addEventListener('scroll', updateActiveNav);
        updateActiveNav();
      });
      const loader = document.getElementById('page-loader');
    const bars = document.querySelectorAll('#bars-group .bar');
    const percentText = document.getElementById('loader-percent');
    const totalBars = bars.length; // 10 barres

    let currentProgress = 0;
    let isPageLoaded = false;

    // Fonction qui allume les barres une par une jusqu'au pourcentage cible
    function updateBars(targetPercent) {
      const barsToShow = Math.floor((targetPercent / 100) * totalBars);
      bars.forEach((bar, index) => {
        if (index < barsToShow) {
          bar.classList.add('active');
        }
      });
      percentText.textContent = `${Math.round(targetPercent)}%`;
    }

    // 1. Progression pendant le chargement (plafonnée à 90% = 9 premières barres)
    const progressInterval = setInterval(() => {
      if (!isPageLoaded) {
        // Ralentit naturellement à l'approche de 90% tant que le site n'est pas prêt
        const step = Math.max(0.8, (90 - currentProgress) * 0.08);
        currentProgress = Math.min(90, currentProgress + step);
        updateBars(currentProgress);
      }
    }, 80);

    // Accélère quand le DOM HTML est prêt (autour de 50%)
    document.addEventListener('DOMContentLoaded', () => {
      if (!isPageLoaded && currentProgress < 50) {
        currentProgress = 50;
        updateBars(currentProgress);
      }
    });

    // 2. Quand la page est TOTALEMENT chargée (images, CSS, scripts...)
    window.addEventListener('load', () => {
      isPageLoaded = true;
      clearInterval(progressInterval);

      // Rattrape rapidement les barres restantes jusqu'à la 9e, puis affiche la 10e (100%)
      const finishInterval = setInterval(() => {
        currentProgress += 10;
        if (currentProgress >= 100) {
          currentProgress = 100;
          updateBars(100); // Active la 10e et dernière barre
          clearInterval(finishInterval);

          // Laisse la dernière barre visible 500ms avant de fermer le loader
          setTimeout(() => {
            loader.classList.add('loaded');
            setTimeout(() => loader.remove(), 3000);
          }, 3000);
        } else {
          updateBars(currentProgress);
        }
      }, 90);
    });

      return {
        activeNav,
        activeTab,
        searchQuery,
        selectedCategory,
        categories,
        navItems,
        profile,
        codeSamples,
        experienceList,
        educationList,
        services,
        filteredProjects,
        skills,
        resumeTab,
        experienceList, 
        educationList, 
        certificationList, 
        currentResumeItems
      };
    }
  }).mount('#app');
}

initPortfolio();
