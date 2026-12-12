import {
  CanvasTexture,
  DoubleSide,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';
import { printSheet, sheets, type Artwork } from './sheets';

// Wrap the lower-right corner around a cylinder, then continue along its tangent.
const vertexShader = `
  uniform float peel;
  uniform float hover;
  uniform float progress;
  uniform bool underneath;
  varying vec2 printUV;
  varying vec2 world;
  varying float angle;
  varying float distanceToFold;

  void main() {
    printUV = uv;
    vec2 diagonal = normalize(vec2(0.65 + 0.14 * peel, -0.76));
    float lengthToCorner = dot(vec2(0.5, -0.6) - position.xy, diagonal);
    float start = underneath ? smoothstep(0.48, 0.82, progress) : 1.0;
    distanceToFold = (0.217 + 0.092 * hover) * start + 1.64 * peel - lengthToCorner;
    float radius = 0.045 + 0.015 * hover + 0.105 * sin(peel * 3.14159);
    float arc = max(0., distanceToFold);
    float tipAngle = mix(2.96, 1.91, smoothstep(0.16, 0.75, peel));
    angle = min(arc / radius, tipAngle);
    float tail = arc - angle * radius;
    float shift = arc - radius * sin(angle) - tail * cos(angle);
    float lift = radius * (1.0 - cos(angle)) + tail * sin(angle);
    vec3 curled = vec3(position.xy - diagonal * shift, lift);
    world = (modelMatrix * vec4(curled, 1.)).xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(curled, 1.);
  }
`;

const fragmentShader = `
  uniform sampler2D paper;
  uniform float hover;
  uniform float progress;
  uniform bool underneath;
  varying vec2 printUV;
  varying vec2 world;
  varying float angle;
  varying float distanceToFold;

  void main() {
    vec2 corner = abs(printUV - 0.5) * vec2(1., 1.2) - vec2(.43, .53);
    float edgeDistance = length(max(corner, 0.)) - .07;
    if (edgeDistance > 0.) discard;
    vec3 color = texture2D(paper, printUV).rgb;
    if (underneath) {
      color = mix(vec3(1., .965, .863), color, smoothstep(0., 0.15, progress));
    }
    if (gl_FrontFacing) {
      float shade = smoothstep(-.18 - hover * .06, -.025, distanceToFold);
      color *= 1. - .19 * shade + .21 * sin(angle);
      color += .07 * sin(angle);
    } else {
      float shade = smoothstep(1.57, 2.87, angle);
      vec3 adhesive = mix(vec3(.58, .51, .4), vec3(1., .98, .87), shade);
      color = mix(adhesive, color, .095);
      color += .08 * smoothstep(.11, .28, distanceToFold);
    }
    color *= 1. - .17 * smoothstep(-.006, 0., edgeDistance);
    float opacity = 1.;
    if (underneath) {
      // Project the moving diagonal and straight edges onto the next print.
      vec2 p = mat2(0.9925, 0.122, -0.122, 0.9925) * world;
      float border = max(abs(p.x) - 0.5, abs(p.y + 0.012) - 0.60);
      vec2 direction = normalize(vec2(.65 + .14 * progress, -.76));
      float fold = dot(p, direction) - .63 + 1.54 * progress + .07 * hover;
      float shadow = 1. - smoothstep(-.025, .072 + .09 * progress, max(border, fold));
      color *= 1. - .37 * shadow;
    } else {
      opacity = 1. - smoothstep(.57, .82, progress);
    }
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    gl_FragColor = vec4(color + (grain - .5) * .092, opacity);
  }
`;

export function createRenderer(canvas: HTMLCanvasElement, artwork: Artwork) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return null;

  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1.05, 0.8, 1.26, -0.84, 0.1, 10);
  camera.position.z = 4;
  const geometry = new PlaneGeometry(1, 1.2, 100, 120);
  const textures = new Map<number, CanvasTexture>();
  function texture(index: number) {
    let map = textures.get(index);
    if (!map) {
      map = new CanvasTexture(printSheet(index, artwork));
      textures.set(index, map);
    }
    return map;
  }

  function page(underneath: boolean) {
    const material = new ShaderMaterial({
      uniforms: {
        paper: { value: null },
        peel: { value: 0 },
        hover: { value: 0 },
        progress: { value: 0 },
        underneath: { value: underneath },
      },
      vertexShader,
      fragmentShader,
      side: DoubleSide,
      transparent: true,
    });
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = underneath ? 0 : 1;
    mesh.position.z = underneath ? -1 : 0;
    scene.add(mesh);
    return mesh;
  }
  const front = page(false);
  const back = page(true);
  front.rotation.z = -0.122;

  let previous = -1;
  let previousHover = 0;
  return {
    draw(position: number, hover: number) {
      const index = Math.floor(position);
      const progress = position - index;
      const next = (index + 1) % sheets.length;
      const width = Math.min(
        1600,
        Math.round(canvas.clientWidth * Math.max(1.5, devicePixelRatio)),
      );
      if (canvas.width !== width) {
        renderer.setSize(width, (width * 2.1) / 1.85, false);
      } else if (position === previous && hover === previousHover) {
        return;
      }
      previous = position;
      previousHover = hover;
      front.material.uniforms.hover.value = hover;
      back.material.uniforms.hover.value = hover;
      front.material.uniforms.paper.value = texture(index);
      front.material.uniforms.peel.value = progress;
      front.material.uniforms.progress.value = progress;
      back.material.uniforms.paper.value = texture(next);
      back.material.uniforms.progress.value = progress;
      const rise = Math.min(1, progress * 1.25);
      back.rotation.z = 0.04 + (front.rotation.z - 0.04) * rise;
      back.position.y = -0.018 * (1 - rise);
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      front.material.dispose();
      back.material.dispose();
      textures.forEach((map) => map.dispose());
      renderer.dispose();
    },
  };
}
