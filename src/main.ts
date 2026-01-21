import './style.css'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// --- Lenis Setup ---
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
})

function raf(time: number) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// --- Canvas & Sequence Setup ---
const canvas = document.getElementById('hero-lightpass') as HTMLCanvasElement
const context = canvas.getContext('2d')

const frameCount = 200
const currentFrame = (index: number) =>
    `/sequence/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`

const images: HTMLImageElement[] = []
const airpods = {
    frame: 0,
}

// Preload images
for (let i = 1; i <= frameCount; i++) {
    const img = new Image()
    img.src = currentFrame(i)
    images.push(img)
}

// Initial render
images[0].onload = render

function render() {
    if (!context) return
    // Scale canvas to fit window while maintaining aspect ratio
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const img = images[airpods.frame]
    if (!img) return

    const hRatio = canvas.width / img.width
    const vRatio = canvas.height / img.height
    const ratio = Math.max(hRatio, vRatio)
    const centerShift_x = (canvas.width - img.width * ratio) / 2
    const centerShift_y = (canvas.height - img.height * ratio) / 2

    context.clearRect(0, 0, canvas.width, canvas.height)
    context.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
    )
}

window.addEventListener('resize', render)

// --- Scroll Animation ---
// We want the sequence to play over the entire scroll length
// Adjust 'end' to control how long the scroll is
gsap.to(airpods, {
    frame: frameCount - 1,
    snap: 'frame',
    ease: 'none',
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom', // Or '+=5000' for a fixed scroll distance
        scrub: 0.5,
    },
    onUpdate: render,
})

// --- Text Animations ---
const sections = document.querySelectorAll('.text-overlay, .feature-callout, .final-content')

sections.forEach((section) => {
    gsap.to(section, {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: true,
        },
    })
})
