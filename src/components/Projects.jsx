import MahfelLogo from "../assets/images/M1.png";
import RestaurantLogo from "../assets/images/R1.png";
import PortfolioLogo from "../assets/images/B1.png";
import FormjsLogo from "../assets/images/formJS.png";

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">أعمالي</h2>
        <p className="section-desc">بعض المشاريع التي اشتغلت عليها</p>

        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image">
              <img src={MahfelLogo} alt="Mahfel Logo" />
            </div>

            <div className="project-info">
              <h3 className="project-title">Mahfel</h3>
              <p className="project-summary">
                فكرة محفل: منصة إلكترونية تجمع الفعاليات والمؤتمرات في مكان
                واحد، وتمنح المستخدمين تجربة سهلة ومتكاملة، بدءًا من استكشاف
                الفعاليات والتعرّف على تفاصيلها، وصولًا إلى حجز التذاكر
                إلكترونيًا والحصول على رمز QR لتأكيد الحجز.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>CSS</span>
                <span>PHP</span>
                <span>MySQL</span>
              </div>
              <a
                href="https://github.com/olaalshehri/mahfel"
                className="btn-github"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <img src={RestaurantLogo} alt="Restaurant Logo" />
            </div>

            <div className="project-info">
              <h3 className="project-title">The Golden Spoon</h3>
              <p className="project-summary">
                مشروع تدريبي لتصميم وتطوير موقع إلكتروني لمطعم، يتيح للمستخدمين
                استعراض قائمة الطعام وإضافة الأصناف إلى سلة التسوق، مع إمكانية
                زيادة وتقليل الكميات، وحساب الإجمالي، ومراجعة الطلب وإكماله.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>
              <a
                href="https://github.com/olaalshehri/Restaurant-site"
                className="btn-github"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-image">
              <img src={PortfolioLogo} alt="Portfolio Logo" />
            </div>

            <div className="project-info">
              <h3 className="project-title">Bio Profile</h3>
              <p className="project-summary">
                مشروع تدريبي لتصميم موقع شخصي يعرض نبذة تعريفية ومهاراتي وأعمالي
                باستخدام HTML وCSS.
              </p>

              <div className="project-tech">
                <span>HTML</span>
                <span>CSS</span>
              </div>
              <a
                href="https://github.com/olaalshehri/Bio-profile"
                className="btn-github"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="project-card">
            <div className="project-image">
              <img src={FormjsLogo} alt="FormJS Logo" />
            </div>

            <div className="project-info">
              <h3 className="project-title">Form Register</h3>
              <p className="project-summary">
                إنشاء نموذج تسجيل تفاعلي باستخدام JavaScript، يتيح للمستخدم
                إدخال بياناته والتحقق من صحتها مع عرض رسائل تنبيه عند وجود أخطاء
                في الإدخال.
              </p>

              <div className="project-tech">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
              </div>
              <a
                href="https://github.com/olaalshehri/register-form-js"
                className="btn-github"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
