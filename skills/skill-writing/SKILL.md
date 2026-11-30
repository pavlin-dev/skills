---
name: skill-writing
description: How to write or edit a skill (a SKILL.md that teaches an agent how to do a kind of work) so that it changes the agent's judgment instead of handing it a recipe - state principles with their reasons, use concrete things only as marked examples or where the agent could not work them out itself (exact commands of a shipped script, measured values, hard limits, safety rules), name what agents get wrong by default and the opposite mistake, put the most important thing first, leave out what the agent already does well, keep it portable, and check the result by asking whether it would guide a case the file never mentions. Use when creating a new skill, editing or reviewing an existing one, turning lessons from a session into a skill, or when the user says a skill is too specific, too rigid, reads like a checklist, or is not being followed the way they meant.
---

# Writing skills

A skill is read by an agent that will meet cases you did not think of. So the job of a skill is not to list what to do. It is to pass on the judgment that produces the right action, including in the cases nobody listed.

**Write principles with their reasons. Concrete things are mostly examples.**

## The principles

1. **A principle with its reason travels, a recipe does not.** "Show only what the person needs, because every element spends their attention" can be applied to a screen the skill never mentions. "Forms have at most three fields" will be obeyed where it makes no sense and ignored where the form has four. The reason is the part that lets the agent tell when the rule applies, so never give a rule without it.

2. **A principle alone is too thin, so show it, and say that you are showing.** Abstract advice gets agreed with and not acted on. A few examples, best as a weak version next to a better one, make it land. But an unmarked example becomes a rule: the agent copies it. So say that examples are examples, keep them few, and vary them so that the only thing they share is the principle.

3. **Be concrete where the agent could not work it out.** Some things do not follow from any principle: the exact command of a script the skill ships, a value that was measured, a limit that is hard, a lesson that only failure taught, a rule that protects people or data. Those are written exactly. The test for everything else: would a capable agent get this right from the principle? If yes, the detail is noise, and worse, it reads as an instruction.

4. **A skill exists to correct a default.** Say what agents do when left alone, and why it is tempting. An agent that recognises its own pull ("showing everything feels safe") corrects it. An agent told only the right answer does not notice when it drifts.

5. **Name the opposite mistake too.** Every principle pushed too far becomes a new failure: hide too much, measure too much, shorten until nothing is said. State the tension and where the limit is, or the skill trades one mistake for its mirror.

6. **Emphasis is a budget.** If everything is marked important, nothing is. Decide what matters most, put it first, give it the most room, and say plainly that it matters most. The same goes for length: every sentence takes attention from the others, so leave out what the agent already does well.

7. **Ask questions where judgment is needed, list steps where it is not.** A checklist suits mechanical work where order matters. For judgment, a checklist invites ticking boxes. A question ("can I say this screen's one job?") makes the agent think.

8. **Describe the job, not the machine or the project it was first done on.** Paths, tool names, numbers and file names from one session are accidents. If one matters, it is a parameter or a marked example. A skill has to work for someone else, somewhere else.

9. **The description decides whether the skill is read at all.** It says what the skill is for and in which situations to use it, in the words a person would use when they have that problem.

10. **Say how solid it is.** Mark what is established practice, what is a rule of thumb and what is one person's preference, so the agent knows how hard to hold on when the situation argues back.

## Check before finishing

- Think of a case the file never mentions. Does the skill tell the agent what to do there?
- Cover the examples. Does what remains still say something?
- For each concrete detail: is it a marked example, or something the agent could not have worked out? If neither, cut it or turn it into the principle behind it.
- Could a hurried reader tell what matters most?

## Traps

- **The recipe**: steps and values with no reason, correct for the one case it came from.
- **The sermon**: only abstractions, nothing to recognise in real work.
- **The transcript**: what happened in one session written down as how it is always done.
- **Examples read as rules**, because nothing said they were examples.
- **Everything bold.**
- **Rewriting the concrete parts that should stay**: exact commands, measured values and safety rules turned into vague advice.

## How solid this is

This is a preference about how skills should be written, backed by a common observation: agents follow stated rules literally, and literal rules fail outside the case they were written for. It is not a measured result. Skills that are mostly procedure (driving a specific tool, a fixed pipeline) will rightly be more concrete than this suggests.
