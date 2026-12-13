import MahfelLogo from "../assets/images/M1.png";
import RestaurantLogo from "../assets/images/R1.png";
import PortfolioLogo from "../assets/images/B1.png";
import FormjsLogo from "../assets/images/formJS.png";

import Mahfel2 from "../assets/images/M2.png";
import Mahfel3 from "../assets/images/M3.png";
import Mahfel4 from "../assets/images/M4.png";
import Mahfel5 from "../assets/images/M5.png";

import Restaurant2 from "../assets/images/R2.png";
import Restaurant3 from "../assets/images/R3.png";
import Restaurant4 from "../assets/images/R4.png";

import BioProfile2 from "../assets/images/B2.png";
import BioProfile3 from "../assets/images/B3.png";
import BioProfile4 from "../assets/images/B4.png";
import BioProfile5 from "../assets/images/B5.png";

const projects = [
  {
    id: 1,
    title: "محفل",
    image: MahfelLogo,
    description:
      "فكرة محفل: منصة إلكترونية تجمع الفعاليات والمؤتمرات في مكان واحد، وتمنح المستخدمين تجربة سهلة ومتكاملة، بدءًا من استكشاف الفعاليات والتعرّف على تفاصيلها، وصولًا إلى حجز التذاكر إلكترونيًا والحصول على رمز QR لتأكيد الحجز.",
    features: [
      "استعراض الفعاليات والمؤتمرات.",
      "البحث والتصفية حسب التصنيف والمدينة والتاريخ.",
      "عرض تفاصيل الفعاليات والمؤتمرات.",
      "حجز التذاكر إلكترونيًا.",
      "تأكيد الحجز باستخدام رمز QR.",
    ],
    role: "تصميم وتطوير واجهات المستخدم، وربط الواجهات بالـ API، والمساهمة في تطوير وظائف الحجز والتعامل مع البيانات.",
    technologies: ["React", "CSS", "PHP", "MySQL"],
    gallery: [MahfelLogo, Mahfel2, Mahfel3, Mahfel4, Mahfel5],
    github: "https://github.com/olaalshehri/mahfel",
  },

  {
    id: 2,
    title: "The Golden Spoon",
    image: RestaurantLogo,
    description:
      "مشروع تدريبي لتصميم وتطوير موقع إلكتروني لمطعم، يتيح للمستخدمين استعراض قائمة الطعام وإضافة الأصناف إلى سلة التسوق، مع إمكانية زيادة وتقليل الكميات، وحساب الإجمالي، ومراجعة الطلب وإكماله.",
    features: [
      "استعراض قائمة الطعام.",
      "إضافة الأصناف إلى سلة التسوق.",
      "زيادة وتقليل الكميات.",
      "حساب إجمالي الطلب.",
      "مراجعة الطلب وإكماله.",
    ],
    role: "تطبيق المفاهيم والمهارات المكتسبة خلال الدورة التدريبية في البرمجة، والمشاركة في تنفيذ وتطوير واجهات الموقع ووظائفه.",
    technologies: ["React", "JavaScript", "CSS"],
    gallery: [RestaurantLogo, Restaurant2, Restaurant3, Restaurant4],
    github: "https://github.com/olaalshehri/Restaurant-site",
  },
  {
    id: 3,
    title: "Bio Profile",
    image: PortfolioLogo,
    description:
      "مشروع تدريبي لتصميم موقع شخصي يعرض نبذة تعريفية ومهاراتي وأعمالي باستخدام HTML وCSS.",
    features: ["عرض نبذة تعريفية.", "عرض المهارات.", "تنسيق واجهة الموقع."],
    role: "تصميم وتطوير الموقع باستخدام HTML وCSS، وتطبيق أساسيات بناء صفحات الويب وتنسيقها.",
    technologies: ["HTML", "CSS"],
    gallery: [PortfolioLogo, BioProfile2, BioProfile3, BioProfile4, BioProfile5],
    github: "https://github.com/olaalshehri/Bio-profile",
  },
  {
    id: 4,
    title: "Form Register",
    image: FormjsLogo,
    description:
      "إنشاء نموذج تسجيل تفاعلي باستخدام JavaScript، يتيح للمستخدم إدخال بياناته والتحقق من صحتها مع عرض رسائل تنبيه عند وجود أخطاء في الإدخال.",
    features: [
      "إدخال بيانات المستخدم.",
      "التحقق من صحة البيانات.",
      "عرض رسائل تنبيه عند وجود أخطاء.",
      "التحقق من الحقول المطلوبة.",
    ],
    role: "تصميم نموذج التسجيل وتطوير التفاعلات والتحقق من صحة المدخلات باستخدام JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript"],
    gallery: [FormjsLogo],
    github: "https://github.com/olaalshehri/register-form-js",
  },
];

export default projects;
