# Autonomous cryo-EM benchmarks

Comparing agents and automated tools on cryo-EM decisions and workflows.

[Autonomous cryo-EM benchmarks at the University of Michigan](https://cryoem-benchmarks.lsi.umich.edu/)

We test which parts of single-particle cryo-EM analysis can be handed off to an automated tool and which still need an expert. **Decisions** are individual judgments, such as whether to keep a micrograph. **Workflows** test whether a tool can make a series of decisions, pass the right data between steps, and produce a usable result.

## What’s on the site

- [Decisions](https://cryoem-benchmarks.lsi.umich.edu/decisions.html): Benchmark tasks organized by stage of single-particle analysis.
- [Micrograph assessing](https://cryoem-benchmarks.lsi.umich.edu/micrograph-assessing-2026-12-14.html): Models classify cryo-EM micrographs as Good or Bad. The report includes agreement with reference labels, balanced accuracy, estimated costs, and example images.
- [Particle selection](https://cryoem-benchmarks.lsi.umich.edu/particle-selection-2026-12-29.html): Models assess existing particle picks as Underpicked, OK or Overpicked; the report includes agreement, costs and paired micrograph examples.
- [Workflows](https://cryoem-benchmarks.lsi.umich.edu/workflows.html): Proposed benchmarks for going from raw movie frames to 2D classes, going from 2D classes to a final 3D map, and diagnosing errors in failed cryo-EM jobs. No workflow scores are reported yet.
- [Models](https://cryoem-benchmarks.lsi.umich.edu/updates.html): Lists models we have tested and providers we plan to test.
- [Publications](https://cryoem-benchmarks.lsi.umich.edu/publications.html): Research papers, preprints, and technical reports on agentic AI and autonomous cryo-EM.
- [Events](https://cryoem-benchmarks.lsi.umich.edu/events.html): Workshops and meetings on autonomous cryo-EM.

This project is maintained by Michael Cianfrocco and Lai Wei at the University of Michigan. See [About](https://cryoem-benchmarks.lsi.umich.edu/about.html).

## Preview locally

The website is static HTML, CSS, and JavaScript. No build step is required. From the repository root:

```sh
python3 -m http.server 8000 --directory docs
```

Open [http://localhost:8000](http://localhost:8000).


## Search indexing

The canonical domain is https://cryoem-benchmarks.lsi.umich.edu/. When publishing a new dated report, update the homepage link, the canonical tag on the rolling report, and docs/sitemap.xml. Only list canonical pages in the sitemap; update lastmod when the page content changes substantially. Keep robots.txt and the existing Google ownership verification file intact.
