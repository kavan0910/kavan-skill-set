# Laws of UX: the why behind the rules

Twenty-nine design-psychology laws, each turned into a rule you can check. Use them two ways:
- **While building:** run the check in the pass named on each law.
- **In reviews:** name the law a problem breaks, so the fix has a reason ("Breaks proximity: the label sits 24px from its field and 8px from the next one").

Where another file already enforces a law, that file holds the values; this file only adds the reason and anything new.

## Grouping and perception (Gestalt)

| Law | What people do | Rule | Pass |
|---|---|---|---|
| **Proximity** | Read things that sit close together as one group | Gaps inside a group are smaller than gaps between groups. Values: `passes.md` §1 | Spacing |
| **Common region** | Read things inside one box or background as one group | Use a shared surface only for things that really belong together. Never box single items "for style" | Layout |
| **Similarity** | Assume look-alike things are related and behave alike | Same function, same look; different function, different look. A link never looks like a button, and a disabled item never looks like a selected one | Details |
| **Uniform connectedness** | See things joined by a line or frame as more related than things that are only close | Use connectors and frames for real relations: steps in a flow, a label to its value. Remove decorative lines that join unrelated items | Layout |
| **Prägnanz** | Read a complex picture as the simplest shape they can | Simple, closed shapes and plain silhouettes. Icons and charts should read at a glance; if they need study, simplify them | Icons, Visuals |
| **Von Restorff** (isolation) | Notice and remember the one thing that differs | Make only the one thing that matters different: the primary action or the key figure. If two things stand out, nothing does. Values: one accent, `passes.md` §2 | Colour |
| **Aesthetic-usability** | Find good-looking design easier to use and forgive small flaws | Polish is functional, not decoration. Treat it like a feature, and never use it to hide a broken flow (it hides problems in usability tests too) | All |

## Memory and attention

| Law | What people do | Rule | Pass |
|---|---|---|---|
| **Serial position** | Remember the first and last items best | Put the most important items first and last: in navigation, in lists, in a landing page's sections. Bury nothing critical in the middle | Layout |
| **Recognition over recall** | Choose from visible options more easily than remember them | Show options and recent items, use clear labels next to icons, keep context visible across steps. Never make people remember something from a previous screen | Copy, Layout |
| **Zeigarnik** | Remember unfinished tasks more than finished ones | Show unfinished work honestly: progress, a saved draft, "2 of 5 done". Use it to help people resume, never to nag | Details |
| **Cognitive load** | Have limited mental capacity for any one screen | Cut anything that costs effort without helping: duplicate labels, decorative motion, extra choices. Chunk long forms. One primary action per view | All |
| **Paradox of the active user** | Skip manuals and tutorials and start clicking | Teach in context at the moment of need: inline hints, good empty states, sensible defaults. Never rely on a tour people must finish first | Copy |

## Effort, choice and complexity

| Law | What people do | Rule | Pass |
|---|---|---|---|
| **Tesler's law** (conserved complexity) | Some complexity can't be removed, only moved | Let the system carry it: smart defaults, autofill, formatting input for people, inferring what you can. Don't push it back onto the user to make the code simpler | Layout, Copy |
| **Progressive disclosure** | Get overwhelmed when everything is shown at once | Show the essentials first; put advanced options behind a clear "More options" or a second step. Never hide what most people need | Layout |
| **Pareto** (80/20) | Spend most of their use on a few features | Find the 20% of features that carry 80% of use and give them the best placement and polish. Demote the rest instead of giving everything equal weight | Layout |
| **Occam's razor** | Make more mistakes, and need more time, as parts are added | Between two designs that work equally well, ship the one with fewer parts. Before adding an element, try removing one | All |
| **Default effect** | Keep whatever is pre-selected | Make the pre-selected option the one that is best for the user, never a dark pattern: no pre-ticked marketing boxes, no costly upgrades selected by default | Details |
| **Parkinson's law** | Let a task expand to fill the time it seems to need | Make tasks quicker than people expect: autofill, short forms, one-tap actions, and say how long a task takes ("About 2 minutes") | Copy |

## Speed, targets and expectations

| Law | What people do | Rule | Pass |
|---|---|---|---|
| **Fitts's law** | Take longer to hit targets that are small or far away | The main action is large and near where the eye and hand already are. Targets at least 44px, 8px apart. A destructive action never sits right beside the main one | Layout |
| **Hick's law** | Decide more slowly as choices grow in number and complexity | Few choices at each step, one of them recommended. Group long menus. Split a big decision into small ones | Layout |
| **Jakob's law** | Expect your product to work like the others they use | Use the familiar pattern for navigation, search, tables, forms and dialogs. Spend novelty on the signature moment, never on basic controls | Layout |
| **Miller's law** | Hold only a few items in mind at once | Chunk content into small labelled groups. The number seven is not a menu limit: visible options do not have to be remembered | Layout |
| **Doherty threshold** | Stay in flow when the system answers within about 400ms | Acknowledge every press at once (within 100ms). Use optimistic updates and skeletons. Never let an animation delay the result | Motion |
| **Postel's law** | Type things in many formats and make mistakes | Accept any reasonable input and tidy it. Say what is wrong next to the field, keep what was typed, offer undo | Copy |
| **Selective attention** | Look only for what serves their goal and ignore what looks like an advert | Put status and errors where the person is already looking. Never move or change something important outside that area without a cue there | Layout |
| **Mental models** | Carry an idea of how the thing works | Use the words people use for the objects, in the order they meet them. No internal or system names in the interface | Copy |
| **Flow** | Lose focus when interrupted or when the next step is unclear | After every action show what happened and what comes next. No blocking dialog where an undo will do | Details |

## Motivation and emotion

| Law | What people do | Rule | Pass |
|---|---|---|---|
| **Goal-gradient** | Speed up as they get closer to a goal | Show progress, and make it start already moving: "Step 2 of 4" (with step 1 already done), a progress bar that isn't empty at the start. Fewer, clearer steps | Details |
| **Peak-end rule** | Judge an experience by its best moment and its ending, not by the average | Design the peak (the product's one moment, see `direction.md`) and the end (success states, confirmations, the last screen of onboarding) with as much care as the main screen. A failed end ruins a good flow, so error recovery at the last step gets extra care | Visuals, Copy |

## How the laws settle conflicts

- **Aesthetic-usability does not license decoration.** Beauty comes from the direction and the passes. Effects that add load still break the cognitive-load rule.
- **Von Restorff and the quality floor agree:** one accent, one signature, one moment.
- **Progressive disclosure versus recognition over recall:** hide advanced options, but keep anything people use often visible (Pareto decides which is which).

---
Source: the 20 principles in a reel by Charles Liu (@charles.unemployed, 2026-11-22), which draws on Jon Yablonski's Laws of UX (lawsofux.com). The rules above are written for this skill.
The nine rows under "Speed, targets and expectations" (added 2026-12-21) are common knowledge from the same field, not taken from a reel.
