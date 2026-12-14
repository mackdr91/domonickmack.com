/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Custom GLSL vertex and fragment shaders for 2.5D depth-mapped portrait parallax, directional brass rim lighting, and studio bottom fade.
 */

export const PORTRAIT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const PORTRAIT_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uColorMap;
  uniform sampler2D uDepthMap;
  uniform vec2 uMouse;
  uniform float uParallaxStrength;
  uniform float uRimIntensity;
  uniform float uRevealAlpha;
  uniform vec3 uRimColor;

  varying vec2 vUv;

  void main() {
    // Sample smooth depth map (0 = background, 1 = closest facial features)
    float depth = texture2D(uDepthMap, vUv).r;

    // 2.5D parallax UV offset proportional to depth
    vec2 parallaxOffset = uMouse * (depth - 0.35) * uParallaxStrength;
    vec2 displacedUv = clamp(vUv + parallaxOffset, 0.002, 0.998);

    vec4 colorSample = texture2D(uColorMap, displacedUv);
    float alpha = colorSample.a;

    // Discard fully transparent background pixels so 3D orbiting tags behind the head remain visible
    if (alpha < 0.04) {
      discard;
    }

    // Subtle bottom and right-shoulder studio vignette fade so the torso melts seamlessly into the obsidian stage
    float bottomFade = smoothstep(0.0, 0.16, vUv.y);
    float rightFade = smoothstep(1.0, 0.90, vUv.x);
    float studioFade = bottomFade * rightFade;

    // Compute silhouette edge gradient for warm studio brass rim light
    float texel = 0.0045;
    float aLeft = texture2D(uColorMap, clamp(displacedUv + vec2(-texel, 0.0), 0.0, 1.0)).a;
    float aRight = texture2D(uColorMap, clamp(displacedUv + vec2(texel, 0.0), 0.0, 1.0)).a;
    float aUp = texture2D(uColorMap, clamp(displacedUv + vec2(0.0, texel), 0.0, 1.0)).a;
    float aDown = texture2D(uColorMap, clamp(displacedUv + vec2(0.0, -texel), 0.0, 1.0)).a;

    vec2 edgeNormal = vec2(aLeft - aRight, aDown - aUp);
    float edgeStrength = clamp(length(edgeNormal) * 1.4, 0.0, 1.0);

    // Directional brass rim shifts subtly with pointer position
    vec2 lightDir = normalize(vec2(-0.55 + uMouse.x * 0.45, 0.72 + uMouse.y * 0.3));
    float directionalRim = max(0.0, dot(normalize(edgeNormal + vec2(0.0001)), lightDir));
    float rimGlow = edgeStrength * (0.28 + 0.72 * directionalRim) * uRimIntensity * studioFade;

    // Natural studio exposure & midtone lift so skin tones and details pop against obsidian
    vec3 liftedRgb = pow(max(colorSample.rgb, vec3(0.0001)), vec3(0.86)) * 1.14;
    vec3 finalRgb = clamp(liftedRgb + uRimColor * rimGlow * 0.72, 0.0, 1.0);

    gl_FragColor = vec4(finalRgb, alpha * studioFade * uRevealAlpha);
  }
`;
