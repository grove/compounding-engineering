# Newcomer usability test

Status: proposed protocol; no participant sessions have been run.

## Purpose

Find out whether a first-time reader can understand the argument, explain how compounding differs from reuse, and identify an experiment to try. Passing the build checks or getting a good review from someone who already knows the material doesn't tell us how well a newcomer understands it.

## Recruit and prepare

Recruit at least five people who have not read the collections: ideally two engineers, two engineering managers or staff engineers, and one technical/product leader. Include someone reading on a small screen and, if possible, someone who is willing to use a keyboard or assistive technology. Use the same published version and record its commit SHA. Ask consent for observation, avoid collecting customer data or personal information, and use participant codes in notes. Do not require an account or install anything.

## Unassisted tasks

Start each person on the homepage. Watch whether participants recognize the end of the five-minute introduction and realize they can skip the exercise and further reading. Say: “Explore this resource as you would normally. Think aloud if you are comfortable. I will not explain the concepts during the tasks.” Record elapsed time, first click, wrong turns, hesitations and spontaneous questions; don't direct the participant toward a specific link. Ask what the diagnostic tool and the replay tests each do, and whether the connection between them made intuitive sense. Avoid explaining it until the participant has answered.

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

Use scores to understand what happened rather than as numbers to optimize. Distinguish finding the material, understanding it, applying the ideas and wanting to continue. Prioritize recurring severe failures, including mistaken belief that 10× is proven or that repeated savings alone demonstrate compounding. Retest revisions with new readers; report sample size, tasks, observed outcomes, and limitations. The criteria above are proposed targets; they are not results from reader sessions.

## Technical checklist

At 320, 375, 768 and 1280 CSS pixels, check for horizontal scrolling, legibility, focus visibility, navigation, and interaction. With JavaScript disabled, the static example, explanations, answers and links should remain readable. With JavaScript enabled, verify range keyboard operation and presets, reset, all-coding edge case, and the ceiling announcement. Use a screen reader if available; verify landmarks, headings, accessible names, and understandable feedback without relying on color. Run `python3 scripts/build.py --check` before publishing.
