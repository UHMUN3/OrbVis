import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import orbVertexShader from './shaders/orb/vertex.glsl'
import orbFragmentShader from './shaders/orb/fragment.glsl'





/**
 * Base
 */
// Debug
const gui = new GUI({ width: 300 })
const debugObject = {}

// Canvas
const canvas = document.querySelector('canvas.webgl')
document.querySelector('.lil-gui').classList.add('dark')
gui.close()  

// Scene
const scene = new THREE.Scene()

/**
 * Orb
 */
// Geometry
const orbGeometry = new THREE.PlaneGeometry(2, 2, 512, 512)

//Color
debugObject.depthColor = '#000000'
debugObject.surfaceColor = '#bd0aa5'


// Material
const orbMaterial = new THREE.ShaderMaterial({
    wireframe: true,
    side: THREE.DoubleSide,
    vertexShader: orbVertexShader,
    fragmentShader: orbFragmentShader,
    uniforms:
    {   
        uTime: {value: 0},


        uBigWaveElevation: {value: 1},
        uBigWavesFrequency: {value: new THREE.Vector2(10, 10)},
        uBigWavesSpeed: {value: 4},


        uSmallWavesElevation: {value: 0.15},
        uSmallWavesFrequency: {value: 3},
        uSmallWavesSpeed: {value: 0.2},
        uSmallWavesIterations: {value: 4},


        uDepthColor: {value: new THREE.Color(debugObject.depthColor)},
        uSurfaceColor: {value: new THREE.Color(debugObject.surfaceColor)},
        uColorOffset: {value: 0.25},
        uColorMultiplier: {value: 2},
    }
})



//Debug
// gui.add(orbMaterial.uniforms.uBigWaveElevation, 'value').min(0).max(1).step(0.001).name('uBigWaveElevation')
// gui.add(orbMaterial.uniforms.uBigWavesFrequency.value, 'x').min(0).max(10).step(0.001).name('uBigWavesFrequencyX')
// gui.add(orbMaterial.uniforms.uBigWavesFrequency.value, 'y').min(0).max(10).step(0.001).name('uBigWavesFrequencyY')
// gui.add(orbMaterial.uniforms.uBigWavesSpeed, 'value').min(0).max(4).step(0.001).name('uBigWavesSpeed')
gui.addColor(debugObject, 'depthColor').onChange(() =>
{
    orbMaterial.uniforms.uDepthColor.value.set(debugObject.depthColor)
})
gui.addColor(debugObject, 'surfaceColor').onChange(() =>
    {
        orbMaterial.uniforms.uSurfaceColor.value.set(debugObject.surfaceColor)
    })
gui.add(orbMaterial.uniforms.uColorOffset, 'value').min(0).max(1).step(0.001).name('uColorOffset')
gui.add(orbMaterial.uniforms.uColorMultiplier, 'value').min(0).max(10).step(0.001).name('uColorMultiplier')
// gui.add(orbMaterial.uniforms.uSmallWavesElevation, 'value').min(0).max(1).step(0.001).name('uSmallWavesElevation')
// gui.add(orbMaterial.uniforms.uSmallWavesFrequency, 'value').min(0).max(30).step(0.001).name('uSmallWavesFrequency')
// gui.add(orbMaterial.uniforms.uSmallWavesSpeed, 'value').min(0).max(4).step(0.001).name('uSmallWavesSpeed')
// gui.add(orbMaterial.uniforms.uSmallWavesIterations, 'value').min(0).max(5).step(0.001).name('uSmallWavesIterations')


// Mesh
const orb = new THREE.Mesh(orbGeometry, orbMaterial)
orb.rotation.x = - Math.PI * 0.5
scene.add(orb)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(90, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0, 3, 0)


scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = false
controls.enabled = false

//Camera position log
// controls.addEventListener('change', () => {
//     console.log(`x: ${camera.position.x}, y: ${camera.position.y}, z: ${camera.position.z}`)
// })


/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    //Update Orb
    orbMaterial.uniforms.uTime.value = elapsedTime
    orb.rotation.z = elapsedTime * 0.5


    // Update controls
    // controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()