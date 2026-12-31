import type { Spec } from "@/components/SpecTable";

/*
 * Deuterium's parts by sub-team, from its CAD model. Facts come from the Technical Design Report and the
 * team's own articles; the sizes marked "model" are measured on the model.
 */

/** Where the camera of a part's still render stands, so the live model can start from the same picture. */
export interface View {
  /** Angle around the part and above it, in degrees. */
  az: number;
  el: number;
  /** Distance in metres, and the shift of the picture in shares of its width. */
  d: number;
  sx: number;
  sy: number;
}

export interface Part {
  /** Also its files in src/assets/subsystems: <slug>.glb, <slug>.webp and at-<slug>.webp. */
  slug: string;
  name: string;
  detail: string;
  specs: Spec[];
  view: View;
}

export interface Extra {
  name: string;
  detail: string;
  /** A picture in src/assets/site. */
  photo?: string;
  alt?: string;
  /** A drawing on white rather than a photograph. */
  drawing?: boolean;
}

export interface Subsystem {
  slug: "mechanical" | "electrical" | "software";
  name: string;
  summary: string;
  parts: Part[];
  /** The pictures that move apart as the page opens, from back to front, and how far in percent of their height; up is negative. */
  opens: { file: string; lift: number }[];
  extrasTitle: string;
  /** The shape of their pictures. */
  extrasRatio: string;
  extras: Extra[];
  diagrams: { title: string; note: string; photo: string; alt: string; ratio: string }[];
  /** Articles on this site, by slug. */
  articles: string[];
}

export const subsystems: Subsystem[] = [
  {
    slug: "mechanical",
    name: "Mechanical",
    summary: "Everything that keeps the water out and the vehicle level: the hull and its seals, the floor inside, and the brackets that carry the thrusters.",
    opens: [{ file: "open-hull", lift: 6 }, { file: "at-lid", lift: -9 }, { file: "at-clamps", lift: -17 }],
    parts: [
      {
        slug: "hull",
        name: "Pressure hull",
        detail:
          "Laser-cut from aluminium sheet and laser-welded into a single structure, so there are few seams that could leak. To test it, we left it under water overnight with tissue paper inside. Silicone closed the small leaks we found at the welds, and it then stayed dry for 24 hours.",
        specs: [
          { label: "Material", value: "HE30 aluminium, 5 mm sheet" },
          { label: "Rim (model)", value: "560 × 345 mm" },
          { label: "Made by", value: "Wisdom Technologies" },
        ],
        view: { az: -130, el: 30, d: 1.8613, sx: 0, sy: -0.0179 },
      },
      {
        slug: "lid",
        name: "Clear lid",
        detail: "One sheet of transparent acrylic closes the hull. Every board and cable stays in view, so a loose connector or a drop of water shows before the vehicle is opened.",
        specs: [
          { label: "Material", value: "Acrylic, 10 mm" },
          { label: "Seal", value: "Two nitrile O-rings, 3 mm" },
        ],
        view: { az: -130, el: 34, d: 1.7497, sx: 0, sy: -0.0401 },
      },
      {
        slug: "clamps",
        name: "Toggle clamps",
        detail: "Ten clamps press the lid evenly onto its O-rings. They open by hand, which matters when a battery or a board has to be reached between two runs.",
        specs: [
          { label: "Quantity", value: "10" },
          { label: "Made by", value: "Misumi" },
        ],
        view: { az: -150, el: 18, d: 0.3697, sx: 0, sy: 0.006 },
      },
      {
        slug: "floor",
        name: "Perforated floor",
        detail:
          "The electronics stand on a raised grid instead of the bottom of the hull, so a small leak collects below them. Boards stand on it in 3D printed mounts. The batteries sit low and central, which helps the vehicle stay upright.",
        specs: [
          { label: "Panels (model)", value: "10, each 8 mm thick" },
          { label: "Mounts", value: "3D printed in-house" },
        ],
        view: { az: -130, el: 34, d: 1.5529, sx: 0, sy: -0.0421 },
      },
      {
        slug: "ballast",
        name: "Ballast",
        detail: "A sealed hull full of air wants to float. Steel blocks under the floor bring it close to neutral.",
        specs: [
          { label: "Material", value: "Steel, 12 kg" },
          { label: "Blocks (model)", value: "22 cubes of 35 mm" },
        ],
        view: { az: -130, el: 30, d: 0.85, sx: 0, sy: -0.0403 },
      },
      {
        slug: "mounts",
        name: "Thruster mounts",
        detail: "Two kinds of bracket hold the thrusters clear of the hull: angled ones at the corners, for moving and turning, and upright ones along the sides, for depth and attitude.",
        specs: [
          { label: "Corner mounts (model)", value: "4" },
          { label: "Side mounts (model)", value: "4" },
        ],
        view: { az: -150, el: 22, d: 0.873, sx: 0, sy: -0.0328 },
      },
      {
        slug: "windows",
        name: "Camera windows",
        detail: "Two clear windows bolt onto the hull, one at the front and one underneath, each in front of a depth camera.",
        specs: [
          { label: "Quantity", value: "2" },
          { label: "Material", value: "Clear acrylic" },
        ],
        view: { az: -130, el: 24, d: 1.0627, sx: 0, sy: -0.034 },
      },
      {
        slug: "feet",
        name: "Feet",
        detail: "Four feet carry the vehicle on land, keeping the lower window and the thrusters off the ground.",
        specs: [
          { label: "Material", value: "Stainless steel" },
          { label: "Made by", value: "LBS Automation" },
        ],
        view: { az: -130, el: 24, d: 1.7973, sx: 0, sy: -0.039 },
      },
    ],
    extrasTitle: "Also on the vehicle",
    extrasRatio: "3 / 2",
    extras: [
      {
        name: "Torpedo launcher",
        detail: "A compressed spring fires the torpedo and a servo releases it. The spring can be set tighter or looser, and slots guide the torpedo out straight. 3D printed in PLA+ and sealed with epoxy.",
        photo: "torpedo-launcher",
        alt: "Render of the twin-barrelled torpedo launcher with one torpedo beside it",
        drawing: true,
      },
      {
        name: "Marker dropper",
        detail: "A servo turns a disc with one hole in it. When the hole passes a barrel, a 20 mm marble falls onto the target. Two barrels, an oil-filled servo, 3D printed in PLA+.",
        photo: "marker-dropper",
        alt: "Render of the marker dropper: a round body with a blue servo above a disc",
        drawing: true,
      },
      { name: "Cable penetrators", detail: "Eight Blue Robotics WetLink penetrators, 6.5 mm, bring cables through the hull wall without letting water follow." },
    ],
    diagrams: [],
    articles: ["worm-driven-parallel-gripper"],
  },
  {
    slug: "electrical",
    name: "Electrical",
    summary: "Power, propulsion and sensing: two battery packs, a separate supply for the noisy thrusters, and the boards that listen, measure and switch.",
    opens: [{ file: "at-thrusters", lift: 8 }, { file: "at-imu", lift: -3 }, { file: "at-batteries", lift: -13 }, { file: "at-escs", lift: -24 }],
    parts: [
      {
        slug: "batteries",
        name: "Batteries and management",
        detail:
          "Two lithium-ion packs run the whole vehicle. The management system watches the voltage of every cell along with current, charge and temperature, balances the cells, and reports to the computer over RS-485.",
        specs: [
          { label: "Packs", value: "2 × Blue Robotics 4S6P" },
          { label: "Each pack", value: "14.8 V, 18 Ah, 266 Wh" },
          { label: "Management", value: "Daly Smart, active balancing" },
        ],
        view: { az: -130, el: 32, d: 1.0736, sx: 0, sy: -0.0512 },
      },
      {
        slug: "escs",
        name: "Speed controllers and bus bars",
        detail:
          "Copper bars carry battery current to one speed controller per thruster. Each controller turns a digital DSHOT command into motor power. Software limits the thrust, so a single thruster never draws more than 13.8 A.",
        specs: [
          { label: "Controller", value: "Blue Robotics Basic ESC, 30 A" },
          { label: "At RoboSub 2026", value: "5" },
          { label: "Current design", value: "8" },
        ],
        view: { az: -215, el: 28, d: 0.474, sx: 0, sy: -0.0474 },
      },
      {
        slug: "thrusters",
        name: "Thrusters",
        detail:
          "Deuterium competed with five: two to move and turn, three upright ones in a triangle for depth, roll and pitch. The current design has eight, four angled at the corners and four upright along the sides.",
        specs: [
          { label: "Model", value: "Blue Robotics T200" },
          { label: "Forward, at 16 V", value: "5.25 kgf" },
          { label: "Reverse, at 16 V", value: "4.1 kgf" },
        ],
        view: { az: -150, el: 22, d: 0.5133, sx: 0.0011, sy: -0.0303 },
      },
      {
        slug: "imu",
        name: "Inertial sensor",
        detail: "It stands on its own pedestal at the centre of the hull and measures rotation, acceleration and the magnetic field. The control loops use it to hold roll and pitch steady.",
        specs: [
          { label: "Sensor", value: "BNO055" },
          { label: "Accelerometer", value: "14-bit" },
          { label: "Gyroscope", value: "16-bit" },
          { label: "Connection", value: "I2C" },
        ],
        view: { az: -130, el: 30, d: 0.2568, sx: 0, sy: -0.0214 },
      },
    ],
    extrasTitle: "Also on board",
    extrasRatio: "3 / 2",
    extras: [
      {
        name: "Hydrophones",
        detail:
          "Four, built in-house from piezo transducers that cost about $6 each, set in aluminium housings. Each has its own RP2350: one core samples, the other picks out the pinger, between 25 and 40 kHz. The difference in arrival time gives its direction.",
        photo: "hydrophone-pcb",
        alt: "Close view of the team's green hydrophone circuit board",
      },
      {
        name: "Controller board",
        detail: "Our first printed circuit board, drawn in KiCad and made by Lion Circuits. An RP2350 takes commands from the Jetson over USB, reads the sensors and drives every thruster.",
        photo: "controller-pcb",
        alt: "The green controller board, small enough to lie across four fingers of a hand",
      },
      {
        name: "Power distribution",
        detail: "Separate 20 V, 5 V and 3.3 V supplies, with the computers kept apart from the thrusters so that motor noise cannot reach them. The first version was soldered by hand on perfboard.",
      },
      {
        name: "Kill switch",
        detail: "A diver twists a magnet on the outside of the hull. A Hall-effect sensor feels it through the wall and a 30 A relay cuts the thrusters, while the computers stay on. No extra hole in the hull.",
      },
      { name: "Depth sensor", detail: "An MS5837 pressure sensor on the back wall tells the vehicle how deep it is." },
      { name: "Leak sensors", detail: "Copper electrodes along the lower edge of the hull. Water that bridges them raises the alarm." },
    ],
    diagrams: [
      {
        title: "How it is wired",
        note: "The vehicle as it competed at RoboSub 2026. Orange lines carry power.",
        photo: "electrical-architecture",
        alt: "Wiring diagram: the battery feeds the management system, which supplies 20, 5 and 3.3 volt rails and five speed controllers; a Jetson Orin Nano connects to the cameras and to three RP2350 microcontrollers for hydrophones, thrusters and kill switch",
        ratio: "1335 / 1060",
      },
    ],
    articles: ["powering-deuterium", "engineering-the-kill-switch", "perfboard-to-pcb", "integrating-custom-hydrophones"],
  },
  {
    slug: "software",
    name: "Software",
    summary: "The computer, the cameras, and the code that sees, decides and steers without a pilot.",
    opens: [{ file: "at-jetson", lift: -16 }, { file: "at-cameras", lift: 10 }],
    parts: [
      {
        slug: "jetson",
        name: "Computer",
        detail: "All seeing and deciding happens on board. ROS 2 connects small programs in Python and C++, each with one job, so a detector or a controller can be replaced without touching the rest.",
        specs: [
          { label: "Computer", value: "Nvidia Jetson Orin Nano Super, 8 GB" },
          { label: "System", value: "Ubuntu 22.04, ROS 2 Humble" },
          { label: "At RoboSub 2026", value: "1" },
          { label: "Current design", value: "2" },
        ],
        view: { az: -130, el: 38, d: 0.3716, sx: 0, sy: -0.042 },
      },
      {
        slug: "cameras",
        name: "Depth cameras",
        detail: "One looks ahead for gates and targets, one looks down at the pool floor. Two lenses give each of them distance as well as colour. Water bends light, so both were calibrated again under water.",
        specs: [
          { label: "Model", value: "2 × ZED 2i" },
          { label: "Field of view", value: "Up to 120°" },
          { label: "Video", value: "720p to 2K, 15 to 60 fps" },
        ],
        view: { az: -125, el: 16, d: 0.4942, sx: 0, sy: -0.0334 },
      },
    ],
    extrasTitle: "What runs on it",
    extrasRatio: "2 / 1",
    extras: [
      {
        name: "Object detection",
        detail: "YOLOv8 models find gates, poles and targets in the camera picture. We label the training images ourselves and alter them to look like murky water.",
        photo: "sim-detection",
        alt: "Simulated pool with coloured boxes around a shark sign, a table, white poles and a drop box",
      },
      {
        name: "Precise aiming",
        detail: "For the torpedo board a box is not enough. Matching hundreds of points between a reference picture and the live one gives the exact position and angle of the board.",
        photo: "feature-matching",
        alt: "Green lines joining matching points between a reference picture and a live underwater frame",
      },
      {
        name: "Mission planning",
        detail: "A behaviour tree lists what to do, and what to do instead when something fails. If the gate is not in view, the vehicle turns a full circle and looks again.",
        photo: "behaviour-tree",
        alt: "Behaviour tree with steps for diving, finding the gate, driving through it, orbiting a pole and returning home",
      },
      {
        name: "Simulation",
        detail: "Every mission first runs in Gazebo, in a virtual pool that models drag and buoyancy. Mistakes there cost nothing.",
        photo: "gazebo",
        alt: "A model of the vehicle approaching a gate in a simulated pool",
      },
    ],
    diagrams: [
      {
        title: "From sensor to thruster",
        note: "Everything in the grey box runs on the computer.",
        photo: "software-architecture",
        alt: "Diagram: inertial and pressure sensors, two cameras and hydrophones feed localisation, depth, object detection and acoustics; a behaviour tree decides, and control systems send commands to a microcontroller that drives the thrusters",
        ratio: "1920 / 940",
      },
      {
        title: "Holding steady",
        note: "Fifty times a second, two nested loops correct roll and pitch, and single loops correct yaw, depth and forward speed.",
        photo: "control-loops",
        alt: "Control diagram: an outer PID and an inner LQR loop for roll and pitch, and separate PID loops for yaw, depth and surge, all feeding the thrusters",
        ratio: "1080 / 584",
      },
    ],
    articles: ["rtab-map-or-rtab-maybe", "teaching-a-robot-to-talk"],
  },
];

const files = import.meta.glob<string>("../assets/subsystems/*.{webp,glb}", { eager: true, import: "default", query: "?url" });

/** A file from src/assets/subsystems, by its name. */
export const partFile = (name: string) => files[`../assets/subsystems/${name}`];
