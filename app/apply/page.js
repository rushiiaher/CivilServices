"use client";
import React, { useState } from 'react';
import Image from 'next/image';

const ApplyPage = () => {
    const [showMore, setShowMore] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Application submitted successfully! (Demo)');
    };

    return (
        <main className="apply-page-wrapper">
            <div className="apply-hero-section">
                <h1>Transform Your Future</h1>
                <p>Apply for our Free Coaching Program and take the first step towards a prestigious career in Civil Services.</p>
            </div>

            <div className="apply-content-container">
                <div className="apply-sidebar">
                    <div className="leader-card">
                        <Image
                            src="/images/inspiring_leader.png"
                            alt="Mahatma Gandhi"
                            width={400}
                            height={450}
                            layout="responsive"
                            className="leader-img"
                            priority
                        />
                        <div className="quote-box">
                            "Live as if you were to die tomorrow. Learn as if you were to live forever."
                        </div>
                        <div className="quote-author">Mahatma Gandhi</div>
                    </div>

                    <div className="guidelines-box">
                        <h3>Guidelines</h3>
                        <ul className="guidelines-list">
                            <li>
                                <span className="bullet-icon">●</span>
                                <span>Graduate background from any stream (Final year students can apply).</span>
                            </li>
                            <li>
                                <span className="bullet-icon">●</span>
                                <span>Annual family income should be within ₹8,00,000 for full scholarship.</span>
                            </li>
                            <li>
                                <span className="bullet-icon">●</span>
                                <span>Consistent academic record and dedication to public service.</span>
                            </li>
                            <li>
                                <span className="bullet-icon">●</span>
                                <span>Successful clearance of our internal Aptitude Test.</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="application-form-card">
                    <h2 className="form-main-title">Detailed Application Form</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="section-label-container" style={{ paddingTop: 0 }}>
                            <span className="section-label">Personal Details</span>
                        </div>

                        <div className="apply-form-row">
                            <div className="apply-form-group">
                                <label>Full Name <span>*</span></label>
                                <input type="text" className="apply-form-control" placeholder="Jane Doe" required />
                            </div>
                            <div className="apply-form-group">
                                <label>Email ID <span>*</span></label>
                                <input type="email" className="apply-form-control" placeholder="jane@example.com" required />
                            </div>
                        </div>

                        <div className="apply-form-row">
                            <div className="apply-form-group">
                                <label>Contact Number <span>*</span></label>
                                <input type="tel" className="apply-form-control" placeholder="+91 98765 43210" required />
                            </div>
                            <div className="apply-form-group">
                                <label>Date of Birth <span>*</span></label>
                                <input type="date" className="apply-form-control" required />
                            </div>
                        </div>

                        <div className="apply-form-row">
                            <div className="apply-form-group">
                                <label>Gender <span>*</span></label>
                                <select className="apply-form-control" required>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="apply-form-group">
                                <label>Category / Caste <span>*</span></label>
                                <select className="apply-form-control" required>
                                    <option value="">Select Category</option>
                                    <option value="General">General</option>
                                    <option value="OBC">OBC</option>
                                    <option value="SC">SC</option>
                                    <option value="ST">ST</option>
                                    <option value="EWS">EWS</option>
                                </select>
                            </div>
                        </div>

                        <div className="section-label-container">
                            <span className="section-label">Educational Qualifications</span>
                        </div>

                        <div className="apply-form-row">
                            <div className="apply-form-group">
                                <label>Highest Degree <span>*</span></label>
                                <input type="text" className="apply-form-control" placeholder="e.g. B.Tech Modern History" required />
                            </div>
                            <div className="apply-form-group">
                                <label>Stream / Specialization <span>*</span></label>
                                <input type="text" className="apply-form-control" placeholder="e.g. Science" required />
                            </div>
                        </div>

                        <div className="apply-form-row">
                            <div className="apply-form-group">
                                <label>Year of Passing <span>*</span></label>
                                <input type="number" className="apply-form-control" placeholder="2024" required />
                            </div>
                            <div className="apply-form-group">
                                <label>Percentage / CGPA <span>*</span></label>
                                <input type="text" className="apply-form-control" placeholder="8.5 or 85%" required />
                            </div>
                        </div>

                        <div className="section-label-container">
                            <span className="section-label">Address & Region</span>
                        </div>

                        <div className="apply-form-group">
                            <label>Full Permanent Address <span>*</span></label>
                            <textarea className="apply-form-control" rows="3" placeholder="Flat No, Building, Street..." required></textarea>
                        </div>

                        <div className="apply-form-row">
                            <div className="apply-form-group">
                                <label>District <span>*</span></label>
                                <input type="text" className="apply-form-control" required />
                            </div>
                            <div className="apply-form-group">
                                <label>State <span>*</span></label>
                                <input type="text" className="apply-form-control" required />
                            </div>
                        </div>

                        <div className="apply-form-group">
                            <label>Home Region <span>*</span></label>
                            <div className="radio-group-container">
                                <label className="radio-custom-item">
                                    <input type="radio" name="region" value="Rural" required />
                                    <span>Rural Area</span>
                                </label>
                                <label className="radio-custom-item">
                                    <input type="radio" name="region" value="Urban" required />
                                    <span>Urban Area</span>
                                </label>
                            </div>
                        </div>

                        {showMore && (
                            <div className="extra-details-section">
                                <div className="section-label-container">
                                    <span className="section-label">Family Background</span>
                                </div>
                                <div className="apply-form-row">
                                    <div className="apply-form-group">
                                        <label>Father's Name <span>*</span></label>
                                        <input type="text" className="apply-form-control" required />
                                    </div>
                                    <div className="apply-form-group">
                                        <label>Mother's Name <span>*</span></label>
                                        <input type="text" className="apply-form-control" required />
                                    </div>
                                </div>
                                <div className="apply-form-row">
                                    <div className="apply-form-group">
                                        <label>Father's Occupation</label>
                                        <input type="text" className="apply-form-control" />
                                    </div>
                                    <div className="apply-form-group">
                                        <label>Annual Family Income <span>*</span></label>
                                        <input type="number" className="apply-form-control" placeholder="In ₹" required />
                                    </div>
                                </div>

                                <div className="section-label-container">
                                    <span className="section-label">Course & Preparation</span>
                                </div>
                                <div className="apply-form-row">
                                    <div className="apply-form-group">
                                        <label>Course Interested In <span>*</span></label>
                                        <select className="apply-form-control" required>
                                            <option value="">Select Course</option>
                                            <option value="UPSC GS Foundation">UPSC GS Foundation</option>
                                            <option value="MPSC Rajyaseva">MPSC Rajyaseva</option>
                                            <option value="BPSC Combined Comp.">BPSC Combined Comp.</option>
                                            <option value="State PCS Special">State PCS Special</option>
                                        </select>
                                    </div>
                                    <div className="apply-form-group">
                                        <label>Medium of Instruction <span>*</span></label>
                                        <select className="apply-form-control" required>
                                            <option value="">Select Medium</option>
                                            <option value="English">English</option>
                                            <option value="Hindi">Hindi</option>
                                            <option value="Marathi">Marathi</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="apply-form-row">
                                    <div className="apply-form-group">
                                        <label>Optional Subject <span>*</span></label>
                                        <input type="text" className="apply-form-control" placeholder="e.g. Geography" required />
                                    </div>
                                    <div className="apply-form-group">
                                        <label>Attempt Status <span>*</span></label>
                                        <div className="radio-group-container">
                                            <label className="radio-custom-item">
                                                <input type="radio" name="attempt" value="Fresh" required />
                                                <span>First Time</span>
                                            </label>
                                            <label className="radio-custom-item">
                                                <input type="radio" name="attempt" value="Repeater" required />
                                                <span>Repeater</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="apply-form-group">
                                    <label>Previous Attempt Details (If any)</label>
                                    <textarea className="apply-form-control" rows="3" placeholder="Year, Stage reached, etc."></textarea>
                                </div>
                            </div>
                        )}

                        <div className="toggle-details-dashed-btn" onClick={() => setShowMore(!showMore)}>
                            <span>{showMore ? "Show Less Details" : "View Family & Exam Details"}</span>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1e3a5f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: showMore ? 'rotate(180deg)' : 'none', transition: '0.3s' }}>
                                <path d="M6 9l6 6 6-6" />
                            </svg>
                        </div>

                        <button type="submit" className="btn-complete-submission">
                            Complete Registration
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
};

export default ApplyPage;
