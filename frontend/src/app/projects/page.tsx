type Project = {
  title: string;
  date: string;
  description: string;
  url: string;
  summary?: React.ReactNode;
};

const research_projects: Project[] = [
  {
    title: "The Market for Information",
    date: "May 25, 2026",
    description: "Advised by Prof. Jesse Shapiro. Data available upon request.",
    url: "/research/information_market.pdf",
    summary: (
      <>
        <p>
          Are people more likely to produce misinformation online when it is
          hard to access trustworthy information? I put together a dataset of
          2.7 billion Twitter posts and used machine learning techniques to
          identify tweets that contain misinformation. I produce a set of novel
          descriptive statistics about the spread of online misinformation in
          the United States over time and space. For instance:
        </p>
        <ol className="list-decimal space-y-2 pl-8">
          <li>
            Misinformation is strongly positively correlated across topics. In
            other words, counties with a high share of false climate-related
            tweets also tend to have high shares of false immigration-related
            tweets.
          </li>
          <li>
            Twitter users in Republican counties produce more misinformation
            than Twitter users in Democratic counties.
          </li>
        </ol>
        <p>
          I show that reducing exposure to local journalism significantly
          increases the share of Twitter discourse that contains misinformation.
        </p>
      </>
    ),
  },
];

const writing: Project[] = [
  {
    title: "AI safety, from the perspective of a microeconomist",
    date: "December 21, 2026",
    description: "Blog post. Data available upon request.",
    url: "https://substack.com/home/post/p-230275020",
  },
  {
    title: "No, Gen Z men aren’t special",
    date: "August 29, 2025",
    description: "Op-ed in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/08/29/young-men-gender-polarization-trump-democrats/",
  },
  {
    title: "Data shows a new remedy for the opioid crisis",
    date: "August 6, 2025",
    description: "Op-ed in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/08/06/opioid-crisis-dispensaries-marijuana-weed/",
  },
  {
    title:
      "If Trump really wants to improve economic data, here are better ways",
    date: "August 5, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/08/05/trump-bls-economic-data/",
  },
  {
    title: "AI can help solve the shortage of air traffic controllers",
    date: "August 1, 2025",
    description: "Editorial in the Washington Post.",
    url: "https://www.washingtonpost.com/opinions/2025/08/01/air-traffic-controller-modernization-ai/",
  },
  {
    title: "The bleak economic picture emerging from the jobs numbers",
    date: "August 1, 2025",
    description: "Op-ed in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/08/01/erika-mcentarfer-trump-tariffs-jobs-unemployment/",
  },
  {
    title: "Those annoying pharmaceutical ads have real value",
    date: "July 28, 2025",
    description: "Editorial in the Washington Post.",
    url: "https://www.washingtonpost.com/opinions/2025/07/28/drug-pharmaceutical-advertising-maha-healthcare/",
  },
  {
    title: "Trump’s latest trade deals don’t make America stronger",
    date: "July 25, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/07/25/trump-trade-deals-tariffs-asia/",
  },
  {
    title: "These are the long-term costs of Trump’s trade war",
    date: "July 21, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/07/21/trump-tariffs-trade-war-costs/",
  },
  {
    title: "How higher education failed America’s poor",
    date: "July 20, 2025",
    description: "Op-ed in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/07/20/college-degree-value-poor-inequality/",
  },
  {
    title: "How states should spend all that opioid settlement money",
    date: "July 15, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/07/15/opioid-crisis-purdue-pharma-sackler-drug/",
  },
  {
    title: "Trump’s attacks on the Fed are worse than you think",
    date: "July 15, 2025",
    description: "Editorial in the Washington Post.",
    url: "https://www.washingtonpost.com/opinions/2025/07/15/federal-reserve-interest-rates-powell-independence/",
  },
  {
    title: "The week the costs of Trump’s tariffs became clearer",
    date: "July 11, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/07/11/trump-tariffs-trade-business-investment/",
  },
  {
    title: "Chesapeake Bay is stagnating. Here’s what could help.",
    date: "July 9, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/07/09/chesapeake-bay-pollution-restoration/",
  },
  {
    title:
      "Congress just pushed the U.S. toward a debt crisis. The Fed can’t save us.",
    date: "July 3, 2025",
    description: "Editorial in the Washington Post.",
    url: "https://www.washingtonpost.com/opinions/2025/07/03/debt-crisis-congress-budget-federal-reserve/",
  },
  {
    title:
      "Kids still aren’t showing up to school. Here’s how to get them back.",
    date: "June 25, 2025",
    description:
      "Editorial in the Washington Post. Data available upon request.",
    url: "https://www.washingtonpost.com/opinions/2025/06/25/school-absenteeism-pandemic-recovery/",
  },
  {
    title: "An endowment tax is worse than you think",
    date: "May 2, 2025",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/article/2025/5/2/berman-harvard-endowment-tax/",
  },
  {
    title: "To kill a university",
    date: "April 2, 2025",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/article/2025/4/2/berman-harvard-trump-cuts-damage-americas-economy/",
  },
  {
    title: "Should Harvard admit more rich kids? Actually, yes",
    date: "February 21, 2025",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/article/2025/2/21/berman-harvard-donor-preference-admissions/",
  },
  {
    title:
      "Trump promised to be a dictator on Day 1: Can the Insurrection Act stop him?",
    date: "November 19, 2024",
    description: "Op-ed with Laura Dickinson in The Hill.",
    url: "https://thehill.com/opinion/white-house/4995967-trump-insurrection-act-military-power/",
  },
  {
    title:
      "The TikTok case will be determined by what’s behind the government’s black lines",
    date: "August 13, 2024",
    description: "Article in Lawfare with Alan Rozenshtein.",
    url: "https://www.lawfaremedia.org/article/the-tiktok-case-will-be-determined-by-what-s-behind-the-government-s-black-lines",
  },
  {
    title:
      "Have Harvard students become more progressive? I used data to find out.",
    date: "May 7, 2024",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/article/2024/5/7/berman-harvard-students-progressive/",
  },
  {
    title: "Allston is gentrifying, but Harvard isn’t to blame",
    date: "March 7, 2024",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/article/2024/3/7/berman-harvard-allston-gentrification/",
  },
  {
    title: "For Harvard, the name is the game",
    date: "December 1, 2023",
    description: "Op-ed in The Harvard Crimson.",
    url: "https://www.thecrimson.com/column/harvards-professional-pipelines/article/2023/12/1/berman-harvard-naming-auctions/",
  },
  {
    title: "Harvard says it’s going green. How much is hot air?",
    date: "November 27, 2023",
    description: "Editorial in The Harvard Crimson.",
    url: "https://www.thecrimson.com/article/2023/11/27/editorial-carbon-emissions-scrutiny/",
  },
  {
    title: "Students make bad career choices. Harvard should step in.",
    date: "November 3, 2023",
    description: "Op-ed in The Harvard Crimson.",
    url: "https://www.thecrimson.com/column/harvards-professional-pipelines/article/2023/11/3/berman-harvard-career-choices/",
  },
  {
    title: "Teach for prestige",
    date: "October 13, 2023",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/column/harvards-professional-pipelines/article/2023/10/13/berman-teach-prestige/",
  },
  {
    title: "The conveyor belt to corporate law",
    date: "September 22, 2023",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/column/harvards-professional-pipelines/article/2023/9/22/berman-corporate-law-hls/",
  },
  {
    title: "Taking the ivory out of the ivory tower",
    date: "April 25, 2023",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/4/25/berman-diversity-faculty-students/",
  },
  {
    title: "Unhedge university funds",
    date: "April 11, 2023",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/4/11/berman-harvard-endowment-spending/",
  },
  {
    title: "Rising tuition? It’s not about sticker prices",
    date: "March 28, 2023",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/3/28/berman-rising-tuition-prices/",
  },
  {
    title: "The legal battle over abortion is coming to campus",
    date: "March 7, 2023",
    description: "Op-ed in The Harvard Crimson.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/3/7/berman-proactive-abortion-harvard/",
  },
  {
    title: "Adjuncts: the faculty underclass",
    date: "February 21, 2023",
    description: "Op-ed in The Harvard Crimson. Data available upon request.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/2/21/julien-adjunct-faculty-underclass/",
  },
  {
    title: "The real free speech threat on college campuses",
    date: "February 7, 2023",
    description: "Op-ed in The Harvard Crimson.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/2/7/julien-free-speech-threat/",
  },
  {
    title: "Are lectures obsolete?",
    date: "January 24, 2023",
    description: "Op-ed in The Harvard Crimson.",
    url: "https://www.thecrimson.com/column/toward-a-higher-higher-education/article/2023/1/24/julien-are-lectures-obsolete/",
  },
];

const sections = [
  { heading: "Research", projects: research_projects },
  { heading: "Popular writing", projects: writing },
];

export default function Projects() {
  return (
    <main className="mx-auto max-w-2xl space-y-12 py-8 text-lg leading-8">
      <p>
        Here are various projects I&apos;ve worked on, including research papers
        and popular writing.
      </p>

      {sections.map(({ heading, projects }) => (
        <section key={heading} className="space-y-6">
          <h2 className="border-b border-border pb-2 text-2xl font-bold">
            {heading}
          </h2>
          {projects.map((project) => (
            <article key={project.url} className="space-y-2">
              <div className="flex flex-col items-baseline justify-between sm:flex-row sm:gap-6">
                <a
                  className="font-bold underline underline-offset-4"
                  href={project.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {project.title}
                </a>
                <span className="shrink-0">{project.date}</span>
              </div>
              <p className="italic">{project.description}</p>
              {project.summary && (
                <details>
                  <summary className="cursor-pointer">Summary</summary>
                  <div className="mt-2 space-y-4">{project.summary}</div>
                </details>
              )}
            </article>
          ))}
        </section>
      ))}
    </main>
  );
}
