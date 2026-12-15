# Autonomous cryo-EM benchmarks

Comparing agents and automated tools on cryo-EM decisions and workflows.

We test which parts of single-particle cryo-EM analysis can be handed off to an automated tool and which still need an expert. **Decisions** are individual judgments, such as whether to keep a micrograph. **Workflows** test whether a tool can make a series of decisions, pass the right data between steps, and produce a usable result.

## What’s on the site

- [Decisions](docs/decisions.html): Benchmark tasks organized by stage of single-particle analysis.
- [Micrograph assessing](docs/micrograph-assessing.html): Four GPT models classified the same 100 micrographs as Good or Bad. The page reports agreement with the reference labels, balanced accuracy, estimated costs, and six example images. These results measure performance on one image set.
- [Workflows](docs/workflows.html): Proposed benchmarks for going from micrographs to 2D classes, going from 2D classes to a 3D map, and recovering a stalled run. No workflow scores are reported yet.
- [Release watch](docs/updates.html): Tracks major model releases separately from benchmark results.

This project is maintained by Michael Cianfrocco and Lai Wei at the University of Michigan. See [About](docs/about.html).

## Preview locally

The website is static HTML, CSS, and JavaScript. No build step is required. From the repository root:

```sh
python3 -m http.server 8000 --directory docs
```

Open [http://localhost:8000](http://localhost:8000).

