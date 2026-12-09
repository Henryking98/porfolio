export const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const FRAGMENT_SHADER = `
  uniform sampler2D map;
  uniform float alpha;
  uniform vec2 uSize;
  uniform float uRadius;
  varying vec2 vUv;
  void main() {
    vec2 pxPos = (vUv - 0.5) * uSize;
    vec2 halfSize = uSize * 0.5;
    vec2 q = abs(pxPos) - halfSize + uRadius;
    float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - uRadius;
    float edge = 1.0 - smoothstep(-0.5, 0.5, dist);
    if (edge <= 0.0) discard;
    vec4 c = texture2D(map, vUv);
    gl_FragColor = vec4(c.rgb, c.a * alpha * edge);
  }
`;
