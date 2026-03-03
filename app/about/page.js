import Image from 'next/image';

export default function About() {
  return (
    <main>
      <section className="about-civil-services">
        <div className="breadcrumb">
          <a href="/">Home</a> » About Civil Services
        </div>
        <div className="about-cs-container">
          <div className="about-cs-content">
            <h1>About Civil Services</h1>
            
            <h2>What is Civil Service?</h2>
            <p>Civil Services are the backbone of public administration in India. The civil service system is designed to ensure efficient governance and implementation of government policies at various levels. Civil servants are responsible for maintaining law and order, implementing development programs, and serving the public interest.</p>
            
            <p>The Union Public Service Commission (UPSC) conducts the Civil Services Examination annually to recruit candidates for various prestigious services including the Indian Administrative Service (IAS), Indian Police Service (IPS), and Indian Foreign Service (IFS), among others.</p>
            
            <p>Every year, approximately <strong>10 lakh students</strong> appear for the UPSC Civil Services Examination, but <strong>only about 1,000 selections</strong> are made across all services. This makes it one of the most competitive examinations in the country, requiring dedicated preparation and comprehensive understanding of various subjects.</p>
            
            <p>The examination consists of three stages: Preliminary Examination (Prelims), Main Examination (Mains), and Personality Test (Interview). Each stage tests different aspects of a candidate's knowledge, analytical ability, and personality traits essential for civil service roles.</p>
            
            <p>Civil servants play a crucial role in policy formulation, implementation, and public service delivery. They work in various capacities across different ministries, departments, and field postings, contributing to national development and governance.</p>
            
            <p>The civil services offer not just a career but a platform to serve the nation and make a meaningful impact on society.</p>
          </div>
          
          <div className="about-cs-sidebar">
            <div className="essay-writing-card">
              <div className="essay-card-header">
                <h3>MASTER ESSAY WRITING FOR UPSC MAINS</h3>
                <p>WITH AI-POWERED GUIDANCE</p>
              </div>
              <div className="essay-card-image">
                <Image src="/images/I1.png" alt="Essay Writing Illustration" width={300} height={200} style={{width: '100%', height: 'auto', borderRadius: '8px'}} />
              </div>
              <div className="essay-card-footer">
                <p>www.civilserviceindia.com</p>
                <h4>MASTER ESSAY WRITING FOR UPSC MAINS</h4>
                <p>WITH AI-POWERED GUIDANCE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="vision-mission-section">
        <h2 className="vm-title">VISION AND MISSION</h2>
        
        <div className="vm-grid">
          <div className="vm-card">
            <h3>Vision</h3>
            <p>To contribute to nation building by making civil services preparation accessible to all and nurturing informed, responsible, and capable future administrators.</p>
          </div>
          <div className="vm-card">
            <h3>Mission</h3>
            <p>To offer 100% free access to quality civil services study material.</p>
            <p>To cover UPSC, MPSC, and State PSC exams in a structured and syllabus-oriented manner.</p>
            <p>To simplify complex topics for effective self-study preparation.</p>
            <p>To support aspirants in Prelims, Mains, and Interview stages.</p>
            <p>To keep learners updated with current affairs and issue-based analysis.</p>
          </div>
        </div>

        <div className="vm-full">
          <h3>Objective</h3>
          <p>The objective of this platform is to provide free, reliable, and exam-oriented study resources for civil services aspirants preparing for UPSC, MPSC, and other State Public Service Commission examinations. The website aims to support aspirants through structured, syllabus-based content that helps build strong conceptual understanding, analytical ability, and effective answer-writing skills. By removing financial barriers and promoting self-study, the platform seeks to ensure equal access to quality preparation resources and create a single, trusted destination for comprehensive civil services exam guidance.</p>
        </div>

        <div className="vm-full">
          <h3>Functions</h3>
          <p>Provide topic-wise notes aligned with the latest syllabus and exam pattern.</p>
          <p>Offer dedicated resources for Preliminary, Mains, and Interview preparation.</p>
          <p>Publish current affairs content, issue-based analysis, and exam-relevant updates.</p>
          <p>Share practice questions, mock tests, and answer-writing guidance.</p>
          <p>Organize content separately for UPSC, MPSC, and other civil services exams.</p>
        </div>
      </section>
    </main>
  );
}
