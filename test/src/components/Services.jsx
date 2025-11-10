import Navbar from './navbar_contact';
import './Services.css';
import Hero from './Hero';
import {motion} from "motion/react"


const Services = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <div className='about-us'>
                <p>
                    Incepted in 2015, SVR Aqueous Solutions is a leading manufacturer, trader, wholesaler and service provider providing Water Treatment, Water Softener, Water ATM, Water Cooler and much more. 
                    Our claim to success is hallmarked by the offered quality products that gained us huge recognizance. 
                    We are working towards development through a dynamic team of people to meet the most stringent requirements of customers.
                </p>
            </div>
            <div id="services" style={container}>
            {show_services.map(([title, hueA, hueB], i) => (
                <Card i={i} title={title} hueA={hueA} hueB={hueB} key={title} />
            ))}
        </div>
        </>
    )
}

function Card({ title, hueA, hueB, i }) {
    const background = `linear-gradient(306deg, ${hue(hueA)}, ${hue(hueB)})`

    return (
        <motion.div
            className={`card-container-${i}`}
            style={cardContainer}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ amount: 0.8 }}
        >
            <div style={{ ...splash, background }} />
            <motion.div style={card} variants={cardVariants} className="card">
                 <h2 style={cardText}>{title}</h2>
            </motion.div>
        </motion.div>
    );
}

const cardVariants =  {
  offscreen: {
    y: 300,
  },
  onscreen: {
    y: 50,
    rotate: -10,
    transition: {
      type: "spring",
      bounce: 0.4,
      duration: 0.8,
    },
  },
};
const hue = (h) => `hsl(${h}, 100%, 50%)`;

const container = {
  margin: "100px auto",
  maxWidth: 500,
  paddingBottom: 100,
  width: "100%",
};

const cardContainer = {
  overflow: "hidden",
  display: "flex",
  justifyContent: "center",
  alignItems: "left",
  position: "relative",
  paddingTop: 20,
  marginBottom: -120,
};

const splash = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  clipPath: `path("M 0 303.5 C 0 292.454 8.995 285.101 20 283.5 L 460 219.5 C 470.085 218.033 480 228.454 480 239.5 L 500 430 C 500 441.046 491.046 450 480 450 L 20 450 C 8.954 450 0 441.046 0 430 Z")`,
};

const card = {
  fontSize: 164,
  width: 300,
  height: 430,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 20,
  background: "#f5f5f5",
  boxShadow:
    "0 0 1px hsl(0deg 0% 0% / 0.075), 0 0 2px hsl(0deg 0% 0% / 0.075), 0 0 4px hsl(0deg 0% 0% / 0.075), 0 0 8px hsl(0deg 0% 0% / 0.075), 0 0 16px hsl(0deg 0% 0% / 0.075)",
  transformOrigin: "10% 60%",
};

const cardText = {
  fontSize: "1.5rem",
  fontWeight: 600,
  textAlign: "center",
  color: "#333",
  padding: "0 20px",
};

const show_services = [
  [" Up to 3 maintenance visits", 340, 10],
  ["🍊 Annual filter replacement", 20, 40],
  ["🍋 Genuine spare parts", 60, 90],
  ["🍐 A legacy of trust & quality", 80, 120],
];

export default Services;