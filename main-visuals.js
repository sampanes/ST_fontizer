import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

const canvas = document.getElementById('forge-webgl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 20;

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const knotGeometry = new THREE.TorusKnotGeometry(5.8, 1.7, 280, 24);
const knotMaterial = new THREE.MeshStandardMaterial({
    color: 0x8a2dff,
    metalness: 0.8,
    roughness: 0.25,
    emissive: 0x1c0836,
});

const knot = new THREE.Mesh(knotGeometry, knotMaterial);
scene.add(knot);

const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(knotGeometry),
    new THREE.LineBasicMaterial({ color: 0x00ffe1, transparent: true, opacity: 0.2 })
);
scene.add(wire);

const light1 = new THREE.PointLight(0xc200ff, 10, 120);
light1.position.set(9, 6, 18);
scene.add(light1);

const light2 = new THREE.PointLight(0x00ffe1, 9, 120);
light2.position.set(-9, -4, 12);
scene.add(light2);

const ambient = new THREE.AmbientLight(0x555577, 0.85);
scene.add(ambient);

function animate() {
    requestAnimationFrame(animate);

    knot.rotation.x += 0.0035;
    knot.rotation.y += 0.005;
    wire.rotation.x = knot.rotation.x;
    wire.rotation.y = knot.rotation.y;

    const t = performance.now() * 0.001;
    knot.position.y = Math.sin(t * 0.9) * 0.8;
    wire.position.y = knot.position.y;

    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
