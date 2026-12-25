import leviathan from "@assets/projects/leviathan/logo.jpg";
import competitionRov from "@assets/projects/leviathan/competition.jpg";
import researchRov from "@assets/projects/leviathan/research.jpg";
import leviathanSimulation from "@assets/projects/leviathan/simulation.jpg";
import aperture from "@assets/projects/aperture/logo.png";
import apertureRobot from "@assets/projects/aperture/robot.png";
import okeanos from "@assets/projects/okeanos/logo.png";
import okeanosMap from "@assets/projects/okeanos/fleet-map.png";
import forks from "@assets/projects/forks/logo.svg";
import forksHomepage from "@assets/projects/forks/homepage.png";
import clearSkin from "@assets/projects/clearskin/logo.jpg";
import clearSkinResults from "@assets/projects/clearskin/demo-results.png";
import ztl from "@assets/projects/ztl/logo.png";
import ztlHomepage from "@assets/projects/ztl/atlanta-homepage.png";
import medMinder from "@assets/projects/medminder/logo.png";
import medMinderScan from "@assets/projects/medminder/scan-prescription.png";

import pentosLogo from "@assets/projects/pentos/logo.png";
import doryLogo from "@assets/projects/dory/logo.png";
import doryWorkbench from "@assets/projects/dory/workbench.jpg";
import dorySchematic from "@assets/projects/dory/schematic.png";
import printer from "@assets/projects/pentos/printer.jpg";
import cad from "@assets/projects/pentos/cad.png";
import drive from "@assets/projects/pentos/drive.jpg";
import simulation from "@assets/projects/pentos/simulation.png";
import front from "@assets/projects/dory/front.png";
import back from "@assets/projects/dory/back.png";

export interface ProjectPhoto {
  src: ImageMetadata;
  alt: string;
  caption: string;
  fit?: "contain" | "cover";
  position?: string;
  background?: string;
}

export interface Project {
  id: string;
  year: number;
  name: string;
  category: string;
  image: ImageMetadata;
  // Optional crop for extracting the symbol from a wide wordmark.
  logoWidth?: number;
  logoCrop?: string;
  role?: string;
  award?: string;
  photos: [ProjectPhoto, ...ProjectPhoto[]];
  description: string[];
  links: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: "pentos",
    year: 2026,
    name: "Pentos",
    category: "Five-Axis 3D Printing",
    image: pentosLogo,
    logoWidth: 420,
    logoCrop: "--width:400%",
    photos: [
      {
        src: printer,
        caption: "Pentos printing at an angle.",
        alt: "Pentos printing with the bed tilted",
      },
      {
        src: cad,
        caption: "My Ender 3 redesign in CAD.",
        fit: "contain",
        background: "#ebebeb",
        alt: "CAD model of my modified Ender 3 V2",
      },
      {
        src: drive,
        caption: "A closer look at how the bed tilts.",
        alt: "Belt drive for the tilting platform",
      },
      {
        src: simulation,
        caption: "Previewing a print in Pentos Slicer.",
        fit: "contain",
        background: "#1a1a1a",
        alt: "Five-axis motion preview in Pentos Slicer",
      },
    ],
    description: [
      "For my physics research at NCSSM, I set out to make five-axis 3D printing more accessible to people who already own a desktop printer. I fitted an Ender 3 V2 with a bed that tilts and rotates and adapted the Klipper configuration to control both axes.",
      "I also wrote Pentos Slicer, a free and open-source Python slicer licensed under the GNU GPL v3. It supports both planar and nonplanar slicing, so you can print in flat layers or follow the curves of a part.",
    ],
    links: [
      { url: "https://pentos.evankim.me/", label: "Project website" },
      { url: "https://github.com/Evanston09/pentos", label: "Printer" },
      { url: "https://github.com/Evanston09/pentos-slicer", label: "Slicer" },
    ],
  },
  {
    id: "dory",
    year: 2026,
    name: "Dory",
    category: "Underwater Robotics",
    image: doryLogo,
    logoWidth: 720,
    logoCrop:
      "mix-blend-mode:screen;--width:555%;--clip: inset(0 46.8% 0 39.6%);--transform:translate(-37.4%, -21%)",
    photos: [
      {
        src: doryWorkbench,
        caption: "Dory on my workbench after assembly.",
        alt: "Dory’s circular green circuit board on a blue soldering mat",
        position: "50% 75%",
      },
      {
        src: front,
        caption: "How I laid out the components on Dory.",
        alt: "Component side of the circular Dory PCB",
      },
      {
        src: back,
        caption: "Our team logo on the back of the board.",
        alt: "Reverse side of Dory with the NCSSM Robotics logo",
      },
      {
        src: dorySchematic,
        caption: "Dory’s circuit schematic.",
        alt: "Dory PCB schematic showing the ESP32-S3, power converters, sensor connections and servo output",
        fit: "contain",
        background: "#fff",
      },
    ],
    description: [
      "I designed and assembled Dory, a custom circuit board for Team Leviathan’s autonomous profiling float. It combines power regulation, sensor connections, and servo control on one board. I also wrote the ESP32-S3 firmware in C to transmit sensor readings and receive commands wirelessly.",
    ],
    links: [
      {
        url: "https://github.com/MATE-Leviathan/dory",
        label: "Board and firmware",
      },
    ],
  },

  {
    name: "Team Leviathan",
    role: "CEO",
    links: [
      { label: "View project", url: "https://github.com/MATE-Leviathan" },
    ],
    category: "MATE Robotics",
    description: [
      "I lead a 20-person team building an autonomous profiling float and two remotely operated vehicles, one for the Ranger Class of the MATE ROV Competition and one for mapping the bottom of Lake James. I use ROS 2 for all robot operations and also work on the robots’ electrical systems. I recreated our practice pool in HoloOcean so drivers can train in simulation.",
    ],
    id: "leviathan",
    year: 2026,
    image: leviathan,
    photos: [
      {
        src: competitionRov,
        caption: "Testing the gripper on our Ranger Class competition ROV.",
        alt: "Purple and green competition ROV with its gripper open on the workbench",
        fit: "contain",
      },
      {
        src: researchRov,
        caption: "Inside our research ROV for mapping Lake James.",
        alt: "Research ROV with its electronics exposed below two thrusters",
      },
      {
        src: leviathanSimulation,
        caption: "Our ROV in the practice pool I recreated in HoloOcean.",
        alt: "Rear view of the simulated ROV above the blue tiles of the pool floor",
      },
    ],
    logoWidth: 256,
    logoCrop: "clip-path:ellipse(42% 43% at 49% 49.5%)",
  },
  {
    name: "Aperture Science #5064",
    role: "Co-Captain & Software Lead",
    links: [{ label: "View project", url: "https://apertureftc.org" }],
    category: "FTC Robotics",
    description: [
      "I help manage the team, build the robot, and lead software development. I write all the code for our robot and team website. I built custom Java bindings for Rerun so we can replay matches. I also developed curriculum materials to help more students in Western North Carolina learn robotics and programming.",
    ],
    id: "aperture",
    year: 2025,
    image: aperture,
    photos: [
      {
        position: "50% 62%",
        src: apertureRobot,
        caption: "What a cool robot!",
        alt: "Aperture Science’s blue and black FTC robot on the playing field",
      },
    ],
  },
  {
    name: "Okeanos",
    links: [
      { label: "View project", url: "https://devpost.com/software/okeanos" },
    ],
    category: "Computer Vision",
    award: "Ingenuity Grand Award · NCSSM SMathHacks 2026",
    description: [
      "Okeanos is a network that collects crowdsourced data on marine debris and maps it for further analysis. I built the entire frontend and the object detection pipeline. The system was verified in HoloOcean simulations.",
    ],
    id: "okeanos",
    year: 2026,
    image: okeanos,
    photos: [
      {
        src: okeanosMap,
        caption: "Tracking marine debris across the fleet.",
        alt: "Okeanos map showing boat locations, detection counts, and a selected boat’s camera feed",
        fit: "contain",
      },
    ],
  },
  {
    name: "Forks",
    links: [{ label: "View project", url: "https://ncssmforks.com" }],
    category: "Campus Game",
    description: [
      "I develop and maintain the website for Forks, a campus-wide game at NCSSM. The site assigns targets, sends email notifications, and updates the leaderboard as organizers confirm eliminations.",
    ],
    id: "forks",
    year: 2026,
    image: forks,
    photos: [
      {
        src: forksHomepage,
        caption: "The front door to Forks.",
        alt: "Forks homepage with a fork stuck in a dorm room door",
        fit: "contain",
      },
    ],
  },
  {
    name: "ClearSkin AI",
    links: [
      { label: "View project", url: "https://github.com/Evanston09/dermasnap" },
    ],
    category: "Mobile App",
    award: "2nd place · Congressional App Challenge, NC-08 · 2025",
    description: [
      "I built a mobile app that uses a custom YOLOv8 model to help users track acne.",
    ],
    id: "clearSkin",
    year: 2025,
    image: clearSkin,
    photos: [
      {
        src: clearSkinResults,
        caption: "A closer look at the scan results.",
        alt: "ClearSkin AI scan details showing a cheek photo and 17 detected spots",
        fit: "contain",
      },
    ],
  },
  {
    name: "MedMinder",
    links: [
      {
        label: "View project",
        url: "https://devpost.com/software/medminder-bndvgt",
      },
    ],
    category: "Mobile App",
    award: "Finalist · Ready, Set, App! 2024",
    description: [
      "As the lead developer on a team of five, I built a Flutter app that reads prescription labels and schedules medication reminders.",
    ],
    id: "medMinder",
    year: 2024,
    image: medMinder,
    photos: [
      {
        src: medMinderScan,
        caption: "Adding a medication by scanning its label.",
        alt: "MedMinder prescription scanner with fields for medication name, quantity, and dosage",
        fit: "contain",
      },
    ],
  },
  {
    name: "ZTL ARTCC Website",
    links: [{ label: "View project", url: "https://www.ztlartcc.org/" }],
    category: "Flight Simulation",
    description: [
      "In middle school, I mostly made small games for fun. I started taking programming seriously when I was a virtual air traffic controller with Atlanta ARTCC on VATSIM. I taught myself PHP and Laravel to contribute to our community’s open-source website.",
    ],
    id: "ztl",
    year: 2024,
    image: ztl,
    photos: [
      {
        src: ztlHomepage,
        caption: "Checking who’s online in Atlanta’s virtual airspace.",
        alt: "Atlanta Virtual ARTCC homepage showing controller availability, events, and airport weather",
        fit: "contain",
      },
    ],
  },
];
