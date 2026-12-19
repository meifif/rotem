/**
 * Remote image sources for portfolio, main-slide, and service/about galleries.
 * Browser-only: uses Cloudinary's public list-by-tag API (no backend, no secrets).
 *
 * Setup:
 *   - REACT_APP_CLOUDINARY_CLOUD_NAME = your Cloudinary cloud name.
 *   - REACT_APP_PORTFOLIO_DIR / REACT_APP_MAINSLIDE_DIR = tag name for each gallery (default: portfolio, main-slide).
 *   - Service pages use tags matching former src/img folder names (e.g. evening-makeup, bridal-makeup, profile).
 *   - In Cloudinary: Settings → Security → enable "Resource list". Tag images with those names.
 */

const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
const portfolioTag = process.env.REACT_APP_PORTFOLIO_DIR || 'portfolio';
const mainSlideTag = process.env.REACT_APP_MAINSLIDE_DIR || 'main-slide';
const portfolioJsonUrl = process.env.REACT_APP_PORTFOLIO_IMAGES_URL;
const mainSlideJsonUrl = process.env.REACT_APP_MAINSLIDE_IMAGES_URL;

/**
 * Widths requested from Cloudinary, roughly 2x the largest size each gallery is shown at.
 * Cloudinary resizes on the fly (never upscaling) and serves WebP/AVIF where supported.
 */
const WIDTHS = {
  slider: 800,
  gallery: 1400,
  portfolio: 1600,
};

function buildCloudinaryUrl(publicId, version, format, width) {
  if (!cloudName) return null;
  const ext = format || 'jpg';
  const v = version ? `v${version}/` : '';
  const transform = `f_auto,q_auto${width ? `,c_limit,w_${width}` : ''}/`;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transform}${v}${publicId}.${ext}`;
}

/**
 * srcset for a Cloudinary URL built above: the same image at each of `widths`.
 * Returns undefined for other URLs (local fallback images, JSON-list URLs).
 */
export function cloudinarySrcSet(url, widths) {
  if (typeof url !== 'string' || !/\/image\/upload\/[^/]*\bw_\d+/.test(url)) return undefined;
  return widths.map((w) => `${url.replace(/\bw_\d+/, `w_${w}`)} ${w}w`).join(', ');
}

/** Fisher–Yates shuffle; returns a new array. */
function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function fetchCloudinaryResources(tag) {
  if (!cloudName) return null;
  const url = `https://res.cloudinary.com/${cloudName}/image/list/${encodeURIComponent(tag)}.json`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  return data?.resources || [];
}

async function fetchCloudinaryList(
  tag,
  { newestFirst = false, sortByPublicId = false, randomOrder = false, width } = {},
) {
  const resources = await fetchCloudinaryResources(tag);
  if (!resources) return null;
  let ordered;
  if (sortByPublicId) {
    ordered = [...resources].sort((a, b) =>
      String(a.public_id || '').localeCompare(String(b.public_id || ''), undefined, {
        numeric: true,
        sensitivity: 'base',
      }),
    );
  } else if (randomOrder) {
    ordered = shuffleArray(resources);
  } else {
    const byCreated = (a, b) =>
      new Date(a.created_at || 0) - new Date(b.created_at || 0);
    ordered = newestFirst
      ? [...resources].sort((a, b) => byCreated(b, a))
      : [...resources].sort(byCreated);
  }
  return ordered
    .map((r) => buildCloudinaryUrl(r.public_id, r.version, r.format, width))
    .filter(Boolean);
}

async function fetchJsonUrl(url) {
  if (!url) return null;
  const res = await fetch(url);
  if (!res.ok) return null;
  const data = await res.json();
  return Array.isArray(data) ? data : data?.images || data?.urls || [];
}

export async function fetchPortfolioImages() {
  if (cloudName) {
    const urls = await fetchCloudinaryList(portfolioTag, { randomOrder: true, width: WIDTHS.portfolio });
    if (Array.isArray(urls) && urls.length) return urls;
  }
  if (portfolioJsonUrl) {
    const urls = await fetchJsonUrl(portfolioJsonUrl);
    if (Array.isArray(urls) && urls.length) return shuffleArray(urls);
  }
  return [];
}

/**
 * Portfolio as items: { id, url, alt, caption, categories }.
 *
 * - Images come from the portfolio tag plus every tag in `categoryTags` (the
 *   services' gallery tags); `categories` lists which of those tags an image carries.
 * - `alt` and `caption` are read from the image's contextual metadata in Cloudinary
 *   (Media Library → image → Metadata → "Description (alt)" and "Title (caption)").
 *   They are empty strings when not filled in.
 */
export async function fetchPortfolioItems(categoryTags = []) {
  if (!cloudName) {
    const urls = await fetchPortfolioImages();
    return urls.map((url) => ({ id: url, url, alt: '', caption: '', categories: [] }));
  }
  const safe = (tag) => fetchCloudinaryResources(tag).catch(() => null);
  const [main, ...byTag] = await Promise.all([safe(portfolioTag), ...categoryTags.map(safe)]);
  const items = new Map();
  const add = (r) => {
    if (!items.has(r.public_id)) {
      const custom = r.context?.custom || {};
      items.set(r.public_id, {
        id: r.public_id,
        url: buildCloudinaryUrl(r.public_id, r.version, r.format, WIDTHS.portfolio),
        alt: custom.alt || '',
        caption: custom.caption || '',
        categories: [],
      });
    }
    return items.get(r.public_id);
  };
  shuffleArray(main || []).forEach(add);
  byTag.forEach((resources, i) => {
    (resources || []).forEach((r) => add(r).categories.push(categoryTags[i]));
  });
  return [...items.values()];
}

export async function fetchMainSlideImages() {
  if (cloudName) {
    const urls = await fetchCloudinaryList(mainSlideTag, { width: WIDTHS.slider });
    if (Array.isArray(urls) && urls.length) return urls;
  }
  if (mainSlideJsonUrl) {
    const urls = await fetchJsonUrl(mainSlideJsonUrl);
    if (Array.isArray(urls) && urls.length) return urls;
  }
  return [];
}

export function hasRemoteMainSlideSource() {
  return !!(cloudName || mainSlideJsonUrl);
}

/**
 * Load images tagged with `tag` in Cloudinary (same list API as portfolio / main-slide).
 * Sorted by public_id so filenames like a/b/c stay in a predictable order.
 */
export async function fetchImagesByTag(tag, options = {}) {
  if (!cloudName) return [];
  try {
    const urls = await fetchCloudinaryList(tag, { width: WIDTHS.gallery, ...options, sortByPublicId: true });
    return Array.isArray(urls) ? urls : [];
  } catch {
    return [];
  }
}
