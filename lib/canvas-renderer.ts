import type { GradientPreset } from './gradients';

export type DeviceFrame = 'none' | 'browser' | 'macos' | 'phone' | 'ipad' | 'macbook' | 'iphone';

export interface RenderOptions {
  image: HTMLImageElement;
  gradient: GradientPreset | null;
  solidColor: string | null;
  padding: number;
  borderRadius: number;
  shadowEnabled: boolean;
  shadowIntensity: number;
  deviceFrame: DeviceFrame;
  isPro: boolean;
  showWatermark: boolean;
  scale?: number; // 1 = 1x, 2 = 2x, 4 = 4x
  backgroundImage?: HTMLImageElement | null;
}

const DEVICE_FRAME_EXTRAS: Record<DeviceFrame, { top: number; bottom: number; left: number; right: number }> = {
  none: { top: 0, bottom: 0, left: 0, right: 0 },
  browser: { top: 40, bottom: 0, left: 0, right: 0 },
  macos: { top: 36, bottom: 0, left: 0, right: 0 },
  phone: { top: 60, bottom: 60, left: 20, right: 20 },
  ipad: { top: 80, bottom: 80, left: 60, right: 60 },
  macbook: { top: 30, bottom: 60, left: 50, right: 50 },
  iphone: { top: 80, bottom: 80, left: 24, right: 24 },
};

function applyGradientBackground(
  ctx: CanvasRenderingContext2D,
  gradient: GradientPreset | null,
  solidColor: string | null,
  backgroundImage: HTMLImageElement | null | undefined,
  w: number,
  h: number
) {
  if (backgroundImage) {
    // Cover fill
    const scale = Math.max(w / backgroundImage.width, h / backgroundImage.height);
    const sw = backgroundImage.width * scale;
    const sh = backgroundImage.height * scale;
    ctx.drawImage(backgroundImage, (w - sw) / 2, (h - sh) / 2, sw, sh);
    return;
  }

  if (solidColor) {
    ctx.fillStyle = solidColor;
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (!gradient) {
    ctx.fillStyle = '#7c3aed';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  let grd: CanvasGradient;
  if (gradient.type === 'radial') {
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.max(w, h) * 0.7;
    grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  } else {
    const angleRad = ((gradient.angle - 90) * Math.PI) / 180;
    const halfDiag = Math.sqrt(w * w + h * h) / 2;
    const x0 = w / 2 - Math.cos(angleRad) * halfDiag;
    const y0 = h / 2 - Math.sin(angleRad) * halfDiag;
    const x1 = w / 2 + Math.cos(angleRad) * halfDiag;
    const y1 = h / 2 + Math.sin(angleRad) * halfDiag;
    grd = ctx.createLinearGradient(x0, y0, x1, y1);
  }

  for (const stop of gradient.stops) {
    grd.addColorStop(stop.position, stop.color);
  }

  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, w, h);
}

function drawBrowserFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius: number) {
  const frameH = DEVICE_FRAME_EXTRAS.browser.top;
  const totalH = h + frameH;

  // Frame background
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, x, y - frameH, w, totalH, radius + 2);
  ctx.fillStyle = '#1e1e2e';
  ctx.fill();

  // Title bar
  ctx.beginPath();
  ctx.rect(x, y - frameH, w, frameH);
  ctx.fillStyle = '#2a2a3e';
  ctx.fill();

  // Traffic lights
  const dotY = y - frameH / 2;
  const dotR = 6;
  [[x + 20, '#ff5f57'], [x + 40, '#febc2e'], [x + 60, '#28c840']].forEach(([cx, color]) => {
    ctx.beginPath();
    ctx.arc(cx as number, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = color as string;
    ctx.fill();
  });

  // URL bar
  const urlBarW = Math.min(280, w * 0.4);
  const urlBarH = 22;
  const urlBarX = x + w / 2 - urlBarW / 2;
  const urlBarY = y - frameH / 2 - urlBarH / 2;
  ctx.beginPath();
  roundRect(ctx, urlBarX, urlBarY, urlBarW, urlBarH, 11);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fill();

  ctx.restore();
}

function drawMacOSFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius: number) {
  const frameH = DEVICE_FRAME_EXTRAS.macos.top;
  const totalH = h + frameH;

  ctx.save();
  ctx.beginPath();
  roundRect(ctx, x, y - frameH, w, totalH, radius + 2);
  ctx.fillStyle = '#1e1e2e';
  ctx.fill();

  // Title bar
  ctx.beginPath();
  roundRect(ctx, x, y - frameH, w, frameH, radius + 2);
  ctx.fillStyle = '#2d2d3f';
  ctx.fill();

  // Fix bottom of title bar
  ctx.fillRect(x, y - frameH + (radius + 2), w, frameH - (radius + 2));

  // Traffic lights
  const dotY = y - frameH / 2;
  [[x + 20, '#ff5f57'], [x + 40, '#febc2e'], [x + 60, '#28c840']].forEach(([cx, color]) => {
    ctx.beginPath();
    ctx.arc(cx as number, dotY, 7, 0, Math.PI * 2);
    ctx.fillStyle = color as string;
    ctx.fill();
  });

  // Window title (centered)
  ctx.font = '13px -apple-system, BlinkMacSystemFont, "SF Pro", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.textAlign = 'center';
  ctx.fillText('Document', x + w / 2, y - frameH / 2 + 5);

  ctx.restore();
}

function drawPhoneFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const { top, bottom, left, right } = DEVICE_FRAME_EXTRAS.phone;
  const fx = x - left;
  const fy = y - top;
  const fw = w + left + right;
  const fh = h + top + bottom;

  ctx.save();
  // Phone body
  ctx.beginPath();
  roundRect(ctx, fx, fy, fw, fh, 40);
  ctx.fillStyle = '#1a1a2e';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Notch
  const notchW = fw * 0.35;
  const notchH = 24;
  const notchX = fx + fw / 2 - notchW / 2;
  ctx.beginPath();
  roundRect(ctx, notchX, fy + 12, notchW, notchH, 12);
  ctx.fillStyle = '#0a0a0a';
  ctx.fill();

  // Home indicator
  const indW = 80;
  const indH = 5;
  ctx.beginPath();
  roundRect(ctx, fx + fw / 2 - indW / 2, fy + fh - 20, indW, indH, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.3)';
  ctx.fill();

  ctx.restore();
}

function drawIPhoneFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const { top, bottom, left, right } = DEVICE_FRAME_EXTRAS.iphone;
  const fx = x - left;
  const fy = y - top;
  const fw = w + left + right;
  const fh = h + top + bottom;

  ctx.save();
  ctx.beginPath();
  roundRect(ctx, fx, fy, fw, fh, 52);
  ctx.fillStyle = '#1c1c1e';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Dynamic island
  const diW = fw * 0.25;
  const diH = 30;
  const diX = fx + fw / 2 - diW / 2;
  ctx.beginPath();
  roundRect(ctx, diX, fy + 14, diW, diH, 15);
  ctx.fillStyle = '#0a0a0a';
  ctx.fill();

  // Home indicator
  const indW = 100;
  ctx.beginPath();
  roundRect(ctx, fx + fw / 2 - indW / 2, fy + fh - 18, indW, 5, 3);
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fill();

  // Side buttons
  ctx.beginPath();
  ctx.rect(fx - 4, fy + 100, 4, 36);
  ctx.fillStyle = '#1c1c1e';
  ctx.fill();
  ctx.beginPath();
  ctx.rect(fx - 4, fy + 145, 4, 64);
  ctx.fillStyle = '#1c1c1e';
  ctx.fill();
  ctx.beginPath();
  ctx.rect(fx + fw, fy + 120, 4, 80);
  ctx.fillStyle = '#1c1c1e';
  ctx.fill();

  ctx.restore();
}

function drawIPadFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const { top, bottom, left, right } = DEVICE_FRAME_EXTRAS.ipad;
  const fx = x - left;
  const fy = y - top;
  const fw = w + left + right;
  const fh = h + top + bottom;

  ctx.save();
  ctx.beginPath();
  roundRect(ctx, fx, fy, fw, fh, 24);
  ctx.fillStyle = '#1c1c1e';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Camera
  ctx.beginPath();
  ctx.arc(fx + fw / 2, fy + 28, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#2a2a2e';
  ctx.fill();

  // Home button
  ctx.beginPath();
  ctx.arc(fx + fw / 2, fy + fh - 28, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#2a2a2e';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.restore();
}

function drawMacBookFrame(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const { top, bottom, left, right } = DEVICE_FRAME_EXTRAS.macbook;
  const fx = x - left;
  const fy = y - top;
  const fw = w + left + right;
  const fh = h + top;

  ctx.save();
  // Screen bezel
  ctx.beginPath();
  roundRect(ctx, fx, fy, fw, fh, 8);
  ctx.fillStyle = '#1c1c1e';
  ctx.fill();

  // Camera notch area
  ctx.beginPath();
  roundRect(ctx, fx + fw / 2 - 10, fy + 8, 20, 14, 7);
  ctx.fillStyle = '#0a0a0a';
  ctx.fill();

  // Camera dot
  ctx.beginPath();
  ctx.arc(fx + fw / 2, fy + 15, 3, 0, Math.PI * 2);
  ctx.fillStyle = '#2a2a2e';
  ctx.fill();

  // Base/keyboard
  const baseH = bottom;
  const baseW = fw * 1.15;
  const baseX = fx - (baseW - fw) / 2;
  const baseY = fy + fh;
  ctx.beginPath();
  ctx.moveTo(baseX + 20, baseY);
  ctx.lineTo(baseX + baseW - 20, baseY);
  ctx.lineTo(baseX + baseW, baseY + baseH);
  ctx.lineTo(baseX, baseY + baseH);
  ctx.closePath();
  ctx.fillStyle = '#2a2a2e';
  ctx.fill();

  // Hinge line
  ctx.beginPath();
  ctx.moveTo(baseX, baseY + 4);
  ctx.lineTo(baseX + baseW, baseY + 4);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
}

export function renderToCanvas(canvas: HTMLCanvasElement, opts: RenderOptions): void {
  const scale = opts.scale ?? 1;
  const {
    image,
    gradient,
    solidColor,
    padding,
    borderRadius,
    shadowEnabled,
    shadowIntensity,
    deviceFrame,
    showWatermark,
    backgroundImage,
  } = opts;

  const extra = DEVICE_FRAME_EXTRAS[deviceFrame];

  // Calculate canvas size
  const imgW = image.naturalWidth;
  const imgH = image.naturalHeight;

  // Target display width for preview (cap at 1200px)
  const contentW = imgW + extra.left + extra.right;
  const contentH = imgH + extra.top + extra.bottom;
  const totalW = (contentW + padding * 2) * scale;
  const totalH = (contentH + padding * 2) * scale;

  canvas.width = totalW;
  canvas.height = totalH;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(scale, scale);
  const cw = totalW / scale;
  const ch = totalH / scale;

  // Background
  applyGradientBackground(ctx, gradient, solidColor, backgroundImage, cw, ch);

  // Screenshot position within padded area
  const imgX = padding + extra.left;
  const imgY = padding + extra.top;

  // Shadow
  if (shadowEnabled) {
    const blur = (shadowIntensity / 100) * 60 + 4;
    const offsetY = (shadowIntensity / 100) * 20;
    ctx.save();
    ctx.shadowColor = `rgba(0,0,0,${0.3 + (shadowIntensity / 100) * 0.5})`;
    ctx.shadowBlur = blur;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = offsetY;
    ctx.beginPath();
    roundRect(ctx, imgX, imgY, imgW, imgH, borderRadius);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();
  }

  // Draw device frame (behind/around image)
  switch (deviceFrame) {
    case 'browser':
      drawBrowserFrame(ctx, imgX, imgY, imgW, imgH, borderRadius);
      break;
    case 'macos':
      drawMacOSFrame(ctx, imgX, imgY, imgW, imgH, borderRadius);
      break;
    case 'phone':
      drawPhoneFrame(ctx, imgX, imgY, imgW, imgH);
      break;
    case 'iphone':
      drawIPhoneFrame(ctx, imgX, imgY, imgW, imgH);
      break;
    case 'ipad':
      drawIPadFrame(ctx, imgX, imgY, imgW, imgH);
      break;
    case 'macbook':
      drawMacBookFrame(ctx, imgX, imgY, imgW, imgH);
      break;
    default:
      break;
  }

  // Draw image with border radius clip
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, imgX, imgY, imgW, imgH, borderRadius);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(image, imgX, imgY, imgW, imgH);
  ctx.restore();

  // Watermark
  if (showWatermark) {
    ctx.save();
    const wmText = 'Made with ShotCraft';
    const fontSize = Math.max(12, Math.min(16, cw * 0.012));
    ctx.font = `500 ${fontSize}px -apple-system, BlinkMacSystemFont, "Inter", sans-serif`;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';

    const textW = ctx.measureText(wmText).width;
    const padX = 14;
    const padY = 10;
    const boxH = fontSize + padY * 1.5;
    const boxW = textW + padX * 2;
    const boxX = cw - boxW - 12;
    const boxY = ch - boxH - 12;

    ctx.beginPath();
    roundRect(ctx, boxX, boxY, boxW, boxH, 6);
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillText(wmText, cw - 12 - padX, ch - 12 - padY * 0.5);
    ctx.restore();
  }
}
