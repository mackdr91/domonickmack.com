/**
 * Author: Domonick Mack
 * Date: 2026-12-14
 * Description: Removes the background from the source portrait, suppresses green fringe spill, and generates a smooth 2.5D depth map for Three.js parallax.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { removeBackground } from '@imgly/background-removal-node';

const SOURCE_PATH = path.resolve('assets/portrait-source.jpg');
const OUTPUT_DIR = path.resolve('public/images');
const CUTOUT_PNG = path.join(OUTPUT_DIR, 'portrait-cutout.png');
const CUTOUT_WEBP = path.join(OUTPUT_DIR, 'portrait-cutout.webp');
const DEPTH_PNG = path.join(OUTPUT_DIR, 'portrait-depth.png');

/**
 * Suppresses residual green-screen foliage spill along subject borders so the
 * cutout blends cleanly against the dark Obsidian studio backdrop.
 */
function suppressGreenSpill(rgba, width, height) {
  const out = Buffer.from(rgba);

  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    const r = out[idx];
    const g = out[idx + 1];
    const b = out[idx + 2];
    let a = out[idx + 3];

    if (a < 10) {
      out[idx] = 0;
      out[idx + 1] = 0;
      out[idx + 2] = 0;
      out[idx + 3] = 0;
      continue;
    }

    const y = Math.floor(i / width);
    const x = i % width;

    // Clean out faint bokeh-ghosting on the blurred lower-left background arm
    if (y > height * 0.74 && x < width * 0.52 && a < 180) {
      out[idx] = 0;
      out[idx + 1] = 0;
      out[idx + 2] = 0;
      out[idx + 3] = 0;
      continue;
    }

    const maxRB = Math.max(r, b);
    const excessGreen = g - maxRB;

    // Aggressively despill semi-transparent fringe pixels and mildly despill bright green reflections
    if (excessGreen > 6) {
      const edgeFactor = a < 245 ? 1.0 : 0.72;
      const newG = Math.max(0, Math.round(g - excessGreen * edgeFactor));
      out[idx + 1] = newG;

      // Slightly deepen semi-transparent green edge pixels so they don't glow on obsidian
      if (a < 230 && excessGreen > 20) {
        const darken = 0.78;
        out[idx] = Math.round(r * darken);
        out[idx + 1] = Math.round(newG * darken);
        out[idx + 2] = Math.round(b * darken);
      }
    }
  }

  return out;
}

/**
 * Generates a smooth anatomical 2.5D depth map from the foreground alpha mask.
 * Brighter values = closer to the viewer (face/nose/cap front),
 * darker values = further back (shoulders, edges, background).
 */
async function generateDepthMap(rgba, width, height) {
  const depthRaw = Buffer.alloc(width * height);

  // Focal center of Domonick's face/nose in the 1024x1024 portrait (~x: 0.43, y: 0.41)
  const faceCx = width * 0.44;
  const faceCy = height * 0.40;
  const faceRx = width * 0.28;
  const faceRy = height * 0.34;

  // Shoulder/torso depth lobe (~x: 0.68, y: 0.78)
  const torsoCx = width * 0.66;
  const torsoCy = height * 0.78;
  const torsoRx = width * 0.36;
  const torsoRy = height * 0.32;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = y * width + x;
      const alpha = rgba[idx * 4 + 3] / 255;

      if (alpha < 0.05) {
        depthRaw[idx] = 0;
        continue;
      }

      // Elliptical falloff around head/face (closest to camera)
      const dxFace = (x - faceCx) / faceRx;
      const dyFace = (y - faceCy) / faceRy;
      const faceDistSq = dxFace * dxFace + dyFace * dyFace;
      const faceDepth = Math.max(0, 1.0 - faceDistSq * 0.72);

      // Secondary depth volume for shoulders/torso (mid-ground)
      const dxTorso = (x - torsoCx) / torsoRx;
      const dyTorso = (y - torsoCy) / torsoRy;
      const torsoDistSq = dxTorso * dxTorso + dyTorso * dyTorso;
      const torsoDepth = Math.max(0, 1.0 - torsoDistSq * 0.85) * 0.68;

      // Subtle luminance cue from facial highlights for micro-relief
      const r = rgba[idx * 4];
      const g = rgba[idx * 4 + 1];
      const b = rgba[idx * 4 + 2];
      const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      const combined = Math.min(
        1.0,
        Math.max(faceDepth * 0.88, torsoDepth) + luma * 0.12
      );

      // Floor inside silhouette at 0.18 so subject separates cleanly from 0.0 background
      const finalVal = (0.18 + combined * 0.82) * alpha;
      depthRaw[idx] = Math.max(0, Math.min(255, Math.round(finalVal * 255)));
    }
  }

  // Blur smoothly so UV parallax displacement has zero jagged edges
  return sharp(depthRaw, {
    raw: { width, height, channels: 1 },
  })
    .blur(14)
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  console.log('1/4 Running ML foreground segmentation on source portrait...');
  const blob = await removeBackground(pathToFileURL(SOURCE_PATH).href, {
    model: 'medium',
    output: {
      format: 'image/png',
      quality: 1,
    },
  });

  const cutoutArrayBuffer = await blob.arrayBuffer();
  const cutoutBuffer = Buffer.from(cutoutArrayBuffer);

  console.log('2/4 Applying green-spill suppression and edge refinement...');
  const { data: rawRgba, info } = await sharp(cutoutBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const cleanRgba = suppressGreenSpill(rawRgba, info.width, info.height);

  console.log('3/4 Writing portrait-cutout.png and portrait-cutout.webp...');
  const cleanSharp = sharp(cleanRgba, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });

  await cleanSharp.clone().png({ compressionLevel: 9 }).toFile(CUTOUT_PNG);
  await cleanSharp.clone().webp({ quality: 92, alphaQuality: 96 }).toFile(CUTOUT_WEBP);

  console.log('4/4 Generating smooth 2.5D depth map (portrait-depth.png)...');
  const depthPng = await generateDepthMap(cleanRgba, info.width, info.height);
  await fs.writeFile(DEPTH_PNG, depthPng);

  console.log('Done! Generated:');
  console.log(`  - ${CUTOUT_PNG}`);
  console.log(`  - ${CUTOUT_WEBP}`);
  console.log(`  - ${DEPTH_PNG}`);
}

main().catch((err) => {
  console.error('Portrait preparation failed:', err);
  process.exit(1);
});
