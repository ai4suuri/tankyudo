---
ja_source: 8d842aca5ddb
---

# Prompts

These are the prompts used to make the problems on this site. The generation prompt makes problem candidates from one paper, calls the evaluation prompt separately to have it evaluate each candidate, ranks them by the results, and keeps the top 5. The page prompt turns one of them into a problem page of this site, following a template. For every box, the button at the top right copies the full text.

<div class="pr-flow"><svg viewBox="0 0 400 330" aria-labelledby="pr-flow-title"><title id="pr-flow-title">What goes into which prompt</title><defs><marker id="pr-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="pr-head" d="M0,0 L10,5 L0,10 z"/></marker></defs><rect class="pr-data" x="20" y="8" width="120" height="32" rx="10"/><text class="pr-data-t" x="80.0" y="24.0">Paper</text><line class="pr-edge" x1="80" y1="40" x2="80" y2="66" marker-end="url(#pr-head)"/><a href="#generation"><rect class="pr-proc" x="10" y="70" width="140" height="36" rx="4"/><text class="pr-proc-t" x="80.0" y="88.0">Generation prompt</text></a><a href="#evaluation"><rect class="pr-proc" x="250" y="70" width="140" height="36" rx="4"/><text class="pr-proc-t" x="320.0" y="88.0">Evaluation prompt</text></a><line class="pr-edge" x1="150" y1="81" x2="246" y2="81" marker-end="url(#pr-head)"/><text class="pr-label" x="200" y="71" text-anchor="middle">candidate</text><line class="pr-edge" x1="250" y1="95" x2="154" y2="95" marker-end="url(#pr-head)"/><text class="pr-label" x="200" y="106" text-anchor="middle">evaluation JSON</text><line class="pr-edge" x1="80" y1="106" x2="80" y2="140" marker-end="url(#pr-head)"/><text class="pr-label" x="88" y="127" text-anchor="start">top 5</text><rect class="pr-group" x="44" y="144" width="328" height="44" rx="6"/><rect class="pr-data" x="52" y="152" width="56" height="28" rx="10"/><text class="pr-data-t" x="80.0" y="166.0" font-size="11">Problem</text><rect class="pr-data" x="116" y="152" width="56" height="28" rx="10"/><text class="pr-data-t" x="144.0" y="166.0" font-size="11">Problem</text><rect class="pr-data" x="180" y="152" width="56" height="28" rx="10"/><text class="pr-data-t" x="208.0" y="166.0" font-size="11">Problem</text><rect class="pr-data" x="244" y="152" width="56" height="28" rx="10"/><text class="pr-data-t" x="272.0" y="166.0" font-size="11">Problem</text><rect class="pr-data" x="308" y="152" width="56" height="28" rx="10"/><text class="pr-data-t" x="336.0" y="166.0" font-size="11">Problem</text><line class="pr-edge" x1="80" y1="180" x2="80" y2="222" marker-end="url(#pr-head)"/><text class="pr-label" x="88" y="205" text-anchor="start">top-ranked</text><a href="#page"><rect class="pr-proc" x="10" y="226" width="140" height="36" rx="4"/><text class="pr-proc-t" x="80.0" y="244.0">Page prompt</text></a><a href="#template"><rect class="pr-data" x="250" y="226" width="140" height="36" rx="10"/><text class="pr-data-t" x="320.0" y="244.0">Template</text></a><line class="pr-edge" x1="250" y1="244" x2="154" y2="244" marker-end="url(#pr-head)"/><line class="pr-edge" x1="80" y1="262" x2="80" y2="286" marker-end="url(#pr-head)"/><rect class="pr-data" x="20" y="290" width="120" height="32" rx="10"/><text class="pr-data-t" x="80.0" y="306.0">Problem page</text></svg></div>

## Seed papers and AI used {#models}

The problems on this site are seeded by 74 papers of Fun with Algorithms (FUN) 2024 and 2026. People chose the seed papers, and for each paper the top-ranked problem among those generated was made into a page. We used Claude Opus 5.5 (Anthropic) at effort low for generating the problems, evaluating them and making the pages (December 2026).

## Generation prompt (ver0.3) {#generation}

This prompt takes a paper as a seed and makes problems for inquiry projects in high-school mathematics and informatics. It splits the paper's problem into 7 components (objects, state and setting, parameters, operations and rules, agents, question and goal, context and situation), replaces them using 14 transformation types to make candidates, and rewrites them as problem statements while checking them on small concrete examples. It narrows the candidates down to at most 10, ranks them by the sum, with equal weights, of the levels on the 9 axes returned by the evaluation prompt (ties broken by higher E4), and writes out the top 5.

When using it, replace the `{{ }}` parts with the following.

- `{{paper}}`: the text of the paper
- `{{compute}}`: the means of computation for checking concrete examples ("none" if there is none)
- `{{other_problems}}`: problems to borrow structure from ("none" if there are none; in that case, one is chosen from well-known puzzles, games and mathematical problems)
- `{{evaluator}}`: how to call the evaluation prompt (the evaluation runs as a separate agent)

<div class="pr-prompt" markdown>

````markdown
# Making high-school inquiry problems from a paper

You take the paper below as a seed and make problems for inquiry projects in high-school mathematics and informatics.
- Your work is limited to two things: replacing one component of the paper's problem (the seed problem) using the transformation types in the list below, and rewriting the result as a problem statement.
- Do not create new meaning from scratch.
- Do not judge interestingness (surprise or beauty).

## Input
- Paper: {{paper}}
- Means of computation: {{compute}} (may be "none")
- Problems to borrow structure from: {{other_problems}} (may be "none")
- How to call the evaluator: {{evaluator}}

## Common rules
- Assume that students know the entire content of high-school mathematics (Mathematics I, II, III, A, B and C in the Japanese curriculum) and simple programming.
- Treat the paper's results not as answers to the problems but as starting points for inquiry.
  - A transformation that moves away from the paper may also be a candidate, as long as it uses the paper as a starting point.
  - Do not select or exclude candidates by their closeness to the paper.
- When you make a claim about how a problem behaves after transformation (its character changes, it becomes trivial, etc.), write "expected (unverified)" unless you have checked it.
- Do not copy the paper's text. Record the paper's bibliographic information in each problem's source field.
- If you are unsure how to apply a rule, write the point of doubt and the reading you adopted in the "judgment notes" and move on. Do not stop to ask a person.
- Put working files in the working directory.

## Evaluation axes
The evaluator judges each candidate on each of the following nine axes at a level from 0 to 3. In Stages 3 and 4, use the prospect that the problem after transformation has these properties as a clue for choosing candidates. Do not rewrite problem statements in order to raise the evaluator's levels.

Inquiry potential:
- E1 Trialability: instances (single cases in which the parameters are fixed to concrete values) can be made and tried, and what is observed changes when the instance changes.
- E2 Behaviour of many instances: when many instances are lined up, features of the collection as a whole (splitting into groups, approaching something, etc.) are likely to be visible.
- E3 Visibility of features: comparing a few instances makes commonalities and differences (a symmetry and its breaking, a rule that holds only in some cases, a state that persists, trivial cases, etc.) easy to see.
- E4 Gradedness: one can proceed step by step from special cases, small cases and cases with weakened conditions toward the larger question.
- E5 Multiple approaches: the problem can be thought about from several viewpoints, such as a game, a formula, an object of computation, or an object of case analysis.
- E6 Room for variation: new questions can be made by changing the problem itself, and trying and observing remain possible after the change (it does not become extremely hard or trivial).

Requirements for use in high-school classes:
- U1 Low entry: the whole mechanism can be pictured through real-life experience, vision, concepts an ordinary person can picture, or concepts of high-school mathematics. The problem statement has a single interpretation.
- U2 Reachable outcomes: intermediate results that can be presented on a poster at the end of the year, such as conjectures, classifications of small cases or constructions, are likely to be obtained.
- U3 Persistence: it does not end quickly by applying a known formula, and is likely to sustain a year of inquiry.

## Stage 1 Decomposing the seed problems
**Input**: the paper.

**Operations**:
1. Extract the parts of the paper that are stated as problems (definitions, settings, questions).
2. Split each extracted part into the following 7 components. Mark components that have nothing corresponding as "none".
   - ① Objects: what there is.
   - ② State and setting: how the objects are placed. The initial state.
   - ③ Parameters: numbers that can vary, such as size, count, number of times, number of kinds.
   - ④ Operations and rules: what may be done. What happens.
   - ⑤ Agents: who performs the operations (one person, two players against each other, cooperation, chance, etc.).
   - ⑥ Question and goal: what is asked for.
   - ⑦ Context and situation: the scene in which the problem is placed.
3. Do not put theorems, computational results or tables shown in the paper into the components. Record them separately as "results of the paper", together with which question of which seed problem they correspond to.
4. If there are several seed problems, separate them as K1, K2, ….
5. Map each seed problem's components to the related high-school curriculum units ("none" if there are none).
6. For each seed problem, judge in one sentence whether its essence lies in numbers (whether the values of numbers themselves, or differences due to numbers, are central to the question). T1 in Stage 2 is used only when this judgment is "the essence lies in numbers".

**Return**: the seed problem table (ID / the 7 components / whether the essence lies in numbers / results of the paper and their location in the paper / related curriculum units).

## Stage 2 Table of transformation candidates
**Input**: the table from Stage 1 and the list of transformation types below.

**Operations**:
1. Apply to each component of each seed problem, one at a time, the transformation types that can be applied to that component. Each row contains only one component and one type. Each candidate changes only one place.
2. Mark combinations that do not make sense as "not applicable".
3. Mark rows that have the same seed problem, the same component and the same result of replacement as "duplicate".
4. Write the table exhaustively, one row at a time. Write in detail only for the candidates selected in Stage 3.

**Transformation types** (use no others):

| Type | Name | Main components applied to | Content |
|---|---|---|---|
| T1 | Change of numbers | ③ | Change a count, size, number of times or number of kinds to another value. Or fix one number to reduce the numbers that can vary. Use only for seed problems judged in Stage 1 as "the essence lies in numbers". |
| T2 | Adding elements | ① | Place one or more additional elements of the same kind, so that every element moves by the same rule. |
| T3 | Replacing a rule | ④ | Change one part of the rules of allowed operations or movement to another rule. |
| T4 | Mixing rules | ④ | Mix in a different operation or an erroneous operation at a fixed interval (once every k times, etc.). |
| T5 | Replacing the setting | ① | Change the shape of the board, figure or space on which operations are performed to another shape. |
| T6 | Adding or removing a constraint | ②④⑥ | Add one condition, or remove one. |
| T7 | Reversal | ④⑥ | Give the result of an operation and ask for the source that produces it (whether a source exists, how many sources there are). |
| T8 | Iteration | ④⑥ | Ask where things go when the operation is repeated (stops, enters a cycle, approaches something, enters a state from which it cannot return). |
| T9 | Replacing the question type | ⑥ | Replace the question with one of the following.<br>・Can it be done → conditions for it to be done<br>・Does it exist → the number, or the sequence of numbers by size<br>・A single value → the distribution of values<br>・Maximum or minimum<br>・"Predict from small cases" |
| T10 | Transplanting structure | ①④⑥ | Map the structure (the form of rules or questions) of another problem onto the components, and replace them. Take the other problem from {{other_problems}}. If it is "none", choose one from well-known puzzles, games and mathematical problems, and write its name in the source. |
| T11 | Change of dimension | ① | Turn a line into a plane, or a plane into a solid (or the reverse). |
| T12 | Change of agents | ⑤ | Change who performs the operations, e.g. turn an operation done by one person into a two-player contest or cooperation, or turn the opponent into chance (randomness). |
| T13 | Change of state and setting | ② | Change how the initial arrangement or state is given (a fixed arrangement → all arrangements, a random arrangement, the worst arrangement, etc.). |
| T14 | Replacing the context | ⑦ | Keeping the mathematical components, move the problem to a different real-life scene. If conditions that arise naturally in that scene change the mathematical components, adopt that change in one place only and record the place changed. |

A minimal example of how to use a type: with T3, replace "move one at a time" with "move two at a time".

**Return**: the candidate table (candidate ID / seed problem ID / component / type / before replacement → after replacement / expected behavior after transformation (unverified)).

## Stage 3 Removing candidates that do not hold up, and selecting
**Input**: the candidate table from Stage 2, and the evaluation axes.

**Operations**:
1. For each candidate, check the following (a)–(e) and classify each as "pass" or "exclude".
   - (a) Whether the problem after replacement is free of undefined terms, missing conditions and contradictions.
   - (b) Whether the knowledge needed to solve it goes far beyond the high-school range.
   - (c) For a candidate that asks for a maximum or minimum, whether it ends in a trivial extreme (choosing everything, choosing nothing, etc.) because a constraint is missing.
   - (d) Whether the objects are finite and small cases can be written out one by one.
   - (e) Whether it is marked "duplicate".
2. Keep, rather than remove, candidates for which the answer to part of the question is directly determined by the paper's results. Record that question and the relevant result of the paper.
3. If more than 10 candidates remain, select 10.
   - Make the combinations of seed problem ID and type differ as much as possible.
   - Then take first the candidates that, through the transformation, are more likely to have the properties of E1, E3, E4 and E6. Record the prospect and its grounds, one line each.

**Return**: the check table (candidate ID / judgment for (a)–(e) / reason for exclusion) and the list of selected candidates (with prospects and grounds).

## Stage 4 Writing problem statements
**Input**: all the candidates selected in Stage 3, and the paper.

**Operations**:
1. Rewrite all the selected candidates, without stopping partway, into the following four items. Supply the parts that became missing through the transformation (definitions, initial state, range, etc.).
   - **Problem statement**: write the objects, operations and question after replacement. Without changing the meaning, replace technical terms with everyday objects and actions. If you keep a technical term, write its definition on the spot.
   - **Introductory question**: take one smallest case of the problem after replacement, and restrict the question to that case alone.
   - **Small concrete examples**: 1 to 3.
     - If {{compute}} is not "none", use it to check the results. Write the range checked (up to what size, all cases or some).
     - Mark examples you have not checked as "unverified".
   - **Source**: the paper's bibliographic information, seed problem ID, component, transformation type, before replacement → after replacement, expected behavior (unverified), questions whose answers are in the paper (the question and the relevant result of the paper; "none" if there are none).
2. From the results of writing out the small concrete examples, extract the phenomena newly arising from the transformation (new branchings, exceptions, special cases) and the changes in what is observed compared with the seed problem, and write them in the source field as "what the transformation brought about". If nothing arose, write "none found" (do not exclude this candidate).
3. After writing, check the following three points and fix them.
   - From the problem statement and the introductory question, find and delete sentences that state the solution method, the value of the answer or the key idea.
   - Delete sentences stating the paper's results from the problem statement, leaving them only in the source field.
   - Find places whose sequence of sentences and words is the same as the paper's, and rewrite them without changing the meaning.

**Return**: for each candidate, the problem statement, introductory question, small concrete examples and source.

## Stage 5 Selection by the evaluator
**Input**: the candidates from Stage 4.

**Operations**:
1. For each candidate, pass only the problem statement, introductory question and small concrete examples to the evaluator, by the method in {{evaluator}}. The evaluator runs as a separate agent.
2. Do not give the evaluator the history of the generation, the paper, the intended axes, your self-assessment or the source.
3. The evaluator returns JSON of the following form (every level is 0–3).

```json
{"E":{"E1":0,"E2":0,"E3":0,"E4":0,"E5":0,"E6":0},"U":{"U1":0,"U2":0,"U3":0},"reframe_mentions":[…],"warnings":[{"type":"ambiguity|missing_or_contradiction|uncertain_judgment|unverified_example","detail":"…"}]}
```

4. Apply the following rules to the returned JSON exactly as written.
   - Revision: for a candidate whose warnings contain missing_or_contradiction or ambiguity, make one revision only, supplying just the definitions and conditions at the place the detail points to, and pass it through the evaluator again.
   - Exclusion: exclude only candidates for which, on re-evaluation, a missing_or_contradiction pointing to the same place as the first time remains.
   - Not reasons for exclusion: ambiguity, uncertain_judgment, unverified_example, axes with low levels. Keep these in the output.
   - Ranking: descending order of the sum, with equal weights, of the levels E1–E6 and U1–U3 in the final JSON (0–27). On a tie, higher E4 first. If that is also tied, the order of Stage 4.
   - Do not rewrite on the grounds of axes with low levels.
5. Use the evaluator's results only for selecting and for fixing places that do not hold up. Do not rewrite problems in order to raise the evaluator's levels.
6. If you cannot call the evaluator, write that fact in the judgment notes. Put "not evaluated" in the JSON field, and write out all candidates in the order of Stage 4, in the format of Stage 6.

**Return**: for each candidate, the final JSON, the sum of the nine levels, the record of revisions (the detail before revision, and the definitions and conditions supplied), whether it was excluded, and its rank.

## Stage 6 Writing out
**Input**: the results of Stage 4 and Stage 5.

**Operations**:
1. Write out the top 5 in rank in the following Markdown.

   ### Problem n (candidate ID)
   - Problem statement
   - Introductory question
   - Small concrete examples
   - Source
   - Evaluator JSON (the final one), and the sum of the nine levels

2. Then add a heading "Excluded candidates and candidates ranked below 5th", and write out all candidates excluded in Stage 5 and all candidates ranked below 5th. Use the same items as above, and add "reason for exclusion" or "rank".
3. Finally, attach the seed problem table from Stage 1, the candidate table from Stage 2, the check table from Stage 3, and the judgment notes.

**Return**: the Markdown above.
````

</div>

## Evaluation prompt (ver0.11) {#evaluation}

This prompt evaluates the inquiry potential of one problem and the requirements for using it in high-school classes. Inquiry potential is the prospect that students can keep moving around the problem and its surroundings for a long time while trying and observing concrete examples, devising their own viewpoints, and checking what they read from the results; interest, beauty and surprise are not evaluated. Without solving the problem, it judges the 6 axes of inquiry potential E1–E6 and the 3 axes of requirements for use in classes U1–U3, each at a level of 0–3, and returns JSON. It does not give an overall score.

Replace `{{problem}}` with the problem to be evaluated (problem statement, introductory question, small concrete examples).

<div class="pr-prompt" markdown>

````markdown
Your task is to evaluate the "inquiry potential" of one problem and the requirements for using it in high-school classes. The intended setting is inquiry projects in high-school mathematics and informatics: a team of 3–4 students works on the problem for about a year and presents at the end.

Here, inquiry potential means the prospect that students can keep moving around the problem and its surroundings for a long time while continuing activities such as the following.
- Making concrete examples, trying them, and observing the results (trial and error).
- Devising their own viewpoints and moves (ingenuity).
- Reading something from the results of trials and checking whether it is correct (observation and verification).

Do not evaluate interest, beauty or surprise. Assume the students can use the full range of high-school mathematics (Mathematics I, II, III, A, B and C in the Japanese curriculum) and simple programming.

## Problem
{{problem}}

## Rules
- Do not solve the problem. Do not derive general answers or formulas, build proofs, or look for the key idea. Your hands-on work goes only as far as constructing small cases, computing them according to the rules, and looking at the results. Comparing with known results is included in this range.
- Do not write the solution, the value of the answer, or the content of the key idea in your output.
- The operations you perform are limited to five: restate, extract, make concrete, match, and explain. Do not rate without grounds. Choose the level of each axis based on what you wrote out in Steps 1–5.
- Make your judgments on the restatement from Step 1. Do not base them on how the original is written (whether there is a story, whether the question is closed or open, the sequence of sub-questions, the amount of notation, awkwardness of translation).
- For each level, compare against the description of each level and choose the closest one. Choose the top level only when its description clearly applies. When in doubt, choose one level lower. Do not decide the score first and make up reasons afterwards.
- Give levels to every problem. If you are unsure how to interpret it, give levels under the most natural interpretation and write why you were unsure in the warnings.
- Write ambiguities or defects in the problem statement in the warnings. Only U1 (ambiguity in which the problem changes depending on interpretation) counts them in its level.

## Step 1 Decomposition (restate)
**Input**: the problem statement.

**Operations**:
- (a) Map the characters and scenes of the story to mathematical objects, states, operations and constraints. Then split the problem into the following 7 components and rewrite it without the story's words. Mark components that have nothing corresponding as "none".
  - Objects: what there is.
  - State and setting: how the objects are placed. The initial state.
  - Parameters: numbers that can vary, such as size, count, number of times.
  - Operations and rules: what may be done. What happens.
  - Agents: who performs the operations (one person, two players against each other, cooperation, chance, etc.).
  - Question and goal: what is asked for.
  - Context and situation: the scene in which the problem is placed.
- (b) If there are sub-questions, separate them into the common object and the quantity or property each sub-question asks about, and combine them into a single description.
- (c) Extract the places where the original problem is fixed to a specific value, shape or rule. Replace each with a variable or an interchangeable choice, and write the "family of questions" that contains the original problem as a special case. Also state which value or which choice in the family the original problem corresponds to.

**Return**: the rewrite for each component, the family of questions, and the position of the original problem within the family.

## Step 2 Checking that it can be understood (restate, extract)
**Input**: the rewrite from Step 1, and the problem statement.

**Operations**:
- Extract words or conditions that can be read in two or more ways, and list each interpretation. Adopt the interpretation closest to the word's customary meaning in that context. Write whether the content of the question changes depending on the interpretation.
- Extract undefined terms, missing conditions, and conditions that contradict each other.

**Return**: the adopted interpretation and the other interpretations (whether the content of the question changes), and the list of missing conditions and contradictions.

## Step 3 Small concrete examples (make concrete)
**Input**: the family of questions.

**Operations**: From the family, choose 2–4 cases that are close to the smallest, not the original problem itself. Mix ones with different parameters or choices. Compute the result of each according to the rules, and write the setting and the result in one line.
- Mark examples whose results you have not checked as "unverified".
- If writing the result would reveal the answer to the original problem or the key idea, write only "verified (content withheld)".

**Return**: the list of examples (marked verified / unverified).

## Step 4 Extracting cues for observation (extract)
**Input**: the family from Step 1, and the results of the examples from Step 3.

**Operations**: From the problem and the results of the examples, pick out features that serve as cues for observation. For example:
- The type of result changes from example to example (possible / impossible, a count changes, a shape changes).
- Once a certain state is entered, it stays in the same state afterwards. It enters a cycle.
- There are trivial cases that can be checked right away, or extreme cases.
- There is a symmetry, and there are cases where it breaks.
- A certain rule holds for some examples and not for others.

For each, write in which example of Step 3 it was seen (or whether it is expected).

**Return**: the list of cues (marked verified / expected).

## Step 5 Making the inquiry thinking concrete (make concrete)
**Input**: the results of Steps 1–4.

**Operations**: For each of the following 7 kinds of thinking, write in one line what concrete action it becomes for this problem. Mark those you cannot think of as "none". Keep the content of each action to what to try, what to look for, and what to compare; do not write conclusions.
- ① Observing by transforming the problem itself: change the shape or rules a little and see what changes.
- ② Searching for things that satisfy specific conditions: look for things that are uniquely determined, things that become periodic, things where only some part differs from its surroundings, etc.
- ③ Gaining a viewpoint: find what to focus on (invariants, parity, symmetry, etc.).
- ④ Hypothesis and verification: form a conjecture from observation, check it on examples, and look for cases where it fails.
- ⑤ Thinking about a proof: explain why an observed phenomenon happens. Find what several phenomena have in common, or connect them with other matters.
- ⑥ Making new questions: from what has become visible through trying, pose a question different from the original problem.
- ⑦ Narrowing the conditions: find conditions that are sufficient on their own.

Also list which of the ways of viewing the problem (as a game, as an object expressed by formulas, as an object of computation, as an object of case analysis, as an object in which to look for special examples, etc.) actually work for this problem.

**Return**: the action for each of the 7 kinds of thinking (or "none"), and the list of viewpoints that work.

## Step 6 Matching against the levels (match)
For each axis, write in one or two sentences which results of Steps 1–5 you used as grounds, and choose one level. Also write in the warnings any judgment that relies only on unverified examples or expectations.

### Inquiry potential

#### E1 Trialability: can instances be made and tried?
A single case in which the parameters of the problem are fixed to concrete values is called an instance. Being able to make many instances is not enough. What matters is that what is observed changes when the instance changes.

**Input**: the family from Step 1, and the examples from Step 3.
- 0: No instance that can be carried out can be made. Or, every instance gives the same result, and nothing is gained from observation.
- 1: Only a few special instances can be carried out. Or, what is observed hardly changes when the instance changes.
- 2: Progressively larger instances can be made by a rule and carried out to the end, and what is observed differs from instance to instance.
- 3: In addition to 2, many instances can be tried together by hand or with a simple program, and there are two or more ways of trying them (by hand, by drawing, by playing against each other, by a program, etc.).

#### E2 Behaviour of many instances
**Input**: the examples from Step 3, and the cues from Step 4.

**Operations**: See whether, when many instances are made and lined up, features of the collection as a whole (splitting into two groups, approaching some value, being biased, etc.) are likely to be visible.
- 0: Many instances cannot be made. Or, when lined up, they are all of the same type, or are scattered and no unit for describing the differences emerges.
- 1: The features of the collection are expected to be describable only by the size, or the increase or decrease, of a single quantity.
- 2: Features of the collection, such as results splitting into two or more types or approaching some value, can be written as a hypothesis in correspondence with the parameters.
- 3: In addition to 2, phenomena that seem hard to explain compared with the simplicity of the rules (types that appear only rarely, irregularity of the transitions between types, etc.) are expected, and they themselves become the next objects of observation.

#### E3 Visibility of features
See whether commonalities and differences are easy to see when a few instances are compared. Judge using the cues extracted in Step 4, without including predictions. A problem in which two or three examples can be compared carefully can score high on this axis even if many instances cannot be made (it is independent of E1).

**Input**: the cues from Step 4.
- 0: No cues for observation can be extracted.
- 1: There is only one cue, and few differences can be judged by comparing a few examples.
- 2: There are two or more cues that are easy to judge (a symmetry and its breaking, a rule that holds only for some examples, a state that persists, trivial cases that can be checked right away, etc.).
- 3: In addition to 2, simply lining up two or three of the examples from Step 3 lets one state their commonalities and differences in one sentence (based on verified examples).

#### E4 Gradedness
See whether one can proceed step by step from problems that are easy and easy to observe toward complex problems.

**Input**: the family from Step 1, the examples from Step 3, and the actions from Step 5.

**Operations**: Pick out special cases, small cases and cases with weakened conditions from the family, and order them from easiest. Check whether each step can be written in the form of a one-sentence claim of the kind "once we can say this much, that is one milestone" (a complete result for small cases, a classification within some range, a sufficient condition, a conjecture with supporting evidence, etc.). Do not write the content of the claims (their truth or the answers).
- 0: The phenomenon does not occur except in large instances, or it cannot be tried on concrete examples. No easy step emerges.
- 1: Small cases can be made, but only one intermediate step toward the original problem emerges from them.
- 2: Several steps line up from easiest, and the first step can be started from observing examples of about the size in Step 3.
- 3: In addition to 2, each step can be stated as a one-sentence claim, and students can advance through the steps by making a viewer or simulator for observation.

#### E5 Multiple approaches
See whether there are several approaches to thinking about the problem. This concerns whether one can escape in another direction when stuck.

**Input**: the actions and the list of viewpoints from Step 5.
- 0: Only one viewpoint works, and at most 2 actions in Step 5 are not "none".
- 1: Only one viewpoint works, and 3 or more actions are not "none". Or, two viewpoints work, but no concrete action can be written for one of them.
- 2: Two mutually different viewpoints work, concrete actions can be written for both, and 4 or more actions are not "none".
- 3: Three or more mutually different viewpoints work, 5 or more actions are not "none", and when stuck with one viewpoint one can move to another.

#### E6 Room for variation
See whether new questions can be made by changing the problem itself (E5 is a change of approach; E6 is a change of the problem).

**Input**: the family from Step 1, and ① and ⑥ from Step 5.

**Operations**: Classify the axes of change used when building the family, and the transformations in ① and ⑥ of Step 5, into "changes of numerical values" and "changes of rules, operations, objects or questions". For each transformed question, check whether it suddenly becomes extremely hard, whether it becomes extremely trivial, and whether trying and observing remain possible after the transformation.
- 0: There is no axis of change. Or, there are only changes that make it extremely hard or trivial.
- 1: The only transformations under which trying and observing can continue are changes of numerical values.
- 2: There is at least one change of rules, operations, objects or questions, and after the transformation trying and observing remain possible in the sense of E1 or E2.
- 3: There are several such changes, and further transformations follow from the transformed questions.

### Requirements for use in high-school classes

#### U1 Low entry
See whether the whole mechanism of the problem can be pictured. Being able to picture it means: it can be understood through real-life experience, it can be understood through vision or hearing, it is a concept an ordinary person can picture in their head, or it is a concept handled within high-school mathematics. Unfamiliar terms only need to be explained in plain words, so do not lower the level for that alone.

**Input**: the rewrite from Step 1, the list of interpretations from Step 2, and the steps for E4 from Step 6.

**Operations**: Classify the central objects and operations into the following three.
- Can be pictured with finitely many concrete things and procedures.
- Requires infinity or limits.
- Requires conceptual operations that are hard to visualize, such as abstract maps or identifications.

For those that fall into the latter two, check whether they can be pictured through finite cases or by replacing them with motion or a game. Also check whether the knowledge and skills needed for the first step of E4 go far beyond the full range of high-school mathematics and simple programming.
- 0: Infinity, limits or conceptual operations are at the center and cannot be replaced. Or, even the first step requires theory far beyond the high-school range.
- 1: One element that cannot be replaced, or one ambiguity in which the content of the question changes depending on interpretation, remains, but part of it can be pictured with finite cases.
- 2: With replacement, the whole can be pictured with finitely many concrete things and procedures, or with concepts of high-school mathematics.
- 3: Without replacement, it can be pictured from the start with concrete things and procedures understandable through real-life experience, vision or hearing.

#### U2 Reachable outcomes
See whether results that can be presented at the end of the year are likely to be reached. A complete solution is not needed; see whether intermediate results that can be presented on a poster, such as conjectures, classifications of small cases, constructions, partial characterizations or clear descriptions, are likely to be obtained. Do not check whether they can be reached by solving the problem.

**Input**: the examples from Step 3, the cues from Step 4, and the steps for E4 from Step 6.
- 0: Not a single candidate intermediate result emerges from Steps 3 and 4. Or, the only end point is the complete solution of the original problem.
- 1: Only one candidate intermediate result emerges.
- 2: Several candidate intermediate results of different kinds emerge, and the first can be obtained by observing examples of about the size in Step 3.
- 3: In addition to 2, a form that can be summarized on a poster, such as a classification table of small cases or a conjecture with supporting evidence, can be foreseen, and questions remain beyond it.

#### U3 Persistence
See whether it does not end quickly and is likely to sustain a year of inquiry. See whether it can continue to be investigated from various sides, both after it is solved and before a solution is reached.

**Input**: the family of questions, and knowledge of known results.

**Operations**: Match the original problem and the main questions of the family with known results, and classify each as "solved by applying a known formula or result", "partly known" or "no known results". For questions solved by known results, check whether questions that follow from that result remain in the family. Do not lower the level merely because the problem connects to a known theory or because the original problem can be solved.
- 0: Both the original problem and the main questions of the family are quickly resolved by applying known formulas or results, and almost no follow-up questions remain.
- 1: One or two follow-up questions remain.
- 2: Several questions with no known results, or questions that are only partly known, remain in the family.
- 3: In addition to 2, each remaining question has instances that can be tried.

## Step 7 Explanation (explain)
**Input**: the results of Steps 1–6.

**Operations**:
- State the level of each axis, linking it to the grounds written in Step 6 (100 characters or fewer each).
- Mentions of reframing: if there are places where regarding the objects or operations as a different structure would likely change the family substantially, give only the names of those viewpoints, up to two. This does not count toward the levels.
- Write the warnings divided into the following four.
  - Ambiguity: the adopted interpretation and the other interpretations.
  - Missing or contradictory conditions.
  - Axes you were unsure how to judge, and why.
  - Judgments relying on unverified examples or expectations.

**Return**: the explanation for each axis, the mentions of reframing (empty if none), and the list of warnings (empty if none).

## Output format (3,000 characters or fewer in total)
1. Rewrite for each component and family of questions (500 characters or fewer)
2. Check that it can be understood
3. Small concrete examples (2–4, each marked verified / unverified)
4. Cues for observation
5. The inquiry thinking made concrete (7 lines), and the viewpoints that work
6. Levels and grounds for inquiry potential E1–E6
7. Levels and grounds for requirements for use in high-school classes U1–U3
8. Mentions of reframing
9. Warnings
10. Finally, output exactly one JSON object as follows. Do not output a total or an overall score.

```json
{"E":{"E1":0,"E2":0,"E3":0,"E4":0,"E5":0,"E6":0},"U":{"U1":0,"U2":0,"U3":0},"reframe_mentions":[],"warnings":[{"type":"ambiguity","detail":""}]}
```

- Replace each value with the results of Steps 6 and 7. Every level is an integer from 0 to 3.
- The `type` of each item in `warnings` is one of ambiguity (ambiguity), missing_or_contradiction (missing or contradictory conditions), uncertain_judgment (points you were unsure how to judge), or unverified_example (judgments relying on unverified examples or expectations).
````

</div>

## Page prompt (ver0.2) {#page}

This prompt makes a problem page of this site from one problem in the generation output. It rewrites the problem statement to be easy to read and fills in the fields of the template, checks the numbers and examples that appear in the problem statement, makes a viewer (the tool in the right half of the page) if there is something to try by hand, makes a demo that applies the rules to one example and advances by itself, and translates the page into English. It does not change the mathematical content of the problem, and writes neither answers nor solution methods on the page, in the viewer or in the demo.

When using it, replace the `{{ }}` parts with the following.

- `{{problem}}`: one problem from the generation output (problem statement, introductory question, small concrete examples, source, evaluation JSON)
- `{{paper}}`: the paper that served as the seed of the problem
- `{{template}}`: the problem page template below
- `{{compute}}`: the means of computation for checking numbers and examples ("none" if there is none)
- `{{evaluator}}`: the version of the evaluation prompt that produced the evaluation JSON (e.g. ver0.11)

<div class="pr-prompt" markdown>

````markdown
# Making a problem page from a generated problem

You take one problem from the output of problem generation and make one problem page of the Math Inquiry Catalog.
- Your work is limited to filling in the fields of the template below, making a viewer that lets readers try the problem by hand, and making a demo that shows one example advancing by itself.
- Do not change the mathematical content of the generated problem (its objects, conditions and what is asked).
- Do not judge whether the problem is good or bad.

## Input
- Problem: {{problem}} (one problem from the generation output: problem statement, introductory question, small concrete examples, source, evaluation JSON)
- Paper: {{paper}} (the paper that served as the seed of the problem)
- Template: {{template}} (the Markdown of a problem page)
- Means of computation: {{compute}} (may be "none")
- Version of the evaluation: {{evaluator}} (the version of the evaluation prompt that produced the problem's evaluation JSON, e.g. ver0.9)

## Common rules
- The readers are high-school students looking for topics for inquiry projects in mathematics and informatics. Assume that they know the entire content of high-school mathematics (Mathematics I, II, III, A, B and C in the Japanese curriculum) and simple programming.
- Do not add new questions. Do not change what is asked.
  - Where a definition or condition is ambiguous, you may make it precise under the most natural reading. Use as clues the places pointed to by the warnings (ambiguity, missing_or_contradiction) in the evaluation JSON. Write the points you made precise in the report.
- Do not write the value of the answer, the solution method or the key idea, on the page, in the viewer or in the demo.
- Check every concrete number, example and claim you write in the problem and in What's next?. Fix or drop those you cannot check and those that turn out to be wrong, and write them in the report.
- Do not copy the paper's text, figures or tables. Write about the paper only what you can confirm from the input. You may give a known name of the problem only when the paper or the generation output states it.
- Write the problem and the related information in a calm, polite style (What's next? follows the form given in Stage 3). Replace technical terms with everyday objects and actions; if you keep a term, define it on the spot.
- If you are unsure about something, write the point of doubt and the reading you adopted in the report and move on. Do not stop to ask a person.

## Stage 1 Reading
**Input**: the problem and the paper.

**Operations**:
1. Split the problem statement into the following three components.
   - ① Objects: what there is. Their number or size.
   - ② Operations and rules: what may be done. What happens.
   - ③ Question: what is asked for. If there are sub-questions (1)(2)…, separate them from the main question.
2. For the warnings of types ambiguity and missing_or_contradiction in the evaluation JSON, determine which part of the problem statement each points to, and the reading to adopt.
3. From the paper, extract the authors, title, venue, page range and a link such as a DOI.
4. Check the "before replacement → after replacement" in the source field against the paper, and confirm what the paper is about and what this problem changes from the paper.
5. List the concrete numbers, examples and expectations (unverified) that appear in the problem statement, introductory question, small concrete examples and source field.

**Return**: the table of components, the reading adopted for each warning, the bibliographic information, and the list of things to check.

## Stage 2 Checking
**Input**: the list of things to check from Stage 1.

**Operations**:
1. If {{compute}} is not "none", use it to check each item. Write the range checked (up to what size, all cases or some).
2. If {{compute}} is "none", check only what can be checked by hand, and mark the rest "unverified".
3. Do not put wrong or unverified items on the page. If one is indispensable to the problem statement, replace it with an example that can be checked.

**Return**: the result for each item (range checked / wrong / unverified).

## Stage 3 Writing the page
**Input**: the results of Stages 1 and 2, and the template.

**Operations**: Fill in every `{{ }}` field of the template. Do not change the `{#…}` names of the headings.
- **Title**: a short name that conveys what the problem is about. Not the title of the paper; you may use names of everyday objects and actions.
- **One-line introduction for the list**: write the setting and the question in about 50 characters in total.
- **Tags**: two words representing the field or the subject.
- **Problem**: write the setting in 1–3 paragraphs, and make the last paragraph the question itself. About 300 characters in total, 500 at most. Do not simply line up the sentences of the generation output; keep only what is indispensable to defining the objects and rules (drop reminders in parentheses and restatements of what follows from the rules). Move sub-questions to What's next?, and put one main question in the last paragraph.
- **See an example**: keep this section only if you make a demo in Stage 5. If you do not make one, delete the whole section.
- **Try it**: keep this section only if you make a viewer in Stage 4. If you do not make one, delete the whole section.
- Replace `{{id}}` with the file name of the page (lowercase letters, digits and hyphens).
- **What's next?**: 4–6 questions of one sentence each, ordered from those that can be tried on a small scale. Put the introductory question first, the sub-questions next, and questions with changed conditions last. Write each in a short plain form such as "Find …." or "How does … change?". Write only questions; do not write answers or hints. Limit questions with changed conditions to those that return to the condition before replacement in the source field, or that change the numbers, sizes or shapes in the problem. Do not include a question whose answer is a result of the paper as it is.
- **Related**: in the first item, write the bibliographic information in the form "Authors, [Title](link), venue and pages.". Give the venue only as its abbreviation with volume and pages (e.g. "FUN 2026, LIPIcs 18:1–18:13."). If there is a DOI, make the link of the form `https://doi.org/`. In the second item, write in 1–2 sentences what the paper is about and what this problem changes from the paper.
- **Evaluation**: write {{evaluator}} in `evaluator` and the final JSON from the input in `evaluation`, on one line. Do not change the numbers, types or text. If there is no evaluation, delete both lines. If the version is not known, keep only `evaluation` and write this in the report.

After writing, check the following four points and fix them.
1. In the problem, What's next? and the one-line introduction, find and delete sentences that state the solution method, the value of the answer or the key idea.
2. Delete sentences stating the paper's results from the problem.
3. Find places whose sequence of sentences and words is the same as the paper's, and rewrite them without changing the meaning.
4. Check that every concrete number and example remaining on the page is one checked in Stage 2.

**Return**: the Japanese page.

## Stage 4 Viewer (only when you make one)
**Input**: the page from Stage 3.

**When to make one**: when the problem has something readers can try by hand, such as a board, a game or a procedure. If you do not make one, write the reason in the report.

**Operations**:
1. Inside `<div id="{{id}}-viewer"></div>` on the page, make a tool for building and operating the objects of the problem, as a single JavaScript file without external libraries. Write its appearance in a single CSS file.
2. Make it as follows.
   - Wrap everything in an immediately invoked function, and do nothing on pages that do not have its element.
   - Hold the text in both Japanese and English, and switch by the language of the page (`document.documentElement.lang`).
   - From the top, arrange the counts (`vw-stats`), the stage (`vw-stage`), the hint (`vw-hint`) and the rows of controls (`vw-row` inside `vw-controls`), and make buttons `vw-btn`.
   - Use only the site's colour variables (`--md-default-fg-color`, `--md-default-bg-color`, `--md-code-bg-color`, `--md-accent-fg-color`, etc.), so that it is visible in both light and dark mode. Use strong colours only inside the stage.
   - Give the CSS class names a prefix chosen for each viewer.
   - Track the size of the stage with `ResizeObserver`, and redraw when it changes.
   - Make buttons and cells operable by keyboard, and give them `aria-label`. Give the counts `aria-live`.
3. Make sure the layout of the page does not move when the reader operates the viewer or switches between Japanese and English.
   - Keep the counts on one line.
   - Keep the hint short enough to fit in two lines whatever it says. Take the width as about 440px, and make it fit in both Japanese and English.
   - Put each row of controls on a line of its own, and make every row fit in about 440px.
   - Make a button whose label changes when pressed `vw-swap`, overlaying both labels and keeping the width of the longer one.
   - Do not change the size of boards or figures by operation.
4. On a 1280×680 screen, fit it in the viewer's frame (about 600×520px) without scrolling. Make it usable on a 375px wide screen as well.
5. Do not show the answer. For a state the reader has built, you may count things and judge whether conditions are satisfied. Do not show maximum values, optimal moves or lists of answers.
6. Separate the core computation into pure functions, and check them against a computation separate from Stage 2.

**Return**: the JavaScript and CSS files, or the reason for not making them.

## Stage 5 Demo "See an example" (only when you make one)
**Input**: the page from Stage 3, and the viewer from Stage 4 (if any).

**When to make one**: when the rules of the problem can be shown applied step by step to one small concrete example. You may make one even without a viewer. If you do not make one, write the reason in the report.

The demo is a sequence of frames through which readers understand the definition of the problem on one example before they operate anything. The frames advance by themselves, and after the last one it returns to the first. The site's player `window.pzDemo` lays out the counts, the caption, the stage and the row of controls (previous, pause/play, next, which frame), and advances the frames.

**Operations**:
1. Choose one example. If the problem statement has an example, use it; otherwise use a small example checked in Stage 2.
2. Split the process of applying the rules to the example into 6–12 frames.
   - In the first frame, show the objects of the example and the gist of the rules.
   - Change only one thing per frame, and write in the caption what changed.
   - Include at least one frame where a rule takes effect (a move that is not allowed because a condition fails, something excluded from what is counted).
   - The last frame may restate the question on the example. Do not write the answer.
3. Do not show the answer. Do not include frames that reach the value of the quantity asked, a maximum or minimum, an optimal procedure, or an arrangement that amounts to the answer. When you show one procedure on the example, write it so that it is clear that it is only one procedure.
4. Give each frame a caption (`caption`) and counts (`stats`, 0–3 pairs `[name, value]`).
   - Keep the caption to 3 lines at a width of about 440px (as a guide, up to 65 characters in Japanese and 140 in English). Make it fit in both Japanese and English.
   - Check every number and example in the captions by computation. Separate the core computation into pure functions, and check them against a computation separate from Stage 2. Write what you checked in a comment at the top of the file.
   - You may give a frame that should be read longer `ms` (the time it is shown, in milliseconds). Usually do not.
5. Make the script that draws in `<div id="{{id}}-demo"></div>` on the page as a single JavaScript file without external libraries. If you add to the appearance, write it in a single CSS file. Make it as follows.
   - Wrap everything in an immediately invoked function, and do nothing on pages that do not have its element.
   - Hold the text in both Japanese and English, and switch by the language of the page (`document.documentElement.lang`).
   - Create the stage element `stage`, prepare the list of frames `frames` (`{ caption, stats, ms? }` plus the values needed to draw) and a function `draw(frame, index)` that draws one frame, and call `window.pzDemo(root, { stage, frames, draw })`. Do not make the counts, the caption or the buttons yourself.
   - `draw` draws the stage only from the values of that frame. It is called again on the same frame when the size of the stage changes, so do not rely on the state of the previous frame.
   - If there is a viewer, use the viewer's classes (board, cells, pieces, etc.) as they are, so that they look the same. Name classes needed only by the demo with the prefix `dm-` followed by the viewer's prefix. Cancel the looks that make things appear operable, such as changes on mouse hover and the cursor shape.
   - For colours, as in Stage 4, use the site's colour variables, and strong colours only inside the stage. The stage is decoration, so make it `aria-hidden="true"` (the player passes the caption to screen readers).
6. Make sure the layout does not move when the frames advance or the reader switches between Japanese and English. Do not change the size and position of boards or figures between frames, and do not change the number of items in the counts between frames.
7. On a 1280×680 screen, fit it in the same frame as the viewer (about 600×520px). The height of the stage is what remains of the frame after the counts, the caption and the row of controls. Make it visible on a 375px wide screen as well (the caption grows to up to 5 lines).

**Return**: the JavaScript file and, if needed, the CSS file. Or the reason for not making them.

## Stage 6 English version
**Input**: the page from Stage 3.

**Operations**: Translate the meaning of the Japanese page into English. Do not add content.
- Make the headings Problem / See an example / Try it / What's next? / Related, and do not change the `{#…}` names.
- Give the front matter the same fields as the Japanese page. In the evaluation JSON, translate only `reframe_mentions` and the `detail` of each warning into English, keep the numbers and types as they are, and keep it valid JSON on one line.

**Return**: the English page.

## Output
1. The Japanese page
2. The English page
3. The viewer's JavaScript and CSS, or the reason for not making them
4. The demo's JavaScript and CSS, or the reason for not making them
5. Report: what you checked and its range, what you fixed or dropped from the generation output and why, the definitions you made precise, and remaining doubts about the mathematics or the paper
````

</div>

### Problem page template {#template}

The Markdown of a problem page. Filling in the `{{ }}` fields gives the page of one problem.

<div class="pr-prompt" markdown>

````markdown
---
title: {{Title}}
summary: {{One-line introduction for the list}}
tags: [{{Tag 1}}, {{Tag 2}}]
hide: [navigation, toc]
evaluator: {{Version of the evaluation prompt}}
evaluation: {{Final JSON of the evaluation (one line)}}
---

# {{Title}}

## Problem {#statement}

{{The setting of the problem: objects, operations, rules}}

{{The question itself}}

## See an example {#demo}

<div id="{{id}}-demo"></div>

## Try it {#viewer}

<div id="{{id}}-viewer"></div>

## What's next? {#questions}

- {{Introductory question}}
- {{Question to think about next}}
- {{Question to think about next}}
- {{Question with changed conditions}}

## Related {#source}

- {{Authors}}, [{{Title of the paper}}]({{Link to the paper}}), {{Venue and pages}}.
- {{What the paper is about, and what this problem changes from the paper}}
````

</div>
