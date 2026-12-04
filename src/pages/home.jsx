
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
// skill section icons
import {
  Code,
  Palette,
  FileCode2,
  Wind,
  Target,
  Video,
  ChartNoAxesCombined,
  Globe
} from "lucide-react";
// project section icons
import {
  Megaphone,
  UsersRound,
  Settings
} from "lucide-react";
// contact section icons
import { Mail,Phone,MapPin } from "lucide-react";

import ShimmerButton from "../components/animations/shinner_button";
import KineticText from "../components/animations/kinetic_text";
import Particles from "../components/animations/Bg_Particles";
import ScrollVelocity from "../components/animations/ScrollVelocity";
import MotionCarousel from "../components/animations/MotionCarousal";
import FlipCard from "../components/animations/FlipCard";

// ================= HOME COMPONENT =================

function Home() {

  const formRef = useRef(null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setStatus("");

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setStatus("Message sent successfully! I\u0027ll contact you soon.");
        formRef.current.reset();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("Message failed to send. Please try again.");
      })
      .finally(() => setSending(false));
  };

useEffect(() => {
  const elements = document.querySelectorAll(
    ".animate-left, .animate-right"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle(
          "show",
          entry.isIntersecting
        );
      });
    },
    {
      threshold: 0.2,
    }
  );

  elements.forEach((element) => observer.observe(element));

  return () => {
    observer.disconnect();
  };
}, []);

  return (
    <>
      {/* HERO SECTION */}

      <section
        id="hero_section"
        className="min-h-screen w-full max-w-full box-border theme-section relative isolate overflow-hidden flex flex-col lg:flex-row items-center justify-center pt-36 sm:pt-40 lg:pt-20 px-4 sm:px-8 sm:py-20 md:px-12 lg:px-20 gap-6 lg:gap-0 bg-[#232F49]"
      >
        {/* PARTICLES BACKGROUND */}

        <Particles quantity={150} color="#000000" />

        {/* LEFT SIDE */}

        <div className="relative z-10 p-4 sm:p-6 lg:p-10 w-full lg:w-1/2 text-center lg:text-left animate-left">

          <p className="text-[#F99F84] text-4xl sm:text-5xl md:text-6xl xl:text-7xl mb-3 font-medium">
            Hello, I'm
          </p>

          <h1 className="heading text-[#F99F84] text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold mb-4">
            <KineticText text="Abdullah Aqib." />
          </h1>

          <p className="paragraph text-white my-6 sm:my-8 lg:my-10 text-base sm:text-lg md:text-xl xl:text-2xl leading-relaxed">
            I help businesses stand out and grow online through strategic digital marketing and modern web development.
            From engaging social media campaigns to high-performing, responsive websites,
            I create digital experiences that drive results, enhance user engagement, and bring ideas to life.
          </p>

          <a href="#contact" className="inline-block mb-3 sm:mb-0">
            <ShimmerButton className="mr-3 sm:mr-7 text-white">
              Get In Touch
            </ShimmerButton>
          </a>

          <a href="#projects" className="inline-block mb-3 sm:mb-0">
            <ShimmerButton className=" text-white">
              View Projects
            </ShimmerButton>
          </a>

        </div>

        {/* RIGHT SIDE */}

        <div className="relative z-10 p-4 sm:p-6 lg:p-10 w-full lg:w-1/2 animate-right">

          <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[min(30rem,42vw)] lg:h-[min(30rem,42vw)] mx-auto rounded-full bg-[#374256] p-2 hover:shadow-white hover:shadow-xl transition-transform duration-300 hover:scale-105">

            <img
              src="/my_photo.png"
              alt="My Picture"
              className="w-full h-full rounded-full object-cover"
            />

          </div>

        </div>

      </section>

      {/* ABOUT ME SECTION */}

      <section
        id="about_me"
        className="bg-[#374256] min-h-screen theme-section flex flex-col lg:flex-row items-center pt-10 px-4 sm:px-6 lg:px-20 gap-6 sm:gap-10"
      >

        {/* LEFT SIDE - IMAGE */}

        <div className="animate-left w-full lg:w-1/2 flex justify-center py-6 sm:py-10">

          <img
            src="/About-photo.png"
            alt="My Picture"
            className="w-full max-w-[300px] sm:max-w-[380px] md:max-w-[440px] lg:max-w-[560px] xl:max-w-[620px]
           sm:h-72 md:h-[340px] lg:h-[440px] xl:h-[650px] rounded-xl object-cover bg-[#232F49]
            hover:shadow-white transition-shadow duration-300 hover:shadow-xl"/>

        </div>

        {/* RIGHT SIDE - CONTENT */}

        <div className="animate-right w-full lg:w-1/2 py-6 sm:py-10">

          <h1 className="heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F99F84] my-5">
            <KineticText text={"About me"}/>
          </h1>

          <p className="paragraph text-base sm:text-lg lg:text-2xl py-4 sm:py-5 text-white leading-relaxed">
            I'm a Computer Science student with a passion for web development and digital marketing.
            I enjoy building modern, responsive, and user-friendly websites using HTML, CSS, JavaScript, and Tailwind CSS.
            I also work with WordPress to create and manage websites, focusing on clean designs, functionality, and smooth user experiences.
          </p>

          <p className="paragraph text-base sm:text-lg lg:text-2xl py-4 sm:py-5 text-white leading-relaxed">
            Alongside web development, I'm interested in digital marketing, including social media management, and paid advertising.
            I enjoy exploring new technologies, learning creative strategies, and finding effective ways to help businesses grow online.
            My goal is to combine technical and marketing skills to build meaningful digital experiences and deliver real value.
          </p>

        </div>

      </section>

      {/*====================== Skill section =========================== */}


    
{/* SKILLS SECTION */}

{/* SKILLS SECTION */}

<section
  id="skills"
  className="fade-effect show min-h-screen theme-section overflow-hidden pt-24 sm:pt-28 lg:pt-30 pb-10 px-4 sm:px-6 bg-[#232F49]"
>

  <div className="max-w-7xl mx-auto">

    {/* HEADING */}

    <div className="text-center mb-10 animate-left">

      <h1 className="heading text-3xl sm:text-4xl lg:text-5xl text-[#F99F84] font-bold">
        <KineticText text="Skills & Expertise" />
      </h1>

      <p className="text-white max-w-xl mx-auto mt-5 text-base leading-7 animate-right">
        I combine creativity, strategy, and technology to help
        businesses build a strong digital presence through modern
        web development and digital marketing.
      </p>

    </div>

    {/* FIRST ROW */}

    <div className="mb-5">

      <ScrollVelocity
        direction={1}
        baseVelocity={20}
        className="flex gap-3 py-3"
      >

        {/* HTML */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <Code size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">HTML5</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Building structured and accessible website layouts using HTML5.
          </p>

        </div>

        {/* CSS */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <Palette size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">CSS3</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Designing attractive and responsive websites with modern styling.
          </p>

        </div>

        {/* JAVASCRIPT */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <FileCode2 size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">JavaScript</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Adding interactive elements and dynamic functionality to websites.
          </p>

        </div>

        {/* TAILWIND */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <Wind size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">Tailwind CSS</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Creating modern and responsive interfaces with utility-first CSS.
          </p>

        </div>

      </ScrollVelocity>

    </div>

    {/* SECOND ROW */}

    <div>

      <ScrollVelocity
        direction={-1}
        baseVelocity={20}
        className="flex gap-3 py-3"
      >

        {/* META ADS */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <Target size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">Meta Ads</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Creating Facebook and Instagram ad campaigns for brand awareness and lead generation.
          </p>

        </div>

        {/* TIKTOK ADS */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <Video size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">TikTok Ads</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Developing creative video advertising campaigns to reach relevant TikTok audiences.
          </p>

        </div>

        {/* GOOGLE ADS */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <ChartNoAxesCombined size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">Google Ads</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Creating targeted search campaigns to connect businesses with potential customers.
          </p>

        </div>

        {/* WORDPRESS */}

        <div className="w-[82vw] sm:w-[60vw] md:w-[calc((100vw-3rem)/2)] lg:w-[calc((100vw-3rem)/3)] shrink-0 bg-[#374256] border border-[#374256] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

          <div className="w-16 h-16 bg-[#232F49] rounded-xl flex items-center justify-center mb-5">
            <Globe size={48} strokeWidth={1.8} color="#F99F84" />
          </div>

          <h2 className="text-xl font-bold text-white mb-3">WordPress</h2>

          <p className="text-[#F99F84] text-sm leading-6">
            Building and customizing websites using WordPress themes and plugins.
          </p>

        </div>

      </ScrollVelocity>

    </div>

  </div>

</section>

      {/* services---------------------------- */}

      {/* SERVICES SECTION */}

    

<section
  id="services"
  className="min-h-screen bg-[#374256] theme-section pt-24 sm:pt-28 lg:pt-30 pb-16 px-4 sm:px-6">
  <div className="max-w-7xl mx-auto">

    {/* HEADING */}
    <div className=" animate-left text-center mb-10">

      <h1 className="heading text-3xl sm:text-4xl lg:text-5xl text-[#F99F84] font-bold">
        < KineticText text={"Services"}/>
      </h1>

      <p className=" animate-right text-white mt-3">
        Professional digital solutions to grow your business.
      </p>
    </div>

    {/* MOTION CAROUSEL */}
    <MotionCarousel
      loop={true}
      slides={[
        /* CARD 1 */
        <div className="service-card bg-[#232F49] p-5 sm:p-7 rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-5">
            <Globe size={48} strokeWidth={1.8} color="#F99F84" />
          </div>
          <h2 className="text-xl text-white font-bold mb-3">
            Website Design & Development
          </h2>
          <p className="text-[#F99F84] leading-relaxed mb-6">
            Modern, responsive and professional websites designed
            to build your online presence.
          </p>
          <a href="#contact" className="text-[#F99F84] font-semibold hover:text-white transition-colors duration-300">
            Get in Touch →
          </a>
        </div>,

        /* CARD 2 */
        <div className="service-card bg-[#232F49] p-5 sm:p-7 rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-5">
            <Megaphone size={48} strokeWidth={1.8} color="#F99F84" />
          </div>
          <h2 className="text-xl text-white font-bold mb-3">Google Ads</h2>
          <p className="text-[#F99F84] leading-relaxed mb-6">
            Target potential customers through strategic Google
            advertising campaigns.
          </p>
          <a href="#contact" className="text-[#F99F84] font-semibold hover:text-white transition-colors duration-300">
            Get in Touch →
          </a>
        </div>,

        /* CARD 3 */
        <div className="service-card bg-[#232F49] p-5 sm:p-7 rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-5">
            <UsersRound size={48} strokeWidth={1.8} color="#F99F84" />
          </div>
          <h2 className="text-xl text-white font-bold mb-3">Meta Ads</h2>
          <p className="text-[#F99F84] leading-relaxed mb-6">
            Reach the right audience and generate leads through
            Facebook and Instagram advertising.
          </p>
          <a href="#contact" className="text-[#F99F84] font-semibold hover:text-white transition-colors duration-300">
            Get in Touch →
          </a>
        </div>,

        /* CARD 4 */
        <div className="service-card bg-[#232F49] p-5 sm:p-7 rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-5">
            <Target size={48} strokeWidth={1.8} color="#F99F84" />
          </div>
          <h2 className="text-xl text-white font-bold mb-3">TikTok Ads</h2>
          <p className="text-[#F99F84] leading-relaxed mb-6">
            Promote your brand with engaging TikTok ad campaigns
            that connect with your audience.
          </p>
          <a href="#contact" className="text-[#F99F84] font-semibold hover:text-white transition-colors duration-300">
            Get in Touch →
          </a>
        </div>,

        /* CARD 5 */
        <div className="service-card bg-[#232F49] p-5 sm:p-7 rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-5">
            <Settings size={48} strokeWidth={1.8} color="#F99F84" />
          </div>
          <h2 className="text-xl text-white font-bold mb-3">
            WordPress Development
          </h2>
          <p className="text-[#F99F84] leading-relaxed mb-6">
            Build and customize WordPress websites according
            to your business needs.
          </p>
          <a href="#contact" className="text-[#F99F84] font-semibold hover:text-white transition-colors duration-300">
            Get in Touch →
          </a>
        </div>,

        /* CARD 6 */
        <div className="service-card bg-[#232F49] p-5 sm:p-7 rounded-2xl shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
          <div className="mb-5">
            <ChartNoAxesCombined size={48} strokeWidth={1.8} color="#F99F84" />
          </div>
          <h2 className="text-xl text-white font-bold mb-3">
            Social Media Management
          </h2>
          <p className="text-[#F99F84] leading-relaxed mb-6">
            Manage your social media presence with consistent
            content and strategic planning.
          </p>
          <a href="#contact" className="text-[#F99F84] font-semibold hover:text-white transition-colors duration-300">
            Get in Touch →
          </a>
        </div>,
      ]}
    />

  </div>
</section>


      
{/* Projects Section */}
<section
  id="projects"
  className="fade-in-out show min-h-screen theme-section justify-center px-4 sm:px-6 md:px-12 lg:px-20 pt-24 sm:pt-28 lg:pt-30 pb-16 bg-[#232F49]"
>
  {/* Heading */}
  <div className="text-center mb-12">
    <h2 className="animate-left text-3xl sm:text-4xl font-bold text-[#F99F84] heading">
      <KineticText text={"My Projects"}/>
    </h2>

    <p className=" animate-right text-white mt-3">
      Explore my work and creative projects.
    </p>
  </div>

  {/* Project Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto overflow-hidden">

    {/* Portfolio Website */}
    <FlipCard
      image="/portfolio image.png"
      title="Portfolio Website"
      description="This is my personal portfolio, showcasing my approach to creating modern, responsive, and user-friendly websites."
      github="YOUR_PORTFOLIO_GITHUB_LINK"
      live="https://portfolio-2wig-one.vercel.app/"
    />

    {/* Quiz Website */}
    <FlipCard
      image="/Quiz app.png"
      title="Quiz Website"
      description="An interactive quiz website featuring multiple-choice questions, score tracking and a user-friendly interface."
      github="YOUR_QUIZ_GITHUB_LINK"
      live="https://quiz-app-abduallah2.vercel.app/"
    />

  </div>
</section>


{/* Contact Section-------------------------------------- */}
<section
  id="contact"
  className="min-h-screen bg-[#374256] theme-section pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 px-4 sm:px-6"
>
  <div className="max-w-6xl mx-auto">

    {/* CENTER HEADING */}
    <div className="text-center mb-16 animate-left">

      <h1 className="animate-left text-[#F99F84] heading flex flex-wrap gap-2 justify-center text-3xl sm:text-4xl lg:text-5xl font-bold mb-5">
        <KineticText text={"Have a project in mind? Let’s build it."} />        
      </h1>

      <p className=" animate-right text-white max-w-2xl mx-auto">
        Let's connect and work together
        to bring your ideas to life.
      </p>

    </div>

    {/* MAIN CONTENT */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 xl:gap-40 items-center">

      {/* LEFT SIDE: FIELDS */}
      <form ref={formRef} onSubmit={sendEmail} className="animate-left text-white">

        {/* First Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">

          <div>
            <label className="block mb-2 font-semibold">
              First Name
            </label>
            <input
              type="text"
              placeholder="Enter first name"
              name="first_name"
              required
              className="w-full p-3 rounded-2xl bg-[#232F49] text-white border-0 outline-none focus:border-b-2 focus:border-[#F99F84] focus:ring-0 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Last Name
            </label>
            <input
              type="text"
              placeholder="Enter last name"
              name="last_name"
              required
              className="w-full p-3 rounded-2xl bg-[#232F49] text-white border-0 outline-none focus:border-b-2 focus:border-[#F99F84] focus:ring-0 transition-all duration-300"
            />
          </div>

        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">

          <div>
            <label className="block mb-2 font-semibold">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              required
              className="w-full p-3 rounded-2xl bg-[#232F49] text-white border-0 outline-none focus:border-b-2 focus:border-[#F99F84] focus:ring-0 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              name="phone"
              required
              className="w-full p-3 rounded-2xl bg-[#232F49] text-white border-0 outline-none focus:border-b-2 focus:border-[#F99F84] focus:ring-0 transition-all duration-300"
            />
          </div>

        </div>

        {/* Message */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Your Message
          </label>

          <textarea
            rows="5"
            placeholder="Write your message here..."
            name="message"
            className="w-full p-3 rounded-2xl bg-[#232F49] text-white border-0 outline-none resize-none focus:border-b-2 focus:border-[#F99F84] focus:ring-0 transition-all duration-300"
          ></textarea>
        </div>

        {/* Button */}
        <div className="flex justify-start pt-3">
          <ShimmerButton type="submit" disabled={sending} className="bg-[#B2192B] text-white hover:bg-[#F99F84]">
            {sending ? "Sending..." : "Hire ME →"}
          </ShimmerButton>
        </div>

        {status && <p role="status" className="mt-4 text-[#F99F84]">{status}</p>}

      </form>

      {/* RIGHT SIDE: SIMPLE CONTACT INFO */}
      <div className="animate-right text-white md:pl-6 lg:pl-12 space-y-8 sm:space-y-12">

        {/* Email */}
        <div>
          <h3 className="text-xl font-bold flex items-center gap-3">
            <Mail size={20} strokeWidth={1.8} />
             Email
          </h3>
          <p className="text-[#F99F84] mt-2">
            abdullahaqib45@gmail.com
          </p>
        </div>

        {/* Phone */}
       <div>
          <h3 className="text-xl font-bold flex items-center gap-3">
            <Phone size={20} strokeWidth={1.8} />
              Phone
          </h3>
          <p className="text-[#F99F84] mt-2">
            +923207343227
          </p>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-xl font-bold flex items-center gap-3">
            <MapPin size={20} strokeWidth={1.8} />
              Location
          </h3>
          <p className="text-[#F99F84] mt-2">
            Gujranwala, Pakistan
          </p>
        </div>

      </div>

    </div>
  </div>
</section>

    </>
  );
}

export default Home;
