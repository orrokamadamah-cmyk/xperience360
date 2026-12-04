const scenes = [
  ['Living room', 'C02-01-Living-Room-360', -8],
  ['Kitchen & dining', 'C02-02-Kitchen-and-Dining-360', -6],
  ['Bedroom', 'C02-03-Bedroom-360', -8],
  ['Bathroom', 'C02-04-Bathroom-360', -9],
  ['Terrace', 'C02-05-Terrace-360', -12],
  ['Entrance & store', 'C02-06-Entrance-and-Store-360', -7],
];
export function mountViewer(root) {
  const events = new AbortController();
  function listen(target, event, handler, options = {}) {
    target.addEventListener(event, handler, {...options, signal: events.signal});
  }
  const stage = root.querySelector('#stage');
  const canvas = root.querySelector('#panorama');
  const poster = root.querySelector('#poster');
  const status = root.querySelector('#status');
  const rooms = root.querySelector('#rooms');
  const fullscreen = root.querySelector('#fullscreen');
  const radians = Math.PI / 180;
  const blank = '0';
  const pointers = new Map();
  const images = new Map();
  const view = { yaw: 0, pitch: 0, fov: 52 };
  let current = -1;
  let revision = 0;
  let frame = 0;
  let textureReady = false;
  let renderer = null;

  function initRenderer() {
    const gl = canvas.getContext('webgl', {alpha: false, antialias: false, depth: false, powerPreference: 'low-power'});
    if (!gl) return null;

    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      return shader;
    }

    const vertex = compile(gl.VERTEX_SHADER, `
      attribute vec2 point;
      varying vec2 screen;
      void main() {
        screen = point;
        gl_Position = vec4(point, 0.0, 1.0);
      }
    `);
    const fragment = compile(gl.FRAGMENT_SHADER, `
      precision highp float;
      varying vec2 screen;
      uniform sampler2D panorama;
      uniform vec3 camera;
      uniform float aspect;
      const float PI = 3.141592653589793;
      void main() {
        vec3 ray = normalize(vec3(screen.x * aspect * camera.z, screen.y * camera.z, 1.0));
        float cp = cos(camera.y), sp = sin(camera.y);
        vec3 tilted = vec3(ray.x, cp * ray.y + sp * ray.z, -sp * ray.y + cp * ray.z);
        float cy = cos(camera.x), sy = sin(camera.x);
        vec3 world = vec3(cy * tilted.x + sy * tilted.z, tilted.y, -sy * tilted.x + cy * tilted.z);
        float u = fract(0.5 + atan(world.x, world.z) / (2.0 * PI));
        float v = 0.5 - asin(clamp(world.y, -1.0, 1.0)) / PI;
        gl_FragColor = texture2D(panorama, vec2(u, v));
      }
    `);
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const point = gl.getAttribLocation(program, 'point');
    gl.enableVertexAttribArray(point);
    gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return {
      gl,
      camera: gl.getUniformLocation(program, 'camera'),
      aspect: gl.getUniformLocation(program, 'aspect'),
      maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    };
  }

  function announce(message = '') {
    status.textContent = message;
    status.hidden = !message;
  }

  function render() {
    frame = 0;
    if (!renderer || !textureReady) return;
    const {gl, camera, aspect} = renderer;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform3f(camera, view.yaw * radians, view.pitch * radians, Math.tan(view.fov * radians / 2));
    gl.uniform1f(aspect, width / height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function redraw() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function changeView(yaw, pitch, fov = view.fov) {
    view.yaw = ((yaw % 360) + 360) % 360;
    view.pitch = Math.max(-89, Math.min(89, pitch));
    view.fov = Math.max(26, Math.min(86, fov));
    redraw();
  }

  const motion = root.querySelector('#motion');
  let tracking = false;
  let lastDirection = null;
  let firstReadingTimer;
  let tap = null;

  function stopMotion(message = '') {
    tracking = false;
    lastDirection = null;
    clearTimeout(firstReadingTimer);
    window.removeEventListener('deviceorientation', followPhone);
    motion.textContent = 'Use motion';
    motion.setAttribute('aria-pressed', 'false');
    announce(message);
  }

  function followPhone({alpha, beta, gamma}) {
    if (![alpha, beta, gamma].every(Number.isFinite)) return;
    const a = alpha * radians, b = beta * radians, g = gamma * radians;
    // Rotate the rear-facing camera axis into east, north and up coordinates.
    // The axis is the same in portrait and landscape.
    const east = -Math.cos(a) * Math.sin(g) - Math.sin(a) * Math.sin(b) * Math.cos(g);
    const north = -Math.sin(a) * Math.sin(g) + Math.cos(a) * Math.sin(b) * Math.cos(g);
    const up = -Math.cos(b) * Math.cos(g);
    const horizontal = Math.hypot(east, north);
    const yaw = horizontal < 0.001 ? lastDirection?.yaw : Math.atan2(east, north) / radians;
    const pitch = Math.atan2(up, horizontal) / radians;
    if (lastDirection) {
      const delta = yaw == null || lastDirection.yaw == null ? 0 : (yaw - lastDirection.yaw + 540) % 360 - 180;
      changeView(view.yaw + delta, view.pitch + pitch - lastDirection.pitch);
    } else {
      clearTimeout(firstReadingTimer);
      motion.textContent = 'Motion on';
      motion.setAttribute('aria-pressed', 'true');
      announce();
    }
    lastDirection = {yaw, pitch};
  }

  listen(motion, 'click', async () => {
    if (tracking) return stopMotion();
    if (!renderer) return announce('Phone motion needs the 360° view. Open this link directly in Safari or Chrome and reload to retry WebGL.');
    if (!window.isSecureContext) return announce('Open this tour over HTTPS to use phone motion. You can drag to explore here.');
    const sensor = window.DeviceOrientationEvent;
    if (!sensor) return announce('Motion is unavailable in this browser. Drag to explore.');
    motion.disabled = true;
    try {
      if (typeof sensor.requestPermission === 'function' && await sensor.requestPermission() !== 'granted') {
        return announce('Motion access was denied. Allow it in your browser settings or drag to explore.');
      }
      if (events.signal.aborted) return;
      if (!renderer) return announce('The 360° view was interrupted. Reload to try again.');
      tracking = true;
      motion.textContent = 'Waiting…';
      firstReadingTimer = setTimeout(() => stopMotion('No motion readings received. Check sensor access or drag to explore.'), 5000);
      window.addEventListener('deviceorientation', followPhone);
    } catch {
      stopMotion('Could not access the motion sensor. Drag to explore.');
    } finally {
      motion.disabled = false;
    }
  });

  function resetView() {
    lastDirection = null;
    const ratio = canvas.clientWidth / Math.max(canvas.clientHeight, 1);
    const fov = ratio < 0.85 ? 69 : ratio > 2.1 ? 48 : 56;
    changeView(0, scenes[current][2], fov);
  }

  function load(index) {
    if (!images.has(index)) {
      const image = new Image();
      images.set(index, new Promise((resolve, reject) => {
        image.onload = () => resolve(image);
        image.onerror = () => { images.delete(index); reject(Error('Panorama failed to load')); };
        image.src = './photos/' + scenes[index][1] + '.jpg';
      }));
    }
    return images.get(index);
  }

  function attachTexture(image) {
    const {gl, maxTexture} = renderer;
    let source = image;
    if (image.naturalWidth > maxTexture) {
      source = document.createElement('canvas');
      source.width = maxTexture;
      source.height = maxTexture / 2;
      source.getContext('2d').drawImage(image, 0, 0, source.width, source.height);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    if (gl.getError() !== gl.NO_ERROR) throw Error('Panorama texture could not be uploaded');
  }

  async function showScene(index, moveStrip = true) {
    const ticket = ++revision;
    current = (index + scenes.length) % scenes.length;
    const [title, file] = scenes[current];
    root.querySelector('#room-title').textContent = title;
    root.querySelector('#room-count').textContent = String(current + 1).padStart(2, blank) + ' / ' + String(scenes.length).padStart(2, blank);
    canvas.setAttribute('aria-label', '360° view of ' + title.toLowerCase());
    for (const [i, button] of [...rooms.children].entries()) {
      if (i === current) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
    if (moveStrip && rooms.scrollWidth > rooms.clientWidth) {
      rooms.children[current].scrollIntoView({block: 'nearest', inline: 'nearest', behavior: 'instant'});
    }
    poster.src = './photos/' + file + '-preview.jpg';
    stage.classList.remove('ready');
    textureReady = false;
    resetView();
    if (!renderer) {
      announce('360° requires WebGL. Room previews are available below.');
      return;
    }

    announce('Loading 360° view…');
    try {
      const image = await load(current);
      if (ticket !== revision || !renderer) return;
      attachTexture(image);
      textureReady = true;
      render();
      stage.classList.add('ready');
      announce();
      const next = (current + 1) % scenes.length;
      load(next).catch(() => {});
    } catch (error) {
      console.error('Could not render panorama:', file, error);
      if (ticket === revision) announce('Could not load this 360° view. Try selecting the room again.');
    }
  }

  scenes.forEach(([title, file], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'room-button';
    const thumbnail = new Image();
    thumbnail.alt = '';
    thumbnail.src = './photos/' + file + '-preview.jpg';
    const label = document.createElement('span');
    label.textContent = title;
    button.append(thumbnail, label);
    listen(button, 'click', () => showScene(index));
    rooms.append(button);
  });

  listen(root.querySelector('#previous'), 'click', () => showScene(current - 1));
  listen(root.querySelector('#next'), 'click', () => showScene(current + 1));
  listen(root.querySelector('#reset'), 'click', resetView);
  listen(root.querySelector('#zoom-in'), 'click', () => changeView(view.yaw, view.pitch, view.fov - 9));
  listen(root.querySelector('#zoom-out'), 'click', () => changeView(view.yaw, view.pitch, view.fov + 9));

  listen(canvas, 'pointerdown', event => {
    if (!textureReady || event.button !== 0 || pointers.size >= 2) return;
    tap = !pointers.size
      ? {id: event.pointerId, x: event.clientX, y: event.clientY}
      : null;
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, {x: event.clientX, y: event.clientY});
    canvas.classList.add('dragging');
  });
  listen(canvas, 'pointermove', event => {
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const point = {x: event.clientX, y: event.clientY};
    if (tap && Math.hypot(point.x - tap.x, point.y - tap.y) <= 10) return;
    tap = null;
    if (pointers.size === 2) {
      const other = [...pointers].find(([id]) => id !== event.pointerId)[1];
      const oldDistance = Math.hypot(previous.x - other.x, previous.y - other.y);
      const newDistance = Math.hypot(point.x - other.x, point.y - other.y);
      if (oldDistance > 0 && newDistance > 0) changeView(view.yaw, view.pitch, view.fov * oldDistance / newDistance);
    } else {
      const degreesPerPixel = view.fov / Math.max(1, canvas.clientHeight);
      changeView(view.yaw - (point.x - previous.x) * degreesPerPixel, view.pitch + (point.y - previous.y) * degreesPerPixel);
    }
    pointers.set(event.pointerId, point);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    listen(canvas, name, event => {
      if (tap?.id === event.pointerId) {
        if (name === 'pointerup' && Math.hypot(event.clientX - tap.x, event.clientY - tap.y) <= 10) {
          root.classList.toggle('overlay-hidden');
        }
        tap = null;
      }
      pointers.delete(event.pointerId);
      if (!pointers.size) canvas.classList.remove('dragging');
    });
  }
  listen(canvas, 'wheel', event => {
    if (!textureReady) return;
    event.preventDefault();
    changeView(view.yaw, view.pitch, view.fov + Math.sign(event.deltaY) * 4);
  }, {passive: false});

  listen(canvas, 'keydown', event => {
    const movements = {
      ArrowLeft: [-9, 0, 0], ArrowRight: [9, 0, 0], ArrowUp: [0, 7, 0], ArrowDown: [0, -7, 0],
      '+': [0, 0, -7], '=': [0, 0, -7], '-': [0, 0, 7],
    };
    if (!Object.hasOwn(movements, event.key)) return;
    event.preventDefault();
    const [yaw, pitch, fov] = movements[event.key];
    changeView(view.yaw + yaw, view.pitch + pitch, view.fov + fov);
  });
  listen(document, 'keydown', event => {
    if (event.key === 'Escape') root.classList.remove('overlay-hidden');
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showScene(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  if (!document.fullscreenEnabled || !document.body.requestFullscreen) fullscreen.hidden = true;
  listen(fullscreen, 'click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {
      announce('Full screen is unavailable in this window.');
    }
  });
  listen(document, 'fullscreenchange', () => {
    const label = document.fullscreenElement ? 'Exit full screen' : 'Enter full screen';
    fullscreen.title = label;
    fullscreen.setAttribute('aria-label', label);
    redraw();
  });
  listen(window, 'resize', redraw);
  listen(canvas, 'webglcontextlost', event => {
    event.preventDefault();
    stopMotion();
    root.classList.remove('overlay-hidden');
    renderer = null;
    textureReady = false;
    stage.classList.remove('ready');
    announce('Restoring the 360° viewer…');
  });
  listen(canvas, 'webglcontextrestored', startViewer);

  function startViewer() {
    try { renderer = initRenderer(); }
    catch { renderer = null; }
    root.querySelector('.side-controls').hidden = !renderer;
    showScene(Math.max(current, 0), false);
  }
  startViewer();

  return () => {
    events.abort();
    stopMotion();
    cancelAnimationFrame(frame);
    revision++;
    rooms.replaceChildren();
    renderer?.gl.getExtension('WEBGL_lose_context')?.loseContext();
    renderer = null;
  };
}
