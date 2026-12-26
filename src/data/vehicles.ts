import type { Target } from "@/components/Leader";
import type { Spec } from "@/components/SpecTable";
import deuteriumClip from "@/assets/site/deuterium-test-run.mp4";
import deuteriumPoster from "@/assets/site/deuterium-test-run.webp";
import hydrogenClip from "@/assets/site/hydrogen-test-run.mp4";
import hydrogenPoster from "@/assets/site/hydrogen-test-run.webp";

export interface SystemPoint {
  /** Position on the photograph, in percent of its width / height. */
  x: number;
  y: number;
  system: string;
  label: string;
  detail: string;
}

/** A part named on the vehicle taken apart. */
/** Listed from top to bottom, a left one and a right one in turn: each pair shares a row beside the picture. */
export interface VehiclePart extends Target {
  name: string;
  detail: string;
}

export interface Vehicle {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  photo: string;
  photoAlt: string;
  /** Width / height of the photograph, so markers stay pinned to the hardware. */
  aspect: string;
  specs: Spec[];
  /** Marked on the photograph, for a vehicle without a design model to take apart. */
  points?: SystemPoint[];
  parts?: VehiclePart[];
  /** Said beside the design model, where it differs from the vehicle in the photographs. */
  modelNote?: string;
  clip: { title: string; src: string; poster: string };
}

export const deuterium: Vehicle = {
  slug: "deuterium",
  name: "Deuterium",
  tagline: "Prototype 1, competed at RoboSub 2026",
  description:
    "Our first autonomous vehicle. Built on what Hydrogen taught us, it is highly modular, with ample room to house every essential board safely.",
  photo: "deuterium-robosub",
  photoAlt: "Deuterium in the RoboSub pool, held at the surface by a team member",
  aspect: "960 / 857",
  specs: [
    { label: "Dimensions", value: "620 × 400 × 250 mm" },
    { label: "Mass", value: "20 kg" },
    { label: "Degrees of freedom", value: "5: surge, heave, roll, pitch, yaw" },
    { label: "Propulsion", value: "8 × T200 thrusters, 8 × Blue Robotics Basic ESCs" },
    { label: "Power", value: "Lithium-ion battery, 14.8 V, 18 Ah" },
    { label: "Compute", value: "Raspberry Pi 5 8 GB, Nvidia Jetson Orin Nano 8 GB" },
    { label: "Navigation", value: "BNO055 IMU, Blue Robotics pressure/depth sensor" },
    { label: "Vision", value: "2 × ZED 2i depth cameras" },
    { label: "Hydrophones", value: "Custom, built in-house" },
    { label: "Dropper", value: "Custom, 3D printed" },
    { label: "Software", value: "ROS 2 on Ubuntu 22.04 LTS" },
  ],
  modelNote: "Shown here is the current design, with eight thrusters. The vehicle in our photographs competed at RoboSub 2026 with five.",
  parts: [
    { x: 24, y: 8, name: "Toggle clamps", detail: "Ten of them hold the lid down, so the hull opens quickly." },
    { x: 79, y: 19.4, knee: 88, name: "Clear lid", detail: "One sheet of transparent acrylic keeps everything inside in view." },
    { x: 26.4, y: 35.5, knee: 17, name: "Power boards", detail: "Battery management, copper bus bars and a speed controller for each thruster." },
    { x: 62.3, y: 34, knee: 74, name: "Batteries", detail: "Two lithium-ion packs, side by side." },
    { x: 26.4, y: 48.4, knee: 18, name: "Perforated floor", detail: "One raised grid carries the batteries and every board." },
    { x: 70.5, y: 40, name: "Computers", detail: "Two Nvidia Jetson Orin Nanos, for seeing and deciding." },
    { x: 24.8, y: 58.7, knee: 20, name: "Pressure hull", detail: "Laser-cut aluminium, laser-welded into a single structure." },
    { x: 81.2, y: 69, knee: 90, name: "Thruster mounts", detail: "Brackets hold the thrusters clear of the hull." },
    { x: 11, y: 72, name: "Upright thrusters", detail: "Four T200s along the sides hold depth and attitude." },
    { x: 95.2, y: 72, name: "Angled thrusters", detail: "Four T200s at the corners move and turn the vehicle." },
    { x: 24.3, y: 83.5, knee: 18, name: "Feet", detail: "Four feet keep the hull clear of the ground." },
    { x: 80, y: 81.6, knee: 88, name: "Cameras and windows", detail: "One ZED 2i depth camera looks ahead and one looks down, each through a sealed window." },
  ],
  clip: { title: "Deuterium manoeuvring in the test pool", src: deuteriumClip, poster: deuteriumPoster },
};

export const hydrogen: Vehicle = {
  slug: "hydrogen",
  name: "Hydrogen",
  tagline: "Prototype 0, remotely operated",
  description:
    "Our zeroth prototype, essentially an ROV, built to test our basic design philosophy and learn the core ideas of underwater robotics.",
  photo: "hydrogen",
  photoAlt: "Hydrogen, an open-framed vehicle with black thrusters, beside a swimming pool",
  aspect: "4 / 3",
  specs: [
    { label: "Dimensions", value: "330 × 340 × 230 mm" },
    { label: "Mass", value: "5 kg" },
    { label: "Degrees of freedom", value: "5: surge, heave, roll, pitch, yaw" },
    { label: "Propulsion", value: "5 × T200 thrusters, 5 × Blue Robotics Basic ESCs" },
    { label: "Power", value: "External DC power supply" },
    { label: "Compute", value: "Raspberry Pi 5 8 GB" },
    { label: "Navigation", value: "BNO055 IMU" },
    { label: "Software", value: "ROS on Ubuntu 22.04 LTS" },
  ],
  points: [
    { x: 62, y: 29, system: "Structure", label: "Open frame", detail: "A lightweight open frame, built to test our core design philosophy." },
    { x: 47, y: 54, system: "Compute", label: "Raspberry Pi 5", detail: "An 8 GB Raspberry Pi 5 running ROS on Ubuntu 22.04, sealed inside the central enclosure." },
    { x: 52, y: 42, system: "Navigation", label: "BNO055 IMU", detail: "An inertial measurement unit tracks orientation so the vehicle can hold its attitude." },
    { x: 30, y: 70, system: "Propulsion", label: "T200 thrusters", detail: "Five Blue Robotics T200 thrusters give five degrees of freedom." },
    { x: 34, y: 89, system: "Power", label: "Surface tether", detail: "Hydrogen runs from an external DC supply through its tether, making it an ROV rather than a free swimmer." },
  ],
  clip: { title: "Hydrogen under water", src: hydrogenClip, poster: hydrogenPoster },
};

export const vehicles = [deuterium, hydrogen];

/** What each sub-team built into Deuterium, from the Technical Design Report. */
export const disciplines = [
  {
    slug: "mechanical",
    name: "Mechanical",
    summary: "The hull, its seals, thruster placement and the layout of everything inside.",
    detail:
      "The hull is laser-cut aluminium, laser-welded into a single structure and closed by a transparent acrylic lid with a double O-ring. Four thrusters angled at the corners move and turn the vehicle; four upright ones along the sides hold depth and attitude. The torpedo launcher and marker dropper are 3D printed in-house.",
    photo: "hull-inside",
    alt: "Looking down into Deuterium's open aluminium hull, with cables above a perforated floor",
  },
  {
    slug: "electrical",
    name: "Electrical",
    summary: "Power distribution, battery systems, sensors and hydrophones made in-house.",
    detail:
      "A dual-bus architecture keeps high-current thruster loads away from sensitive logic. Each hydrophone has its own RP2350 microcontroller, and the array compares arrival times to find an acoustic pinger. A leak, a pulled magnet or an unresponsive computer cuts power through the kill switch.",
    photo: "hydrophone-pcb",
    alt: "Close view of the team's green hydrophone circuit board",
  },
  {
    slug: "software",
    name: "Software",
    summary: "Perception, mission planning and control, running on board without a pilot.",
    detail:
      "ROS 2 connects the stack. YOLOv8 models detect objects through two ZED 2i stereo cameras, behaviour trees plan the mission, and cascaded PID and LQR loops hold the vehicle steady. Missions are rehearsed in a Gazebo simulation before they reach the pool.",
    photo: "camera-check",
    alt: "A laptop showing the depth camera's view, wired to Deuterium's open hull",
  },
];
