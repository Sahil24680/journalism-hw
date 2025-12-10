"use client";

import { useState } from "react";

const Index = () => {
  const currentYear = new Date().getFullYear();
  const [openStory, setOpenStory] = useState<number | null>(null);

  const toggleStory = (id: number) => {
    setOpenStory(openStory === id ? null : id);
  };

  const stories = [
    {
      id: 1,
      title: "State Launches Study on Safe Disposal of Fracking Wastewater",
      subtitle: "Officials examine how drilling waste affects public drinking water",
      imageUrl: "/images/pfp2.jpg",
      caption: "",
      summary:
        "The state has launched an 18-month, $3.3 million study to examine how fracking wastewater is treated and disposed of...",

      fullText: `
State Launches Study on Safe Disposal of Fracking Wastewater
------------------------------------------------------------

The state has launched a study to examine how fracking wastewater is treated and disposed of as fears about contaminated drinking water grow.

State officials said rapidly expanding gas drilling has increased the amount of wastewater containing salts, heavy metals and carcinogenic chemicals that can reach rivers and streams used for drinking water. Lawmakers are considering stronger environmental rules as concerns rise about how drillers manage the wastewater.

“We want to determine the best way to dispose of the wastewater in a safe and cost effective way. No one wants to drive the drilling companies out of business,” State Rep. Constance P. Wei said. “But we want regulations, sensible regulations, that will set guidelines on how the wastewater should be disposed of and how dirty that wastewater can be when it is disposed of.”

Gas drilling companies currently treat the wastewater to remove the most harmful byproducts and then discharge the treated water into rivers and streams. Environmental regulators said the brine from the wells contains chemicals used in fracking, including barium, radium and strontium. They said the wastewater is 10 times saltier than seawater and often contains bromides that can mix with chlorine in public water systems to form trihalomethanes, which increase cancer risk.

Researchers want to determine whether treated wastewater should continue to be released into streams or if drilling companies should be required to dig deep disposal wells thousands of feet underground. Drillers discharged more than 4.5 million gallons of treated wastewater into waterways across the state in the past year.

Abbott said the wastewater released into rivers is treated to remove many harmful chemicals and minerals and is diluted by the streams where it is discharged.

“We wouldn’t do anything that is harmful to the environment because we live in that environment and our employees live in that environment, too,” Abbott said.

He said treating wastewater and discharging it into streams is the most cost-effective option. Abbott said requiring companies to construct deep disposal wells would significantly raise costs for both the drilling industry and energy consumers.

The Department of the Environment’s study is expected to take 18 months and cost $3.3 million. The agency already requires daily testing of drinking water in towns downstream from drilling wastewater sites. Officials say several communities have reported rising levels of salts and heavy metals in their tap water.
      `,
    },

    {
      id: 2,
      title: "Bronxville Officer Charged in Fatal Hit-and-Run",
      subtitle: "Police say officer tried to hide damage after striking pedestrian",
      imageUrl: "/images/pfp1.webp",
      caption: "",
      summary:
        "A Bronxville police officer was arrested and charged after investigators determined he struck and killed 67-year-old Vivian Hoffman...",

      fullText: `
Bronxville Police Officer Charged in Fatal Hit and Run
-------------------------------------------------------

Police arrested a Bronxville officer Thursday and charged him in a hit-and-run that killed a 67-year-old pedestrian walking along Meadow Creek Drive late Sunday night.

Investigators identified Officer Todd Burnes as the suspect three days after the crash. Burnes has served on the Bronxville Police Department for four years and was responding to a reported car accident when his unmarked tan police vehicle struck Hoffman on a dark, wooded stretch of road.

“No one—not one of our officers, not even me—is above the law,” Police Chief Barry Kopperud said during a morning press conference. “Sadly today, I have to take one of our own into custody because he failed to live up to our motto to protect and to serve.”

Police said a vehicle struck the victim, Vivian Hoffman, around 11:20 p.m. while she walked home from her job at the Quik Shoppe convenience store four blocks from her house. Hoffman was a widow whose husband Gary died five years ago, and police said there were no witnesses on the night of the crash.

Police said Burnes told detectives he “honestly thought I hit a dog or deer” because he heard a loud thump but did not see the victim. Officers said the road has no sidewalks or streetlights, and the narrow lane curves through heavy trees.

Burnes noticed front-fender damage the next morning after news outlets reported Hoffman’s death. He then contacted his girlfriend, Detective Marlene Griffin, and told her about the damage. Police said Griffin and Burnes drove the patrol car to an abandoned building lot and sideswiped a utility pole to hide the original impact.

Investigators said Burnes filed a false report claiming that he lost control of the vehicle on the way to the earlier car-accident call. A resident at Burnes’ apartment complex later reported seeing Burnes and Griffin leave and return with more damage to the fender.

Detectives handed that witness statement to Internal Affairs and questioned Burnes about the inconsistent reports. Officers said they found gray wool fibers stuck to the fender of Burnes’ car, and Hoffman was wearing a gray wool coat when she died.

Police charged Burnes with vehicular manslaughter, fleeing the scene, failure to report an accident, failure to render assistance and filing a false police report. Griffin faces charges of conspiracy, aiding and abetting a crime and filing a false police report.
      `,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      
      {/* Header */}
      <header className="bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 py-20 md:py-28 text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-amber-50">
          Rezoan Sahil
        </h1>

        <p className="text-lg md:text-xl text-slate-400 tracking-widest uppercase mt-4">
          Reporter <span className="mx-3 text-amber-500">•</span>
          Feature Writer <span className="mx-3 text-amber-500">•</span>
          Multimedia Journalist
        </p>

        <div className="w-24 h-px bg-amber-500 mx-auto mt-8" />
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-16 space-y-20">

        {/* Profile Section */}
        <section className="flex flex-col md:flex-row items-center gap-12">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-slate-700 shadow-xl">
            <img src="/images/pfp.JPG" className="w-full h-full object-cover" />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="font-serif text-3xl text-amber-50 mb-4">About Rezoan</h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              A dedicated journalist committed to uncovering stories that matter. My reporting
              focuses on public safety, environmental crises, and human-interest stories.
            </p>
          </div>
        </section>

        <div className="border-t border-slate-700" />

        {/* Featured Stories */}
        <section className="space-y-16">
          <h2 className="text-center font-serif text-4xl text-amber-50 mb-3">
            Featured Work
          </h2>

          {stories.map((story, index) => (
            <article key={story.id} className="bg-slate-800 rounded-lg shadow-xl overflow-hidden">

              <div className="relative h-64 overflow-hidden">
                <img src={story.imageUrl} className="w-full h-full object-cover" />
              </div>

              <div className="p-6 md:p-8 space-y-4">

                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-slate-500">
                    Featured Story
                  </span>
                </div>

                <h3 className="font-serif text-3xl text-amber-50 leading-tight">
                  {story.title}
                </h3>

                <p className="text-slate-400">{story.subtitle}</p>
                <p className="text-slate-300">{story.summary}</p>

                {/* Read More / Hide */}
                <button
                  onClick={() => toggleStory(story.id)}
                  className="text-amber-500 text-sm uppercase tracking-wide hover:underline"
                >
                  {openStory === story.id ? "Hide Full Story" : "Read Full Story"}
                </button>

                {/* Expanded Story */}
                {openStory === story.id && (
                  <div className="mt-6 p-4 bg-slate-700/40 rounded-lg text-slate-200 whitespace-pre-line leading-relaxed">
                    {story.fullText}
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>

        <div className="border-t border-slate-700" />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 text-sm">
        © {currentYear} Rezoan Sahil — Journalism that matters.
      </footer>
    </div>
  );
};

export default Index;
