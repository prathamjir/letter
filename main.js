let scene, camera, renderer;
let envelope, topFlap, letter3D;
let opened = false;

init();
animate();
hearts();
music();

/* ---------- INIT ---------- */
function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  // Cinematic start (far)
  camera.position.set(0, 0.5, 14);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.getElementById("container").appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5, 5, 5);
  scene.add(light);

  createEnvelope();

  window.addEventListener("click", openEnvelope);
  window.addEventListener("resize", resize);
}

/* ---------- ENVELOPE ---------- */
function createEnvelope() {
  envelope = new THREE.Group();

  const baseMat = new THREE.MeshStandardMaterial({ color: 0xf472b6 });
  const flapMat = new THREE.MeshStandardMaterial({ color: 0xfb7185 });

  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 4),
    baseMat
  );
  envelope.add(back);

  // Top flap
  topFlap = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 3),
    flapMat
  );
  topFlap.position.set(0, 2, 0.03);
  topFlap.geometry.translate(0, -1.5, 0);
  topFlap.rotation.x = Math.PI;
  envelope.add(topFlap);

  // Letter (3D)
  letter3D = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 3.4),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  letter3D.position.set(0, -0.6, -0.05);
  envelope.add(letter3D);

  scene.add(envelope);
}

/* ---------- OPEN ENVELOPE ---------- */
function openEnvelope() {
  if (opened) return;
  opened = true;

  // Open flap
  gsap.to(topFlap.rotation, {
    x: 0,
    duration: 1.2,
    ease: "power3.out"
  });

  // Letter slides
  gsap.to(letter3D.position, {
    y: 1.5,
    duration: 1.4,
    ease: "power3.out",
    onComplete: showLetterHTML
  });

  // 🎬 Cinematic camera push
  gsap.to(camera.position, {
    z: 8,
    y: 0.8,
    duration: 2.2,
    ease: "power2.out"
  });
}

/* ---------- SHOW HTML LETTER ---------- */
function showLetterHTML() {
  const letter = document.getElementById("letter");
  letter.classList.remove("hidden");

  gsap.fromTo(
    letter,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1,
      ease: "power2.out",
      onComplete: startTypewriter
    }
  );
}

/* ---------- TYPEWRITER (FIXED) ---------- */
function startTypewriter() {
  const lines = [
    "Dear Radhika,",
    "",
    "This letter is small, but the gratitude is endless.",
    "Thank you for being my safe place, my constant,",
    "and my best friend.",
    "",
    "Life feels lighter with you in it.",
    "",
    "Always grateful "
  ];

  const el = document.getElementById("typewriter");
  el.classList.add("handwriting");

  const ink = document.getElementById("ink");
  ink.volume = 0.25;

  let line = 0;
  let char = 0;

  function type() {
    if (line >= lines.length) {
      gsap.to(".signature", { opacity: 1, duration: 1.2 });
      return;
    }

    const current = lines[line];

    if (char >= current.length) {
      el.appendChild(document.createElement("br"));
      line++;
      char = 0;

      // 🎬 camera micro-move on emotional pause
      gsap.to(camera.position, {
        z: camera.position.z - 0.15,
        duration: 0.8,
        ease: "power1.out"
      });

      setTimeout(type, 700);
      return;
    }

    const ch = current[char];

    if (ch === " ") {
      el.appendChild(document.createTextNode(" "));
      char++;
      setTimeout(type, 80);
      return;
    }

    if (ch === "🤍") {
      el.appendChild(document.createTextNode("🤍"));
      char++;
      setTimeout(type, 900);
      return;
    }

    const span = document.createElement("span");
    span.textContent = ch;
    el.appendChild(span);

    ink.currentTime = 0;
    ink.play();

    let delay = Math.random() * 40 + 60;
    if (ch === ",") delay = 280;
    if (ch === ".") delay = 520;

    char++;
    setTimeout(type, delay);
  }

  type();
}

/* ---------- ANIMATE ---------- */
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

/* ---------- RESIZE ---------- */
function resize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/* ---------- HEARTS ---------- */
function hearts() {
  const c = document.getElementById("hearts");
  const ctx = c.getContext("2d");
  c.width = innerWidth;
  c.height = innerHeight;

  const particles = Array.from({ length: 25 }, () => ({
    x: Math.random() * c.width,
    y: c.height + Math.random() * 200,
    size: Math.random() * 18 + 12,
    speed: Math.random() * 0.5 + 0.3
  }));

  function draw() {
    ctx.clearRect(0, 0, c.width, c.height);
    particles.forEach(p => {
      ctx.font = `${p.size}px serif`;
      ctx.fillText("💗", p.x, p.y);
      p.y -= p.speed;
      if (p.y < -50) p.y = c.height + 100;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ---------- MUSIC ---------- */
function music() {
  const bgm = document.getElementById("bgm");
  window.addEventListener("click", () => {
    bgm.volume = 0.4;
    bgm.play();
  }, { once: true });
}
