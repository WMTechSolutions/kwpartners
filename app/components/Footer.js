export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <h2 className="footer-title">Contact Us</h2>

        <div className="footer-grid">
          <div className="footer-office">
            <h3>Woodstock Office</h3>
            <div className="footer-list">
              <span>722 Stonecroft Lane, Woodstock, GA 30188</span>
              <a href="mailto:Frontdesk406@kw.com">Frontdesk406@kw.com</a>
              <a href="tel:6784940644">678-494-0644</a>
            </div>
          </div>

          <div className="footer-office">
            <h3>Canton Office</h3>
            <div className="footer-list">
              <span>149 Reinhardt College Pkwy Ste 3, Canton, GA 30114</span>
              <a href="mailto:frontdesk@kwcanton.com">frontdesk@kwcanton.com</a>
              <a href="tel:6784932100">678-493-2100</a>
            </div>
          </div>

          <div className="footer-social-col">
            <div className="footer-social">
              <a
                href="https://www.facebook.com/KWRPWOODSTOCK"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="https://www.instagram.com/kellerwilliamsrealty.partners/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                ig
              </a>
              <a
                href="https://www.youtube.com/channel/UCn5Xs-PbFAmR7shmD6WW7tg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                ▶
              </a>
            </div>
            <p className="footer-eho">
              Each office is independently owned and operated. Equal Housing Opportunity.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Keller Williams Realty Partners. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="/about">About Us</a>
            <a href="/vendors">Our Vendors</a>
            <a href="/locations">Locations</a>
            <a href="/contact">Contact</a>
            <a href="/portal">Agent Portal</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
