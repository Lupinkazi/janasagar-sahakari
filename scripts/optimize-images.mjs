import sharp from 'sharp';
import { readdir, stat, mkdir } from 'fs/promises';
import { join, extname, basename } from 'path';

const PUBLIC_DIR = './public';
const BACKUP_DIR = './public-backup';
const QUALITY = 85;
const MAX_WIDTH = 2400;

// Images to optimize (large PNGs and JPGs)
const EXTENSIONS = ['.png', '.jpg', '.jpeg'];

async function getImageFiles(dir, files = []) {
  const items = await readdir(dir);
  
  for (const item of items) {
    const fullPath = join(dir, item);
    const stats = await stat(fullPath);
    
    if (stats.isDirectory()) {
      await getImageFiles(fullPath, files);
    } else if (EXTENSIONS.includes(extname(item).toLowerCase())) {
      files.push(fullPath);
    }
  }
  
  return files;
}

async function optimizeImage(inputPath) {
  const ext = extname(inputPath);
  const name = basename(inputPath, ext);
  const outputPath = inputPath.replace(ext, '.webp');
  
  // Skip if already webp
  if (ext === '.webp') {
    console.log(`⏭️  Skipping ${inputPath} (already WebP)`);
    return;
  }
  
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    // Skip small images (logos, icons)
    if (metadata.width < 400 && metadata.height < 400) {
      console.log(`⏭️  Skipping ${inputPath} (too small: ${metadata.width}x${metadata.height})`);
      return;
    }
    
    console.log(`🖼️  Processing ${inputPath} (${metadata.width}x${metadata.height}, ${(metadata.size / 1024).toFixed(2)} KB)`);
    
    // Resize if too large
    let pipeline = image;
    if (metadata.width > MAX_WIDTH) {
      pipeline = pipeline.resize(MAX_WIDTH, null, {
        withoutEnlargement: true,
        fit: 'inside'
      });
    }
    
    // Convert to WebP
    await pipeline
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(outputPath);
    
    const outputStats = await stat(outputPath);
    const savings = ((1 - outputStats.size / metadata.size) * 100).toFixed(1);
    
    console.log(`✅ Saved to ${outputPath} (${(outputStats.size / 1024).toFixed(2)} KB, ${savings}% smaller)\n`);
  } catch (error) {
    console.error(`❌ Error processing ${inputPath}:`, error.message);
  }
}

async function main() {
  console.log('🚀 Starting image optimization...\n');
  
  // Create backup directory
  try {
    await mkdir(BACKUP_DIR, { recursive: true });
    console.log(`📁 Backup directory ready: ${BACKUP_DIR}\n`);
  } catch (error) {
    // Directory might already exist
  }
  
  // Get all image files
  const images = await getImageFiles(PUBLIC_DIR);
  console.log(`Found ${images.length} images to process\n`);
  
  // Process each image
  for (const imagePath of images) {
    await optimizeImage(imagePath);
  }
  
  console.log('\n✨ Image optimization complete!');
  console.log('\n⚠️  IMPORTANT: Update your code to use .webp extensions for optimized images');
  console.log('Original files are kept. You can manually delete them after verifying the WebP versions.');
}

main().catch(console.error);
