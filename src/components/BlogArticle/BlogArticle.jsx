import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaCalendarAlt } from "react-icons/fa";
import "./BlogArticle1.css";

// Import your blog image
import blogImage1 from "../../assets/home/ln1.webp";

export default function BlogArticle1() {
  const article = {
    id: 1,
    date: "September 21, 2025",
    title: "Study in USA from Nepal 2025: Tuition, Living Costs & Tips",
    category: "Study Abroad",
    author: "SDC Education Team",
    image: blogImage1,
    content: `
      <p>Studying in the USA has always been a dream for Nepali students. In 2025, the United States will remain one of the most preferred destinations for higher education due to its world-class universities, diverse programs, and global career opportunities.</p>
      
      <p>Nepali students gain more than academic knowledge – they experience cultural exposure, improve their English skills, and build a strong international network. Studying in the USA also provides opportunities for internships, research, and post-study work programs that help build a global career.</p>
      
      <p>However, studying abroad requires proper planning. Students need to understand tuition fees, living costs, visa requirements, scholarships, part-time jobs, and practical tips for success. This guide provides a complete roadmap for Nepali students who want to study in USA from Nepal in 2025.</p>
      
      <h2>Why Study in the USA?</h2>
      <p>The United States is home to prestigious universities like Harvard, MIT, Stanford, and UC Berkeley. Here's why Nepali students prefer studying there:</p>
      
      <ul>
        <li><strong>High-Quality Education:</strong> Modern classrooms, research labs, and advanced teaching methods provide a world-class learning environment.</li>
        <li><strong>Wide Range of Programs:</strong> From engineering, IT, medicine, and sciences to arts, business, and social sciences.</li>
        <li><strong>Research and Internship Opportunities:</strong> Hands-on experience enhances practical skills.</li>
        <li><strong>Global Recognition:</strong> Degrees from U.S. universities are respected worldwide.</li>
        <li><strong>Post-Study Work Opportunities:</strong> Programs like Optional Practical Training (OPT) and H-1B visas allow international students to work after graduation.</li>
      </ul>
      
      <p><em>Example:</em> A Nepali student studying computer science in Boston can intern with tech companies while studying, gaining real-world experience and increasing employability.</p>
      
      <h2>Requirements to Study in USA from Nepal</h2>
      <p>Nepali students need to fulfill academic, language, and visa criteria to pursue studies in the USA.</p>
      
      <h3>Academic Requirements</h3>
      <ul>
        <li><strong>Transcripts:</strong> High school transcripts for undergraduate programs; bachelor's transcripts for graduate programs.</li>
        <li><strong>Letters of Recommendation:</strong> 2–3 letters from teachers or professors.</li>
        <li><strong>Statement of Purpose (SOP):</strong> Explains why you want to study in the USA, your goals, and career aspirations.</li>
        <li><strong>Standardized Tests:</strong>
          <ul>
            <li>Undergraduate: SAT or ACT</li>
            <li>Graduate: GRE or GMAT (if required)</li>
          </ul>
        </li>
      </ul>
      
      <h3>English Language Requirements</h3>
      <ul>
        <li>Most universities require IELTS or TOEFL.</li>
        <li>Some universities allow students to study in USA from Nepal without IELTS, especially if prior education was in English.</li>
        <li>Minimum scores: IELTS 6.5, TOEFL 80+</li>
      </ul>
      
      <h3>Visa Requirements (F-1 Visa)</h3>
      <ul>
        <li><strong>Form I-20:</strong> Issued by the U.S. university after admission.</li>
        <li><strong>SEVIS Fee:</strong> Paid before the visa interview.</li>
        <li><strong>Visa Interview:</strong> Conducted at the U.S. Embassy in Kathmandu.</li>
        <li><strong>Financial Proof:</strong> Bank statements or scholarship letters proving sufficient funds for tuition and living expenses.</li>
        <li><strong>Documents Needed:</strong> Passport, I-20, bank statements, transcripts, SOP, and recommendation letters.</li>
        <li><strong>Bank Balance Requirement:</strong> Typically, $25,000–$35,000 to cover one year of tuition and living costs.</li>
      </ul>
      
      <p><em>Example:</em> Sita from Kathmandu wants to study business in the USA. She shows her bank statements with $30,000, gets her I-20, and attends the visa interview. Proper preparation helps her get approval smoothly.</p>
      
      <h2>Tuition Fees in the USA for Nepali Students</h2>
      <p>Tuition fees vary depending on the type of university:</p>
      
      <table>
        <thead>
          <tr>
            <th>Program</th>
            <th>Annual Tuition (USD)</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Public Universities (Undergrad)</td>
            <td>$20,000–$35,000</td>
            <td>In-state tuition may be lower</td>
          </tr>
          <tr>
            <td>Private Universities (Undergrad)</td>
            <td>$30,000–$55,000</td>
            <td>High-quality research facilities</td>
          </tr>
          <tr>
            <td>Community Colleges</td>
            <td>$8,000–$15,000</td>
            <td>Affordable 2-year programs with transfer options</td>
          </tr>
          <tr>
            <td>Graduate Programs</td>
            <td>$20,000–$45,000</td>
            <td>Depends on program and university</td>
          </tr>
        </tbody>
      </table>
      
      <p><strong>Tips to Reduce Tuition Costs:</strong></p>
      <ul>
        <li>Start at a community college for 2 years, then transfer to a university.</li>
        <li>Apply for merit-based scholarships or teaching/research assistantships in graduate programs.</li>
        <li>Consider universities in smaller cities where tuition and living costs are lower.</li>
      </ul>
      
      <h2>Cost of Living in the USA for Nepali Students</h2>
      <p>Living costs depend on the city, housing, and lifestyle. Here's a general estimate:</p>
      
      <table>
        <thead>
          <tr>
            <th>Expense</th>
            <th>Monthly Cost (USD)</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Housing</td>
            <td>$500–$1,500</td>
            <td>On-campus usually cheaper</td>
          </tr>
          <tr>
            <td>Food</td>
            <td>$300–$600</td>
            <td>Cooking at home saves money</td>
          </tr>
          <tr>
            <td>Transportation</td>
            <td>$50–$150</td>
            <td>Public transport or personal vehicle</td>
          </tr>
          <tr>
            <td>Health Insurance</td>
            <td>$100–$300</td>
            <td>Mandatory for F-1 students</td>
          </tr>
          <tr>
            <td>Miscellaneous</td>
            <td>$100–$300</td>
            <td>Books, clothes, entertainment</td>
          </tr>
        </tbody>
      </table>
      
      <p><strong>Average Annual Cost:</strong> $12,000–$20,000</p>
      
      <h3>City-Wise Cost Comparison</h3>
      <table>
        <thead>
          <tr>
            <th>City</th>
            <th>Monthly Cost (USD)</th>
            <th>Annual Cost (USD)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>New York</td>
            <td>$1,800–$2,500</td>
            <td>$21,600–$30,000</td>
          </tr>
          <tr>
            <td>Los Angeles</td>
            <td>$1,500–$2,200</td>
            <td>$18,000–$26,400</td>
          </tr>
          <tr>
            <td>Boston</td>
            <td>$1,400–$2,000</td>
            <td>$16,800–$24,000</td>
          </tr>
          <tr>
            <td>Houston</td>
            <td>$1,000–$1,500</td>
            <td>$12,000–$18,000</td>
          </tr>
          <tr>
            <td>Chicago</td>
            <td>$1,200–$1,800</td>
            <td>$14,400–$21,600</td>
          </tr>
        </tbody>
      </table>
      
      <p><em>Tip:</em> Cities in the Midwest (Houston, Chicago) are cheaper than coastal cities like New York and LA.</p>
      
      <h2>Scholarships and Financial Aid</h2>
      <p>Scholarships reduce tuition and living expenses. Popular options for Nepali students:</p>
      
      <table>
        <thead>
          <tr>
            <th>Scholarship</th>
            <th>Eligibility</th>
            <th>Coverage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fulbright Scholarship</td>
            <td>Graduate students</td>
            <td>Full tuition + living expenses</td>
          </tr>
          <tr>
            <td>EducationUSA Scholarship</td>
            <td>Various programs</td>
            <td>Partial tuition</td>
          </tr>
          <tr>
            <td>University Merit Scholarships</td>
            <td>High academic achievers</td>
            <td>Varies</td>
          </tr>
        </tbody>
      </table>
      
      <p><strong>Tips for Applying:</strong></p>
      <ul>
        <li>Apply early and meet all deadlines.</li>
        <li>Prepare a strong SOP and recommendation letters.</li>
        <li>Highlight academics, research, and extracurricular achievements.</li>
      </ul>
      
      <h2>Part-Time Jobs for Nepali Students</h2>
      <p>F-1 visa students can work part-time under specific rules:</p>
      <ul>
        <li><strong>On-Campus Jobs:</strong> 10–20 hours/week (library assistant, lab assistant, teaching assistant).</li>
        <li><strong>Curricular Practical Training (CPT):</strong> Internship related to your course.</li>
        <li><strong>Optional Practical Training (OPT):</strong> Up to 12 months work experience after graduation.</li>
      </ul>
      
      <p><em>Examples:</em> Cafe assistant, research assistant, retail jobs.</p>
      
      <p><em>Tip:</em> Balance work and study to avoid stress. On-campus jobs help save living costs without affecting academics.</p>
      
      <h2>Tips for Nepali Students in the USA</h2>
      <ul>
        <li><strong>Cultural Adaptation:</strong> Join clubs, attend events, and meet local students.</li>
        <li><strong>Budgeting:</strong> Track monthly expenses and avoid overspending.</li>
        <li><strong>Time Management:</strong> Plan your day to balance studies, work, and social life.</li>
        <li><strong>Networking:</strong> Attend workshops, internships, and seminars to build connections.</li>
        <li><strong>Health:</strong> Follow health insurance rules and maintain wellness.</li>
      </ul>
      
      <p><em>Housing Tip:</em> Live on-campus initially to adapt quickly, then move off-campus for savings.</p>
      
      <h2>Role of Study Abroad Consultants in Nepal</h2>
      <p>Consultants simplify the study abroad journey by:</p>
      <ul>
        <li>Selecting the right universities and programs.</li>
        <li>Assisting with SOPs, recommendation letters, and visa applications.</li>
        <li>Guiding students on scholarships, funding, and part-time work.</li>
      </ul>
      
      <p>A reliable USA study abroad consultant in Nepal can improve your chances of admission and reduce errors in applications.</p>
      
      <h2>Conclusion</h2>
      <p>Studying in the USA from Nepal in 2025 is a great opportunity to gain world-class education, explore new cultures, and build a strong foundation for your career. To make the most of it, plan ahead: understand tuition and living costs, prepare for visa requirements, explore scholarships, and consider part-time work options to support your studies.</p>
      
      <p>A trusted study abroad consultant like Study Destination Centre Education Consultancy in Nepal can guide you through every step from choosing the right university and program to preparing your SOP, recommendation letters, and visa documents. With expert support, you can focus on your studies and future goals without unnecessary stress.</p>
      
      <div class="faq1-section">
        <h3>FAQs</h3>
        <div class="faq1-item">
          <h4>1. Can I study in USA from Nepal without IELTS?</h4>
          <p>Yes, some universities accept students without IELTS if their previous education was in English. Always check university-specific requirements before applying.</p>
        </div>
        <div class="faq1-item">
          <h4>2. How much money do I need for a US student visa?</h4>
          <p>Nepali students typically need $25,000–$35,000 for one year of tuition and living costs, including accommodation, food, transportation, and health insurance.</p>
        </div>
        <div class="faq1-item">
          <h4>3. Which cities are cheapest for Nepali students?</h4>
          <p>Midwest cities like Houston, Chicago, and Columbus are generally more affordable than New York, Los Angeles, or Boston. Housing and daily expenses are lower.</p>
        </div>
        <div class="faq1-item">
          <h4>4. Can I work while studying in the USA?</h4>
          <p>Yes, F-1 students can work part-time on-campus, and also do internships through CPT or OPT after graduation. Balancing work and study is key.</p>
        </div>
      </div>
    `
  };

  return (
    <div className="blog-article1-page">
      {/* HERO BANNER */}
      <section className="blog-article1-hero">
        <div className="blog-article1-hero-overlay"></div>
        <div className="blog-article1-hero-content">
          <h1 className="blog-article1-title">{article.title}</h1>
          <div className="article1-meta">
            <span className="article1-date">
              <FaCalendarAlt /> {article.date}
            </span>
            <span className="article1-author">By {article.author}</span>
          </div>
          <div className="blog-article1-breadcrumb">
            <Link to="/" className="blog-article1-breadcrumb-link">
              <FaHome /> Home
            </Link>
            <span className="blog-article1-breadcrumb-divider">/</span>
            <span className="blog-article1-breadcrumb-current">Article</span>
          </div>
        </div>
      </section>

      {/* ARTICLE CONTENT */}
      <div className="blog-article1-container">
        <div className="article1-wrapper">
          
          {/* BLOG IMAGE AT TOP */}
          <div className="blog-article1-image">
            <img src={article.image} alt={article.title} />
            <div className="image1-caption">
              Study in USA - World-class education opportunities
            </div>
          </div>

          {/* ARTICLE CONTENT */}
          <div className="article1-content">
            <div 
              className="article1-body"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}