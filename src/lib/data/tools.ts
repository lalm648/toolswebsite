export type ToolCategorySlug =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "text"
  | "developer"
  | "security"
  | "network"
  | "seo"
  | "dictionary";

export type CategoryDefinition = {
  slug: ToolCategorySlug;
  title: string;
  description: string;
  href: string;
  eyebrow: string;
  badge: string;
};

export const categories: CategoryDefinition[] = [
  {
    slug: "image",
    title: "Image Tools",
    description: "Convert, compress, resize, and optimize images directly in the browser.",
    href: "/tools/image",
    eyebrow: "Fast browser workflows",
    badge: "Popular category",
  },
  {
    slug: "video",
    title: "Video Tools",
    description: "Compress, trim, convert, mute, and extract media with local browser processing.",
    href: "/tools/video",
    eyebrow: "Media workflows",
    badge: "Creator toolkit",
  },
  {
    slug: "audio",
    title: "Audio Tools",
    description: "Record, convert, join, normalize, and analyze audio without a desktop editor.",
    href: "/tools/audio",
    eyebrow: "Sound workflows",
    badge: "Audio studio",
  },
  {
    slug: "document",
    title: "Document & PDF Tools",
    description: "Merge, split, extract, render, and package documents directly in the browser.",
    href: "/tools/document",
    eyebrow: "Document workflows",
    badge: "Office essentials",
  },
  {
    slug: "text",
    title: "Text Tools",
    description: "Count, clean, and transform text for writing and editing workflows.",
    href: "/tools/text",
    eyebrow: "Writing workflows",
    badge: "Content essentials",
  },
  {
    slug: "developer",
    title: "Developer Tools",
    description: "Format JSON, encode content, and handle common development utilities.",
    href: "/tools/developer",
    eyebrow: "Engineering utilities",
    badge: "Developer ready",
  },
  {
    slug: "security",
    title: "Security & Generators",
    description: "Generate secure passwords, identifiers, hashes, QR codes, and barcodes.",
    href: "/tools/security",
    eyebrow: "Privacy utilities",
    badge: "Secure by design",
  },
  {
    slug: "network",
    title: "Web & Network Tools",
    description: "Inspect public websites, DNS records, links, domains, ports, and response times.",
    href: "/tools/network",
    eyebrow: "Network diagnostics",
    badge: "Web operations",
  },
  {
    slug: "seo",
    title: "SEO Tools",
    description: "Generate metadata and search-focused helpers for modern websites.",
    href: "/tools/seo",
    eyebrow: "Search optimization",
    badge: "Growth toolkit",
  },
  {
    slug: "dictionary",
    title: "Dictionary & Language Tools",
    description:
      "Look up words, read real example sentences, hear pronunciation, and study vocabulary.",
    href: "/tools/dictionary",
    eyebrow: "Language workflows",
    badge: "Reference library",
  },
];

export type ToolDefinition = {
  slug: string;
  title: string;
  description: string;
  href: string;
  category: ToolCategorySlug;
  meta: string;
  icon: string;
};

export const tools: ToolDefinition[] = [
  {
    slug: "jpg-to-png",
    title: "JPG to PNG",
    description: "Convert JPG files into clean PNG exports with a privacy-first browser flow.",
    href: "/tools/image/jpg-to-png",
    category: "image",
    meta: "Image conversion",
    icon: "jpg-to-png",
  },
  {
    slug: "png-to-jpg",
    title: "PNG to JPG",
    description: "Create lighter JPG files from PNG images for faster uploads and sharing.",
    href: "/tools/image/png-to-jpg",
    category: "image",
    meta: "Image conversion",
    icon: "png-to-jpg",
  },
  {
    slug: "jpg-to-webp",
    title: "JPG to WebP",
    description: "Convert JPG files into efficient WebP images with a browser-first workflow.",
    href: "/tools/image/jpg-to-webp",
    category: "image",
    meta: "Image conversion",
    icon: "jpg-to-webp",
  },
  {
    slug: "jpg-to-avif",
    title: "JPG to AVIF",
    description: "Convert JPG files into compact AVIF images for modern web delivery.",
    href: "/tools/image/jpg-to-avif",
    category: "image",
    meta: "Image conversion",
    icon: "jpg-to-avif",
  },
  {
    slug: "png-to-webp",
    title: "PNG to WebP",
    description: "Turn PNG images into WebP files while keeping a fast browser-based workflow.",
    href: "/tools/image/png-to-webp",
    category: "image",
    meta: "Image conversion",
    icon: "png-to-webp",
  },
  {
    slug: "png-to-avif",
    title: "PNG to AVIF",
    description: "Convert PNG images to AVIF for modern compression and browser delivery.",
    href: "/tools/image/png-to-avif",
    category: "image",
    meta: "Image conversion",
    icon: "png-to-avif",
  },
  {
    slug: "image-compressor",
    title: "Image Compressor",
    description: "Reduce image file size while keeping quality suitable for web and mobile.",
    href: "/tools/image/image-compressor",
    category: "image",
    meta: "Optimization",
    icon: "image-compressor",
  },
  {
    slug: "image-resizer",
    title: "Image Resizer",
    description: "Resize visuals for marketplaces, social profiles, landing pages, and ads.",
    href: "/tools/image/image-resizer",
    category: "image",
    meta: "Sizing",
    icon: "image-resizer",
  },
  {
    slug: "rotate-image",
    title: "Rotate Image",
    description: "Rotate visuals quickly in the browser and export them in the format you need.",
    href: "/tools/image/rotate-image",
    category: "image",
    meta: "Editing",
    icon: "rotate-image",
  },
  {
    slug: "crop-image",
    title: "Crop Image",
    description: "Crop visuals in the browser with aspect presets, live preview, and instant export.",
    href: "/tools/image/crop-image",
    category: "image",
    meta: "Editing",
    icon: "crop-image",
  },
  {
    slug: "word-counter",
    title: "Word Counter",
    description: "Count words, characters, and paragraphs instantly in the browser.",
    href: "/tools/text/word-counter",
    category: "text",
    meta: "Writing utility",
    icon: "word-counter",
  },
  {
    slug: "case-converter",
    title: "Case Converter",
    description: "Convert text between upper, lower, title, and sentence case quickly.",
    href: "/tools/text/case-converter",
    category: "text",
    meta: "Text formatting",
    icon: "case-converter",
  },
  {
    slug: "remove-extra-spaces",
    title: "Remove Extra Spaces",
    description: "Clean pasted text by collapsing repeated spaces and tabs instantly.",
    href: "/tools/text/remove-extra-spaces",
    category: "text",
    meta: "Text cleaning",
    icon: "remove-extra-spaces",
  },
  {
    slug: "remove-empty-lines",
    title: "Remove Empty Lines",
    description: "Delete blank lines from text while keeping the remaining content intact.",
    href: "/tools/text/remove-empty-lines",
    category: "text",
    meta: "Text cleaning",
    icon: "remove-empty-lines",
  },
  {
    slug: "remove-duplicate-lines",
    title: "Remove Duplicate Lines",
    description: "Remove repeated lines from lists and copied content in one step.",
    href: "/tools/text/remove-duplicate-lines",
    category: "text",
    meta: "Text cleaning",
    icon: "remove-duplicate-lines",
  },
  {
    slug: "remove-line-breaks",
    title: "Remove Line Breaks",
    description: "Join wrapped lines into a clean paragraph for reuse and editing.",
    href: "/tools/text/remove-line-breaks",
    category: "text",
    meta: "Text cleaning",
    icon: "remove-line-breaks",
  },
  {
    slug: "json-formatter",
    title: "JSON Formatter",
    description: "Format and validate JSON data with a clean developer-focused interface.",
    href: "/tools/developer/json-formatter",
    category: "developer",
    meta: "Developer utility",
    icon: "json-formatter",
  },
  {
    slug: "base64-encoder",
    title: "Base64 Encoder",
    description: "Encode and decode content quickly for debugging and transport workflows.",
    href: "/tools/developer/base64-encoder",
    category: "developer",
    meta: "Encoding",
    icon: "base64-encoder",
  },
  {
    slug: "meta-tag-generator",
    title: "Meta Tag Generator",
    description: "Build validated search, Open Graph, Twitter, canonical, robots, and page-specific JSON-LD metadata.",
    href: "/tools/seo/meta-tag-generator",
    category: "seo",
    meta: "SEO utility",
    icon: "meta-tag-generator",
  },
  {
    slug: "bulk-image-resizer",
    title: "Bulk Image Resizer",
    description: "Resize batches of images to web-ready dimensions and download every result together.",
    href: "/tools/image/bulk-image-resizer",
    category: "image",
    meta: "Batch image processing",
    icon: "image-resizer",
  },
  {
    slug: "format-converter",
    title: "Image Format Converter",
    description: "Convert batches of PNG, JPEG, and WebP files into efficient web formats.",
    href: "/tools/image/format-converter",
    category: "image",
    meta: "Batch conversion",
    icon: "jpg-to-webp",
  },
  {
    slug: "background-remover",
    title: "Background Remover",
    description: "Remove a consistent image background locally with adjustable color tolerance.",
    href: "/tools/image/background-remover",
    category: "image",
    meta: "Local image isolation",
    icon: "crop-image",
  },
  {
    slug: "watermarker",
    title: "Image Watermarker",
    description: "Apply positioned text watermarks to one or many images without uploading them.",
    href: "/tools/image/watermarker",
    category: "image",
    meta: "Batch branding",
    icon: "meta-tag-generator",
  },
  {
    slug: "metadata-stripper",
    title: "Metadata Stripper",
    description: "Re-encode images to remove EXIF location, camera, and timestamp metadata.",
    href: "/tools/image/metadata-stripper",
    category: "image",
    meta: "Privacy utility",
    icon: "image-compressor",
  },
  {
    slug: "smart-image-cropper",
    title: "Smart Image Cropper",
    description: "Find a high-interest crop, apply common aspect ratios, preview it, and export locally.",
    href: "/tools/image/smart-image-cropper",
    category: "image",
    meta: "Smart cropping",
    icon: "crop-image",
  },
  {
    slug: "color-palette-extractor",
    title: "Color Palette Extractor",
    description: "Analyze an image locally and return its dominant colors as reusable hex codes.",
    href: "/tools/image/color-palette-extractor",
    category: "image",
    meta: "Color analysis",
    icon: "image-compressor",
  },
  {
    slug: "gif-maker",
    title: "GIF Maker",
    description: "Compile ordered image frames into a downloadable animated GIF.",
    href: "/tools/image/gif-maker",
    category: "image",
    meta: "Animation",
    icon: "rotate-image",
  },
  {
    slug: "meme-generator",
    title: "Meme Generator",
    description: "Add wrapped, high-contrast top and bottom captions to any image.",
    href: "/tools/image/meme-generator",
    category: "image",
    meta: "Creative utility",
    icon: "case-converter",
  },
  {
    slug: "favicon-generator",
    title: "Favicon Generator",
    description: "Generate browser and app icon sizes from one square master image.",
    href: "/tools/image/favicon-generator",
    category: "image",
    meta: "Website assets",
    icon: "image-resizer",
  },
  {
    slug: "video-compressor",
    title: "Video Compressor",
    description: "Reduce video bitrate and dimensions for email, chat, and web delivery.",
    href: "/tools/video/video-compressor",
    category: "video",
    meta: "Video optimization",
    icon: "video",
  },
  {
    slug: "audio-extractor",
    title: "Audio Extractor",
    description: "Extract audio from local video as MP3, WAV, FLAC, M4A, AAC, OGG, or WebM.",
    href: "/tools/video/audio-extractor",
    category: "video",
    meta: "Media extraction",
    icon: "audio",
  },
  {
    slug: "video-format-transpiler",
    title: "Video Format Transpiler",
    description: "Convert MOV, MKV, WebM, and other containers into web-friendly MP4.",
    href: "/tools/video/video-format-transpiler",
    category: "video",
    meta: "Video conversion",
    icon: "video",
  },
  {
    slug: "thumbnail-grabber",
    title: "Video Thumbnail Grabber",
    description: "Capture a high-resolution image from an exact video timestamp.",
    href: "/tools/video/thumbnail-grabber",
    category: "video",
    meta: "Frame extraction",
    icon: "image",
  },
  {
    slug: "video-clipper",
    title: "Video Clipper",
    description: "Trim exact start and end points from a video clip.",
    href: "/tools/video/video-clipper",
    category: "video",
    meta: "Video editing",
    icon: "crop-image",
  },
  {
    slug: "video-muter",
    title: "Video Muter",
    description: "Remove every audio track from a video and export a silent copy.",
    href: "/tools/video/video-muter",
    category: "video",
    meta: "Audio removal",
    icon: "audio",
  },
  {
    slug: "video-speed-adjuster",
    title: "Video Speed Adjuster",
    description: "Create fast-motion or slow-motion video with synchronized playback timing.",
    href: "/tools/video/video-speed-adjuster",
    category: "video",
    meta: "Playback editing",
    icon: "rotate-image",
  },
  {
    slug: "subtitles-burner",
    title: "Subtitles Burner",
    description: "Permanently render SRT captions onto a video stream.",
    href: "/tools/video/subtitles-burner",
    category: "video",
    meta: "Caption rendering",
    icon: "text",
  },
  {
    slug: "audio-format-switcher",
    title: "Audio Format Switcher",
    description: "Convert WAV, FLAC, MP3, and OGG files into a delivery-ready format.",
    href: "/tools/audio/audio-format-switcher",
    category: "audio",
    meta: "Audio conversion",
    icon: "audio",
  },
  {
    slug: "audio-joiner",
    title: "Audio Joiner",
    description: "Join audio in sequence or mix tracks together, then preview and export one file.",
    href: "/tools/audio/audio-joiner",
    category: "audio",
    meta: "Audio editing",
    icon: "audio",
  },
  {
    slug: "voice-recorder",
    title: "Voice Recorder & Saver",
    description: "Record, pause, resume, monitor, preview, and download microphone audio locally.",
    href: "/tools/audio/voice-recorder",
    category: "audio",
    meta: "Recording",
    icon: "audio",
  },
  {
    slug: "bpm-detector",
    title: "BPM / Tempo Detector",
    description: "Estimate tempo from rhythmic peaks and review BPM candidates in a visual result.",
    href: "/tools/audio/bpm-detector",
    category: "audio",
    meta: "Audio analysis",
    icon: "audio",
  },
  {
    slug: "volume-normalizer",
    title: "Volume Normalizer",
    description: "Analyze and normalize an audio file to a consistent peak level.",
    href: "/tools/audio/volume-normalizer",
    category: "audio",
    meta: "Audio mastering",
    icon: "audio",
  },
  {
    slug: "pdf-merger",
    title: "PDF Merger",
    description: "Combine multiple PDF documents into one ordered file.",
    href: "/tools/document/pdf-merger",
    category: "document",
    meta: "PDF organization",
    icon: "document",
  },
  {
    slug: "pdf-splitter",
    title: "PDF Splitter",
    description: "Export selected pages or every page as separate PDF documents.",
    href: "/tools/document/pdf-splitter",
    category: "document",
    meta: "PDF organization",
    icon: "document",
  },
  {
    slug: "image-to-pdf",
    title: "Image to PDF Builder",
    description: "Package an ordered set of scanned images into a clean multi-page PDF.",
    href: "/tools/document/image-to-pdf",
    category: "document",
    meta: "PDF creation",
    icon: "document",
  },
  {
    slug: "pdf-text-extractor",
    title: "PDF Text Extractor",
    description: "Read the text layer from a PDF and export it as plain text.",
    href: "/tools/document/pdf-text-extractor",
    category: "document",
    meta: "Text extraction",
    icon: "text",
  },
  {
    slug: "file-word-counter",
    title: "File Word Counter",
    description: "Analyze text and Markdown files for words, characters, sentences, and paragraphs.",
    href: "/tools/document/file-word-counter",
    category: "document",
    meta: "Document analysis",
    icon: "word-counter",
  },
  {
    slug: "markdown-to-html",
    title: "Markdown to HTML Renderer",
    description: "Turn Markdown source into structured, previewable HTML.",
    href: "/tools/document/markdown-to-html",
    category: "document",
    meta: "Document conversion",
    icon: "text",
  },
  {
    slug: "epub-to-pdf",
    title: "EPUB to PDF Converter",
    description: "Extract EPUB chapters and package readable text into a printable PDF.",
    href: "/tools/document/epub-to-pdf",
    category: "document",
    meta: "eBook conversion",
    icon: "document",
  },
  {
    slug: "csv-to-json",
    title: "CSV to JSON Migrator",
    description: "Detect common delimiters, validate quoted tabular data, preview rows, and export structured JSON objects.",
    href: "/tools/developer/csv-to-json",
    category: "developer",
    meta: "Data conversion",
    icon: "json-formatter",
  },
  {
    slug: "sql-schema-visualizer",
    title: "SQL Schema Visualizer",
    description: "Create database diagrams from SQL, explore table relationships, and customize PostgreSQL, MySQL, or SQLite schema templates.",
    href: "/tools/developer/sql-schema-visualizer",
    category: "developer",
    meta: "Database utility",
    icon: "json-formatter",
  },
  {
    slug: "code-minifier",
    title: "Code Minifier",
    description: "Parse and minify JavaScript with Terser or CSS with CSSO while preserving valid program syntax.",
    href: "/tools/developer/code-minifier",
    category: "developer",
    meta: "Code optimization",
    icon: "case-converter",
  },
  {
    slug: "regex-tester",
    title: "Regex Tester Engine",
    description: "Test regular-expression patterns against input and inspect every match.",
    href: "/tools/developer/regex-tester",
    category: "developer",
    meta: "Developer testing",
    icon: "json-formatter",
  },
  {
    slug: "diff-checker",
    title: "Diff Checker",
    description: "Compare two text or code blocks and highlight line-level differences.",
    href: "/tools/developer/diff-checker",
    category: "developer",
    meta: "Code comparison",
    icon: "remove-duplicate-lines",
  },
  {
    slug: "password-generator",
    title: "Password Generator",
    description: "Create cryptographically random passwords with configurable character rules.",
    href: "/tools/security/password-generator",
    category: "security",
    meta: "Security generator",
    icon: "security",
  },
  {
    slug: "qr-code-generator",
    title: "QR Code Blueprint Maker",
    description: "Encode URLs or text into a downloadable QR code graphic.",
    href: "/tools/security/qr-code-generator",
    category: "security",
    meta: "QR generator",
    icon: "qr",
  },
  {
    slug: "barcode-generator",
    title: "Barcode Generator",
    description: "Render product numbers as downloadable industrial barcode graphics.",
    href: "/tools/security/barcode-generator",
    category: "security",
    meta: "Barcode generator",
    icon: "qr",
  },
  {
    slug: "uuid-generator",
    title: "UUID/GUID Provisioner",
    description: "Generate one or many cryptographically random UUID v4 identifiers.",
    href: "/tools/security/uuid-generator",
    category: "security",
    meta: "Identifier generator",
    icon: "security",
  },
  {
    slug: "url-shortener",
    title: "URL Shortener Registry",
    description: "Create and manage short local redirect codes for long links.",
    href: "/tools/security/url-shortener",
    category: "security",
    meta: "Link utility",
    icon: "meta-tag-generator",
  },
  {
    slug: "hash-calculator",
    title: "Hash Calculator",
    description: "Calculate SHA hashes for text or files and verify them against an expected checksum.",
    href: "/tools/security/hash-calculator",
    category: "security",
    meta: "Integrity utility",
    icon: "security",
  },
  {
    slug: "html-content-scraper",
    title: "HTML Content Scraper",
    description: "Fetch a public page and extract its clean headings and paragraph text.",
    href: "/tools/network/html-content-scraper",
    category: "network",
    meta: "Web content inspection",
    icon: "network",
  },
  {
    slug: "broken-link-checker",
    title: "Broken Link Checker",
    description: "Inspect links on a public page and flag unreachable or failing destinations.",
    href: "/tools/network/broken-link-checker",
    category: "network",
    meta: "Website QA",
    icon: "network",
  },
  {
    slug: "sitemap-builder",
    title: "Sitemap Builder",
    description: "Crawl a public website and compile discovered internal pages into XML.",
    href: "/tools/network/sitemap-builder",
    category: "network",
    meta: "SEO crawling",
    icon: "network",
  },
  {
    slug: "dns-inspector",
    title: "DNS Records Inspector",
    description: "Query public A, AAAA, MX, TXT, CNAME, and NS records for a domain.",
    href: "/tools/network/dns-inspector",
    category: "network",
    meta: "DNS diagnostics",
    icon: "network",
  },
  {
    slug: "port-scanner",
    title: "Port Scanner",
    description: "Test a constrained list of common TCP ports on an authorized public host.",
    href: "/tools/network/port-scanner",
    category: "network",
    meta: "Authorized diagnostics",
    icon: "network",
  },
  {
    slug: "ping-monitor",
    title: "Ping Monitor",
    description: "Measure five HTTP latency samples with availability, average, range, and a visual chart.",
    href: "/tools/network/ping-monitor",
    category: "network",
    meta: "Availability monitoring",
    icon: "network",
  },
  {
    slug: "whois-lookup",
    title: "Whois Lookup Dashboard",
    description: "Query public RDAP registries for domain registration and status information.",
    href: "/tools/network/whois-lookup",
    category: "network",
    meta: "Domain intelligence",
    icon: "network",
  },
  {
    slug: "brahui-dictionary",
    title: "Brahui Dictionary & Learning App",
    description:
      "Look up 3,473 Brahui words with English meanings, Urdu script, cited example sentences, pronunciation, and vocabulary practice.",
    href: "/tools/dictionary/brahui-dictionary",
    category: "dictionary",
    meta: "Brahui language",
    icon: "dictionary",
  },
  {
    slug: "brahui-translator",
    title: "Brahui Translator",
    description:
      "Translate English or Urdu words and short sentences to Brahui (Brahvi), or Brahui to English and Urdu, with pronunciation and real example sentences.",
    href: "/tools/dictionary/brahui-translator",
    category: "dictionary",
    meta: "Brahui language",
    icon: "dictionary",
  },
];

export function getCategoryBySlug(slug: ToolCategorySlug) {
  return categories.find((category) => category.slug === slug);
}

export function getToolsByCategory(slug: ToolCategorySlug) {
  return tools.filter((tool) => tool.category === slug);
}

export function getToolByTitle(title: string) {
  return tools.find((tool) => tool.title === title);
}

export function getToolBySlug(slug: string, category?: ToolCategorySlug) {
  return tools.find((tool) => tool.slug === slug && (!category || tool.category === category));
}

export function getRelatedTools(toolSlug: string, category: ToolCategorySlug, limit = 3) {
  return tools.filter((tool) => tool.category === category && tool.slug !== toolSlug).slice(0, limit);
}

// Hand-picked highlight tools for the homepage hierarchy.
export const featuredToolSlugs = [
  "image-compressor",
  "pdf-merger",
  "background-remover",
  "video-compressor",
] as const;

export const popularToolSlugs = [
  "image-compressor",
  "pdf-merger",
  "background-remover",
  "video-compressor",
  "image-resizer",
  "json-formatter",
  "qr-code-generator",
  "password-generator",
  "pdf-splitter",
  "word-counter",
  "image-to-pdf",
  "hash-calculator",
] as const;

function bySlugs(slugs: readonly string[]) {
  return slugs
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is ToolDefinition => Boolean(tool));
}

export function getFeaturedTools() {
  return bySlugs(featuredToolSlugs);
}

export function getPopularTools() {
  return bySlugs(popularToolSlugs);
}
