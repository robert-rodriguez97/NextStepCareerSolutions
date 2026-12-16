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
                  viewBox="-1.5 -1.5 48 48"
                  id="Content-Paper-Edit--Streamline-Ultimate"
                  height="48"
                  width="48"
                  className="size-6 service-svg"
                >
                  <desc>
                    Content Paper Edit Streamline Icon: https://streamlinehq.com
                  </desc>
                  <path
                    d="M42.425625 27.881249999999998 28.125 42.1875l-7.03125 1.40625 1.40625 -7.03125 14.308125 -14.30625a3.961875 3.961875 0 0 1 5.608125 0l0.016874999999999998 0.015a3.9675000000000002 3.9675000000000002 0 0 1 -0.0075 5.61zM15.461250000000001 37.96875h-11.25a2.8125 2.8125 0 0 1 -2.8125 -2.8125V4.21875a2.8125 2.8125 0 0 1 2.8125 -2.8125h28.125a2.8125 2.8125 0 0 1 2.8125 2.8125V16.875m-19.6875 -7.03125h11.25m-16.875 8.4375h16.875m-16.875 8.4375h14.0625"
                    fill="none"
                    stroke="#00382e"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                  ></path>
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
                  className="size-6 service-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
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
                  viewBox="-1.5 -1.5 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                  id="Common-File-Stack--Streamline-Ultimate"
                  height="48"
                  width="48"
                  className="size-6 service-svg"
                >
                  <desc>
                    Common File Stack Streamline Icon: https://streamlinehq.com
                  </desc>
                  <path
                    d="M32.34375 43.59375H7.03125a2.8125 2.8125 0 0 1 -2.8125 -2.8125V9.84375"
                    fill="none"
                    stroke="#00382e"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                  ></path>
                  <path
                    d="M37.96875 37.96875H12.65625a2.8125 2.8125 0 0 1 -2.8125 -2.8125V4.21875"
                    fill="none"
                    stroke="#00382e"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                  ></path>
                  <path
                    d="M40.78125 29.53125a2.8125 2.8125 0 0 1 -2.8125 2.8125H18.28125a2.8125 2.8125 0 0 1 -2.8125 -2.8125V4.21875a2.8125 2.8125 0 0 1 2.8125 -2.8125h14.304374999999999a2.8125 2.8125 0 0 1 1.9875 0.823125l5.385 5.385a2.8125 2.8125 0 0 1 0.823125 1.9875Z"
                    fill="none"
                    stroke="#00382e"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="3"
                  ></path>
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
                  viewBox="-1.715 -1.715 48 48"
                  id="Fastforward-Clock--Streamline-Core"
                  height="48"
                  width="48"
                  className="size-6 service-svg"
                >
                  <desc>
                    Fastforward Clock Streamline Icon: https://streamlinehq.com
                  </desc>
                  <g id="fastforward-clock--time-clock-reset-stopwatch-circle-measure-loading">
                    <path
                      id="Vector"
                      stroke="#00382e"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M22.284999999999997 11.142499999999998V22.284999999999997h7.9589285714285705"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Ellipse 1916"
                      stroke="#00382e"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M41.39215899999999 14.326071428571428C38.27385078571428 6.848021321428571 30.893217964285714 1.5917857142857141 22.284999999999997 1.5917857142857141 10.856456107142856 1.5917857142857141 1.5917857142857141 10.856456107142856 1.5917857142857141 22.284999999999997c0 11.42870307142857 9.264670392857141 20.693214285714284 20.693214285714284 20.693214285714284 9.785025142857142 0 17.98367664285714 -6.791512928571429 20.139591214285712 -15.917857142857141"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Vector_2"
                      stroke="#00382e"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M42.97821428571428 6.3671428571428565v7.9589285714285705H35.01928571428571"
                      stroke-width="3.43"
                    ></path>
                  </g>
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
                  className="size-6 service-svg"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m15.75 15.75-2.489-2.489m0 0a3.375 3.375 0 1 0-4.773-4.773 3.375 3.375 0 0 0 4.774 4.774ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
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
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  height="24"
                  width="24"
                  className="service-svg"
                >
                  <path
                    d="M13.1113 13.6104c2.1479 -2.1479 5.6305 -2.1479 7.7783 0 2.1476 2.1479 2.1478 5.6305 0 7.7783 -0.2928 0.2929 -0.7686 0.2929 -1.0615 0 -0.2926 -0.2928 -0.2924 -0.7677 0 -1.0606 1.5621 -1.5621 1.5621 -4.0951 0 -5.6572 -1.5621 -1.5619 -4.0942 -1.562 -5.6562 0 -1.5621 1.5621 -1.5621 4.0951 0 5.6572 0.2926 0.2929 0.2928 0.7678 0 1.0606 -0.2928 0.2926 -0.7677 0.2925 -1.0606 0 -2.1479 -2.1479 -2.1479 -5.6305 0 -7.7783M11.75 13c0.174 0 0.3432 0.0202 0.5059 0.0576 -0.4029 0.4301 -0.7476 0.9151 -1.0225 1.4424H4.25c-0.41421 0 -0.75 0.3358 -0.75 0.75 0 0.1124 -0.00436 0.225 0.00684 0.3369 0.00748 0.0747 0.02308 0.1884 0.05566 0.3281 0.06577 0.2819 0.19704 0.6575 0.45801 1.0303C4.51424 17.6505 5.57844 18.5 8 18.5c1.0957 0 1.91266 -0.1758 2.5254 -0.4316 0.0446 0.5154 0.1497 1.0133 0.3076 1.4873C10.0709 19.8306 9.13872 20 8 20c-2.82822 0 -4.38918 -1.0256 -5.20801 -2.1953 -0.39505 -0.5644 -0.59211 -1.1267 -0.69043 -1.5479 -0.04932 -0.2114 -0.07485 -0.3911 -0.08789 -0.5214C1.99751 15.5735 2 15.4126 2 15.25 2 14.0074 3.00736 13 4.25 13zm3.1328 2.3779c1.1716 -1.1713 3.0707 -1.1715 4.2422 0s1.1714 3.0706 0 4.2422c-0.2929 0.2929 -0.7677 0.2929 -1.0605 0s-0.2929 -0.7677 0 -1.0605c0.5855 -0.5858 0.5857 -1.5354 0 -2.1211 -0.5858 -0.5857 -1.5353 -0.5856 -2.1211 0 -0.5858 0.5858 -0.5858 1.5353 0 2.1211 0.2927 0.2927 0.2925 0.7676 0 1.0605 -0.2929 0.2929 -0.7677 0.2929 -1.0606 0 -1.1716 -1.1716 -1.1716 -3.0706 0 -4.2422M8 3c2.2091 0 4 1.79086 4 4s-1.7909 4 -4 4c-2.20914 0 -4 -1.79086 -4 -4s1.79086 -4 4 -4m9 2c1.6569 0 3 1.34315 3 3s-1.3431 3 -3 3 -3 -1.34315 -3 -3 1.3431 -3 3 -3m-9 -0.5C6.61929 4.5 5.5 5.61929 5.5 7S6.61929 9.5 8 9.5s2.5 -1.11929 2.5 -2.5S9.38071 4.5 8 4.5m9 2c-0.8284 0 -1.5 0.67157 -1.5 1.5s0.6716 1.5 1.5 1.5 1.5 -0.67157 1.5 -1.5 -0.6716 -1.5 -1.5 -1.5"
                    fill="#00382e"
                    stroke-width="1"
                  ></path>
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
                  className="service-svg"
                  viewBox="0 0 16 16"
                  fill="#00382e"
                  xmlns="http://www.w3.org/2000/svg"
                  id="Arrow-Up-Circle-Line--Streamline-Remix"
                  height="16"
                  width="16"
                >
                  <desc>
                    Arrow Up Circle Line Streamline Icon:
                    https://streamlinehq.com
                  </desc>
                  <path
                    d="M8 1.3333333333333333c3.6799999999999997 0 6.666666666666666 2.986666666666667 6.666666666666666 6.666666666666666s-2.986666666666667 6.666666666666666 -6.666666666666666 6.666666666666666S1.3333333333333333 11.68 1.3333333333333333 8 4.32 1.3333333333333333 8 1.3333333333333333Zm0 12c2.9466666666666663 0 5.333333333333333 -2.3866666666666667 5.333333333333333 -5.333333333333333s-2.3866666666666667 -5.333333333333333 -5.333333333333333 -5.333333333333333 -5.333333333333333 2.3866666666666667 -5.333333333333333 5.333333333333333 2.3866666666666667 5.333333333333333 5.333333333333333 5.333333333333333Zm0.6666666666666666 -5.333333333333333v2.6666666666666665h-1.3333333333333333v-2.6666666666666665H5.333333333333333l2.6666666666666665 -2.6666666666666665 2.6666666666666665 2.6666666666666665h-2Z"
                    stroke-width="0.6667"
                  ></path>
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
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6 pckg-svg-one"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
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
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6 pckg-svg-two"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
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
                id="Payments--Streamline-Rounded-Material"
                height="24"
                width="24"
              >
                <desc>Payments Streamline Icon: https://streamlinehq.com</desc>
                <path
                  fill="#000000"
                  d="M13.5 13.5c-0.83335 0 -1.54165 -0.29165 -2.125 -0.875S10.5 11.33335 10.5 10.5s0.29165 -1.54165 0.875 -2.125S12.66665 7.5 13.5 7.5s1.54165 0.29165 2.125 0.875S16.5 9.66665 16.5 10.5s-0.29165 1.54165 -0.875 2.125S14.33335 13.5 13.5 13.5Zm-8 3.5c-0.4125 0 -0.765585 -0.1469 -1.05925 -0.44075C4.146915 16.2656 4 15.9125 4 15.5V5.5c0 -0.4125 0.146915 -0.765665 0.44075 -1.0595C4.734415 4.146835 5.0875 4 5.5 4h16c0.4125 0 0.76565 0.146835 1.0595 0.4405 0.29365 0.293835 0.4405 0.647 0.4405 1.0595v10c0 0.4125 -0.14685 0.7656 -0.4405 1.05925C22.26565 16.8531 21.9125 17 21.5 17H5.5Zm2.5 -1.5h11c0 -0.7 0.24165 -1.29165 0.725 -1.775C20.20835 13.24165 20.8 13 21.5 13V8c-0.7 0 -1.29165 -0.24165 -1.775 -0.725C19.24165 6.79165 19 6.2 19 5.5H8c0 0.7 -0.24165 1.29165 -0.725 1.775C6.79165 7.75835 6.2 8 5.5 8v5c0.7 0 1.29165 0.24165 1.775 0.725 0.48335 0.48335 0.725 1.075 0.725 1.775Zm11.25 4.5H2.5c-0.4125 0 -0.765585 -0.1469 -1.05925 -0.44075C1.146915 19.2656 1 18.9125 1 18.5V7.75c0 -0.2125 0.072335 -0.39065 0.217 -0.5345 0.1445 -0.14365 0.323665 -0.2155 0.5375 -0.2155 0.213665 0 0.391335 0.07185 0.533 0.2155 0.141665 0.14385 0.2125 0.322 0.2125 0.5345V18.5h16.75c0.2125 0 0.39065 0.07235 0.5345 0.217 0.14365 0.1445 0.2155 0.32365 0.2155 0.5375 0 0.21365 -0.07185 0.39135 -0.2155 0.533 -0.14385 0.14165 -0.322 0.2125 -0.5345 0.2125Z"
                  stroke-width="0.5"
                ></path>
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
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  id="Zelle--Streamline-Simple-Icons"
                  height="24"
                  width="24"
                >
                  <desc>Zelle Streamline Icon: https://streamlinehq.com</desc>
                  <title>Zelle</title>
                  <path
                    d="M13.559 24h-2.841a0.483 0.483 0 0 1 -0.483 -0.483v-2.765H5.638a0.667 0.667 0 0 1 -0.666 -0.666v-2.234a0.67 0.67 0 0 1 0.142 -0.412l8.139 -10.382h-7.25a0.667 0.667 0 0 1 -0.667 -0.667V3.914c0 -0.367 0.299 -0.666 0.666 -0.666h4.23V0.483c0 -0.266 0.217 -0.483 0.483 -0.483h2.841c0.266 0 0.483 0.217 0.483 0.483v2.765h4.323c0.367 0 0.666 0.299 0.666 0.666v2.137a0.67 0.67 0 0 1 -0.141 0.41l-8.19 10.481h7.665c0.367 0 0.666 0.299 0.666 0.666v2.477a0.667 0.667 0 0 1 -0.666 0.667h-4.32v2.765a0.483 0.483 0 0 1 -0.483 0.483Z"
                    fill="#000000"
                    stroke-width="1"
                  ></path>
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
                  id="Apple-Logo--Streamline-Logos"
                  height="24"
                  width="24"
                >
                  <desc>
                    Apple Logo Streamline Icon: https://streamlinehq.com
                  </desc>
                  <path
                    fill="#000000"
                    fill-rule="evenodd"
                    d="M12 5.5c0 -3 1.5 -4.5 4.5 -4.5 0 3 -1.5 4.5 -4.5 4.5Zm-1.327 1.633c-0.642 -0.295 -1.378 -0.633 -2.337 -0.633 -2.129 0 -5.323 2.129 -5.323 6.387C3.013 17.145 5.713 23 8.336 23c0.798 0 1.33 -0.266 1.863 -0.532 0.532 -0.266 1.064 -0.532 1.863 -0.532 0.798 0 1.463 0.266 2.129 0.532 0.665 0.266 1.33 0.532 2.129 0.532 1.835 0 3.707 -2.864 4.666 -6.044 -0.882 -0.32 -2.646 -1.971 -2.646 -4.069 0 -2.706 1.237 -3.923 1.855 -4.33C19.08 7.186 17.528 6.5 16.32 6.5c-0.96 0 -1.864 0.338 -2.654 0.633 -0.613 0.228 -1.157 0.432 -1.604 0.432 -0.448 0 -0.89 -0.204 -1.389 -0.432Z"
                    clip-rule="evenodd"
                    stroke-width="1"
                  ></path>
                </svg>
              }
              title="Apple Pay"
              description="Quick pay via Apple Pay"
              text="321-424-0017"
            />
            <PaymentCard
              icon={
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  id="Cashapp--Streamline-Simple-Icons"
                  height="24"
                  width="24"
                >
                  <desc>Cashapp Streamline Icon: https://streamlinehq.com</desc>
                  <title>Cash App</title>
                  <path
                    d="M23.59 3.475a5.1 5.1 0 0 0 -3.05 -3.05c-1.31 -0.42 -2.5 -0.42 -4.92 -0.42H8.36c-2.4 0 -3.61 0 -4.9 0.4a5.1 5.1 0 0 0 -3.05 3.06C0 4.765 0 5.965 0 8.365v7.27c0 2.41 0 3.6 0.4 4.9a5.1 5.1 0 0 0 3.05 3.05c1.3 0.41 2.5 0.41 4.9 0.41h7.28c2.41 0 3.61 0 4.9 -0.4a5.1 5.1 0 0 0 3.06 -3.06c0.41 -1.3 0.41 -2.5 0.41 -4.9v-7.25c0 -2.41 0 -3.61 -0.41 -4.91zm-6.17 4.63 -0.93 0.93a0.5 0.5 0 0 1 -0.67 0.01 5 5 0 0 0 -3.22 -1.18c-0.97 0 -1.94 0.32 -1.94 1.21 0 0.9 1.04 1.2 2.24 1.65 2.1 0.7 3.84 1.58 3.84 3.64 0 2.24 -1.74 3.78 -4.58 3.95l-0.26 1.2a0.49 0.49 0 0 1 -0.48 0.39H9.63l-0.09 -0.01a0.5 0.5 0 0 1 -0.38 -0.59l0.28 -1.27a6.54 6.54 0 0 1 -2.88 -1.57v-0.01a0.48 0.48 0 0 1 0 -0.68l1 -0.97a0.49 0.49 0 0 1 0.67 0c0.91 0.86 2.13 1.34 3.39 1.32 1.3 0 2.17 -0.55 2.17 -1.42 0 -0.87 -0.88 -1.1 -2.54 -1.72 -1.76 -0.63 -3.43 -1.52 -3.43 -3.6 0 -2.42 2.01 -3.6 4.39 -3.71l0.25 -1.23a0.48 0.48 0 0 1 0.48 -0.38h1.78l0.1 0.01c0.26 0.06 0.43 0.31 0.37 0.57l-0.27 1.37c0.9 0.3 1.75 0.77 2.48 1.39l0.02 0.02c0.19 0.2 0.19 0.5 0 0.68z"
                    fill="#000000"
                    stroke-width="1"
                  ></path>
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
                d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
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
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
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
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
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
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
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
                      d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z"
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
                      d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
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
                  d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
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
