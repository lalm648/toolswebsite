import type { ToolCategorySlug } from "@/lib/data/tools";
import { extendedToolSeoContent } from "@/lib/seo/extended-content";

export type SeoFaqItem = {
  question: string;
  answer: string;
};

export type CategorySeoContent = {
  intro: string[];
  highlights: string[];
  faq: SeoFaqItem[];
  keywords: string[];
};

export type ToolSeoContent = {
  intro: string[];
  highlights: string[];
  useCases: string[];
  faq: SeoFaqItem[];
  keywords: string[];
};

export const categorySeoContent: Record<ToolCategorySlug, CategorySeoContent> = {
  image: {
    intro: [
      "The image section is built for practical website work, not just one-off file conversion. You can move between format conversion, compression, resizing, rotation, and cropping without leaving the browser or sending files to a remote processing service.",
      "That matters for privacy, speed, and workflow control. Whether you are preparing assets for a landing page, a marketplace listing, a social campaign, or a content team handoff, these tools are designed to solve the small production tasks that happen every day."
    ],
    highlights: [
      "Convert between common web-friendly formats such as JPG, PNG, WebP, and AVIF.",
      "Reduce file size before upload so pages, emails, and ads load faster.",
      "Resize or crop visuals for social cards, product grids, and responsive layouts."
    ],
    faq: [
      {
        question: "Do image files leave my device when I use these tools?",
        answer: "The intended workflow is browser-side processing, so common image operations are handled locally in your session instead of being uploaded for server-side editing."
      },
      {
        question: "Which image tools are best for website performance?",
        answer: "Compression, resizing, and modern format conversion usually provide the biggest performance gains because they reduce bytes before images are served to visitors."
      }
    ],
    keywords: ["image tools", "browser image editor", "image converter", "image compressor", "resize image online"],
  },
  video: {
    intro: [
      "The video section brings common compression, conversion, trimming, caption, and extraction tasks into a focused browser workflow.",
      "Media processing uses a local WebAssembly engine, so source files remain on the device while the browser creates the requested output."
    ],
    highlights: [
      "Compress and convert video for web, email, and messaging delivery.",
      "Trim clips, remove audio, capture frames, and adjust playback speed.",
      "Extract soundtracks or permanently render SRT captions onto video."
    ],
    faq: [
      { question: "Do videos upload to a server?", answer: "No. Supported video operations run locally in the browser with a WebAssembly media engine." },
      { question: "Why can a large video take time to process?", answer: "Video encoding is computationally intensive. Processing time depends on file length, resolution, codec, and the device running the browser." }
    ],
    keywords: ["video tools", "video compressor", "trim video", "video converter", "extract audio"],
  },
  audio: {
    intro: [
      "The audio section covers conversion, joining, recording, tempo detection, and volume normalization without requiring a desktop audio editor.",
      "Files are decoded and processed locally wherever the browser supports the required media format."
    ],
    highlights: [
      "Convert and combine common audio formats.",
      "Record microphone audio directly from a supported browser.",
      "Estimate tempo and normalize inconsistent peak levels."
    ],
    faq: [
      { question: "Is microphone permission required?", answer: "Only the Voice Recorder asks for microphone access, and the browser will always request permission first." },
      { question: "Which audio formats work?", answer: "Format support varies by browser, while the local media engine expands support for formats such as MP3, WAV, FLAC, and OGG." }
    ],
    keywords: ["audio tools", "audio converter", "voice recorder", "bpm detector", "volume normalizer"],
  },
  document: {
    intro: [
      "The document section handles practical PDF, Markdown, EPUB, image packaging, extraction, and file-analysis tasks locally in the browser.",
      "The tools are designed for quick document preparation without sending private files to a remote conversion service."
    ],
    highlights: [
      "Merge, split, build, and extract content from PDF documents.",
      "Render Markdown into clean HTML with a live preview.",
      "Analyze text files and create printable output from images or EPUB content."
    ],
    faq: [
      { question: "Are PDF files uploaded?", answer: "No. PDF manipulation and text extraction run locally in the browser." },
      { question: "Will every EPUB preserve its exact layout?", answer: "EPUB layouts vary. The converter focuses on extracting readable chapter content into a printable document rather than reproducing every publisher-specific style." }
    ],
    keywords: ["pdf tools", "merge pdf", "split pdf", "image to pdf", "pdf text extractor"],
  },
  text: {
    intro: [
      "The text section focuses on cleanup, formatting, and analysis tasks that content teams, writers, editors, and operations staff repeat constantly. These are the small utilities that remove friction from everyday writing workflows.",
      "Instead of copying text into multiple apps, you can count words, convert case, remove duplicate or empty lines, and normalize messy pasted content in one place with immediate output."
    ],
    highlights: [
      "Clean pasted text from documents, spreadsheets, chats, or generated output.",
      "Transform writing into the right case or structure before publishing.",
      "Check length quickly for SEO drafts, assignments, product copy, and social content."
    ],
    faq: [
      {
        question: "Who are these text tools useful for?",
        answer: "They are useful for writers, marketers, support teams, students, editors, and anyone who has to clean or reshape text quickly without opening heavier software."
      },
      {
        question: "Can these tools help with SEO writing workflows?",
        answer: "Yes. Word counting, case normalization, and text cleanup are common prep steps when refining titles, descriptions, outlines, and structured content."
      }
    ],
    keywords: ["text tools", "text cleaner", "word counter", "case converter", "remove duplicate lines"],
  },
  developer: {
    intro: [
      "The developer section is designed for fast utility work that shows up during debugging, API handling, and content transformation. These are not full IDE features. They are focused helpers for common payload and encoding tasks.",
      "That makes the tools useful when you need to inspect JSON, prepare data for transport, decode an encoded value, or clean a payload before passing it into another system."
    ],
    highlights: [
      "Format structured data for easier debugging and review.",
      "Encode or decode values used in APIs, integrations, and transport layers.",
      "Stay in the browser for quick transformations instead of opening a separate editor."
    ],
    faq: [
      {
        question: "Are these developer tools only for engineers?",
        answer: "No. Product managers, QA teams, technical marketers, and support staff often use JSON and Base64 helpers when working with payloads or troubleshooting integrations."
      },
      {
        question: "Why use browser-based developer utilities?",
        answer: "They reduce friction for quick checks and small tasks, especially when you do not need a full code editor or do not want to leave the current workflow."
      }
    ],
    keywords: ["developer tools", "json formatter", "base64 encoder", "browser dev utilities", "payload tools"],
  },
  security: {
    intro: [
      "The security and generator section creates passwords, identifiers, hashes, QR codes, and barcodes directly in the browser.",
      "Random values use the browser cryptography API, while local registries remain stored only on the current device."
    ],
    highlights: [
      "Generate cryptographically random passwords and UUIDs.",
      "Calculate file fingerprints without uploading source data.",
      "Create downloadable QR codes and barcodes for everyday workflows."
    ],
    faq: [
      { question: "Are generated passwords sent anywhere?", answer: "No. Password generation uses the local browser cryptography API and does not transmit the result." },
      { question: "Is the URL shortener public?", answer: "The built-in registry is intentionally local to the current browser. A shared public shortener requires a configured database and deployment service." }
    ],
    keywords: ["password generator", "uuid generator", "hash calculator", "qr code generator", "barcode generator"],
  },
  network: {
    intro: [
      "The web and network section provides controlled diagnostics for public hosts and websites, including DNS, RDAP, links, sitemaps, ports, and response timing.",
      "Network requests are validated and constrained to public destinations to reduce server-side request forgery and local-network probing risk."
    ],
    highlights: [
      "Inspect public DNS and domain registration records.",
      "Find broken links and build a crawl-based XML sitemap.",
      "Measure HTTP latency and test a restricted set of common ports on authorized hosts."
    ],
    faq: [
      { question: "Can these tools scan private networks?", answer: "No. Private, loopback, link-local, and reserved destinations are blocked." },
      { question: "Should I scan a host I do not control?", answer: "Use diagnostic and port tools only on systems you own or are explicitly authorized to test." }
    ],
    keywords: ["network tools", "dns lookup", "broken link checker", "sitemap builder", "whois lookup"],
  },
  seo: {
    intro: [
      "The SEO section is built to help site owners and content teams move from good intentions to correctly structured metadata. Instead of guessing which fields matter, the tools focus on the tags, previews, and page-level signals that affect discoverability and sharing.",
      "The current SEO workflow starts with metadata generation, but the section is positioned to grow into broader search and content operations over time, including validation, schema support, and page optimization helpers."
    ],
    highlights: [
      "Generate structured page metadata for search and social previews.",
      "Prepare canonical, Open Graph, Twitter, and image metadata in one workflow.",
      "Reduce mistakes that lead to weak snippets, missing tags, or inconsistent page signals."
    ],
    faq: [
      {
        question: "Why does a dedicated SEO tools section matter?",
        answer: "SEO often breaks on small details such as missing canonicals, weak descriptions, or incomplete social tags. A dedicated section makes those details repeatable and easier to check."
      },
      {
        question: "Is metadata enough for SEO on its own?",
        answer: "No. Metadata helps with page clarity and sharing previews, but rankings also depend on content quality, internal linking, technical performance, and crawlability."
      }
    ],
    keywords: ["seo tools", "meta tag generator", "open graph generator", "twitter card tags", "technical seo tools"],
  },
  dictionary: {
    intro: [
      "The dictionary section covers languages that are widely spoken but thinly served online. A search box is only useful if the entries behind it are real, so every headword here comes from a published, citable source rather than from crowd-sourced guesses or machine translation.",
      "Each entry is built to be read as well as searched: the word in its own script, a romanised spelling, its part of speech, its senses, and example sentences taken from running text with the page they came from. Pronunciation and vocabulary practice sit alongside the lookup, so the same data supports both a quick check and sustained study."
    ],
    highlights: [
      "Search in English or in the language itself, including its own script.",
      "Read senses, word class, and example sentences that cite their source page.",
      "Hear pronunciation and practise vocabulary with spaced-repetition decks."
    ],
    faq: [
      {
        question: "Where do the dictionary entries come from?",
        answer: "From published, openly licensed scholarly sources, cited on the tool page. Example sentences carry the text and printed page they were taken from, so any entry can be checked against the original."
      },
      {
        question: "Does the dictionary work offline?",
        answer: "The full word list loads with the page, so searching, browsing, and vocabulary practice keep working without a connection. Senses and example sentences are fetched once, the first time you open a word, and recorded pronunciation clips are fetched as they are played — both are then cached."
      }
    ],
    keywords: ["online dictionary", "language learning", "vocabulary practice", "pronunciation", "example sentences"],
  },
};

export const toolSeoContent: Record<string, ToolSeoContent> = {
  ...extendedToolSeoContent,
  "brahui-dictionary": {
    intro: [
      "Brahui is a Dravidian language spoken by several million people, mostly in Balochistan, and it is surrounded by Indo-Iranian languages rather than related ones. That isolation is what makes it interesting and also what makes it badly served online: most Brahui word lists you find are short, unsourced, and inconsistent about how the language is spelled.",
      "This dictionary takes a different starting point. Its 3,473 headwords are extracted from the glossary of a published academic edition, and 3,261 of them carry example sentences pulled from that edition's own interlinear texts, each one citing the text and printed page it came from. A further 231 entries — numerals, copula forms and a speaker's own words the glossary leaves out — bring that to 3,704. Another 3,126 words come from Denys Bray's Brahui dictionary of 1934; those are marked as his, carry no example sentence, and may be old or said only in some places. Many are words Brahui took from Persian, Arabic or English, and each of those says so.",
      "The lookup, the pronunciation, and the vocabulary decks all read from that same set of entries, so what you study is what you can verify."
    ],
    highlights: [
      "Search in English, in romanised Brahui, or in Urdu script — results match across all three.",
      "Every entry shows its meanings and where it comes from; words from the texts also show part of speech, frequency, and glossary page.",
      "Example sentences appear in Brahui script, romanisation, morpheme-by-morpheme gloss, and English translation.",
      "Hear words spoken from 1,000 prepared recordings, with a device voice as the fallback.",
      "Learn decks are ordered by how often each word actually occurs in the source texts, so the most useful words come first.",
      "Practice uses spaced repetition: cards you miss return sooner, cards you know are spaced further apart."
    ],
    useCases: [
      "Check what a Brahui word means, how it is spelled in Urdu script, and how it is used in a real sentence.",
      "Build a working vocabulary from the frequency-ordered Core decks rather than from an arbitrary word list.",
      "Look up a form you met in a text and find the headword it belongs to, including irregular and suppletive forms.",
      "Study or teach Brahui with citable entries, since every example names its source text and page."
    ],
    faq: [
      {
        question: "Where do the Brahui entries come from?",
        answer: "From the glossary and 28 interlinear texts of Ali, Liaquat & Masato Kobayashi (2024), Brahui Texts: Glossed and Translated Short Stories and Folktales, Asian and African Lexicon 66, ILCAA, Tokyo University of Foreign Studies. It is published under CC BY 4.0, which is what allows the extraction to be redistributed with attribution. Another 3,126 words are from Denys Bray, The Brahui Language, Part III (Delhi, 1934): his headwords in this dictionary's spelling, with the meanings shortened. Nothing was invented."
      },
      {
        question: "Which spelling system does it use?",
        answer: "The Brolikva Latin romanisation used by the source edition — á í ú, ŧ đ ŕ ń, ļ, ş ź ģ. Urdu script and Devanagari are generated from it. Searching works with plain ASCII too, so typing 'tuus' finds 'tús'."
      },
      {
        question: "Why does pronunciation sometimes use a different voice?",
        answer: "Urdu text-to-speech is not installed by default on any platform and does not exist at all on Apple devices. The app plays a prepared recording where one exists, and otherwise ranks the voices actually installed on your device and sends each the script it can read — Urdu script, Devanagari for Hindi voices, or an English respelling."
      },
      {
        question: "Do my saved words and progress leave my device?",
        answer: "No. The published dictionary is a read-only layer that loads with the page. Only the words you add, the entries you hide, and your practice progress are written to your browser's local storage, and Reset clears those without touching the source data."
      },
      {
        question: "How reliable is the link between an example and its headword?",
        answer: "97.1% of the 38,861 word tokens in the source texts were linked to a headword, and each link records which rule made it. Links made because the authors' own English gloss agreed with a sense are the strongest; 'suppletive' links, where no spelling rule could reach the form, are the weakest and worth a glance before relying on one."
      }
    ],
    keywords: ["brahui dictionary", "brahui to english", "english to brahui", "brahui words", "brahui language", "براہوی", "brahui vocabulary", "learn brahui"],
  },
  "brahui-translator": {
    intro: [
      "This Brahui translator turns English to Brahui, Urdu to Brahui, and Brahui to English and Urdu. Brahui is also spelled Brahvi, Brohi or Barahui, and in its own script it is براہوئی or براہوی. It is a Dravidian language spoken mainly in Balochistan, so it is not related to the Balochi, Pashto, Sindhi and Urdu around it, although it has borrowed many words from them.",
      "The Brahui here comes from published books and from a Brahui speaker: the glossary and texts behind our dictionary, and three grammars. A verb form that is in none of them is made with Brahui's regular endings, and is marked so. The Urdu meanings are mostly our own addition.",
      "Single words are where it is strongest. In short sentences it also handles ownership, such as kaná pin (my name) and ílumná urá (brother's house), puts \"is\" at the end as Brahui does, and gives the verb the form that published Brahui texts use for that person and time, such as káva (I go) and bas (he came). When the texts do not have a form, the page says so and shows the dictionary form. In, to, from, with and for become endings on the noun, as in uráŧí (in the house) and kanto (with me). A certain thing that something is done to takes -e, as in hullíe (the horse), and \"a\" is -as, as in şohánas (a shepherd). It is still not a full translator, because no reliable automatic one for Brahui grammar exists. When a word is missing, the page says so instead of showing a mixed sentence."
    ],
    highlights: [
      "English to Brahui, Urdu to Brahui, and Brahui to English and Urdu in one place.",
      "Results in Latin letters and in Urdu-style script, ready to copy.",
      "Play a recording for most words. The current recordings use a computer voice.",
      "Understands thousands of word forms found in Brahui texts, such as 'xanoŧ', not only dictionary headings.",
      "Shows published Brahui sentences that use the same words, with their English translation.",
      "Marks words the source lists as borrowed, and puts Brahui's own word first.",
      "For about 600 common meanings, shows the word in related and nearby languages such as Tamil, Kurukh, Pashto, Farsi and Hindi."
    ],
    useCases: [
      "Find the Brahui word for something you know in English or Urdu.",
      "Read a Brahui message or line of text word by word.",
      "Check how a Brahui word is said and written before you use it.",
      "Learn first words for family, food, time and travel."
    ],
    faq: [
      {
        question: "Can it translate full sentences into Brahui?",
        answer: "Short, simple ones. It handles ownership and the place of \"is\", so \"what is your name\" gives ná pin ant e. Verbs take the form that published Brahui texts use, so \"they came\" and وہ آئے both give bassur, and the page tells you when no such form is known. The verb goes last, as in ní ode xanissa (you see her); other words keep their English order, so ask a speaker before using a sentence for anything important. Long text is broken into sentences, and a sentence is only shown when every word in it is known."
      },
      {
        question: "Can I translate Urdu to Brahui?",
        answer: "Yes. Choose Urdu to Brahui, or simply type in Urdu. About 1,000 common Urdu words are covered, and a word that Brahui shares with Urdu is recognised by its spelling. Those Urdu meanings were added by Webutilia and are not part of the published glossary."
      },
      {
        question: "How do you say my, your, his and their in Brahui?",
        answer: "My is kaná, your is ná for one person and numá for several, his and her are both oná, our is naná, and their is oftá. Ní means you, not your: your name is ná pin, never ní pin. For a person or thing, the owner takes an ending: ílumná urá is the brother's house."
      },
      {
        question: "Is Brahvi the same as Brahui?",
        answer: "Yes. Brahui, Brahvi, Brohi and Barahui are English spellings of the same language, written براہوئی or براہوی."
      },
      {
        question: "Where do the words and sentences come from?",
        answer: "From Ali, Liaquat & Masato Kobayashi (2024), Brahui Texts: Glossed and Translated Short Stories and Folktales, ILCAA, Tokyo University of Foreign Studies, published under CC BY 4.0. Verb endings follow Denys Bray, The Brahui Language (1909). More words and forms come from Agha Nasir Khan Ahmadzai's Brahui Grammar, from Abdul Qayyum Sosan Brahui's article on the Brahui verbal noun (Al-Burz, 2019), and from Behrooz Barjasteh Delforooz's two Brahui texts with a glossary (IJALS, 2020). A Brahui speaker added everyday words and phrases, and their word stands over the books."
      },
      {
        question: "Is what I type sent anywhere?",
        answer: "No. The word list is downloaded to your browser once and the translation happens there. Your text is not uploaded."
      }
    ],
    keywords: ["brahui translator", "brahui language translator", "english to brahui translation", "urdu to brahui translation", "brahvi to urdu translation", "brahui to english"],
  },
  "jpg-to-png": {
    intro: [
      "JPG to PNG is useful when you need a clean export for design handoff, layered editing, or workflows where a PNG file is easier to reuse. It is especially practical for screenshots, logos placed on simple backgrounds, and assets moving into design tools.",
      "This converter keeps the process simple: upload a JPG, review the preview, and export the PNG directly from the browser. That makes it a practical choice when you need a quick format change without adding software or sending files elsewhere."
    ],
    highlights: [
      "Turn JPEG source files into PNG assets for design or publishing workflows.",
      "Preview the converted file before download so the format change is easy to review.",
      "Keep the conversion browser-based for faster and more private processing."
    ],
    useCases: ["Converting screenshots for documentation", "Preparing assets for design teams", "Saving an alternative format for CMS uploads"],
    faq: [
      { question: "When should I choose PNG over JPG?", answer: "PNG is often preferred for graphics, screenshots, interface assets, and situations where you want a lossless export rather than a photo-focused compressed format." },
      { question: "Will converting JPG to PNG improve image quality?", answer: "It will not restore detail lost in the original JPG compression, but it can give you a PNG file that is easier to reuse in certain workflows." }
    ],
    keywords: ["jpg to png", "jpeg to png converter", "convert jpg to png online", "browser image converter"],
  },
  "png-to-jpg": {
    intro: [
      "PNG to JPG is useful when a file is heavier than it needs to be and you want a smaller format for upload, sharing, or content publishing. This is common for simple PNG exports that do not need transparency once they move into a web or marketplace workflow.",
      "The tool lets you change format directly in the browser, preview the result, and download a lighter JPG without jumping into a separate editor. That makes it a practical step before site uploads, email use, or listing management."
    ],
    highlights: [
      "Create lighter JPG files from bulkier PNG originals.",
      "Prepare visuals for web pages, product uploads, and marketing distribution.",
      "Review the converted result before downloading the final file."
    ],
    useCases: ["Reducing upload size for marketplaces", "Preparing blog illustrations", "Creating email-friendly image assets"],
    faq: [
      { question: "Why convert PNG to JPG?", answer: "JPG is usually a better choice when file size matters more than transparency, especially for photos or graphics with flat backgrounds." },
      { question: "What happens to transparency in a PNG?", answer: "Transparent areas cannot remain transparent in JPG, so they are flattened into a solid background during export." }
    ],
    keywords: ["png to jpg", "png to jpeg converter", "convert png to jpg online", "reduce png size"],
  },
  "jpg-to-webp": {
    intro: [
      "JPG to WebP is one of the most useful conversion workflows for modern websites because WebP often delivers smaller files than JPG while still looking good for everyday web delivery. That can help page speed, image-heavy templates, and mobile performance.",
      "This converter keeps the process local to the browser, making it easy to take an existing JPG asset and prepare a WebP version for landing pages, content libraries, or upload workflows that support newer formats."
    ],
    highlights: [
      "Create a modern web-friendly format from existing JPG assets.",
      "Support faster image delivery for content, e-commerce, and landing pages.",
      "Preview the converted result before exporting the final file."
    ],
    useCases: ["Optimizing blog images", "Preparing e-commerce product media", "Improving site performance on mobile"],
    faq: [
      { question: "Why is WebP popular for websites?", answer: "WebP often gives a better balance of visual quality and file size than older formats, which makes it useful for web performance work." },
      { question: "Should I replace every JPG with WebP?", answer: "Not always, but WebP is worth testing for web-facing images where smaller files can improve loading speed." }
    ],
    keywords: ["jpg to webp", "convert jpg to webp", "webp image converter", "optimize images for web"],
  },
  "jpg-to-avif": {
    intro: [
      "JPG to AVIF is aimed at workflows where aggressive compression and modern delivery matter most. AVIF can produce very compact files, which makes it interesting for performance-focused websites, especially when image weight is a bottleneck.",
      "Because not every workflow is ready for AVIF, the live preview is useful here. You can quickly check the result and decide whether the smaller file size fits your publishing or testing needs before downloading."
    ],
    highlights: [
      "Convert existing JPG assets into a more advanced modern image format.",
      "Explore stronger compression for performance-sensitive pages.",
      "Check the result visually before deciding whether to publish the AVIF output."
    ],
    useCases: ["Testing modern image formats", "Performance tuning large pages", "Preparing next-generation media libraries"],
    faq: [
      { question: "Why use AVIF instead of JPG?", answer: "AVIF is attractive when you want stronger compression and are optimizing for modern browsers or performance-first media workflows." },
      { question: "Is AVIF supported everywhere?", answer: "Support is strong in modern environments, but you should still consider your audience and fallback strategy when using AVIF on production sites." }
    ],
    keywords: ["jpg to avif", "convert jpg to avif", "avif converter online", "next gen image format"],
  },
  "png-to-webp": {
    intro: [
      "PNG to WebP is useful when you want to keep a flexible web-friendly format while reducing file size compared with many PNG originals. It is a strong option for interface elements, product visuals, and graphics that need a more efficient delivery format.",
      "The browser-first workflow makes it easy to test a WebP export before download, which is helpful when you are comparing image formats during website optimization or asset cleanup."
    ],
    highlights: [
      "Convert PNG assets into a smaller format better suited to web delivery.",
      "Preserve a practical workflow for graphics and design-related assets.",
      "Review the output visually before saving the final version."
    ],
    useCases: ["Optimizing UI assets", "Preparing product graphics for web", "Reducing media weight in CMS libraries"],
    faq: [
      { question: "Why convert PNG to WebP?", answer: "It is a common step when PNG files are larger than necessary and you want a more efficient web format without staying in JPG." },
      { question: "Can WebP work well for transparent images?", answer: "Yes, WebP is often chosen for graphics that benefit from transparency while still aiming for smaller file sizes." }
    ],
    keywords: ["png to webp", "convert png to webp", "webp transparency", "optimize png for web"],
  },
  "png-to-avif": {
    intro: [
      "PNG to AVIF is most useful when you want to test a highly compressed modern format for graphics or image assets that currently exist as PNG. It can be a strong option for teams auditing large image libraries and looking for newer delivery formats.",
      "Because AVIF is a more advanced target format, the preview and browser-side flow help you evaluate the result quickly before deciding whether the output belongs in a production workflow."
    ],
    highlights: [
      "Convert PNG-based assets into a smaller modern format for testing or deployment.",
      "Reduce friction when comparing legacy and next-generation image formats.",
      "Keep the workflow private and direct inside the browser."
    ],
    useCases: ["Testing next-gen exports for graphics", "Auditing large media libraries", "Comparing PNG delivery against AVIF"],
    faq: [
      { question: "When is PNG to AVIF worth trying?", answer: "It is worth trying when site performance matters and you want to compare a traditional asset library against newer, smaller image formats." },
      { question: "Is this mainly for websites?", answer: "Yes, AVIF is most relevant in web and product environments where delivery weight and modern browser support matter." }
    ],
    keywords: ["png to avif", "convert png to avif", "avif image converter", "modern image compression"],
  },
  "image-compressor": {
    intro: [
      "Image compression is one of the highest-impact changes you can make before publishing visuals online. Smaller files improve load speed, lower transfer weight, and usually create a better experience on mobile and slower networks.",
      "This tool adds practical controls rather than a one-button black box. You can reduce quality, limit output dimensions, change format when needed, preview the result, and compare the size difference before downloading."
    ],
    highlights: [
      "Reduce image weight before website, ad, or marketplace upload.",
      "Adjust quality and size together instead of relying on a fixed preset.",
      "Compare the final output with the original so the tradeoff stays visible."
    ],
    useCases: ["Compressing blog hero images", "Preparing email campaign visuals", "Reducing asset size for ads and landing pages"],
    faq: [
      { question: "What is the biggest benefit of image compression?", answer: "The biggest benefit is usually faster delivery, especially on websites where large images affect page speed and mobile performance." },
      { question: "Should I always use the lowest file size possible?", answer: "No. The goal is a useful balance between weight and visible quality, not the smallest file at any cost." }
    ],
    keywords: ["image compressor", "compress image online", "reduce image file size", "optimize image for web"],
  },
  "image-resizer": {
    intro: [
      "Image resizing matters because many assets are published much larger than the layout actually needs. Oversized images waste bytes, slow pages down, and create unnecessary upload friction across websites, listings, and campaigns.",
      "This resizer keeps the workflow practical by letting you control width and height, keep aspect ratio where needed, choose an output format, and download the final result after a quick preview."
    ],
    highlights: [
      "Match image dimensions to real layout needs instead of uploading oversized originals.",
      "Prepare assets for social platforms, ad placements, and responsive page sections.",
      "Control the final output format while resizing in one step."
    ],
    useCases: ["Sizing social share images", "Preparing marketplace product shots", "Creating lighter blog and landing page media"],
    faq: [
      { question: "Why resize before uploading?", answer: "Resizing before upload reduces wasted pixels and often leads to smaller files, faster loading, and cleaner layout control." },
      { question: "When should aspect ratio stay locked?", answer: "Keep it locked when you want the image to preserve its natural proportions and avoid accidental stretching." }
    ],
    keywords: ["image resizer", "resize image online", "change image dimensions", "browser image resizer"],
  },
  "rotate-image": {
    intro: [
      "Image rotation sounds simple, but it is a regular cleanup task in real publishing workflows. Photos arrive sideways, screenshots need orientation fixes, and creative assets sometimes need a quick adjustment before they are usable.",
      "This tool makes that correction immediate. You can choose the angle, preview the result live, and export the rotated image directly from the browser without opening a full editor."
    ],
    highlights: [
      "Fix incorrectly oriented images before sharing or publishing.",
      "Preview rotation changes live instead of guessing the final result.",
      "Export the corrected asset in the format that fits your workflow."
    ],
    useCases: ["Correcting photo orientation", "Adjusting screenshots for documentation", "Preparing rotated assets for content teams"],
    faq: [
      { question: "Why use a dedicated rotate tool instead of a full editor?", answer: "For simple orientation fixes, a dedicated browser tool is faster and avoids the overhead of opening a larger editing workflow." },
      { question: "Can I preview the angle before exporting?", answer: "Yes. The tool is built around a live preview so you can confirm the change before download." }
    ],
    keywords: ["rotate image", "rotate photo online", "image rotation tool", "browser image editor"],
  },
  "crop-image": {
    intro: [
      "Cropping is one of the most common asset-editing tasks because images rarely arrive in the exact frame you need. Whether you are preparing a thumbnail, a profile image, a social card, or a cleaner product view, cropping helps focus the final composition.",
      "This crop tool is designed for quick browser-side editing with freeform adjustment, aspect presets, a live preview, and export options that fit common publishing workflows."
    ],
    highlights: [
      "Trim images down to the exact area you want to publish or reuse.",
      "Use aspect presets when you are targeting square, 4:3, or widescreen layouts.",
      "Check the live crop preview before downloading the final output."
    ],
    useCases: ["Creating thumbnails", "Preparing social media crops", "Cleaning product or profile images"],
    faq: [
      { question: "When are aspect presets useful?", answer: "Presets are useful when the final image must match a known layout such as a square avatar, a widescreen banner, or a fixed design slot." },
      { question: "Can I crop freely without a fixed ratio?", answer: "Yes. Free mode is available when you want to drag the crop area without locking to a preset." }
    ],
    keywords: ["crop image", "image cropper online", "crop photo in browser", "free image crop tool"],
  },
  "word-counter": {
    intro: [
      "Word counting is a simple task, but it becomes important anywhere content length matters. Writers use it for article drafts, students use it for assignments, and marketers use it for headlines, body copy, and SEO writing limits.",
      "This tool goes beyond raw word count by showing related text metrics in one place, making it easier to judge content size before publishing, submitting, or reformatting."
    ],
    highlights: [
      "Measure text length quickly during drafting or editing.",
      "Check content against assignment, SEO, or platform limits.",
      "Review multiple metrics without moving the text into another app."
    ],
    useCases: ["Checking blog draft length", "Reviewing assignment word count", "Estimating reading time for content pieces"],
    faq: [
      { question: "Who benefits most from a word counter?", answer: "Writers, editors, students, SEO teams, and marketers all use word counters when length and readability need to be checked quickly." },
      { question: "Why count more than words?", answer: "Character, paragraph, and line counts help in workflows where space, formatting, or reading effort also matter." }
    ],
    keywords: ["word counter", "character counter", "count words online", "reading time calculator"],
  },
  "case-converter": {
    intro: [
      "Case conversion is useful whenever text needs to be normalized for publishing, cleanup, or reuse. It saves time in documentation, content editing, spreadsheet cleanup, and any workflow where copied text arrives in the wrong format.",
      "Instead of editing every word manually, you can switch between upper, lower, title, and sentence case instantly and continue with the cleaned version."
    ],
    highlights: [
      "Change text presentation quickly without retyping.",
      "Prepare headings, labels, or copied content for the correct publishing style.",
      "Keep formatting work lightweight and browser-based."
    ],
    useCases: ["Normalizing pasted headlines", "Fixing spreadsheet text", "Preparing labels or UI copy"],
    faq: [
      { question: "When is a case converter helpful?", answer: "It is helpful when text is copied from inconsistent sources and needs to be standardized before use." },
      { question: "Why not change case manually?", answer: "Manual edits are slower and more error-prone, especially with longer text or repeated workflow tasks." }
    ],
    keywords: ["case converter", "uppercase to lowercase", "title case converter", "sentence case tool"],
  },
  "remove-extra-spaces": {
    intro: [
      "Extra spaces often sneak into copied content from PDFs, emails, editors, and generated output. While it looks like a small issue, uneven spacing makes content harder to reuse in documents, forms, websites, and structured systems.",
      "This tool quickly collapses repeated spaces and tabs so pasted text becomes cleaner and easier to work with before publication or further editing."
    ],
    highlights: [
      "Clean messy pasted text before it reaches a CMS or document.",
      "Reduce formatting noise created by copy-paste workflows.",
      "Normalize spacing in seconds without editing line by line."
    ],
    useCases: ["Cleaning AI-generated drafts", "Fixing pasted email text", "Preparing text for forms or spreadsheets"],
    faq: [
      { question: "Why do extra spaces appear so often?", answer: "They usually come from copied layouts, inconsistent source formatting, or generated text that was not normalized before reuse." },
      { question: "Is this mainly for writers?", answer: "No. Operations teams, developers, marketers, and support staff also need to clean spacing in copied text." }
    ],
    keywords: ["remove extra spaces", "text cleaner", "remove tabs and spaces", "normalize whitespace"],
  },
  "remove-empty-lines": {
    intro: [
      "Empty lines are common in copied notes, exported text, stack traces, generated output, and lists assembled from multiple sources. Removing them quickly helps turn noisy text into something easier to scan, sort, or reuse.",
      "This tool keeps the useful lines and strips the blank ones, making it practical for cleanup before publishing, importing, or passing text into another workflow."
    ],
    highlights: [
      "Remove blank lines from copied or exported text.",
      "Create denser, easier-to-read output for lists and documents.",
      "Prepare text for import into other systems with less cleanup."
    ],
    useCases: ["Cleaning code output", "Preparing keyword lists", "Tidying pasted notes or transcripts"],
    faq: [
      { question: "Why remove empty lines?", answer: "Blank lines can make lists harder to scan, add noise to pasted data, and create extra cleanup when content moves into another system." },
      { question: "Does this change the remaining text?", answer: "The intent is to keep the meaningful lines intact while removing the empty separators around them." }
    ],
    keywords: ["remove empty lines", "delete blank lines", "clean text lines", "text cleanup tool"],
  },
  "remove-duplicate-lines": {
    intro: [
      "Duplicate lines are common in keyword exports, copied logs, merged notes, and assembled lists from multiple sources. They create noise, inflate list size, and often make the next processing step harder than it should be.",
      "This tool removes repeated lines while preserving the first occurrence, which is useful when you need a cleaner master list without manually reviewing every entry."
    ],
    highlights: [
      "Deduplicate repeated lines in one step.",
      "Reduce noise in keyword sets, inventory lists, and exported data.",
      "Keep the first occurrence so the result stays readable and practical."
    ],
    useCases: ["Cleaning keyword lists", "Deduplicating exported data", "Tidying merged note collections"],
    faq: [
      { question: "When is duplicate line removal useful?", answer: "It is especially useful when text has been merged from multiple files or copied repeatedly into one working list." },
      { question: "Why preserve the first occurrence?", answer: "Preserving the first occurrence keeps the cleaned list usable while removing unnecessary repetition." }
    ],
    keywords: ["remove duplicate lines", "deduplicate text lines", "unique line tool", "clean repeated lines"],
  },
  "remove-line-breaks": {
    intro: [
      "Line breaks often become a problem when text is copied from PDFs, emails, transcripts, or narrow layouts that wrapped content unexpectedly. The result can be hard to read, paste, or reuse in a content editor.",
      "This tool joins wrapped lines into cleaner continuous text so paragraphs become easier to edit, publish, or pass into another workflow."
    ],
    highlights: [
      "Turn wrapped text into cleaner paragraphs.",
      "Fix line-by-line breaks caused by copied documents or emails.",
      "Prepare content for editing, publishing, or reformatting."
    ],
    useCases: ["Cleaning PDF copy", "Fixing pasted email threads", "Preparing transcript excerpts"],
    faq: [
      { question: "Why remove line breaks?", answer: "It helps when text was wrapped for display but now needs to function as a normal paragraph again." },
      { question: "Is this useful for SEO drafting?", answer: "Yes. It can help clean research notes, pasted outlines, and source text before turning them into polished content." }
    ],
    keywords: ["remove line breaks", "join lines into paragraph", "text line break remover", "clean wrapped text"],
  },
  "json-formatter": {
    intro: [
      "JSON formatting is one of the most common debugging tasks in modern technical workflows. Raw payloads are hard to inspect when they arrive minified or poorly structured, especially during API troubleshooting or data review.",
      "This formatter makes the payload readable immediately and also helps surface invalid structure when the input cannot be parsed, which is useful for debugging, QA, and integration support."
    ],
    highlights: [
      "Format JSON for easier review and debugging.",
      "Minify clean payloads when compact output is needed.",
      "Validate pasted JSON through the parsing step."
    ],
    useCases: ["Inspecting API responses", "Cleaning config payloads", "Preparing JSON for documentation or handoff"],
    faq: [
      { question: "Why use a JSON formatter instead of reading raw payloads?", answer: "Formatted JSON is easier to inspect, compare, debug, and explain to others during technical work." },
      { question: "Does formatting validate the JSON too?", answer: "Yes. If the input cannot be parsed correctly, the tool surfaces that as an invalid JSON state." }
    ],
    keywords: ["json formatter", "format json online", "json validator", "minify json"],
  },
  "base64-encoder": {
    intro: [
      "Base64 encoding shows up in API work, debugging, data transport, and lightweight content handling. Even teams outside engineering run into encoded values when checking tokens, payloads, embeds, or copied strings from another system.",
      "This tool keeps the workflow simple by supporting both directions. You can encode readable text into Base64 or decode an existing Base64 value back into plain text without leaving the browser."
    ],
    highlights: [
      "Encode or decode text quickly during debugging or transport workflows.",
      "Inspect copied Base64 strings without switching into another tool.",
      "Handle lightweight value transformations directly in the browser."
    ],
    useCases: ["Debugging encoded payloads", "Testing API-related values", "Checking text that was transported in Base64 form"],
    faq: [
      { question: "What is Base64 commonly used for?", answer: "Base64 is commonly used to represent text or binary-related data in a text-safe encoded format for transport between systems." },
      { question: "Is Base64 the same as encryption?", answer: "No. Base64 is an encoding method, not a security mechanism or a form of encryption." }
    ],
    keywords: ["base64 encoder", "base64 decoder", "encode to base64", "decode base64 online"],
  },
  "meta-tag-generator": {
    intro: [
      "The Meta Tag Generator is designed for page owners, marketers, and developers who need accurate metadata without manually piecing tags together. It helps you prepare the visible search and social signals that shape how a page is presented outside the website itself.",
      "Instead of handling title tags, canonicals, Open Graph, Twitter cards, and structured data separately, the tool groups them into one workflow with previews, image metadata support, warnings, and copy-ready output."
    ],
    highlights: [
      "Generate page-level metadata for search engines and social platforms.",
      "Preview how a page may appear in search and social sharing contexts.",
      "Prepare meta tags and JSON-LD together in one browser workflow."
    ],
    useCases: ["Launching new landing pages", "Optimizing blog posts for sharing", "Standardizing metadata across content teams"],
    faq: [
      { question: "Which tags matter most for this tool?", answer: "Titles, descriptions, canonicals, Open Graph tags, Twitter tags, robots directives, and structured data are the most important metadata areas covered here." },
      { question: "Does metadata alone guarantee SEO results?", answer: "No. Metadata improves page clarity and sharing previews, but it works best alongside strong content, internal linking, crawlability, and technical performance." }
    ],
    keywords: ["meta tag generator", "seo meta tags", "open graph generator", "twitter card meta tags", "json ld generator"],
  },
};
