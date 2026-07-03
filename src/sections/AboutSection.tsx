import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';


const decorativeImages = [
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Moon icon',
    className: 'w-[120px] sm:w-[160px] md:w-[210px] absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%]',
    delay: 0.1, x: -80, y: 0,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: '3D object',
    className: 'w-[100px] sm:w-[140px] md:w-[180px] absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]',
    delay: 0.25, x: -80, y: 0,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Lego icon',
    className: 'w-[120px] sm:w-[160px] md:w-[210px] absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%]',
    delay: 0.15, x: 80, y: 0,
  },
  {
    src: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: '3D group',
    className: 'w-[130px] sm:w-[170px] md:w-[220px] absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]',
    delay: 0.3, x: 80, y: 0,
  },
];

const aboutParagraphs = [
  "Full-Stack Developer and AI Engineer building scalable solutions with AI using React.js, FastAPI, and Hugging Face. Experienced in NLP pipelines, REST backends, and data structures.",
  "Currently pursuing my B.Tech in Computer Science and Engineering (AI Specialization) at Galgotias University, Greater Noida (Expected 2028).",
  "I am dedicated to providing innovative software solutions that empower businesses to scale and grow, leveraging modern technologies to turn complex problems into seamless digital experiences."
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen relative flex items-center justify-center px-5 sm:px-8 md:px-10 py-32"
    >
      {/* Decorative corner images */}
      {decorativeImages.map((img) => (
        <FadeIn key={img.alt} delay={img.delay} x={img.x} y={img.y} duration={0.9} className={img.className}>
          <img src={img.src} alt={img.alt} className="w-full h-auto" />
        </FadeIn>
      ))}

      {/* Content */}
      <div className="flex flex-col items-center z-10">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <div className="flex flex-col gap-6 max-w-[650px]">
            {aboutParagraphs.map((text, idx) => (
              <AnimatedText
                key={idx}
                text={text}
                className="text-[#D7E2EA] font-medium text-center leading-relaxed"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
              />
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}
