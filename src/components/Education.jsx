import React from 'react';

const Education = () => {
  return (
    <section className="education" id="education">
      <div className="max-width">
        <h2 className="title">Education</h2>

        <div className="education-grid">
          <div className="education-card">
            <h3>Master of Science (M.Sc.)</h3>
            <p>Mathematics</p>
            <p>2023-2025</p>
          </div>

          <div className="education-card">
            <h3>Bachelor of Education (B.Ed.)</h3>
            <p>Mathematics</p>
            <p>2021-2023</p>    
          </div>

          <div className="education-card">
            <h3>Bachelor of Science (B.Sc.)</h3>
            <p>Mathematics</p>
            <p>2018-2021</p>    
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;