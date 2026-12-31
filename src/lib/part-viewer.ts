import {
  AgXToneMapping,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
  type Group,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import type { View } from "@/data/subsystems";

/*
 * One WebGL renderer for every part on the page: it draws a part only when that part moves, and the
 * picture is copied to the part's own canvas. Browsers allow few WebGL contexts at once, and a
 * still part costs nothing this way. Loaded on demand (PartView.tsx); it brings three.js with it.
 */

const RAD = Math.PI / 180;
// The lens of the still renders: 85 mm on a 36 mm wide sensor.
const SENSOR = 18 / 85;

const renderer = new WebGLRenderer({ alpha: true, antialias: true });
renderer.toneMapping = AgXToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.setPixelRatio(1);

const scene = new Scene();
const room = new PMREMGenerator(renderer);
scene.environment = room.fromScene(new RoomEnvironment(), 0.03).texture;
scene.environmentIntensity = 0.6;
room.dispose();
for (const [x, y, z, power] of [[-0.9, 1.5, 1, 0.9], [1.4, 0.5, 0.7, 0.4], [0.2, 1.1, -1.5, 0.3]]) {
  const light = new DirectionalLight(0xffffff, power);
  light.position.set(x, y, z);
  scene.add(light);
}
const camera = new PerspectiveCamera();
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

/** Black plastic reflects the whole room and turns grey without this. */
function deepen(part: Group) {
  part.traverse((o) => {
    const m = o instanceof Mesh && o.material;
    if (m instanceof MeshStandardMaterial && !m.metalness && Math.max(m.color.r, m.color.g, m.color.b) < 0.06) {
      m.envMap = scene.environment;
      m.envMapIntensity = 0.4;
    }
  });
}

/** Clear acrylic: a faint sheet, drawn by its dark polished edges. */
function clear(part: Group) {
  const sheets: Mesh[] = [];
  part.traverse((o) => {
    if (o instanceof Mesh && o.material.name === "acrylic") sheets.push(o);
  });
  for (const sheet of sheets) {
    sheet.material = new MeshStandardMaterial({ color: 0xdfe6e6, roughness: 0.08, transparent: true, opacity: 0.16, side: DoubleSide, depthWrite: false });
    sheet.add(new LineSegments(new EdgesGeometry(sheet.geometry, 40), new LineBasicMaterial({ color: 0x2a2f31, transparent: true, opacity: 0.8 })));
  }
}

/** Loads a part; the function it gives back draws it, turned and tilted by so many degrees from its still render. */
export async function openPart(url: string, view: View) {
  const { scene: part } = await loader.loadAsync(url);
  deepen(part);
  clear(part);
  return (canvas: HTMLCanvasElement, turn: number, tilt: number) => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    const to = canvas.getContext("2d");
    if (!width || !height || !to) return;
    if (canvas.width !== width || canvas.height !== height) Object.assign(canvas, { width, height });
    renderer.setSize(width, height, false);

    // Tipped far over, a part reaches further up and down; step back a little to keep it in the frame.
    const distance = view.d * (1 + Math.abs(tilt) / 250);
    const elevation = (view.el + tilt) * RAD;
    camera.fov = (2 * Math.atan((SENSOR * height) / width)) / RAD;
    camera.aspect = width / height;
    camera.near = distance / 20;
    camera.far = distance * 3;
    camera.position.set(0, Math.sin(elevation) * distance, Math.cos(elevation) * distance);
    camera.lookAt(0, 0, 0);
    camera.setViewOffset(width, height, view.sx * width, -view.sy * width, width, height);
    part.rotation.y = (turn - view.az) * RAD;

    scene.add(part);
    renderer.render(scene, camera);
    scene.remove(part);
    to.clearRect(0, 0, width, height);
    to.drawImage(renderer.domElement, 0, 0);
  };
}
