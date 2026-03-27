// Temporary script to fetch article content from live site
const BASE = 'https://decisionfoundry.com';

const slugs = [
  '/misc/articles/snowflake-mcp-bridging-external-ai-with-cortex-intelligence/',
];

async function fetchArticle(path) {
  const url = BASE + path;
  try {
    const res = await fetch(url);
    const html = await res.text();
    // Extract text between common article markers
    const bodyMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)
      || html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
      || html.match(/<div[^>]*class="[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/i);

    if (bodyMatch) {
      // Strip HTML tags to get text
      const text = bodyMatch[1]
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      console.log('=== ARTICLE: ' + path + ' ===');
      console.log(text.substring(0, 5000));
    } else {
      console.log('=== NO ARTICLE FOUND: ' + path + ' ===');
      // Output first 3000 chars of raw HTML for debugging
      console.log(html.substring(0, 3000));
    }
  } catch(e) {
    console.error('Error fetching ' + path + ': ' + e.message);
  }
}

for (const slug of slugs) {
  await fetchArticle(slug);
}
