"use client";
import React, { useState } from 'react';

const CoachingForm = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={`coaching-form-wrapper hero-integrated-form ${isExpanded ? 'expanded' : ''}`} id="coaching-form">
            <h3>Apply For Free Coaching</h3>
            <form action="#" method="POST">
                <div className="form-group">
                    <label htmlFor="student_name">Full Name *</label>
                    <input type="text" id="student_name" name="student_name" className="form-control" placeholder="Enter your full name" required />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" name="email" className="form-control" placeholder="Enter your email address" required />
                </div>
                <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" className="form-control" placeholder="Enter your phone number" required />
                </div>
                <div className="form-group">
                    <label htmlFor="course">Course Interested In *</label>
                    <select id="course" name="course" className="form-control" required>
                        <option value="">Select Course</option>
                        <option value="UPSC GS Foundation">UPSC GS Foundation</option>
                        <option value="MPSC Rajyaseva">MPSC Rajyaseva</option>
                        <option value="BPSC Combined Comp.">BPSC Combined Comp.</option>
                        <option value="State PCS Special">State PCS Special</option>
                    </select>
                </div>

                <button type="button" className="view-more-btn" id="toggleFieldsBtn" onClick={() => setIsExpanded(!isExpanded)}>
                    <span className="btn-text">{isExpanded ? 'Show Less Details' : 'View More Details'}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                </button>

                <div className={`hidden-fields ${isExpanded ? 'show' : ''}`} id="detailedFields">
                    <div className="form-section-divider">Personal Details</div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Date of Birth *</label>
                            <input type="date" name="dob" className="form-control" required={isExpanded} />
                        </div>
                        <div className="form-group">
                            <label>Gender *</label>
                            <select name="gender" className="form-control" required={isExpanded}>
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Caste / Category *</label>
                        <select name="caste" className="form-control" required={isExpanded}>
                            <option value="">Select Category</option>
                            <option value="General">General</option>
                            <option value="OBC">OBC</option>
                            <option value="SC">SC</option>
                            <option value="ST">ST</option>
                            <option value="EWS">EWS</option>
                        </select>
                    </div>

                    <div className="form-section-divider">Academic Background</div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Highest Degree *</label>
                            <input type="text" name="degree" className="form-control" placeholder="e.g. B.A" required={isExpanded} />
                        </div>
                        <div className="form-group">
                            <label>Stream / Subject *</label>
                            <input type="text" name="stream" className="form-control" placeholder="e.g. History" required={isExpanded} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Passing Year *</label>
                            <input type="number" name="passing_year" className="form-control" placeholder="YYYY" required={isExpanded} />
                        </div>
                        <div className="form-group">
                            <label>Percentage / CGPA *</label>
                            <input type="text" name="percentage" className="form-control" placeholder="e.g. 75%" required={isExpanded} />
                        </div>
                    </div>

                    <div className="form-section-divider">Address Details</div>
                    <div className="form-group">
                        <label>Permanent Address *</label>
                        <textarea name="address" className="form-control" rows="2" placeholder="Full address" required={isExpanded}></textarea>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>District *</label>
                            <input type="text" name="district" className="form-control" required={isExpanded} />
                        </div>
                        <div className="form-group">
                            <label>State *</label>
                            <input type="text" name="state" className="form-control" required={isExpanded} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Region *</label>
                        <div style={{ display: 'flex', gap: '20px', padding: '5px 0' }}>
                            <label style={{ fontWeight: 400 }}><input type="radio" name="region" value="Rural" /> Rural</label>
                            <label style={{ fontWeight: 400 }}><input type="radio" name="region" value="Urban" /> Urban</label>
                        </div>
                    </div>

                    <div className="form-section-divider">Family Information</div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Father's Name *</label>
                            <input type="text" name="father_name" className="form-control" required={isExpanded} />
                        </div>
                        <div className="form-group">
                            <label>Mother's Name *</label>
                            <input type="text" name="mother_name" className="form-control" required={isExpanded} />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Father's Occupation</label>
                            <input type="text" name="father_occupation" className="form-control" />
                        </div>
                        <div className="form-group">
                            <label>Annual Income *</label>
                            <input type="number" name="family_income" className="form-control" required={isExpanded} />
                        </div>
                    </div>

                    <div className="form-section-divider">Preparation Details</div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Medium *</label>
                            <select name="medium" className="form-control" required={isExpanded}>
                                <option value="">Select</option>
                                <option value="English">English</option>
                                <option value="Hindi">Hindi</option>
                                <option value="Marathi">Marathi</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Optional Subject *</label>
                            <input type="text" name="optional_subject" className="form-control" required={isExpanded} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Attempt Status *</label>
                        <div style={{ display: 'flex', gap: '20px', padding: '5px 0' }}>
                            <label style={{ fontWeight: 400 }}><input type="radio" name="attempt_status" value="Fresh" /> First Time</label>
                            <label style={{ fontWeight: 400 }}><input type="radio" name="attempt_status" value="Repeater" /> Repeater</label>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Previous Attempts (If any)</label>
                        <textarea name="previous_details" className="form-control" rows="2" placeholder="Year & stage reached"></textarea>
                    </div>
                </div>

                <button type="submit" className="btn-submit">Submit Detailed Application</button>
            </form>
        </div>
    );
};

export default CoachingForm;
