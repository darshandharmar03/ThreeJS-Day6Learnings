import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
// You just need to import this gtlfloader
//you can add 3d models from sketchfab.com
// you can below stuff to render it on your page 
/*const loader = new GLTFLoader();
loader.load('./gun.glb',function(model){
    scene.add(model.scene)
}) */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
const cubegeo = new THREE.BoxGeometry(2,2,3);
const cubemat = new THREE.MeshStandardMaterial({color:"red"});

let spotlight = new THREE.SpotLight("white",1,100);
spotlight.position.set(2,2,2);
scene.add(spotlight); 
const cube = new THREE.Mesh(cubegeo,cubemat);       
scene.add(cube);
camera.position.z = 8;
const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.render(scene, camera);
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
const mouse = {
    x:0,
    y:0,
}
window.addEventListener("mousemove",function (e){
    mouse.x = e.clientX/window.innerWidth;
    mouse.y = e.clientY/window.innerHeight;
});
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
function onPointerMove(event){
    pointer.x = (event.clientX/window.innerWidth)*2-1;
    pointer.y = -(event.clientY/window.innerHeight)*2+1;
    raycaster.setFromCamera(pointer,camera);
    let intersects = raycaster.intersectObjects([cube]);
    if (intersects.length>0){
        intersects[0].object.material.color.set("white");
    }

}
window.addEventListener("mousemove", onPointerMove);
let isHovered = false;
const originalColor = "red";

window.addEventListener("mousemove", (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    let intersects = raycaster.intersectObjects([cube]);
    
    if (intersects.length > 0) {
        intersects[0].object.material.color.set("white");
        isHovered = true;
    } else {
        if (isHovered) {
            cube.material.color.set(originalColor);
            isHovered = false;
        }
    }
});

let clock = new THREE.Clock();
function animate(){
    window.requestAnimationFrame(animate);
    renderer.render(scene,camera);
    cube.lookAt(new THREE.Vector3(mouse.x-0.5,-mouse.y+0.5,1))  
}
animate(); 
window.addEventListener("resize",function(e){
    camera.aspect=window.innerWidth/window.innerHeight;
    renderer.setSize(window.innerWidth/window.innerHeight);
    camera.updateProjectionMatrix();
});

const loader = new GLTFLoader();
loader.load('./gun.glb',function(model){
    scene.add(model.scene)
})