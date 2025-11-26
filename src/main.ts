// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
// import * as THREE from "three";
import "./style.css";

import spaceImg from "./space.jpg";
import moonImg from "./moon.jpg";
import normImg from "./normal.jpg";

import {
  AmbientLight,
  BoxGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  SphereGeometry,
  TextureLoader,
  TorusGeometry,
  WebGL1Renderer,
} from "three";

// Add Scene/Canvas
const scene = new Scene();

// Add Camera
/* Parameters for camera are Field of View, Aspect-Ratio, Nearest visibility and Farthest visibility */
const aspectRatio = window.innerWidth / window.innerHeight;
const camera = new PerspectiveCamera(75, aspectRatio, 0.1, 1000);

const WebGLTagCheck = <T extends Element>(ele: string) => {
  const a = document.querySelector<T>(ele);
  if (a === null) return undefined;
  else return a;
};

const renderer = new WebGL1Renderer({
  canvas: WebGLTagCheck<HTMLCanvasElement>("#bg"),
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

renderer.render(scene, camera);

// Creating the Torus shape
const torus = new Mesh(
  new TorusGeometry(10, 3, 16, 100),
  new MeshStandardMaterial({ color: 0xa30000 })
);

// Creating Lighting
const pointLight = new PointLight(0xffffff);
const ambientLight = new AmbientLight(0xffffff);

// Adding Helpers for debugging
/*
  const lightHelper = new THREE.PointLightHelper(pointLight);
  const gridHelper = new THREE.GridHelper(200, 50);
  const controls = new OrbitControls(camera, renderer.domElement);
  scene.add(lightHelper, gridHelper); 
*/

// Creating Random Stars to the Scene
function addStars() {
  const geometery = new SphereGeometry(0.25, 24, 24);
  const material = new MeshStandardMaterial({ color: 0xffffff });
  const star = new Mesh(geometery, material);
  const [x, y, z] = Array(3)
    .fill(1)
    .map(() => MathUtils.randFloatSpread(100));
  star.position.set(x, y, z);
  scene.add(star);
}

// Adding Space Texture
const spaceTexture = new TextureLoader().load(spaceImg);

// Creating Avatar Box
const avatarBox = new Mesh(
  new BoxGeometry(3, 3, 3),
  new MeshBasicMaterial({
    color: 0x175f83,
    // map: new TextureLoader().load("avatar.jpg"),
  })
);

// Creating Moon
const moon = new Mesh(
  new SphereGeometry(3, 32, 32),
  new MeshStandardMaterial({
    map: new TextureLoader().load(moonImg),
    normalMap: new TextureLoader().load(normImg),
  })
);

// Adding and Positioning all the stuff
scene.background = spaceTexture;

scene.add(pointLight, ambientLight);
pointLight.position.set(5, 5, 5);

scene.add(torus);
scene.add(avatarBox);
scene.add(moon);

moon.position.setZ(30);
moon.position.setX(-10);

avatarBox.position.setZ(-5);
avatarBox.position.setX(2);

Array(200).fill(1).map(addStars);

// For Scrolling Effect
function moveCamera() {
  const t = document.body.getBoundingClientRect().top;
  moon.rotation.x += 0.05;
  moon.rotation.y += 0.075;
  moon.rotation.z += 0.05;

  avatarBox.rotation.y += 0.01;
  avatarBox.rotation.z += 0.01;

  camera.position.setZ(t * -0.01);
  camera.position.setX(t * -0.0002);
  camera.rotation.y = t * -0.0002;
}
moveCamera();
document.body.onscroll = moveCamera;

// Final Animate
function animate() {
  requestAnimationFrame(animate);
  torus.rotation.x += 0.01;
  torus.rotation.y += 0.005;
  torus.rotation.z += 0.01;

  moon.rotation.x += 0.005;

  renderer.render(scene, camera);
  // controls.update();
}

animate();
