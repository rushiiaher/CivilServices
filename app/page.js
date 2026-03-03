"use client";
import Image from 'next/image';
import Counter from '../components/Counter';
import CoachingForm from '../components/CoachingForm';

export default function Home() {
  return (
    <main>
      <section className="hero" style={{ background: "url('/images/H2.jpg') center center/cover no-repeat" }}>
        <div className="hero-features-container">
          <div className="hero-feature-box">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#ffb606" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
            <div className="feature-text">
              <h3>EXPERT STUDY MATERIALS</h3>
              <a href="/study-materials" className="view-more">View More <span className="arrow">&gt;</span></a>
            </div>
          </div>

          <div className="hero-feature-box">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#ffb606" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </div>
            <div className="feature-text">
              <h3>FREE ONLINE RESOURCES</h3>
              <a href="/pyq" className="view-more">View More <span className="arrow">&gt;</span></a>
            </div>
          </div>

          <div className="hero-feature-box">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#ffb606" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <div className="feature-text">
              <h3>MOCK TESTS & PYQ</h3>
              <a href="/mock-test" className="view-more">View More <span className="arrow">&gt;</span></a>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-bottom-wrapper">
        <div className="hero-bottom-container">
          <div className="hero-stats-left">
            <div className="hero-stats-grid">
              <div className="hero-stat-card">
                <h3 className="counter" data-target="50000">50,000+</h3>
                <p>EXAM-FOCUSED CONTENT</p>
              </div>
              <div className="hero-stat-card">
                <h3 className="counter" data-target="1000">1,000+</h3>
                <p>SUCCESS STORIES</p>
              </div>
              <div className="hero-stat-card">
                <h3 className="counter" data-target="500">500+</h3>
                <p>MOCK TESTS</p>
              </div>
              <div className="hero-stat-card">
                <h3 className="counter" data-target="95">95%</h3>
                <p>SUCCESS RATE</p>
              </div>
            </div>
          </div>

          <div className="hero-form-right">
            <CoachingForm />
          </div>
        </div>
      </div>

      <section className="highlights-section">
        <h2>Why Civil Services Hub?</h2>
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </div>
            <h3>Comprehensive Study Material</h3>
            <p>Access to well-researched and updated study materials covering entire syllabus for UPSC, MPSC, and All Civil Services examinations</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
            <h3>Expert Faculty</h3>
            <p>Learn from experienced educators and successful civil servants who understand the examination pattern thoroughly</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
            </div>
            <h3>Regular Mock Tests</h3>
            <p>Practice with our extensive test series designed to simulate actual exam conditions and improve performance</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
            </div>
            <h3>Current Affairs Updates</h3>
            <p>Stay updated with daily current affairs, monthly magazines, and analysis of important national and international events</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
            </div>
            <h3>Personalized Mentorship</h3>
            <p>Get one-on-one guidance from mentors to help you strategize your preparation and overcome challenges</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-icon">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#1e3a5f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12" y2="18"></line></svg>
            </div>
            <h3>Online & Offline Access</h3>
            <p>Flexible learning options with both online and offline classes to suit your convenience and learning style</p>
          </div>
        </div>
      </section>

      <section className="course-banner">
        <div className="course-banner-content">
          <p>Access Free Study Materials, Mock Tests, and Expert Guidance for All Civil Services Examinations!</p>
        </div>
      </section>

      <section className="examinations-section">
        <h2>Examinations</h2>
        <div className="exam-info-container">
          <div className="exam-info-image">
            <Image src="/images/CS1.jpg" alt="Civil Services Examination" width={600} height={400} layout="responsive" />
          </div>
          <div className="exam-info-content">
            <h3>Civil Services Examination</h3>
            <p>Civil Services Examinations are national level competitive exams conducted by UPSC for recruitment to IAS, IFS, IPS, and other central services. The selection process is conducted in three phases – Prelims Examination (Objective type), Main Examination (subjective type), and Personality Test (Interview)</p>
            <p>The examination is one of the most prestigious and competitive in India, attracting lakhs of aspirants every year. Success requires dedicated preparation, comprehensive study materials, regular practice, and proper guidance throughout the journey.</p>
          </div>
        </div>
      </section>

      <section className="offers-section">
        <h2>What Civil Services Hub Offers?</h2>
        <p className="offers-intro">Civil Services Hub is a leading platform dedicated to providing comprehensive free resources for UPSC, MPSC, and BPSC Civil Services Examinations. Our mission is to guide and empower aspiring civil servants in their journey towards achieving their dream of serving the nation.</p>

        <div className="offers-container">
          <div className="offers-list">
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Free Study Materials & Notes</div>
            </div>
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Online Test Series and Feedback</div>
            </div>
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Previous Year Question Papers</div>
            </div>
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Free Study Material, eBooks, PDFs</div>
            </div>
          </div>
          <div className="offers-list">
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Expert Guidance & Mentorship</div>
            </div>
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Video Lectures & Tutorials</div>
            </div>
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Daily Current Affairs & Study Tips</div>
            </div>
            <div className="offer-item">
              <div className="offer-check">✓</div>
              <div className="offer-text">Access to Important Resources</div>
            </div>
          </div>
          <div className="offers-image">
            <Image src="/images/girl.png" alt="Student" width={400} height={500} />
          </div>
        </div>
      </section>
    </main>
  );
}
