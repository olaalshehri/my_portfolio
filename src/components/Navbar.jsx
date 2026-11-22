function Navbar() {
  return (
    <>
      <section id="navbar" className="navbar">
        <div className="logo">
          <a href="#home" className="logo">
            ع
          </a>
        </div>

        <div className="navbar-links">
          <a href="#home">الرئيسية</a>
          <a href="#about">عنّي</a>
          <a href="#skills">التقنيات</a>
          <a href="#projects">أعمالي</a>
          <a href="#contact">تواصل معي</a>
        </div>

        <button className="language-btn" disabled>
          EN (Coming Soon)
        </button>
      </section>
    </>
  );
}

export default Navbar;
