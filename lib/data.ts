// Replace sample text with the exact text from Figma.
export type Card = { title: string; text: string; tag: string };

const make = (tag: string, titles: string[], text: string): Card[] =>
  titles.map((title) => ({ title, text, tag }));

// Stands in for a database or API call made on the server.
export async function getHomeData() {
  return {
    partners: ["M3M", "LODHA", "DLF", "SOBHA", "SIGNATURE", "EMAAR"],
    projects: make("New", ["Project One", "Project Two", "Project Three", "Project Four"], "Gurgaon · Price on request"),
    markets: make("City", ["Gurgaon", "Noida", "NCR", "Mumbai", "Bangalore"], "Explore projects"),
    insights: make("Market Insights", ["Regional Plan 2041", "What Really Moves Property Prices", "Jewar Airport Impact", "North Chennai Growth"], "Read the latest market update."),
    awards: make("Award", ["Real Estate Conclave", "Industry Leaders Award", "Excellence Awards", "Top Performer"], "Recognition for our work."),
  };
}
