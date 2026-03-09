import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';

function main() {
  const canvas = document.querySelector('#c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });

  const scene = new THREE.Scene();

  const bgLoader = new THREE.TextureLoader();
  const bgTexture = bgLoader.load(
    'resources/tears_of_steel_bridge_2k.jpg',
    () => {
      bgTexture.mapping = THREE.EquirectangularReflectionMapping;
      bgTexture.colorSpace = THREE.SRGBColorSpace;
      scene.background = bgTexture;
    }
  );

  const fov = 75;
  const aspect = 2;
  const near = 0.1;
  const far = 100;
  const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
  camera.position.set(0, 1.5, 8);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0, 0);
  controls.update();

 // const cameraHelper = new THREE.CameraHelper(camera);
 // scene.add(cameraHelper);

  const geometry = new THREE.BoxGeometry(1, 1, 1);

  const loadingElem = document.querySelector('#loading');
  const progressBarElem = loadingElem.querySelector('.progressbar');

  const loadManager = new THREE.LoadingManager();
  const textureLoader = new THREE.TextureLoader(loadManager);

  let singleCube;
  let flowerCube;
  let tulip;
  const cubes = [];

  function loadColorTexture(path) {
    const texture = textureLoader.load(path);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  // Brick texture cube
  const wallTexture = loadColorTexture('resources/Red_brick_wall_texture.jpg');
  wallTexture.magFilter = THREE.LinearFilter;
  wallTexture.minFilter = THREE.LinearMipmapLinearFilter;
  wallTexture.wrapS = THREE.RepeatWrapping;
  wallTexture.wrapT = THREE.RepeatWrapping;
  wallTexture.repeat.set(2, 2);
  wallTexture.offset.set(0.1, 0.1);
  wallTexture.center.set(0.5, 0.5);
  wallTexture.rotation = THREE.MathUtils.degToRad(20);
  wallTexture.needsUpdate = true;

const singleMaterial = new THREE.MeshStandardMaterial({
  map: wallTexture,
});

const materials = [
  new THREE.MeshStandardMaterial({ map: loadColorTexture('resources/flower-1.jpg') }),
  new THREE.MeshStandardMaterial({ map: loadColorTexture('resources/flower-2.jpg') }),
  new THREE.MeshStandardMaterial({ map: loadColorTexture('resources/flower-3.jpg') }),
  new THREE.MeshStandardMaterial({ map: loadColorTexture('resources/flower-4.jpg') }),
  new THREE.MeshStandardMaterial({ map: loadColorTexture('resources/flower-5.jpg') }),
  new THREE.MeshStandardMaterial({ map: loadColorTexture('resources/flower-6.jpg') }),
];

// Lights
  {
    // 1. Ambient style sky/ground lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
    scene.add(hemi);

    // 2. Directional light (sunlight)
    const dir = new THREE.DirectionalLight(0xffffff, 1.5);
    dir.position.set(5, 10, 7);
    scene.add(dir);

    // 3. Point light (light bulb style)
    const point = new THREE.PointLight(0xffaa00, 2, 50);
    point.position.set(0, 5, 5);
    scene.add(point);
  }
  function makeBox(width, height, depth, color) {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  const material = new THREE.MeshStandardMaterial({ color });
  return new THREE.Mesh(geometry, material);
}

  function makeSphere(radius, color) {
    const geometry = new THREE.SphereGeometry(radius, 24, 16);
    const material = new THREE.MeshStandardMaterial({ color });
    return new THREE.Mesh(geometry, material);
  }

  function makeCylinder(radiusTop, radiusBottom, height, color) {
    const geometry = new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 24);
    const material = new THREE.MeshStandardMaterial({ color });
    return new THREE.Mesh(geometry, material);
  }

  function makeCone(radius, height, color) {
    const geometry = new THREE.ConeGeometry(radius, height, 24);
    const material = new THREE.MeshStandardMaterial({ color });
    return new THREE.Mesh(geometry, material);
  }
  const groundGeo = new THREE.PlaneGeometry(30, 30);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x557755,
    side: THREE.DoubleSide,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.5;
  scene.add(ground);
  for (let i = -3; i <= 2; i++) {
  const stone = makeBox(1.2, 0.2, 1.2, 0x888888);
  stone.position.set(i * 1.8, -1.4, 2);
  stone.rotation.y = i * 0.2;
  scene.add(stone);
}
  const bushPositions = [
  [-6, -0.7, -3],
  [-4.5, -0.7, -4],
  [6, -0.7, -3],
  [4.5, -0.7, -4],
];

bushPositions.forEach(([x, y, z]) => {
  const bush = makeSphere(1, 0x2f7d32);
  bush.position.set(x, y, z);
  bush.scale.set(1.3, 0.9, 1.1);
  scene.add(bush);
});
function addFlower(x, z, petalColor) {
  const group = new THREE.Group();

  const stem = makeCylinder(0.08, 0.08, 2, 0x2f8f2f);
  stem.position.y = 0;
  group.add(stem);

  const center = makeSphere(0.2, 0xffcc33);
  center.position.y = 1.1;
  group.add(center);

  for (let i = 0; i < 5; i++) {
    const petal = makeSphere(0.18, petalColor);
    const angle = (i / 5) * Math.PI * 2;
    petal.position.set(
      Math.cos(angle) * 0.35,
      1.1,
      Math.sin(angle) * 0.35
    );
    petal.scale.set(1, 0.6, 1);
    group.add(petal);
  }

  group.position.set(x, -0.3, z);
  scene.add(group);
}

addFlower(-2, -2, 0xff6699);
addFlower(2, -2, 0xff99cc);
addFlower(-3.5, 1, 0xff4444);
addFlower(3.5, 1, 0xff66ff);
function addLamp(x, z) {
  const post = makeCylinder(0.12, 0.12, 3, 0x444444);
  post.position.set(x, 0, z);
  scene.add(post);

  const bulb = makeSphere(0.28, 0xffee88);
  bulb.position.set(x, 1.7, z);
  scene.add(bulb);
}

addLamp(-7, 3);
addLamp(7, 3);
const rockData = [
  [-5, -1.1, 2.8],
  [5, -1.1, 2.5],
  [0, -1.1, -4.5],
];

rockData.forEach(([x, y, z], i) => {
  const rock = makeSphere(0.5, 0x777777);
  rock.position.set(x, y, z);
  rock.scale.set(1.2, 0.7 + i * 0.1, 0.9);
  scene.add(rock);
});

const fireflies = [];

for (let i = 0; i < 12; i++) {
  const geo = new THREE.SphereGeometry(0.07, 16, 16);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffff88,
    emissive: 0xffff88,
    emissiveIntensity: 3,
  });

  const light = new THREE.PointLight(0xffffaa, 1, 4);

  const fly = new THREE.Mesh(geo, mat);
  fly.position.set(
    (Math.random() - 0.5) * 14,
    1 + Math.random() * 2,
    (Math.random() - 0.5) * 14
  );

  light.position.copy(fly.position);

  scene.add(fly);
  scene.add(light);

  fireflies.push({ mesh: fly, light: light, offset: Math.random() * 10 });
}
  // Load tulip MTL + OBJ
  const mtlLoader = new MTLLoader(loadManager);
  mtlLoader.load('resources/models/tulip.obj.mtl', (mtl) => {
    mtl.preload();

    const objLoader = new OBJLoader(loadManager);
    objLoader.setMaterials(mtl);

    objLoader.load('resources/models/tulip.obj', (root) => {
      tulip = root;

      const box = new THREE.Box3().setFromObject(tulip);
      const size = box.getSize(new THREE.Vector3()).length();
      const center = box.getCenter(new THREE.Vector3());

      tulip.position.sub(center);

      const scale = 2 / size;
      tulip.scale.setScalar(scale * 2);

      tulip.position.set(0, -1.2, 0);
      scene.add(tulip);
    });
  });

  // Loading progress
  loadManager.onProgress = (urlOfLastItemLoaded, itemsLoaded, itemsTotal) => {
    const progress = itemsLoaded / itemsTotal;
    progressBarElem.style.transform = `scaleX(${progress})`;
  };

  loadManager.onLoad = () => {
    loadingElem.style.display = 'none';

    singleCube = new THREE.Mesh(geometry, singleMaterial);
    singleCube.position.x = -3;
    scene.add(singleCube);
    cubes.push(singleCube);

    flowerCube = new THREE.Mesh(geometry, materials);
    flowerCube.position.x = 3;
    scene.add(flowerCube);
    cubes.push(flowerCube);
  };

  function resizeRendererToDisplaySize(renderer) {
    const canvas = renderer.domElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const needResize = canvas.width !== width || canvas.height !== height;

    if (needResize) {
      renderer.setSize(width, height, false);
    }

    return needResize;
  }

  function render(time) {
    time *= 0.001;

    if (resizeRendererToDisplaySize(renderer)) {
      const canvas = renderer.domElement;
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
    }

    cubes.forEach((cube, i) => {
      const speed = 1 + i * 0.2;
      const rot = time * speed;
      cube.rotation.x = rot;
      cube.rotation.y = rot;
    });

    if (tulip) {
      tulip.rotation.y = time * 0.8;
    }
    fireflies.forEach((f, i) => {
    const t = time + f.offset;

    f.mesh.position.x += Math.sin(t * 0.5 + i) * 0.01;
    f.mesh.position.z += Math.cos(t * 0.5 + i) * 0.01;
    f.mesh.position.y = 1.5 + Math.sin(t * 2) * 0.5;

    f.light.position.copy(f.mesh.position);
  });

    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

main();