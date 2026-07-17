const Intro = () => {
  return (
    <>
      <div className="pt-12 md:py-12 px-5 sm:px-7 md:px-10 lg:px-14">
        <h2 id="#home" className="after-effect after:left-52">About Me</h2>
        <div className="lg:grid grid-cols-12 md:gap-10 pt-4 md:pt-[30px] items-center  ">
          <div className="col-span-12 space-y-2.5">
            <div className="lg:mr-16">
              <p className="text-gray-lite  dark:text-color-910 leading-7">
                I&apos;m a Software Engineer with 8+ years of experience building scalable web, mobile, and SaaS applications with ASP.NET Core, C#, .NET MAUI, Blazor, SQL Server, Azure, and AWS. I turn complex requirements into reliable, high-quality software.
              </p>
              <p className="text-gray-lite leading-7 mt-2.5 dark:text-color-910">
              My work spans the full stack &mdash; designing service and database architectures, building responsive front ends, shipping cross-platform mobile apps with .NET MAUI for iOS and Android, and hardening applications with unit, regression, and end-to-end tests using NUnit, Playwright, and Selenium. I care about performance, maintainability, and clean, SOLID design.
              </p>
              <p className="text-gray-lite leading-7 mt-2.5 dark:text-color-910">
              I also bring strong technical leadership &mdash; mentoring developers, driving code reviews, and partnering with stakeholders in Agile teams. Recently I&apos;ve built AI directly into my workflow and products, orchestrating AI agents through a plan &rarr; design &rarr; build &rarr; review pipeline with human sign-off to ship production features faster without compromising quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Intro;
