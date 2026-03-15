import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

const canvas = document.getElementById('intro-webgl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 24;

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const starGeo = new THREE.BufferGeometry();
const starCount = 1800;
const positions = new Float32Array(starCount * 3);

for (let i = 0; i < starCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
}

starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const starMat = new THREE.PointsMaterial({
    color: 0xaa66ff,
    size: 0.18,
    transparent: true,
    opacity: 0.8,
});

const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

const ambient = new THREE.AmbientLight(0x8855ff, 1.2);
scene.add(ambient);

function animate() {
    requestAnimationFrame(animate);
    stars.rotation.y += 0.0007;
    stars.rotation.x += 0.00035;

    const pos = starGeo.attributes.position.array;
    for (let i = 2; i < pos.length; i += 3) {
        pos[i] += 0.09;
        if (pos[i] > 35) {
            pos[i] = -45;
        }
    }

    starGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
