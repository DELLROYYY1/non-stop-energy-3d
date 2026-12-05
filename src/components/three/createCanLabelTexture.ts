import * as THREE from 'three';
import type { DrinkItem } from '../../data/drinks';

export interface CanTextures {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
}

/**
 * Generates high-resolution (2048x1024) procedural diffuse, roughness, and metalness
 * textures for a 0.5L energy drink can. Designed so front (u ≈ 0.25) and back (u ≈ 0.75)
 * both look rich when the user rotates the can 360°.
 */
export function createCanLabelTextures(drink: DrinkItem): CanTextures {
  const width = 2048;
  const height = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d')!;

  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = width;
  metalCanvas.height = height;
  const mCtx = metalCanvas.getContext('2d')!;

  const { labelStyle, specs } = drink;

  // 1. Base metallic blue gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, labelStyle.baseTopColor);
  bgGrad.addColorStop(0.45, '#072459');
  bgGrad.addColorStop(0.75, labelStyle.baseBottomColor);
  bgGrad.addColorStop(1, '#020b1c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Base roughness (satin matte = ~0.38 -> gray 97) and metalness (~0.68 -> gray 173)
  rCtx.fillStyle = 'rgb(98, 98, 98)';
  rCtx.fillRect(0, 0, width, height);
  mCtx.fillStyle = 'rgb(175, 175, 175)';
  mCtx.fillRect(0, 0, width, height);

  // 2. Subtle vertical brushed-metal micro-lines
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = '#60a5fa';
  for (let x = 0; x < width; x += 6) {
    if (x % 18 === 0) {
      ctx.fillRect(x, 0, 1, height);
    }
  }
  ctx.restore();

  // 3. Dynamic diagonal neon-orange speed slashes wrapping around the can
  const drawSlash = (
    targetCtx: CanvasRenderingContext2D,
    xStart: number,
    slashWidth: number,
    fill: string,
    alpha = 1
  ) => {
    targetCtx.save();
    targetCtx.globalAlpha = alpha;
    targetCtx.fillStyle = fill;
    targetCtx.beginPath();
    targetCtx.moveTo(xStart, 0);
    targetCtx.lineTo(xStart + slashWidth, 0);
    targetCtx.lineTo(xStart + slashWidth - 340, height);
    targetCtx.lineTo(xStart - 340, height);
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.restore();
  };

  // Orange hero slashes + electric cyan accents
  drawSlash(ctx, 420, 190, labelStyle.stripeColor, 0.95);
  drawSlash(ctx, 640, 42, '#ff9e2c', 0.9);
  drawSlash(ctx, 360, 26, '#00aaff', 0.75);

  drawSlash(ctx, 1440, 140, labelStyle.stripeColor, 0.85);
  drawSlash(ctx, 1605, 28, '#00aaff', 0.7);

  // Make orange slashes glossier & slightly more metallic
  drawSlash(rCtx, 420, 190, 'rgb(38, 38, 38)', 1);
  drawSlash(rCtx, 640, 42, 'rgb(30, 30, 30)', 1);
  drawSlash(rCtx, 1440, 140, 'rgb(38, 38, 38)', 1);

  drawSlash(mCtx, 420, 190, 'rgb(225, 225, 225)', 1);
  drawSlash(mCtx, 1440, 140, 'rgb(225, 225, 225)', 1);

  // 4. Top & bottom metallic trim bands
  const drawTrimBand = (y: number, h: number) => {
    const grad = ctx.createLinearGradient(0, y, width, y);
    grad.addColorStop(0, '#ff6b00');
    grad.addColorStop(0.35, '#ff9a3c');
    grad.addColorStop(0.5, '#0088ff');
    grad.addColorStop(0.85, '#ff6b00');
    grad.addColorStop(1, '#ff6b00');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, width, h);
  };
  drawTrimBand(0, 22);
  drawTrimBand(height - 22, 22);

  // 5. Front hero branding (centered around x = 512)
  const frontX = 512;
  ctx.save();
  ctx.translate(frontX, height / 2);
  ctx.rotate(-0.08);

  // Dark backing plate for crisp legibility
  ctx.fillStyle = 'rgba(2, 10, 26, 0.72)';
  ctx.beginPath();
  ctx.roundRect(-300, -210, 600, 420, 28);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = labelStyle.stripeColor;
  ctx.stroke();

  // "NON" + "STOP" stacked bold typography
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.shadowColor = 'rgba(255, 107, 0, 0.55)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 124px "Unbounded", "Arial Black", sans-serif';
  ctx.fillText('NON', 0, -78);

  ctx.shadowColor = 'rgba(0, 136, 255, 0.65)';
  ctx.fillStyle = labelStyle.stripeColor;
  ctx.font = '900 124px "Unbounded", "Arial Black", sans-serif';
  ctx.fillText('STOP', 0, 42);

  // Flavor pill
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#0066ff';
  ctx.beginPath();
  ctx.roundRect(-165, 118, 330, 56, 28);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#60a5fa';
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px "Unbounded", "Arial", sans-serif';
  ctx.fillText(labelStyle.flavorTitle, 0, 148);
  ctx.restore();

  // Glossy varnish on front logo
  rCtx.save();
  rCtx.translate(frontX, height / 2);
  rCtx.rotate(-0.08);
  rCtx.fillStyle = 'rgb(28, 28, 28)';
  rCtx.beginPath();
  rCtx.roundRect(-300, -210, 600, 420, 28);
  rCtx.fill();
  rCtx.restore();

  // Bottom front volume badge
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '700 26px "Inter", "Arial", sans-serif';
  ctx.fillText(labelStyle.subBadge, frontX, height - 66);
  ctx.restore();

  // 6. Back of can (centered around x = 1536) — nutrition & energy formula + barcode
  const backX = 1536;
  ctx.save();
  ctx.translate(backX, height / 2);

  ctx.fillStyle = 'rgba(3, 12, 30, 0.84)';
  ctx.beginPath();
  ctx.roundRect(-290, -340, 580, 680, 24);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 107, 0, 0.7)';
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ff6b00';
  ctx.font = '800 34px "Unbounded", "Arial", sans-serif';
  ctx.fillText('NON STOP ORIGINAL', -240, -270);

  ctx.fillStyle = '#93c5fd';
  ctx.font = '600 22px "Inter", "Arial", sans-serif';
  ctx.fillText('ЕНЕРГЕТИЧНИЙ НАПІЙ • 500 МЛ', -240, -230);

  // Divider
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(-240, -200, 480, 2);

  const rows: [string, string][] = [
    ['КОФЕЇН', specs.caffeine],
    ['ТАУРИН', specs.taurine],
    ['ВІТАМІНИ', specs.vitamins],
    ['ЕНЕРГ. ЦІННІСТЬ', specs.calories],
    ['ОБʼЄМ', specs.volume],
  ];

  rows.forEach(([label, val], idx) => {
    const y = -140 + idx * 62;
    ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
    ctx.font = '600 21px "Inter", "Arial", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, -240, y);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 23px "Inter", "Arial", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(val, 240, y);

    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(-240, y + 20, 480, 1);
  });

  // Barcode block
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(-140, 195, 280, 95, 10);
  ctx.fill();

  ctx.fillStyle = '#05070d';
  let bx = -120;
  const widths = [4, 2, 6, 2, 3, 5, 2, 4, 2, 6, 3, 2, 5, 3, 2, 4, 6, 2, 3, 4, 2, 5, 3, 2, 4];
  widths.forEach((w, i) => {
    if (i % 2 === 0) {
      ctx.fillRect(bx, 210, w * 2.2, 56);
    }
    bx += w * 3.1;
  });

  ctx.textAlign = 'center';
  ctx.font = '700 15px monospace';
  ctx.fillText('4820000 500127', 0, 282);
  ctx.restore();

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 8;
  roughnessMap.needsUpdate = true;

  const metalnessMap = new THREE.CanvasTexture(metalCanvas);
  metalnessMap.anisotropy = 8;
  metalnessMap.needsUpdate = true;

  return { map, roughnessMap, metalnessMap };
}
