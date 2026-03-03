import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Civil Services Hub</h3>
          <p>Your trusted partner in civil services preparation. We provide comprehensive free resources for UPSC, MPSC, BPSC and other competitive examinations.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/pyq">Previous Year Papers</Link></li>
            <li><Link href="/study-materials">Study Materials</Link></li>
            <li><Link href="/mock-test">Mock Tests</Link></li>
            <li><Link href="/toppers-strategy">Toppers Strategy</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Examinations</h3>
          <ul>
            <li><Link href="/exams/upsc">UPSC</Link></li>
            <li><Link href="/exams/mpsc">MPSC</Link></li>
            <li><Link href="/exams/bpsc">BPSC</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📧 Email: info@civilserviceshub.com</p>
          <p>📞 Phone: +91 1234567890</p>
          <p>📍 Address: Mumbai, Maharashtra, India</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Civil Services Hub. All rights reserved.</p>
      </div>
    </footer>
  );
}
