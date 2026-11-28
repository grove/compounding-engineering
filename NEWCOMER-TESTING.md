# Newcomer usability test

Status: proposed protocol; no participant sessions have been run.

## Purpose

Find out whether the central site helps people new to Compounding Engineering understand the argument, distinguish compounding from reuse, and identify an experiment. Do not treat a successful build or a review by someone familiar with the material as evidence of newcomer comprehension.

## Recruit and prepare

Recruit at least five people who have not read the collections: ideally two engineers, two engineering managers or staff engineers, and one technical/product leader. Include a narrow-screen session and, where participants are willing, a keyboard or assistive-technology user. Use the same published version and record its commit SHA. Ask consent for observation, avoid collecting customer data or personal information, and use participant codes in notes. Do not require an account or install anything.

## Unassisted tasks

Start each person on the homepage. Record whether they notice the end of the five-minute introduction and know that the exercise, six mechanisms and other reading are optional. Say: “Explore this resource as you would normally. Think aloud if you are comfortable. I will not explain the concepts during the tasks.” Record elapsed time, first click, wrong turns, hesitations and spontaneous questions; don't direct the participant toward a specific link. Ask what the diagnostic tool and the replay tests each do, and whether the connection between them made intuitive sense. Avoid explaining it until the participant has answered.

| Task | Proposed criterion |
| --- | --- |
| Find where you would start learning. | Within 15 seconds. |
| Explain what this resource is about in your own words. | Within two minutes; mention changing the work, not just speeding it up. |
| Explain why 100× faster coding might not yield 10× effectiveness overall. | Correctly identify remaining non-coding effort and distinguish effort from value and time. |
| Explain when repeated use becomes a compounding relationship. | Within five minutes; describe an earlier investment helping develop a different capability, not just accumulating artifacts or repeated savings. |
| Identify the end of the introduction and choose a next step, or stop. | Recognizes that the essential lesson is complete; no need to read optional sections in order. |
| Describe the hypothetical missing-order 10× example and its limits. | Explain why routine cases no longer need an engineer; identify the bounded engineering-effort comparison, initial investment, support effort, privacy and quality caveats. |
| Identify one opportunity in your own work and a small experiment. | Within ten minutes of starting the exercise; name the recurring work, possible redesign, testable evidence and a possible later capability. |
| Find one relevant deeper article and return to the starting page. | At least four of five participants can do this independently. |

For transfer, offer a scenario not shown in the lesson: each new customer integration needs an expert to interpret incoming data and decide how fields should map. Ask what the team would retain, what change could reduce dependence on that expert, and what different capability it might make easier to develop. Accept alternative sound reasoning; don't require the vocabulary.

## Record results

Use one anonymized row per participant: device, tasks completed without help, elapsed times, central idea explanation, compounding explanation, proposed experiment, biggest friction, suggested change. Record misunderstandings in participants' own words only with consent. Keep examples hypothetical or anonymized.

Treat a score as an observation rather than a target to optimize blindly. Separate discoverability, comprehension, transfer and motivation. Prioritize recurring severe failures, including mistaken belief that 10× is proven or that repeated savings alone demonstrate compounding. Retest revisions with new readers; report sample size, tasks, observed outcomes, and limitations. The targets above are hypotheses, not measured results.

## Technical checklist

At 320, 375, 768 and 1280 CSS pixels, check for horizontal scrolling, legibility, focus visibility, navigation, and interaction. With JavaScript disabled, the static example, explanations, answers and links should remain readable. With JavaScript enabled, verify range keyboard operation and presets, reset, all-coding edge case, and the ceiling announcement. Use a screen reader if available; verify landmarks, headings, accessible names, and understandable feedback without relying on color. Run `python3 scripts/build.py --check` before publishing.
