import Navbar from "../../components/Navbar.jsx";
import ServiceCard from "../../components/ServiceCard.jsx";
import PackageCard from "../../components/PackageCard.jsx";
import PaymentCard from "../../components/PaymentCard.jsx";
import { Footer } from "../../components/Footer.jsx";
import "./landingpage.css";

export default function LandingPage() {
  return (
    <div className="main-container">
      <div className="navbar-container bg-light">
        <Navbar />
      </div>
      <div className="hero-container">
        <div className="hero-text-content">
          <label className="hero-label">
            {" "}
            <div className="label-circle"></div>
            Vanguard Career Guidance
          </label>

          <div className="heading-main">
            <h1>NextStep Career Solutions</h1>
            <h2 className="heading-sub">
              Your goals. Your potential. Your next opportunity.
            </h2>
          </div>
          <div className="hero-paragraph-container">
            <p className="hero-paragraph">
              We provide professional career development and employment support
              services desighned to help individuals improve their professional
              imagem, strengthen their job applications, and navigate the job
              search process with confidence. Our services focus on creating
              professional resumes, developing effective cover letters, updating
              existing resumes and providing job search assitance tailored to
              each client's career goals.
            </p>
          </div>
          <div className="hero-btns-container">
            <button className="hero-btn-primary">Explore Services</button>
            <button className="hero-btn-secondary">Contact Us</button>
          </div>
          <div className="hero-label-large">
            <div className="hero-label-block">
              <p className="label-block-text-main">100%</p>
              <p className="label-block-text-secondary">
                Personalized Guidance
              </p>
            </div>
            <div className="hero-label-block">
              <p className="label-block-text-main">100%</p>
              <p className="label-block-text-secondary">
                Personalized Guidance
              </p>
            </div>
            <div className="hero-label-block">
              <p className="label-block-text-main">100%</p>
              <p className="label-block-text-secondary">
                Personalized Guidance
              </p>
            </div>
          </div>
        </div>
        <div className="hero-img">
          <img src="https://t3.ftcdn.net/jpg/02/08/75/34/360_F_208753444_wxbyQdNk3HptqXepy0bW32KUvqh1jZ7V.jpg" />
        </div>
      </div>
      <section className="mission-section">
        <div className="section-heading-container">
          <span className="mission-span">Our Foundation & Purpose</span>
          <h2 className="section-heading">
            Empowering Your Pathway to
            <br /> Sustainable Success
          </h2>
        </div>
        <div className="mission-content">
          <div className="mission-block-one">
            <p className="mission-paragraph-bold">
              At NextStep Career Solutions, we believe everyone deserves the
              opportunity to build a successful and fulfilling career. Our
              mission is to empower individuals by providing personalized
              employment support, career guidance, and resources that help them
              move forward with confidence.
            </p>
            <p className="mission-paragraph-light">
              We offer practical, career-focused services designed to help
              individuals navigate the job market, strengthen their professional
              skills, and pursue new employment opportunites. Whether you are
              entering the workforce, looking for a career change, returning to
              employment, or seeking opportunites for professional growth, we
              are here to help you take your next step.
            </p>
            <div className="mission-statement-container">
              <h4 className="mission-statement-heading">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 mission-svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"
                  />
                </svg>
                Mission Statement
              </h4>
              <p className="mission-statement-paragraph">
                "Our mission is to empower individuals to achieve their career
                goals by providing personalized support, practical resources,
                and expert guidance throughout their professional journey."
              </p>
            </div>
          </div>
          <div className="mission-block-two">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6 mission-star-svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
              />
            </svg>

            <h3 className="mission-heading-secondary">
              What Makes The
              <br /> Business Unique
            </h3>
            <p className="mission-paragraph-two">
              Our approach combines personalized career support with
              <br /> practical employment knowledge. We understand the
              <br />
              importance of presenting each individual's experience,
              <br /> skills, and qualifications in a professional way that
              attracts
              <br /> employers and helps them stand out in today's competitive
              job market.
            </p>
          </div>
        </div>
      </section>
      <section className="about-section">
        <div className="about-heading-container">
          <div className="about-heading-left">
            <span className="mission-span">Professional Leadership</span>
            <h2 className="section-heading">
              About Us/Professional
              <br /> Background
            </h2>
          </div>
          <div className="about-heading-right">
            <blockquote className="about-heading-right-blockquote">
              "Your goals. Your potential. Your next opportunity."
            </blockquote>
          </div>
        </div>
        <div className="about-content">
          <div className="about-content-left">
            <div className="about-content-left-heading">
              <h3>Our Team</h3>
              <p className="about-content-left-sub">
                Career Guidance Practitioner & Specialist
              </p>
            </div>
            <div className="about-content-left-paragraph">
              <p>
                With professional experiecnce in employment services and
                workforce development, I am passionate about helping individuals
                overcome employment barries and reach their career goals. My
                background includes resume development, job search assistance,
                interview preparation, career guidance, job readiness training,
                and connecting individuals with employment, education, and
                vocational training opportunities. I believe everyone deserves
                the opportunity to succeed. My approach combines practical
                employment knowledge, personalized support, and a genuine
                commitment to helping people succeed in their careers.
              </p>
            </div>
            <div className="experience-highlights">
              <h3>Professional Experience Includes:</h3>
              <div className="experience-items">
                <ul>
                  <li className="exp-list-item">Resume development</li>
                  <li className="exp-list-item">Job search assistance</li>
                  <li className="exp-list-item">Interview preparation</li>
                  <li className="exp-list-item">Career guidance</li>
                  <li className="exp-list-item">Job readiness training</li>
                  <li className="exp-list-item">
                    Connecting individuals with employment, education, and
                    vocational training opportunities
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="about-right-wrapper">
            <div className="about-content-right">
              <div className="about-content-right-heading">
                <h3>Areas of Expertise</h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6 mission-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
              </div>
              <div className="expertise-items">
                <ul>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      class="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
                      />
                    </svg>
                    Resume writing and professional formatting
                  </li>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      className="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
                      />
                    </svg>
                    Employment readiness and career development
                  </li>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      className="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                      />
                    </svg>
                    Job search strategies
                  </li>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      className="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                    Interview preparation
                  </li>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      className="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                      />
                    </svg>
                    Professional communication
                  </li>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      className="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z"
                      />
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M4.867 19.125h.008v.008h-.008v-.008Z"
                      />
                    </svg>
                    Employment resources and workforce development
                  </li>
                  <li className="expertise-item">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      className="size-6 expertise-svg"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
                      />
                    </svg>
                    Career guidance and employment support
                  </li>
                </ul>
              </div>
            </div>
            <div className="about-quoteblock">
              <blockquote className="about-quoteblock-text">
                "Everyone deserves the opportunity to succeed. We take pride in
                building pathways to stable career mobility."
              </blockquote>
            </div>
          </div>
        </div>
      </section>
      <section className="services-section">
        <div className="section-heading-container">
          <span className="mission-span">Targeted Solutions</span>
          <h2 className="section-heading">Services Offered</h2>
          <p className="section-subheading">
            Comprehensive, career-focused sessions tailored to you individual
            history, industry targets, and
            <br /> career aspirations.
          </p>
        </div>
        <div className="services-content">
          <div className="service-card-grid">
            <ServiceCard
              time="45 min"
              price="$35"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Start your job search with a resume that gets you noticed."'
              title="Basic Resume Writing"
              description="Need a resume but don't know where to start?
              Our Basic Resume Writing service helps you create a clear, organized,
              and professional resume that highlights your work history, education, 
              skills, and qualifications. Ideal for entry-level job seekers or 
              individuals looking for a straightforward resume to begin their
              job search."
            />
            <ServiceCard
              time="60 min"
              price="$45"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Present your experience with confidence and professionalism."'
              title="Professional Resume Development"
              description="Take your resume to the next level with a professionally developed resume
              tailored to your career goals. We focus on presenting your experience, accomplishments, 
              transferable skills, and qualifications in a polished format. your resume will be
              structured for readability and designed with applicant tracking systems (ATS) in mind."
            />
            <ServiceCard
              time="75 min"
              price="$60"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Make a strong first impression with a complete application package."'
              title="Professional Resume & Cover Letter"
              description="Get a professionally written resume and a customized cover letter designed to complement
              your career goals. This service helps you communicate your qualifications, highlight
              relevant experience, and introduce yourself to potential employers with confidence."
            />
            <ServiceCard
              time="45 min"
              price="$20"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Keep your resume current, polished, and ready for new opportunities."'
              title="Resume Updated & Revision"
              description="Already have a resume? We can help refresh and improve it by
              incorporating recent employment, new skills, certifications, accomplishments,
              and updated contact information. We will also review formatting,
              organization, and wording to ensure your resume presents your 
              qualifications professionally."
            />
            <ServiceCard
              time="45 min"
              price="$35"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Find opportunities that align with your skills and career goals."'
              title="Personalized Job Search Assistance"
              description="Receive personalized guidance to help you navigate the job
              search process. We will discuss your employment goals, identify suitable
              job opportunities, explore job search platforms, and review strategies
              for submitting applications and following up with employers. Leave with
              practical next steps to move your job search forward."
            />
            <ServiceCard
              time="60 min"
              price="$45"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Prepare with confidence. Interview with purpose."'
              title="Interview Preparation & Practice"
              description="Get ready to make a positive impression during
              your next job interview. This session includes guidance on
              common interview questions, professional communication,
              answering behavioral questions, presenting, your strengths,
              and interview etiquette. Practice your responses and receive
              feedback to help you feel more prepared and confident."
            />
            <ServiceCard
              className="item-seven"
              time="60 min"
              price="$50"
              svg={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              quote='"Turn your career goals into a plan of action."'
              title="Career Coaching & Guidance"
              description="Explore your career interests, identify your
              strengths, and develop a plan to move toward your professional
              goals. This personalized session helps you evaluate career options,
              recognize transferable skills, identify areas for growth, and 
              establish realistic employment or career advancement goals."
            />
          </div>
        </div>
      </section>
      <section className="packages-section">
        <div className="section-heading-container packages-heading">
          <span className="mission-span">All-In-One Bundles</span>
          <h2 className="section-heading">Comprehensive Career Packages</h2>
          <p className="section-subheading txt-center">
            Curated multi-session bundles designed to provide total readiness,
            comprehensive collateral, and
            <br /> high-impact momentum.
          </p>
        </div>
        <div className="packages-content">
          <PackageCard
            className="item-one"
            tab="Foundation Bundle"
            svg={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 expertise-svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 6v6l4 2"
                />
              </svg>
            }
            quote='"Everything you need to take your next step toward employment. Start strong and stay prepared."'
            title="Complete Career Package"
            description="Get prepared for your next employment opportunity with ourcomprehensive Job Ready Package.
            This service combines essential career tools and personalized guidance to help you present yourself
            professionally and approach your job search with confidence."
            listItems={[
              "Professional Resume Development",
              "Customized Cover Letter",
              "Resume Consultation",
              "Personalized Career Coaching",
            ]}
            footerHeading="Ideal For:"
            footerText="Individuals entering the workforce, returning
            to employment, or preparing for a new career opportunity."
          />
          <PackageCard
            className="item-two"
            tab="Most Popular"
            svg={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 expertise-svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 6v6l4 2"
                />
              </svg>
            }
            quote='"Strengthen your application, prepare for interviews, and move forward with confidence."'
            title="Career Boost Package"
            description="Take your job search to the next level with our Career Boost Package. Designed for 
            individuals who are actively seeking employment or looking to advance their careers, this
            package provides professional application materials and practical job search preparation."
            listItems={[
              "Professional Resume Development",
              "Customized Cover Letter",
              "Interview preparation",
              "Personalized Job Search Action Plan",
            ]}
            footerHeading="Key Takeaway:"
            footerText="Walk away with the tools, preparation, and 
            direction needed to pursue your next employment opportunity."
          />
        </div>
        <div className="payments-container">
          <div className="payments-heading">
            <div className="span-container">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 expertise-svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 6v6l4 2"
                />
              </svg>
              <span className="mission-span">Payment Options</span>
            </div>
            <h2 className="section-heading">
              Convenient & Secure Payment Methods
            </h2>
            <p className="section-subheading">
              We accept direct digital payment methods to make your experience
              seamless and secure.
            </p>
          </div>
          <div className="payment-cards-grid">
            <PaymentCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              title="Zelle"
              description="Send payment via Zelle"
              text="321-424-0017"
            />
            <PaymentCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              title="Apple Pay"
              description="Quick pay via Apple Pay"
              text="321-424-0017"
            />
            <PaymentCard
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
              }
              title="Cash App"
              description="Pay directly via Cash App"
              text="$NelixsaColon"
            />
          </div>
          <div className="payment-label-container">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-6 expertise-svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6l4 2"
              />
            </svg>
            <label htmlFor="label" className="payment-label">
              Payment is due upon booking confirmation or service agreement.
            </label>
          </div>
        </div>
      </section>
      <section className="connections-section">
        <div className="connections-heading-wrapper">
          <span className="mission-span">Get In Touch</span>
          <h2 className="section-heading">Our Connections</h2>
          <p className="section-subheading">
            Take your next step today. Reach out directly or submit your inquiry
            to schedule a consultation.
          </p>
        </div>
        <div className="connections-content">
          <div className="connections-container-one">
            <div className="communication-card">
              <div className="communication-card-heading-container">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="size-6 expertise-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6l4 2"
                  />
                </svg>
                <div className="communication-card-heading-text">
                  <h4 className="communication-card-heading">
                    {" "}
                    Direct Communication
                  </h4>
                  <p className="communication-card-sub">
                    Nelixsa Colon, Career Consultant
                  </p>
                </div>
              </div>
              <div className="communication-items-container">
                <div className="communication-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    className="size-6 expertise-svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                  <div className="communication-item-text">
                    <p className="communication-item-text-line">Direct Phone</p>
                    <p className="communication-item-text-line-secondary">
                      Phone: 321-424-0017
                    </p>
                  </div>
                </div>
                <div className="communication-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    className="size-6 expertise-svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                  <div className="communication-item-text">
                    <p className="communication-item-text-line">
                      Offical Email
                    </p>
                    <p className="communication-item-text-line-secondary">
                      Nextstepcolon@gmail.com
                    </p>
                  </div>
                </div>
                <div className="communication-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    className="size-6 expertise-svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                  <div className="communication-item-text">
                    <p className="communication-item-text-line">Instagram</p>
                    <p className="communication-item-text-line-secondary">
                      @nellynel_7
                    </p>
                  </div>
                </div>
                <div className="communication-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    className="size-6 expertise-svg"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                  <div className="communication-item-text">
                    <p className="communication-item-text-line">Linktree Hub</p>
                    <p className="communication-item-text-line-secondary">
                      linktr.ee/nextstepcolon
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="connections-label-container">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6 expertise-svg"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12 6v6l4 2"
                />
              </svg>
              <div className="connections-label-text">
                <p className="connections-label-text-line">
                  Flexible Consultations
                </p>
                <p className="connections-label-text-line-secondary">
                  Virtual & structured appointments available to accommodate
                  your work hours.
                </p>
              </div>
            </div>
          </div>
          <div className="connections-container-two">
            <div className="consultation-form-card">
              <div className="consultation-form-heading">
                <label
                  htmlFor="consultation-form"
                  className="consultation-label-one"
                >
                  Online Intake & Booking
                </label>
                <label
                  htmlFor="consultation-form"
                  className="consultaion-label-two"
                >
                  Confidential & Secure
                </label>
              </div>
              <div className="consultation-card-text">
                <h4 className="consultation-card-heading">
                  Start with Our Consultation Form
                </h4>
                <p className="consultation-card-description">
                  Ready to take your next career step? Complete our quick Google
                  Form intake questionnaire to share your goals and schedule
                  your personalized consultation.
                </p>
              </div>
              <a href="#" className="consultation-card-button">
                Book a Consultation
              </a>
              <label htmlFor="consultation-form" className="label-small">
                Opens securely via Google Forms in a new tab.
              </label>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
