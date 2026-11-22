function Contact() {
  return (
    <section id="contact" className="section-contact">
      <h2 className="section-title">تواصل معي</h2>
      <p className="section-desc">
        يسعدني تواصلكم ومشاركة الأفكار والفرص الجديدة. يمكنكم التواصل معي عبر
        الوسائل التالية.
      </p>
      <div className="contact-container">
        <div className="contact-links">
          <a href="mailto:iolaa.alshehri@gmail.com" className="contact-box">
            <span>Email</span>
          </a>

          <a
            href="https://linkedin.com/in/ola-alshehri-b8159b261"
            target="_blank"
            rel="noreferrer"
            className="contact-box"
          >
            <span>LinkedIn</span>
          </a>

          <a
            href="https://github.com/olaalshehri"
            target="_blank"
            rel="noreferrer"
            className="contact-box"
          >
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
