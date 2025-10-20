import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.154.0/build/three.module.js';

        // --- Configuración básica ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x1a1a2e); // Fondo oscuro
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        document.body.appendChild(renderer.domElement);

        // --- Luces ---
        // Se necesitan luces para que los materiales MeshStandardMaterial sean visibles
        const ambientLight = new THREE.AmbientLight(0x404040, 1.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
        directionalLight.position.set(5, 10, 7);
        scene.add(directionalLight);

        // --- Geometría y Material Base ---
        const cubeGeometry = new THREE.BoxGeometry(1.2, 1.2, 1.2);

        // --- Creación de los Cubos ---
        // Cubo 1 (Verde)
        const material1 = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
        const cube1 = new THREE.Mesh(cubeGeometry, material1);
        cube1.position.x = -2.5; // Posición simétrica

        scene.add(cube1);

        // Cubo 2 (Azul)
        const material2 = new THREE.MeshStandardMaterial({ color: 0x00aaff });
        const cube2 = new THREE.Mesh(cubeGeometry, material2);
        cube2.position.x = 0; // Centro
        scene.add(cube2);

        // Cubo 3 (Rojo)
        const material3 = new THREE.MeshStandardMaterial({ color: 0xff0055 });
        const cube3 = new THREE.Mesh(cubeGeometry, material3);
        cube3.position.x = 2.5; // Posición simétrica
        scene.add(cube3);

        // --- Posicionar la cámara ---
        camera.position.set(0, 0, 7); // Centrar la cámara verticalmente
        camera.lookAt(0, 0, 0); // Que la cámara mire al origen

        // --- Función de animación ---
        function animate() {
            // Rotación para el primer cubo (más lento)
            cube1.rotation.x += 0.008;
            cube1.rotation.y += 0.008;

            // Rotación para el segundo cubo (velocidad normal)
            cube2.rotation.x += 0.012;
            cube2.rotation.y += 0.012;

            // Rotación para el tercer cubo (más rápido)
            cube3.rotation.x += 0.018;
            cube3.rotation.y += 0.018;

            renderer.render(scene, camera);
        }

        // Iniciar la animación
        renderer.setAnimationLoop(animate);

        // --- Manejo del cambio de tamaño de la ventana ---
        function onWindowResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
