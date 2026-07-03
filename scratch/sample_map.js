const fs = require('fs');
const path = require('path');

const GEOJSON_URL = 'https://d2ad6b4ur7yvpq.cloudfront.net/naturalearth-3.3.0/ne_110m_land.geojson';

function pointInPolygon(point, vs) {
  // Ray-casting algorithm based on:
  // https://wrf.ecse.rpi.edu/Research/Short_Notes/pnpoly.html
  const x = point[0], y = point[1];
  let inside = false;
  for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
    const xi = vs[i][0], yi = vs[i][1];
    const xj = vs[j][0], yj = vs[j][1];
    const intersect = ((yi > y) !== (yj > y))
        && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInMultiPolygon(point, multipolygon) {
  let inside = false;
  for (const polygon of multipolygon) {
    // Check outer boundary (first ring)
    if (pointInPolygon(point, polygon[0])) {
      // Check if it's inside any holes (subsequent rings)
      let inHole = false;
      for (let h = 1; h < polygon.length; h++) {
        if (pointInPolygon(point, polygon[h])) {
          inHole = true;
          break;
        }
      }
      if (!inHole) {
        inside = true;
        // Don't break immediately, in case multiple polygons overlap (rare but safe)
      }
    }
  }
  return inside;
}

async function run() {
  console.log('Fetching GeoJSON from:', GEOJSON_URL);
  const response = await fetch(GEOJSON_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch GeoJSON: ${response.statusText}`);
  }
  const geojson = await response.json();
  console.log('GeoJSON fetched successfully!');

  // Combine all polygons into a single list
  const landmasses = [];
  for (const feature of geojson.features) {
    if (feature.geometry.type === 'Polygon') {
      landmasses.push([feature.geometry.coordinates]);
    } else if (feature.geometry.type === 'MultiPolygon') {
      landmasses.push(feature.geometry.coordinates);
    }
  }

  // Define grid resolution
  // We want approximately 6000-7000 dots on land.
  // Standard equirectangular map aspect ratio is 2:1.
  // Let's sample on a grid of width 360, height 180 (64,800 total points).
  // Land covers ~30% of Earth, so we will get about 19,000 dots.
  // Let's adjust resolution so we get exactly ~6000 dots.
  // If we want ~6000 dots, and land is ~29% of the surface area:
  // Total points needed = 6000 / 0.29 ≈ 20,689 points.
  // Since aspect ratio is 2:1, W * H = 20,689 => 2 * H^2 = 20,689 => H ≈ 102, W ≈ 204.
  // Let's test width = 200, height = 100.
  const width = 200;
  const height = 100;
  const dots = [];

  for (let y = 0; y < height; y++) {
    // Map y from [0, height] to latitude [85, -60] (excluding poles to save space/enhance shape)
    const lat = 80 - (y / height) * 140; 
    for (let x = 0; x < width; x++) {
      // Map x from [0, width] to longitude [-180, 180]
      const lng = -180 + (x / width) * 360;

      let isLand = false;
      for (const multipolygon of landmasses) {
        if (pointInMultiPolygon([lng, lat], multipolygon)) {
          isLand = true;
          break;
        }
      }

      if (isLand) {
        // Store coordinates scaled to a 1000x500 box for high precision rendering
        const scaledX = Math.round((x / width) * 10000) / 10;
        const scaledY = Math.round((y / height) * 5000) / 10;
        dots.push([scaledX, scaledY]);
      }
    }
  }

  console.log(`Successfully generated ${dots.length} land dots.`);
  
  // Write the output to a TypeScript file
  const outDir = path.join(__dirname, '..', 'components');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  const outPath = path.join(outDir, 'dotted_map_coords.ts');
  const fileContent = `// Pre-computed world map dot coordinates (x, y) projected on a 1000x500 viewport.
// Resolution: ${width}x${height}, Total Dots: ${dots.length}
export const worldMapDots: [number, number][] = ${JSON.stringify(dots)};
`;

  fs.writeFileSync(outPath, fileContent);
  console.log('Coordinates written to:', outPath);
}

run().catch(console.error);
