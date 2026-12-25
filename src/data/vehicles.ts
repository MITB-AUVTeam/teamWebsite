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
export interface VehiclePart {
  name: string;
  detail: string;
  /** Where its line ends on the picture, in percent, and the side its words stand on. */
  x: number;
  y: number;
  side: "left" | "right";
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
  photo: "deuterium",
  photoAlt: "Deuterium at the edge of the test pool, seen from above and to one side",
  aspect: "982 / 877",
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
    { x: 79, y: 19.8, side: "right", name: "Clear lid", detail: "One sheet of transparent acrylic, held down by ten toggle clamps, so the hull opens quickly and everything inside stays in view." },
    { x: 72.5, y: 39.2, side: "right", name: "Electronics bay", detail: "Two batteries, two Nvidia Jetson Orin Nanos and a speed controller for each thruster, on one perforated floor." },
    { x: 48, y: 87, side: "left", name: "Two camera windows", detail: "One ZED 2i depth camera looks ahead and a second looks down, each through its own sealed window." },
    { x: 24.5, y: 59.2, side: "left", name: "Pressure hull", detail: "Laser-cut aluminium, laser-welded into a single structure, with room inside to keep every board dry." },
    { x: 95.6, y: 70, side: "right", name: "Thrusters", detail: "Eight T200s: four angled at the corners to move and turn, four upright along the sides to hold depth and attitude." },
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
    photo: "mapping",
    alt: "A screen showing the tiled test pool reconstructed as a 3D map",
  },
];
