type Writing = {
  title: string;
  outlet: string;
  date: string;
  url: string;
};

const research_projects = [
  {
    title: "The Market for Information",
    date: "May 25, 2026",
    description: "Advised by Prof. Jesse Shapiro. Data available upon request.",
    paper_link: "/research/information_market.pdf",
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

const writing: Writing[] = [];

export default function Projects() {
  return (
    <main className="mx-auto max-w-2xl space-y-12 py-8 text-lg leading-8">
      <p>
        Here are various projects I&apos;ve worked on, including research papers
        and popular writing.
      </p>

      <section className="space-y-6">
        <h2 className="border-b border-border pb-2 text-2xl font-bold">
          Research
        </h2>
        {research_projects.map((project) => (
          <article key={project.title} className="space-y-2">
            <div className="flex items-baseline justify-between gap-6">
              <a
                className="font-bold underline underline-offset-4"
                href={project.paper_link}
                rel="noreferrer"
                target="_blank"
              >
                {project.title}
              </a>
              <span className="shrink-0">{project.date}</span>
            </div>
            <p className="italic">{project.description}</p>
            <details open>
              <summary className="cursor-pointer">Summary</summary>
              <div className="mt-2 space-y-4">{project.summary}</div>
            </details>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <h2 className="border-b border-border pb-2 text-2xl font-bold">
          Popular writing
        </h2>
        <ul className="space-y-2">
          {writing.map((item) => (
            <li
              key={item.url}
              className="flex items-baseline justify-between gap-6"
            >
              <span>
                <a
                  className="underline underline-offset-4"
                  href={item.url}
                  rel="noreferrer"
                  target="_blank"
                >
                  {item.title}
                </a>
                , <span className="italic">{item.outlet}</span>
              </span>
              <span className="shrink-0">{item.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
