# Compounding Engineering

Can AI help us become ten times more effective at delivering valuable software, accounting for quality and total cost? That's the ambition behind Compounding Engineering, not an established result. Instead of just writing code faster, we ask which work could disappear, and whether solving one problem could make a different problem easier to solve.

Read the [publication online](https://grove.github.io/compounding-engineering/). It brings together essays, practical guides and illustrative examples.

## Where to start

- [Compounding Engineering in five minutes](https://grove.github.io/compounding-engineering/start/) explains the limits of faster coding with a calculator and follows a missing-order example to show how one investment could help build another capability. A short team exercise is optional. [The full overview](https://grove.github.io/compounding-engineering/start/overview.html) shows how the ideas and companion collections fit together.
- [Where could 10× come from?](https://grove.github.io/engineering-that-compounds/essays/where-could-10x-come-from.html) develops the six mechanisms of transformation and their interactions.
- [Paths towards 10×](https://grove.github.io/compounding-engineering/paths/) explores how teams could redesign the work they keep having to do.
- [When every customer needs an integration](https://grove.github.io/compounding-engineering/paths/customer-integrations.html) follows a hypothetical team as it works out which customer differences matter, rejects a tempting design and finds a way to deliver integrations more independently.
- [How organizations become more capable](https://grove.github.io/compounding-engineering/foundations.html) looks at what teams learn and build over time, why bottlenecks matter, and when an investment does more than save the same work again.
- [The team guide](https://grove.github.io/compounding-engineering/adoption/) covers funding, ownership and learning from results. Its [worksheet](https://grove.github.io/compounding-engineering/adoption/investment-canvas.html) helps frame one attempt.
- [What the evidence supports](https://grove.github.io/compounding-engineering/evidence.html) explains the sources and their limits. The companion [open questions](https://grove.github.io/engineering-that-compounds/research/open-questions.html) describe investigations that could change the argument.

The [billing demonstration](https://grove.github.io/compounding-engineering/examples/two-deliveries-one-payment.html) follows a duplicate-payment case through several software changes. It illustrates reuse, not measured engineering gains.

The [coordination comparison](https://grove.github.io/compounding-engineering/examples/coordination-avoidance.html) lets you compare shared and delegated capacity as demand changes. This synthetic model illustrates trade-offs, not organizational performance. The [coordination experiment](https://grove.github.io/compounding-engineering/adoption/experiments.html#coordination-experiment) proposes a real-world comparison; the [publication experiment](https://grove.github.io/compounding-engineering/adoption/experiments.html#publication-experiment) proposes applying the same ideas to the collections themselves.

## Beyond the software factory

[The reading path](https://grove.github.io/compounding-engineering/start/overview.html#beyond-the-software-factory) connects four essays about organizing engineering when implementation becomes less expensive:

- [Managing abundant execution and scarce judgment](https://grove.github.io/reimagining-software-engineering/essays/managing-abundant-execution-and-scarce-judgment.html) — When implementations arrive faster than people can evaluate them, find out which decisions need attention and which can proceed under established authority.
- [How to operate a software farm](https://grove.github.io/reimagining-software-engineering/essays/how-to-operate-a-software-farm.html) — Choose a small number of consequential questions, give investigations access to the problem and connect findings to the people who can act.
- [The strategic engineering capability catalogue](https://grove.github.io/engineering-that-compounds/essays/the-strategic-engineering-capability-catalogue.html) — Start with valuable work that remains impractical. Identify which abilities are missing and what an investment might make possible next.
- [Software design after implementation scarcity](https://grove.github.io/software-that-improves-with-age/essays/software-design-after-implementation-scarcity.html) — Reconsider duplication, abstraction, extensibility and replacement by comparing the costs that remain when writing code gets cheaper.

## The bigger picture

[From Compounding Engineering to Compounding Organizations](https://grove.github.io/compounding-engineering/start/compounding-organizations.html) connects the four companion publications and the two related research directions, [Self-Steering Software Engineering](https://github.com/grove/self-steering-software-engineering) and [Adaptive Value Creation](https://github.com/grove/adaptive-value-creation). It asks how value creation and capability investment can inform strategy, using a hypothetical rental business and evidence that could distinguish compounding from ordinary reuse.

[Adaptive Agentic Software Engineering](https://github.com/grove/adaptive-agentic-software-engineering) complements these research directions with a project-native methodology for outcome ownership, verification and adaptation. The [agent-assisted investment exercise](https://grove.github.io/compounding-engineering/adoption/#agent-assisted-investment) shows how to try one small capability investment and check whether another worker can use it without prompting. These related projects are independent proposals, not prerequisites or evidence of compounding.

## The companion collections

- [Reimagining software engineering](https://grove.github.io/reimagining-software-engineering/) questions the arrangements of engineering itself: what teams are responsible for, how solutions are chosen, and which work could become economically worthwhile.
- [Software that improves with age](https://grove.github.io/software-that-improves-with-age/) examines understanding, maintenance, operation and replaceability.
- [Engineering that compounds](https://grove.github.io/engineering-that-compounds/) examines human judgment, organizational capability and different ways of organizing engineering.
- [Patterns of compounding engineering](https://grove.github.io/patterns-of-compounding-engineering/) provides specific interventions with examples, costs and reasons to stop.

Essays and patterns remain in their own repositories. Link to them rather than keeping another copy here.

## Test the newcomer experience

The [newcomer usability test protocol](NEWCOMER-TESTING.md) is a plan for watching people use the site for the first time. It helps us find out what readers understand and where they get stuck. We have not run any sessions yet.

## Work on the site

Edit the root HTML pages and the files in `start/`, `adoption/`, `paths/`, `examples/` and `assets/`. The build uses Python's standard library; there is no package installation or JavaScript build step. Python 3.10 or later is enough:

```sh
python3 scripts/build.py --check
python3 -m http.server --directory dist 8000
```

Open [localhost:8000](http://localhost:8000). The build copies the site into `dist/` and checks local pages, assets, fragment links and duplicate HTML IDs. It does not contact external websites. Keep generated files out of commits.

The worksheet keeps entries in the browser page, with no server, tracking or saved draft. Reading and navigation must remain usable without JavaScript. Check interactive changes in a browser, including keyboard operation and narrow screens.

## Write like a colleague

Start with a problem an engineer might recognize. Follow an example far enough to explain the choices, their consequences and when a different answer would be better. Cut sentences that repeat the ambition without advancing the argument.

Keep research findings, published accounts, illustrative examples and hypotheses distinguishable. Link factual claims to the sources that support them. Do not invent the author's experiences, customer results or measurements. The billing demonstration is a sequential, in-memory model, not a production payment processor.

Give each article a reason to exist. If another piece already explains an idea well, help readers find it instead of repeating it. When you suggest that an investment could compound, say what it might help the team build next and how you would know it helped. A useful tool does not have to compound to earn its keep.

## Publish

In the repository's **Settings → Pages**, choose **GitHub Actions** as the publishing source. This setting is separate from the workflow file.

Pull requests build and check the site, then upload a `site-preview` artifact. A push to `main`, or a manual workflow run on `main`, deploys the checked `dist/` directory to GitHub Pages. Existing environment approvals still apply.

## License

[Apache License 2.0](LICENSE).
