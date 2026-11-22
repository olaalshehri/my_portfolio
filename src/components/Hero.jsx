function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="hero-title">مرحباً، أنا علا الشهري</p>
          <h1>مطوّرة واجهات أمامية </h1>

          <p className="hero-desc">
            مهتمة بتطوير الويب، وأجمع بين الاهتمام بالتصميم والبرمجة، مع شغف
            بالتعلم والتجربة واستكشاف التقنيات الحديثة وتطوير الأفكار.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              أعمالي
            </a>

            <a href="#contact" className="btn btn-secondary">
              تواصل معي
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;
