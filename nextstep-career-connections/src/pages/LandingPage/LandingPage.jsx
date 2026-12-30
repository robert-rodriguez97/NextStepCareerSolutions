import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import ServiceCard from "../../components/ServiceCard.jsx";
import PackageCard from "../../components/PackageCard.jsx";
import PaymentCard from "../../components/PaymentCard.jsx";
import TestimonialCard from "../../components/TestimonialCard.jsx";
import { Footer } from "../../components/Footer.jsx";
import { spanish } from "./spanish.js";
import { motion } from "motion/react";
import "./landingpage.css";

export default function LandingPage() {
  const [language, setLanguage] = useState("en");
  const t = (text) => (language === "es" ? spanish[text] : text);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="main-container">
      <header className="navbar-container bg-light">
        <Navbar
          language={language}
          onToggleLanguage={() =>
            setLanguage((current) => (current === "en" ? "es" : "en"))
          }
          t={t}
        />
      </header>
      <main>
        <div className="hero-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }} // Starts animation when mounted
            transition={{ duration: 0.8 }}
            className="hero-text-content"
          >
            <label className="hero-label">
              {" "}
              <div className="label-circle"></div>
              {t("Professional Career Guidance")}
            </label>

            <div className="heading-main">
              <h1>NextStep Career Connections</h1>
              <h2 className="heading-sub">
                {t("Your goals. Your potential. Your next opportunity.")}
              </h2>
            </div>
            <div className="hero-paragraph-container">
              <p className="hero-paragraph">
                {t(
                  "We provide professional career development and employment support services designed to help individuals improve their professional image, strengthen their job applications, and navigate the job search process with confidence. Our services focus on creating professional resumes, developing effective cover letters, updating existing resumes and providing job search assistance tailored to each client's career goals.",
                )}
              </p>
            </div>
            <div className="hero-btns-container">
              <a className="hero-btn-primary" href="#services">
                {t("Explore Services")}
              </a>
              <a className="hero-btn-secondary" href="#contact">
                {t("Contact Us")}
              </a>
            </div>
            <div className="hero-label-large">
              <div className="hero-label-block">
                <p className="label-block-text-main">100%</p>
                <p className="label-block-text-secondary">
                  {t("Personalized Guidance")}
                </p>
              </div>
              <div className="hero-label-block">
                <p className="label-block-text-main">ATS</p>
                <p className="label-block-text-secondary">
                  {t("Optimized Formats")}
                </p>
              </div>
              <div className="hero-label-block">
                <p className="label-block-text-main block-text-main-gold">
                  {t("Bilingual")}
                </p>
                <p className="label-block-text-secondary">
                  {t("Empowerment Support")}
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-img"
          >
            <img
              src="https://t3.ftcdn.net/jpg/02/08/75/34/360_F_208753444_wxbyQdNk3HptqXepy0bW32KUvqh1jZ7V.jpg"
              alt="Career development illustration"
            />
          </motion.div>
        </div>
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mission-section"
        >
          <div className="section-heading-container">
            <div className="span-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="-1.715 -1.715 48 48"
                id="Critical-Thinking-2--Streamline-Flex"
                height="48"
                width="48"
                className="span-svg"
              >
                <desc>
                  Critical Thinking 2 Streamline Icon: https://streamlinehq.com
                </desc>
                <g id="critical-thinking-2--critical-thinking-nut-bolt-cog-brain-plan-head">
                  <g id="Group 5134">
                    <path
                      id="Vector"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M27.635501157142855 21.213409857142857c-0.0002546857142857143 0.07685141428571428 0.025595914285714283 0.15150616428571428 0.07328581428571428 0.2117711714285714l1.0139356642857142 1.2772170214285712c0.18340555 0.22956733571428567 0.2933024357142857 0.509084907142857 0.31533275 0.8021008214285714 0.022030314285714284 0.2930159142857143 -0.04482468571428571 0.5858408142857142 -0.19184201428571426 0.8402400071428571l-0.5945001285714285 1.0288666142857144c-0.14663529999999997 0.2546220428571428 -0.3666519214285714 0.4591028357142857 -0.6313022142857142 0.5867003785714285 -0.2646821285714286 0.12762937857142856 -0.5616775071428571 0.17242222857142855 -0.8522420714285713 0.12858445l-1.6151849642857141 -0.24567620714285712c-0.07637387857142856 -0.0106968 -0.15414852857142855 0.0040749714285714285 -0.2212582142857143 0.042086814285714286l-1.913803964285714 1.1048584642857142c-0.06650480714285713 0.039157928571428566 -0.11807866428571427 0.09932742857142855 -0.14660346428571427 0.17102145714285713l-0.5958372285714285 1.5201871928571427c-0.10671331428571428 0.2732459357142857 -0.2933024357142857 0.5080024928571428 -0.5354130428571428 0.6736118785714285 -0.24214244285714284 0.1656412214285714 -0.5285683642857143 0.2544310285714286 -0.8219026357142857 0.2547812214285714h-1.1890320928571427c-0.2933342714285714 -0.0003501928571428571 -0.5797601928571428 -0.08914 -0.8219026357142857 -0.2547812214285714 -0.24211060714285715 -0.16560938571428568 -0.4286997285714285 -0.40036594285714283 -0.5354130428571428 -0.6736118785714285l-0.5958372285714285 -1.5201871928571427c-0.028524799999999996 -0.07169402857142856 -0.08009865714285713 -0.13186352857142855 -0.14660346428571427 -0.17102145714285713l-1.913803964285714 -1.1048584642857142c-0.06707785 -0.03810735 -0.14488433571428572 -0.05291095714285714 -0.2212582142857143 -0.042086814285714286l-1.6151849642857141 0.24567620714285712c-0.29053272857142853 0.043837778571428565 -0.5875599428571429 -0.0009550714285714284 -0.8522420714285713 -0.12858445 -0.2646502928571428 -0.12759754285714284 -0.4846669142857142 -0.3320783357142857 -0.6313022142857142 -0.5867003785714285l-0.5945001285714285 -1.0288666142857144c-0.14701732857142855 -0.2543991928571428 -0.21387232857142857 -0.5472240928571428 -0.19184201428571426 -0.8402400071428571 0.022030314285714284 -0.2930159142857143 0.13192719999999997 -0.5725334857142856 0.31533275 -0.8021008214285714l1.0193477357142855 -1.2772170214285712c0.04772173571428571 -0.06026500714285713 0.0735405 -0.13491975714285714 0.07331764999999998 -0.2117711714285714v-2.2096850928571428c0.00022284999999999997 -0.07685141428571428 -0.025595914285714283 -0.15150616428571428 -0.07331764999999998 -0.2117393357142857l-1.0193477357142855 -1.277248857142857c-0.18340555 -0.22953549999999998 -0.2933024357142857 -0.509084907142857 -0.31533275 -0.8021008214285714 -0.022030314285714284 -0.29298407857142855 0.04482468571428571 -0.5858408142857142 0.19184201428571426 -0.8402400071428571l0.5945001285714285 -1.0288347785714285c0.14663529999999997 -0.25465387857142857 0.3666519214285714 -0.45913467142857134 0.6313022142857142 -0.5867322142857142 0.2646821285714286 -0.12762937857142856 0.5617093428571428 -0.17242222857142855 0.8522420714285713 -0.12858445l1.6111099928571428 0.24567620714285712c0.07637387857142856 0.010824142857142855 0.15418036428571427 -0.003979464285714286 0.2212582142857143 -0.042086814285714286l1.9178789357142856 -1.1102705357142857c0.06650480714285713 -0.039157928571428566 0.11807866428571427 -0.09932742857142855 0.14660346428571427 -0.17102145714285713l0.5985750999999999 -1.5147751214285714c0.10668147857142855 -0.2732459357142857 0.29327059999999994 -0.5080024928571428 0.5354130428571428 -0.6736118785714285 0.24211060714285715 -0.16560938571428568 0.5285365285714285 -0.2543991928571428 0.8219026357142857 -0.2547812214285714h1.1917062928571427c0.2933661071428571 0.0003820285714285714 0.5797920285714285 0.0891718357142857 0.8219026357142857 0.2547812214285714 0.24214244285714284 0.16560938571428568 0.4287315642857143 0.40036594285714283 0.5354130428571428 0.6736118785714285l0.5958690642857143 1.5147751214285714c0.02747422142857143 0.07369967857142856 0.0791435857142857 0.13590666428571427 0.14660346428571427 0.17643352857142855l1.913803964285714 1.1048584642857142c0.06710968571428572 0.038011842857142854 0.1448525 0.05281545 0.22122637857142854 0.042086814285714286l1.6152168 -0.24567620714285712c0.29053272857142853 -0.043837778571428565 0.5875599428571429 0.0009550714285714284 0.8522102357142856 0.12858445 0.2646821285714286 0.12759754285714284 0.48469874999999996 0.3320783357142857 0.6313340499999999 0.5867322142857142l0.5945001285714285 1.0288347785714285c0.14701732857142855 0.2543991928571428 0.21387232857142857 0.5472559285714285 0.19184201428571426 0.8402400071428571 -0.02206215 0.2930159142857143 -0.13195903571428572 0.5725653214285714 -0.31536458571428566 0.8021008214285714l-1.0193477357142855 1.277248857142857c-0.04768989999999999 0.06023317142857142 -0.0735405 0.13488792142857142 -0.07328581428571428 0.2117393357142857v2.2096850928571428Z"
                      stroke-width="3.43"
                    ></path>
                    <g id="Group 5132">
                      <path
                        id="Vector_2"
                        stroke="#865300"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.325734635714284 18.516542828571428c-0.40246709999999997 -0.00022284999999999997 -0.8050933785714285 0.11705992142857141 -1.0860117214285714 0.35188015 -0.6265905285714285 0.5237930071428571 -0.6661304857142857 1.721261564285714 -0.14552104999999999 2.333080321428571 0.28286032142857137 0.33239669285714285 0.7573079714285714 0.49845177857142847 1.2315327714285713 0.49816525714285714"
                        stroke-width="3.43"
                      ></path>
                      <path
                        id="Vector_3"
                        stroke="#865300"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.32592565 18.516956692857143c0.40249893571428563 -0.0002546857142857143 0.8050933785714285 0.1170280857142857 1.0860117214285714 0.3518483142857142 0.6266223642857143 0.5237930071428571 0.6661304857142857 1.7212934 0.14552104999999999 2.333080321428571 -0.28286032142857137 0.33239669285714285 -0.7572761357142856 0.49848361428571425 -1.2315327714285713 0.49816525714285714"
                        stroke-width="3.43"
                      ></path>
                    </g>
                  </g>
                  <path
                    id="Vector_4"
                    stroke="#865300"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m27.803530057142854 42.97821428571428 0 -3.9772357857142855c0.17885304285714285 -1.448843357142857 1.4714785499999998 -2.4236529285714283 2.9312097214285715 -2.4236529285714283h1.7090366499999998c2.6375889285714282 0 4.775357142857143 -2.138086571428571 4.775357142857143 -4.775293471428571V27.194035307142855c1.8439245714285715 0.07182137142857142 2.7894452857142853 -0.08134024999999999 3.8915977142857137 -0.7710609999999999 1.0607659999999999 -0.6638064785714285 1.4163709285714285 -2.0209311428571426 1.0540805 -3.2186225499999996C38.90515299999999 12.426561699999999 33.826719857142855 1.5917857142857141 19.326316057142854 1.5917857142857141 8.224915964285714 1.5917857142857141 1.8263162378571427 7.284616307142857 1.8263162378571427 18.670309328571427c0 7.826810357142856 2.0545528407142855 10.422726335714284 4.530766533571428 14.436605028571428 1.3214049928571427 2.1422252142857143 1.879612407142857 4.644512357142857 1.872481207142857 7.161443928571427 -0.0026742 0.9467941428571428 -0.004648014285714285 1.9161916428571426 -0.004648014285714285 2.709856"
                    stroke-width="3.43"
                  ></path>
                </g>
              </svg>
              <span className="mission-span">
                {t("Our Foundation & Purpose")}
              </span>
            </div>
            <h2 className="section-heading">
              {t("Empowering Your Pathway to")} <br />
              {t("Sustainable Success")}
            </h2>
          </div>
          <div className="mission-content">
            <div className="mission-block-one">
              <p className="mission-paragraph-bold">
                {t(
                  "At NextStep Career Connections, we believe everyone deserves the opportunity to build a successful and fulfilling career. Our mission is to empower individuals by providing personalized employment support, career guidance, and resources that help them move forward with confidence.",
                )}
              </p>
              <p className="mission-paragraph-light">
                {t(
                  "We offer practical, career-focused services designed to help individuals navigate the job market, strengthen their professional skills, and pursue new employment opportunities. Whether you are entering the workforce, looking for a career change, returning to employment, or seeking opportunities for professional growth, we are here to help you take your next step.",
                )}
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
                  {t("Mission Statement")}
                </h4>
                <p className="mission-statement-paragraph">
                  {t(
                    '"Our mission is to empower individuals to achieve their career goals by providing personalized support, practical resources, and expert guidance throughout their professional journey."',
                  )}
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
                {t("What Makes The")} <br />
                {t("Business Unique")}
              </h3>
              <p className="mission-paragraph-two">
                {t("Our approach combines personalized career support with")}{" "}
                <br />
                {t("practical employment knowledge. We understand the")} <br />
                {t(
                  "importance of presenting each individual's experience,",
                )}{" "}
                <br />
                {t(
                  "skills, and qualifications in a professional way that attracts",
                )}{" "}
                <br />
                {t(
                  "employers and helps them stand out in today's competitive job market.",
                )}
              </p>
            </div>
          </div>
        </motion.section>
        <section className="about-section" id="about">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }} // fades in and slides up when scrolled into view
            viewport={{ once: true, amount: "some" }}
            className="about-heading-container"
          >
            <div className="about-heading-left">
              <div className="span-wrapper">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="-1.715 -1.715 48 48"
                  id="User-Identifier-Card--Streamline-Core"
                  height="48"
                  width="48"
                  className="span-svg"
                >
                  <desc>
                    User Identifier Card Streamline Icon:
                    https://streamlinehq.com
                  </desc>
                  <g id="user-identifier-card">
                    <path
                      id="Rectangle 56"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M1.5917857142857141 12.281167992857142C1.5917857142857141 10.773173878571427 2.814251674285714 9.550714285714285 4.322239421428571 9.550714285714285H40.24766507142857c1.5080577857142856 0 2.730549214285714 1.2224595928571427 2.730549214285714 2.730453707142857v24.78292565c0 1.5080577857142856 -1.2224914285714286 2.730549214285714 -2.730549214285714 2.730549214285714H4.322239421428571C2.814251674285714 39.794642857142854 1.5917857142857141 38.57215142857142 1.5917857142857141 37.06409364285714V12.281167992857142Z"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Rectangle 433"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M30.24392857142857 20.693214285714284h6.3671428571428565"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Rectangle 434"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M30.24392857142857 27.06035714285714h6.3671428571428565"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Vector 3810"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M22.284999999999997 4.775357142857143v9.550714285714285"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Ellipse 1134"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M9.684424285714284 23.080892857142857a3.9794642857142852 3.9794642857142852 0 1 0 7.9589285714285705 0 3.9794642857142852 3.9794642857142852 0 1 0 -7.9589285714285705 0"
                      stroke-width="3.43"
                    ></path>
                    <path
                      id="Ellipse 1137"
                      stroke="#865300"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13.663856735714285 31.835714285714282c-4.395588907142857 0 -7.9589285714285705 3.5633714999999997 -7.9589285714285705 7.9589285714285705h15.917857142857141c0 -4.395557071428571 -3.5633396642857136 -7.9589285714285705 -7.9589285714285705 -7.9589285714285705Z"
                      stroke-width="3.43"
                    ></path>
                  </g>
                </svg>
                <span className="mission-span">
                  {t("Professional Leadership")}
                </span>
              </div>
              <h2 className="section-heading">
                {t("About Us/Professional")} <br />
                {t("Background")}
              </h2>
            </div>
            <div className="about-heading-right">
              <blockquote className="about-heading-right-blockquote">
                {t('"Your goals. Your potential. Your next opportunity."')}
              </blockquote>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5 }}
            className="about-content"
          >
            <div className="about-content-left">
              <div className="about-content-left-heading">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  id="Handshake--Streamline-Outlined-Material"
                  height="24"
                  width="24"
                  className="about-content-left-heading-svg"
                >
                  <desc>
                    Handshake Streamline Icon: https://streamlinehq.com
                  </desc>
                  <path
                    fill="#fff"
                    d="M11.875 20.4999c0.08335 0 0.17915 -0.02085 0.2875 -0.0625 0.10835 -0.04165 0.19585 -0.09585 0.2625 -0.1625l8.425 -8.45c0.21665 -0.21665 0.37915 -0.4639 0.4875 -0.74175 0.10835 -0.27765 0.1625 -0.5554 0.1625 -0.83325 0 -0.28335 -0.05415 -0.56665 -0.1625 -0.85s-0.27085 -0.53335 -0.4875 -0.75l-4.5 -4.5c-0.21665 -0.216665 -0.46665 -0.379165 -0.75 -0.4875 -0.28335 -0.10833 -0.56665 -0.1625 -0.85 -0.1625 -0.27785 0 -0.5556 0.05417 -0.83325 0.1625 -0.27785 0.108335 -0.5251 0.270835 -0.74175 0.4875l-0.45 0.45 2.025 2.05c0.21665 0.23335 0.40835 0.50415 0.575 0.8125 0.16665 0.30835 0.25 0.64585 0.25 1.0125 0 0.63335 -0.24585 1.19165 -0.7375 1.675 -0.49165 0.48335 -1.05415 0.725 -1.6875 0.725 -0.41665 0 -0.7625 -0.0625 -1.0375 -0.1875 -0.275 -0.125 -0.5266 -0.30285 -0.75475 -0.5335l-1.83275 -1.829 -4.525 4.525c-0.083335 0.08335 -0.141665 0.1711 -0.175 0.26325 -0.033335 0.092 -0.05 0.19065 -0.05 0.296 0 0.2105 0.070835 0.3866 0.2125 0.52825 0.14165 0.14165 0.3181 0.2125 0.52925 0.2125 0.1055 0 0.2041 -0.025 0.29575 -0.075 0.09165 -0.05 0.17085 -0.10835 0.2375 -0.175l3.45 -3.45 1.05 1.05 -3.425 3.425c-0.08335 0.08335 -0.14165 0.175 -0.175 0.275 -0.03335 0.1 -0.05 0.2 -0.05 0.3 0 0.2 0.075 0.375 0.225 0.525 0.15 0.15 0.325 0.225 0.525 0.225 0.1 0 0.19585 -0.02085 0.2875 -0.0625 0.09165 -0.04165 0.17085 -0.09585 0.2375 -0.1625l3.45 -3.45 1.05 1.05 -3.425 3.425c-0.06665 0.06665 -0.12085 0.15275 -0.1625 0.25825 -0.04165 0.10565 -0.0625 0.21125 -0.0625 0.31675 0 0.2 0.075 0.375 0.225 0.525 0.15 0.15 0.325 0.225 0.525 0.225 0.1 0 0.19165 -0.01665 0.275 -0.05 0.08335 -0.03335 0.16665 -0.09165 0.25 -0.175l3.45 -3.45 1.05 1.05 -3.45 3.45c-0.08335 0.08335 -0.14165 0.175 -0.175 0.275 -0.03335 0.1 -0.05 0.19165 -0.05 0.275 0 0.23335 0.06665 0.41665 0.2 0.55 0.13335 0.13335 0.31665 0.2 0.55 0.2Zm0.0015 1.5c-0.551 0 -1.04315 -0.20415 -1.4765 -0.6125 -0.43335 -0.40835 -0.69165 -0.9135 -0.775 -1.5155 -0.56665 -0.08135 -1.04165 -0.31365 -1.425 -0.697 -0.38335 -0.38335 -0.61665 -0.85835 -0.7 -1.425 -0.56665 -0.08335 -1.0375 -0.32085 -1.4125 -0.7125s-0.60415 -0.8625 -0.6875 -1.4125c-0.616665 -0.08335 -1.125 -0.33335 -1.525 -0.75 -0.4 -0.41665 -0.6 -0.91665 -0.6 -1.5 0 -0.28335 0.056 -0.5671 0.168 -0.85125 0.112165 -0.28415 0.272835 -0.53375 0.482 -0.74875l5.6 -5.6 2.75 2.75c0.13335 0.13335 0.27775 0.2375 0.43325 0.3125 0.15565 0.075 0.31125 0.1125 0.46675 0.1125 0.21665 0 0.42085 -0.09585 0.6125 -0.2875 0.19165 -0.19165 0.2875 -0.3971 0.2875 -0.61625 0 -0.0975 -0.02915 -0.20875 -0.0875 -0.33375s-0.15415 -0.25415 -0.2875 -0.3875l-3.575 -3.575c-0.21665 -0.216665 -0.46665 -0.379165 -0.75 -0.4875 -0.28335 -0.10833 -0.56665 -0.1625 -0.85 -0.1625 -0.27785 0 -0.5556 0.05417 -0.83325 0.1625 -0.27785 0.108335 -0.5246 0.26967 -0.74025 0.484L3.15 7.9499c-0.233335 0.23335 -0.395835 0.47915 -0.4875 0.7375s-0.145835 0.55 -0.1625 0.875c-0.016665 0.325 0.045835 0.64165 0.1875 0.95 0.141665 0.30835 0.3125 0.5875 0.5125 0.8375l-1.075 1.075c-0.333335 -0.36665 -0.604165 -0.80835 -0.8125 -1.325 -0.208335 -0.51665 -0.3125 -1.04165 -0.3125 -1.575 0 -0.5 0.095835 -0.97915 0.2875 -1.4375 0.191665 -0.45835 0.4625 -0.8625 0.8125 -1.2125l3.775 -3.775c0.36665 -0.366665 0.7816 -0.6375 1.24475 -0.8125 0.46335 -0.175 0.93835 -0.2625 1.425 -0.2625 0.48685 0 0.9594 0.0875 1.41775 0.2625 0.45835 0.175 0.87085 0.445835 1.2375 0.8125l0.45 0.45 0.45 -0.45c0.36665 -0.366665 0.7816 -0.6375 1.24475 -0.8125 0.46335 -0.175 0.93835 -0.2625 1.425 -0.2625 0.48685 0 0.9594 0.0875 1.41775 0.2625 0.45835 0.175 0.87085 0.445835 1.2375 0.8125l4.475 4.475c0.36665 0.36665 0.64165 0.7836 0.825 1.25075 0.18335 0.46735 0.275 0.94235 0.275 1.425 0 0.48285 -0.09165 0.9534 -0.275 1.41175 -0.18335 0.45835 -0.45835 0.87085 -0.825 1.2375l-8.425 8.425c-0.21665 0.21665 -0.46275 0.38335 -0.73825 0.5 -0.2755 0.11665 -0.56225 0.175 -0.86025 0.175Z"
                    stroke-width="0.5"
                  ></path>
                </svg>
                <div className="about-content-left-heading-wrapper">
                  <h3 className="about-content-left-heading-title">
                    {t("Our Team")}
                  </h3>
                  <p className="about-content-left-sub">
                    {t("Career Guidance Practitioner & Specialist")}
                  </p>
                </div>
              </div>
              <div className="about-content-left-paragraph">
                <p>
                  {t(
                    "With professional experience in employment services and workforce development, I am passionate about helping individuals overcome employment barriers and reach their career goals. My background includes resume development, job search assistance, interview preparation, career guidance, job readiness training, and connecting individuals with employment, education, and vocational training opportunities. I believe everyone deserves the opportunity to succeed. My approach combines practical employment knowledge, personalized support, and a genuine commitment to helping people succeed in their careers.",
                  )}
                </p>
              </div>
              <div className="experience-highlights">
                <h3>{t("Professional Experience Includes:")}</h3>
                <div className="experience-items">
                  <ul>
                    <li className="exp-list-item">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="-1 -1 48 48"
                        id="Office-Building-Double--Streamline-Ultimate"
                        height="48"
                        width="48"
                        className="exp-list-item-svg"
                      >
                        <desc>
                          Office Building Double Streamline Icon:
                          https://streamlinehq.com
                        </desc>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M44.5625 44.5625H1.4375"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M1.4375 44.5625V3.354166666666667c0 -1.15 0.7666666666666667 -1.9166666666666667 1.9166666666666667 -1.9166666666666667h26.833333333333336c1.15 0 1.9166666666666667 0.7666666666666667 1.9166666666666667 1.9166666666666667v41.208333333333336"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M32.10416666666667 19.645833333333336h10.541666666666668c1.15 0 1.9166666666666667 0.7666666666666667 1.9166666666666667 1.9166666666666667v23"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M13.416666666666668 7.1875H7.666666666666667v7.666666666666667h5.75v-7.666666666666667Z"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M25.875 7.1875h-5.75v7.666666666666667h5.75v-7.666666666666667Z"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M13.416666666666668 21.5625H7.666666666666667v7.666666666666667h5.75v-7.666666666666667Z"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M25.875 21.5625h-5.75v7.666666666666667h5.75v-7.666666666666667Z"
                          stroke-width="2"
                        ></path>
                        <path
                          stroke="#865300"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeMiterlimit="10"
                          d="M13.320737500000002 44.562308333333334v-6.325c0 -1.9166666666666667 1.5333333333333334 -3.45 3.45 -3.45s3.450095833333333 1.5333333333333334 3.450095833333333 3.45v6.325"
                          stroke-width="2"
                        ></path>
                      </svg>
                      {t("Employment Specialist at Samaritan Resource Center")}
                    </li>
                    <li className="exp-list-item">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 16 16"
                        fill="#865300"
                        id="House-Line--Streamline-Phosphor"
                        height="16"
                        width="16"
                        className="exp-list-item-svg"
                      >
                        <desc>
                          House Line Streamline Icon: https://streamlinehq.com
                        </desc>
                        <path
                          d="M15.31733125 13.48808125H14.272v-4.704l0.15288125 0.15288125c0.2851625 0.2846625 0.77155 0.153875 0.8754875 -0.2354125 0.04824375 -0.18066875 -0.00356875 -0.37335625 -0.1359125 -0.50546875L8.73891875 1.7725125c-0.40816875 -0.40790625 -1.06966875 -0.40790625 -1.4778375 0L0.83554375 8.19608125c-0.28440625 0.2846625 -0.15400625 0.7704625 0.23471875 0.8744375 0.1804125 0.04825625 0.3728625 -0.0034 0.50485625 -0.1355125l0.15288125 -0.150925v4.704H0.68266875c-0.40235 0.00044375 -0.65334375 0.436275 -0.4517875 0.7845 0.0933375 0.16125625 0.2654625 0.26063125 0.4517875 0.2608375h14.6346625c0.40235 -0.00044375 0.65334375 -0.436275 0.4517875 -0.78449375 -0.0933375 -0.1612625 -0.2654625 -0.2606375 -0.4517875 -0.26084375ZM2.77333125 7.73875 8 2.51208125l5.22666875 5.22666875v5.74933125h-3.136v-3.6586625c0 -0.28866875 -0.234 -0.52268125 -0.52266875 -0.52266875h-3.136c-0.28866875 -0.0000125 -0.52266875 0.234 -0.52266875 0.52266875v3.6586625h-3.136Zm6.272 5.74933125h-2.0906625v-3.136h2.0906625Z"
                          stroke-width="0.0625"
                        ></path>
                      </svg>
                      {t("Housing Specialist experience")}
                    </li>
                    <li className="exp-list-item">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 48 48"
                        id="No-Poverty--Streamline-Core"
                        height="48"
                        width="48"
                        className="exp-list-item-svg"
                      >
                        <desc>
                          No Poverty Streamline Icon: https://streamlinehq.com
                        </desc>
                        <g id="no-poverty">
                          <path
                            id="Union"
                            fill="#865300"
                            fill-rule="evenodd"
                            d="M20.57142857142857 8.571428571428571c0 3.7870971428571427 -3.070045714285714 6.857142857142857 -6.857142857142857 6.857142857142857s-6.857142857142857 -3.070045714285714 -6.857142857142857 -6.857142857142857 3.070045714285714 -6.857142857142857 6.857142857142857 -6.857142857142857 6.857142857142857 3.070045714285714 6.857142857142857 6.857142857142857ZM13.714285714285714 17.142857142857142C7.086857142857143 17.142857142857142 1.7142857142857142 22.515428571428572 1.7142857142857142 29.142857142857142c0 0.9467657142857142 0.7675131428571428 1.7142857142857142 1.7142857142857142 1.7142857142857142h11.784617142857142l0.0020571428571428568 -0.001302857142857143C13.737702857142857 28.965222857142855 12.857142857142856 26.585451428571425 12.857142857142856 24c0 -2.547428571428571 0.8548457142857142 -4.8951771428571424 2.2933028571428573 -6.77208C14.679565714285712 17.17176 14.200285714285714 17.142857142857142 13.714285714285714 17.142857142857142Zm19.135268571428572 0.08506285714285713C34.288114285714286 19.104822857142857 35.14285714285714 21.452571428571428 35.14285714285714 24c0 2.5854514285714285 -0.88056 4.965257142857142 -2.358102857142857 6.85584L32.78677714285714 30.857142857142854H44.57142857142857c0.9466285714285714 0 1.7142857142857142 -0.76752 1.7142857142857142 -1.7142857142857142C46.285714285714285 22.515428571428572 40.91314285714285 17.142857142857142 34.285714285714285 17.142857142857142c-0.48599999999999993 0 -0.96528 0.02890285714285714 -1.4361599999999999 0.08506285714285713ZM34.285714285714285 15.428571428571427c3.7872 0 6.857142857142857 -3.070045714285714 6.857142857142857 -6.857142857142857s-3.069942857142857 -6.857142857142857 -6.857142857142857 -6.857142857142857c-3.7870971428571427 0 -6.857142857142857 3.070045714285714 -6.857142857142857 6.857142857142857s3.070045714285714 6.857142857142857 6.857142857142857 6.857142857142857ZM30.857142857142854 24c0 3.7870971428571427 -3.070045714285714 6.857142857142857 -6.857142857142857 6.857142857142857s-6.857142857142857 -3.070045714285714 -6.857142857142857 -6.857142857142857 3.070045714285714 -6.857142857142857 6.857142857142857 -6.857142857142857 6.857142857142857 3.070045714285714 6.857142857142857 6.857142857142857Zm-18.857142857142858 20.57142857142857c0 -6.627428571428571 5.372571428571428 -12 12 -12s12 5.372571428571428 12 12c0 0.9466285714285714 -0.7676571428571428 1.7142857142857142 -1.7142857142857142 1.7142857142857142H13.714285714285714c-0.9467657142857142 0 -1.7142857142857142 -0.7676571428571428 -1.7142857142857142 -1.7142857142857142Z"
                            clip-rule="evenodd"
                            stroke-width="3.4286"
                          ></path>
                        </g>
                      </svg>
                      {t(
                        "Case management for children and families at Coalition for the Homeless",
                      )}
                    </li>

                    <li className="exp-list-item">
                      <svg
                        className="exp-list-item-svg"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 48 48"
                        height="48"
                        width="48"
                      >
                        <g id="moving">
                          <path
                            id="Union"
                            fill="#865300"
                            d="M42.0002 12c0.1174 0 0.232 0.01186 0.3438 0.03124 0.0142 0.00248 0.0288 0.00308 0.043 0.00586 0.0316 0.00622 0.0626 0.01574 0.0938 0.02344 0.0338 0.00836 0.068 0.01526 0.1014 0.0254 0.0982 0.02982 0.1922 0.0694 0.2832 0.11328 0.083 0.0399 0.1642 0.08468 0.2422 0.13672 0.2232 0.1488 0.4148 0.34056 0.5626 0.56446 0.0902 0.13684 0.1598 0.283 0.2128 0.43358 0.0096 0.02676 0.021 0.05282 0.0294 0.08008 0.0124 0.04058 0.0214 0.08192 0.0312 0.12304 0.0352 0.14876 0.0566 0.30336 0.0566 0.4629v8c0 1.1046 -0.8954 2 -2 2s-2 -0.8954 -2 -2V18.82812L31.2424 27.586c-2.343 2.3426 -6.1412 2.3426 -8.4844 0l-2.3436 -2.3438c-0.78104 -0.7806 -2.04724 -0.7806 -2.82822 0L7.9143 34.914c-0.78102 0.781 -2.04706 0.781 -2.82812 0 -0.78104 -0.781 -0.78104 -2.047 0 -2.828l9.67188 -9.672c2.34308 -2.3426 6.14134 -2.3426 8.48434 0l2.3438 2.3438c0.781 0.7806 2.0472 0.7806 2.8282 0L37.1722 16h-3.172c-1.1046 0 -2 -0.89544 -2 -2s0.8954 -2 2 -2z"
                            stroke-width="2"
                          ></path>
                        </g>
                      </svg>
                      {t(
                        "Experience assisting individuals with employment readiness, resume development, job applications, interview preparation, and career opportunities.",
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="about-right-wrapper">
              <div className="about-content-right">
                <div className="about-content-right-heading">
                  <h3>{t("Areas of Expertise")}</h3>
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
                      {t("Resume writing and professional formatting")}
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
                      {t("Employment readiness and career development")}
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
                      {t("Job search strategies")}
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
                      {t("Interview preparation")}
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
                      {t("Professional communication")}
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
                      {t("Employment resources and workforce development")}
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
                      {t("Career guidance and employment support")}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="about-quoteblock">
                <blockquote className="about-quoteblock-text">
                  {t(
                    '"Everyone deserves the opportunity to succeed. We take pride in building pathways to stable career mobility."',
                  )}
                </blockquote>
              </div>
            </div>
          </motion.div>
        </section>
        <section className="services-section" id="services">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }} // fades in and slides up when scrolled into view
            viewport={{ once: true, amount: 0.5 }}
            className="section-heading-container"
          >
            <div className="span-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="-0.5 -0.5 16 16"
                fill="none"
                id="List-Box-Line--Streamline-Majesticons"
                height="16"
                width="16"
                className="span-svg"
              >
                <desc>
                  List Box Line Streamline Icon: https://streamlinehq.com
                </desc>
                <path
                  stroke="#865300"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6.875 5h3.125m0 2.5h-3.125m3.125 2.5h-3.125m-3.125 2.5h7.5a1.25 1.25 0 0 0 1.25 -1.25V3.75a1.25 1.25 0 0 0 -1.25 -1.25H3.75a1.25 1.25 0 0 0 -1.25 1.25v7.5a1.25 1.25 0 0 0 1.25 1.25zM5 5h0.000625M5 7.5h0.000625M5 10h0.000625"
                  stroke-width="1"
                ></path>
              </svg>
              <span className="mission-span">{t("Targeted Solutions")}</span>
            </div>
            <h2 className="section-heading">{t("Services Offered")}</h2>
            <p className="section-subheading">
              {t(
                "Comprehensive, career-focused sessions tailored to your individual history, industry targets, and",
              )}{" "}
              <br />
              {t("career aspirations.")}
            </p>
          </motion.div>
          <div className="services-content">
            <motion.div
              className="service-card-grid"
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
            >
              <ServiceCard
                time={t("45 min")}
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
                      Content Paper Edit Streamline Icon:
                      https://streamlinehq.com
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
                quote={t(
                  '"Start your job search with a resume that gets you noticed."',
                )}
                title={t("Basic Resume Writing")}
                description={t(
                  "Need a resume but don't know where to start? Our Basic Resume Writing service helps you create a clear, organized, and professional resume that highlights your work history, education, skills, and qualifications. Ideal for entry-level job seekers or individuals looking for a straightforward resume to begin their job search.",
                )}
              />
              <ServiceCard
                time={t("60 min")}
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
                quote={t(
                  '"Present your experience with confidence and professionalism."',
                )}
                title={t("Professional Resume Development")}
                description={t(
                  "Take your resume to the next level with a professionally developed resume tailored to your career goals. We focus on presenting your experience, accomplishments, transferable skills, and qualifications in a polished format. Your resume will be structured for readability and designed with applicant tracking systems (ATS) in mind.",
                )}
              />
              <ServiceCard
                time={t("75 min")}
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
                      Common File Stack Streamline Icon:
                      https://streamlinehq.com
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
                quote={t(
                  '"Make a strong first impression with a complete application package."',
                )}
                title={t("Professional Resume & Cover Letter")}
                description={t(
                  "Get a professionally written resume and a customized cover letter designed to complement your career goals. This service helps you communicate your qualifications, highlight relevant experience, and introduce yourself to potential employers with confidence.",
                )}
              />
              <ServiceCard
                time={t("45 min")}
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
                      Fastforward Clock Streamline Icon:
                      https://streamlinehq.com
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
                quote={t(
                  '"Keep your resume current, polished, and ready for new opportunities."',
                )}
                title={t("Resume Update & Revision")}
                description={t(
                  "Already have a resume? We can help refresh and improve it by incorporating recent employment, new skills, certifications, accomplishments, and updated contact information. We will also review formatting, organization, and wording to ensure your resume presents your qualifications professionally.",
                )}
              />
              <ServiceCard
                time={t("45 min")}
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
                quote={t(
                  '"Find opportunities that align with your skills and career goals."',
                )}
                title={t("Personalized Job Search Assistance")}
                description={t(
                  "Receive personalized guidance to help you navigate the job search process. We will discuss your employment goals, identify suitable job opportunities, explore job search platforms, and review strategies for submitting applications and following up with employers. Leave with practical next steps to move your job search forward.",
                )}
              />
              <ServiceCard
                time={t("60 min")}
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
                quote={t('"Prepare with confidence. Interview with purpose."')}
                title={t("Interview Preparation & Practice")}
                description={t(
                  "Get ready to make a positive impression during your next job interview. This session includes guidance on common interview questions, professional communication, answering behavioral questions, presenting your strengths, and interview etiquette. Practice your responses and receive feedback to help you feel more prepared and confident.",
                )}
              />
              <ServiceCard
                className="item-seven"
                time={t("60 min")}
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
                quote={t('"Turn your career goals into a plan of action."')}
                title={t("Career Coaching & Guidance")}
                description={t(
                  "Explore your career interests, identify your strengths, and develop a plan to move toward your professional goals. This personalized session helps you evaluate career options, recognize transferable skills, identify areas for growth, and establish realistic employment or career advancement goals.",
                )}
              />
            </motion.div>
          </div>
        </section>
        <section className="packages-section" id="packages">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }} // fades in and slides up when scrolled into view
            viewport={{ once: true, amount: 0.5 }}
            className="section-heading-container packages-heading"
          >
            <span className="mission-span">{t("All-In-One Bundles")}</span>
            <h2 className="section-heading m-center">
              {t("Comprehensive Career Packages")}
            </h2>
            <p className="section-subheading txt-center">
              {t(
                "Curated multi-session bundles designed to provide total readiness, comprehensive collateral, and",
              )}{" "}
              <br />
              {t("high-impact momentum.")}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            className="packages-content"
          >
            <PackageCard
              className="item-one"
              includedLabel={t("What's Included")}
              tab={t("Foundation Bundle")}
              price={t("$95")}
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
              quote={t(
                '"Everything you need to take your next step toward employment. Start strong and stay prepared."',
              )}
              title={t("Complete Career Package")}
              description={t(
                "Get prepared for your next employment opportunity with our comprehensive Complete Career Package. This service combines essential career tools and personalized guidance to help you present yourself professionally and approach your job search with confidence.",
              )}
              listItems={[
                t("Professional Resume Development"),
                t("Professional Resume & Cover Letter"),
                t("Professional Resume Development"),
                t("Career Coaching & Guidance"),
              ]}
              footerHeading={t("Ideal For:")}
              footerText={t(
                "Individuals entering the workforce, returning to employment, or preparing for a new career opportunity.",
              )}
            />
            <PackageCard
              className="item-two"
              includedLabel={t("What's Included")}
              tab={t("Most Popular")}
              price={t("$125")}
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
              quote={t(
                '"Strengthen your application, prepare for interviews, and move forward with confidence."',
              )}
              title={t("Career Boost Package")}
              description={t(
                "Take your job search to the next level with our Career Boost Package. Designed for individuals who are actively seeking employment or looking to advance their careers, this package provides professional application materials and practical job search preparation.",
              )}
              listItems={[
                t("Professional Resume Development"),
                t("Professional Resume & Cover Letter"),
                t("Interview Preparation & Practice"),
                t("Personalized Job Search Assistance"),
              ]}
              footerHeading={t("Key Takeaway:")}
              footerText={t(
                "Walk away with the tools, preparation, and direction needed to pursue your next employment opportunity.",
              )}
            />
          </motion.div>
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
                  <desc>
                    Payments Streamline Icon: https://streamlinehq.com
                  </desc>
                  <path
                    fill="#000000"
                    d="M13.5 13.5c-0.83335 0 -1.54165 -0.29165 -2.125 -0.875S10.5 11.33335 10.5 10.5s0.29165 -1.54165 0.875 -2.125S12.66665 7.5 13.5 7.5s1.54165 0.29165 2.125 0.875S16.5 9.66665 16.5 10.5s-0.29165 1.54165 -0.875 2.125S14.33335 13.5 13.5 13.5Zm-8 3.5c-0.4125 0 -0.765585 -0.1469 -1.05925 -0.44075C4.146915 16.2656 4 15.9125 4 15.5V5.5c0 -0.4125 0.146915 -0.765665 0.44075 -1.0595C4.734415 4.146835 5.0875 4 5.5 4h16c0.4125 0 0.76565 0.146835 1.0595 0.4405 0.29365 0.293835 0.4405 0.647 0.4405 1.0595v10c0 0.4125 -0.14685 0.7656 -0.4405 1.05925C22.26565 16.8531 21.9125 17 21.5 17H5.5Zm2.5 -1.5h11c0 -0.7 0.24165 -1.29165 0.725 -1.775C20.20835 13.24165 20.8 13 21.5 13V8c-0.7 0 -1.29165 -0.24165 -1.775 -0.725C19.24165 6.79165 19 6.2 19 5.5H8c0 0.7 -0.24165 1.29165 -0.725 1.775C6.79165 7.75835 6.2 8 5.5 8v5c0.7 0 1.29165 0.24165 1.775 0.725 0.48335 0.48335 0.725 1.075 0.725 1.775Zm11.25 4.5H2.5c-0.4125 0 -0.765585 -0.1469 -1.05925 -0.44075C1.146915 19.2656 1 18.9125 1 18.5V7.75c0 -0.2125 0.072335 -0.39065 0.217 -0.5345 0.1445 -0.14365 0.323665 -0.2155 0.5375 -0.2155 0.213665 0 0.391335 0.07185 0.533 0.2155 0.141665 0.14385 0.2125 0.322 0.2125 0.5345V18.5h16.75c0.2125 0 0.39065 0.07235 0.5345 0.217 0.14365 0.1445 0.2155 0.32365 0.2155 0.5375 0 0.21365 -0.07185 0.39135 -0.2155 0.533 -0.14385 0.14165 -0.322 0.2125 -0.5345 0.2125Z"
                    stroke-width="0.5"
                  ></path>
                </svg>
                <span className="mission-span">{t("Payment Options")}</span>
              </div>
              <h2 className="section-heading">
                {t("Convenient & Secure Payment Methods")}
              </h2>
              <p className="section-subheading">
                {t(
                  "We accept direct digital payment methods to make your experience seamless and secure.",
                )}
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
                description={t("Send payment via Zelle")}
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
                description={t("Quick pay via Apple Pay")}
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
                    <desc>
                      Cashapp Streamline Icon: https://streamlinehq.com
                    </desc>
                    <title>Cash App</title>
                    <path
                      d="M23.59 3.475a5.1 5.1 0 0 0 -3.05 -3.05c-1.31 -0.42 -2.5 -0.42 -4.92 -0.42H8.36c-2.4 0 -3.61 0 -4.9 0.4a5.1 5.1 0 0 0 -3.05 3.06C0 4.765 0 5.965 0 8.365v7.27c0 2.41 0 3.6 0.4 4.9a5.1 5.1 0 0 0 3.05 3.05c1.3 0.41 2.5 0.41 4.9 0.41h7.28c2.41 0 3.61 0 4.9 -0.4a5.1 5.1 0 0 0 3.06 -3.06c0.41 -1.3 0.41 -2.5 0.41 -4.9v-7.25c0 -2.41 0 -3.61 -0.41 -4.91zm-6.17 4.63 -0.93 0.93a0.5 0.5 0 0 1 -0.67 0.01 5 5 0 0 0 -3.22 -1.18c-0.97 0 -1.94 0.32 -1.94 1.21 0 0.9 1.04 1.2 2.24 1.65 2.1 0.7 3.84 1.58 3.84 3.64 0 2.24 -1.74 3.78 -4.58 3.95l-0.26 1.2a0.49 0.49 0 0 1 -0.48 0.39H9.63l-0.09 -0.01a0.5 0.5 0 0 1 -0.38 -0.59l0.28 -1.27a6.54 6.54 0 0 1 -2.88 -1.57v-0.01a0.48 0.48 0 0 1 0 -0.68l1 -0.97a0.49 0.49 0 0 1 0.67 0c0.91 0.86 2.13 1.34 3.39 1.32 1.3 0 2.17 -0.55 2.17 -1.42 0 -0.87 -0.88 -1.1 -2.54 -1.72 -1.76 -0.63 -3.43 -1.52 -3.43 -3.6 0 -2.42 2.01 -3.6 4.39 -3.71l0.25 -1.23a0.48 0.48 0 0 1 0.48 -0.38h1.78l0.1 0.01c0.26 0.06 0.43 0.31 0.37 0.57l-0.27 1.37c0.9 0.3 1.75 0.77 2.48 1.39l0.02 0.02c0.19 0.2 0.19 0.5 0 0.68z"
                      fill="#000000"
                      stroke-width="1"
                    ></path>
                  </svg>
                }
                title="Cash App"
                description={t("Pay directly via Cash App")}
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
                {t(
                  "Payment is due upon booking confirmation or service agreement.",
                )}
              </label>
            </div>
          </div>
        </section>
        <section className="testimonials-section" id="testimonials">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            className="testimonials-heading-wrapper"
          >
            <span className="mission-span">{t("Testimonials")}</span>
            <h2 className="section-heading">
              {t("Employment Success Stories")}
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="testimonials-grid"
          >
            <TestimonialCard
              title={t("From Challenges to a New Career")}
              story={t(
                "With determination and a willingness to embrace new opportunities, Natasha worked closely with the Employment Specialist to overcome employment barriers. Through personalized job leads, interview preparation, and professional attire assistance, she secured employment just six days after her initial meeting. Today, she works at the front desk of a resort hotel, building confidence, gaining experience, and looking forward to career advancement.",
              )}
              quote={t(
                "“I am deeply grateful to Ms.Nelly for believing in me and helping me every step of the way.”",
              )}
            />
            <TestimonialCard
              title={t("A New Direction, A Stronger Future")}
              story={t(
                "After losing his employment as a professional truck driver, this client decided to pursue a new career in Information Technology. With guidance from the Employment Specialist, he secured full tuition assistance and successfully completed a six-week Network Security Technician program. When entry-level IT opportunities proved challenging, he reassessed his options and returned to his previous career path. With assistance reinstating his CDL, he secured a trucking position in Philadelphia, earning an average of $2,500–$2,800 per week.",
              )}
              takeaway={t(
                "A powerful reminder that career paths can change, and persistence can open doors to new opportunities.",
              )}
            />
            <TestimonialCard
              title={t("Building Stability Through Employment")}
              story={t(
                "M.P. accepted an opportunity to join SRC's Community Care Cleaning Crew, working two hours daily while continuing to pursue additional employment opportunities. With ongoing employment guidance, an updated resume, and job leads, she remained committed to advancing her career. In December 2025, she successfully transitioned into a part-time position with The Salvation Army, with the potential for full-time employment.",
              )}
              takeaway={t(
                "Her journey reflects how even a small employment opportunity can become the foundation for long-term professional growth.",
              )}
            />
            <TestimonialCard
              title={t("Turning Opportunities Into Lasting Change")}
              story={t(
                "Through personalized employment support, consistent follow-ups, and access to professional resources, clients are empowered to take meaningful steps toward financial independence and career advancement. From preparing resumes and connecting with employers to securing job opportunities and overcoming employment barriers, each success represents the impact of individualized career guidance and continued encouragement.",
              )}
            />
          </motion.div>
        </section>
        <section className="connections-section" id="contact">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            className="connections-heading-wrapper"
          >
            <span className="mission-span">{t("Get In Touch")}</span>
            <h2 className="section-heading">{t("Our Connections")}</h2>
            <p className="section-subheading">
              {t(
                "Take your next step today. Reach out directly or submit your inquiry to schedule a consultation.",
              )}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            className="connections-content"
          >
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
                      {t("Direct Communication")}
                    </h4>
                    <p className="communication-card-sub">
                      {t("Nelixsa Colon, Career Consultant")}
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
                      <p className="communication-item-text-line">
                        {t("Direct Phone")}
                      </p>
                      <p className="communication-item-text-line-secondary">
                        {t("Phone: 321-424-0017")}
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
                        {t("Official Email")}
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
                      <p className="communication-item-text-line">
                        {t("Linktree Hub")}
                      </p>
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
                    {t("Flexible Consultations")}
                  </p>
                  <p className="connections-label-text-line-secondary">
                    {t(
                      "Virtual & structured appointments available to accommodate your work hours.",
                    )}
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
                    {t("Online Intake & Booking")}
                  </label>
                  <label
                    htmlFor="consultation-form"
                    className="consultaion-label-two"
                  >
                    {t("Confidential & Secure")}
                  </label>
                </div>
                <div className="consultation-card-text">
                  <h4 className="consultation-card-heading">
                    {t("Start with Our Consultation Form")}
                  </h4>
                  <p className="consultation-card-description">
                    {t(
                      "Ready to take your next career step? Complete our quick Google Form intake questionnaire to share your goals and schedule your personalized consultation.",
                    )}
                  </p>
                </div>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdLg8M94yf66gkDk82bHrQBCAA-BmrMD5ljZRzSkDsoecc27g/viewform"
                  target="_blank" // Opens the link in a new tab
                  rel="noopener noreferrer"
                  className="consultation-card-button"
                >
                  {t("Book a Consultation")}
                </a>
                <label htmlFor="consultation-form" className="label-small">
                  {t("Opens securely via Google Forms in a new tab.")}
                </label>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer t={t} />
    </div>
  );
}
