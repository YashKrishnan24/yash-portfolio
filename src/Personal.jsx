import React from 'react';

const background = [
 {
  area: 'Education',
  title: 'Computer science at DIT',
  body: 'After school in Lucknow, I moved to Dehradun to study computer science at DIT University. My B.Tech specialization is Full Stack Development and DevOps.',
  detail: '2023–present · CGPA 8.60/10'
 },
 {
  area: 'Engineering',
  title: 'From interface to database',
  body: 'I build web applications with Next.js, FastAPI and PostgreSQL. I also experiment with computer vision. For Gesture OS, I used hand tracking to turn a movement into a Windows shortcut.',
  detail: 'Smart India Hackathon finalist · 400+ teams participated'
 },
 {
  area: 'Work experience',
  title: 'Software delivery at Plan India',
  body: 'During my summer traineeship, I worked on the School Hygiene Education Program. I connected backend features to the web interface, worked with REST APIs, and helped test and deploy changes.',
  detail: 'Full Stack Development Trainee · May–July 2026'
 },
 {
  area: 'Life beyond code',
  title: 'Cricket and campus',
  body: 'I represented Uttar Pradesh in U-16 and U-19 zonal cricket and now captain my university side. Balancing cricket, academics and coding has taught me to stay composed under pressure.',
  detail: 'Student placement representative · Helped organize HR Conclave 2026'
 }
];

export function Background(){
 return <section id="background" className="personal" aria-labelledby="profile-title">
  <div className="wrap section">
   <h2 id="profile-title">My background<span>.</span></h2>
   <div className="profile-grid">
    {background.map(({area,title,body,detail}) => <article key={area}>
     <p className="over">{area}</p>
     <h3>{title}</h3>
     <p className="profile-body">{body}</p>
     <p className="profile-detail">{detail}</p>
    </article>)}
   </div>
  </div>
 </section>;
}
export function Contact(){
 return <section id="contact" className="contact-poster">
  <div className="seam" aria-hidden="true"/><div className="wrap section relative">
   <p className="over">Contact Yash</p><h2>Have a project<br/><em>in mind?</em></h2>
   <p className="invitation">I’m open to software engineering roles and project collaborations. I’m based in Dehradun and happy to relocate.</p>
   <a className="email-ticket" href="mailto:yashkrishnan07@gmail.com">yashkrishnan07@gmail.com</a>
  </div>
 </section>;
}

export function Footer(){
 return <footer className="site-footer">
  <div className="wrap footer-inner">
   <p className="footer-credit">© {new Date().getFullYear()} Yash Krishnan</p>
   <nav aria-label="Footer links">
    <a href="https://github.com/YashKrishnan24">GitHub</a>
    <a href="https://www.linkedin.com/in/yash-krishnan-365732265/">LinkedIn</a>
    <a href="https://leetcode.com/u/Yash_Krishnan/">LeetCode</a>
    <a href="./resume.html">Preview résumé</a>
    <a href="./Yash_Krishnan_Resume.pdf" download>Download résumé</a>
   </nav>
   <a className="footer-top" href="#main">Back to top</a>
  </div>
 </footer>;
}
