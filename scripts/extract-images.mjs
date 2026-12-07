import https from "https";

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve(data));
      })
      .on("error", reject);
  });
}

const pages = [
  "https://indiepro.com/",
  "https://indiepro.com/facility/",
  "https://indiepro.com/marketing/",
  "https://indiepro.com/draft/",
  "https://indiepro.com/contact/",
  "https://indiepro.com/about/",
];

const all = new Set();
for (const page of pages) {
  const html = await get(page);
  const re =
    /https:\/\/indiepro\.com\/wp-content\/uploads[^"'\\\s>]+\.(?:jpg|jpeg|png|webp)/gi;
  let m;
  while ((m = re.exec(html))) {
    all.add(m[0].replaceAll("&amp;", "&"));
  }
}
console.log([...all].join("\n"));
