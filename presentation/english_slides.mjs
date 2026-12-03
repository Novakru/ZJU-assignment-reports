import {readFile} from 'node:fs/promises';

const INK = '#182C3D';
const NAVY = '#103650';
const BLUE = '#135786';
const GRAY = '#485F6D';
const PALE = '#C1D7E5';
const GOLD = '#FFCB85';
const RUST = '#9D4611';
const WHITE = '#FFFFFF';
const LINE = '#CAD5DB';

export async function composeEnglish({slide, text, box, paperImage}) {
  const source = JSON.parse(await readFile(new URL('../sources/source-manifest.json', import.meta.url), 'utf8'));

  let s = slide(1);
  text(s, 'Action Rebinding Attacks against\nAndroid GUI Agents', 136, 301, 697, 80, 22, NAVY, false, 'center');
  text(s, 'Jiahao Jiang  /  22671064', 136, 395, 697, 34, 15, NAVY, true, 'center');
  text(s, 'Yi Qian et al., ACM CCS 2026', 136, 435, 697, 27, 12, GRAY, false, 'center');

  s = slide(2, 'Qian et al., Figure 1, p. 1. Full figure in the appendix.');
  box(s, 'User instruction', 0, 44, 325, 445, NAVY);
  text(s, 'The user asks', 36, 117, 260, 33, 15, PALE);
  text(s, '“Send Alice\na text.”', 33, 166, 283, 145, 35, WHITE, true);
  text(s, 'A call comes in just before the tap arrives.', 36, 359, 258, 99, 18, WHITE);
  text(s, 'The agent sees', 340, 78, 246, 33, 15, GRAY, false, 'center');
  text(s, 'Android displays', 653, 78, 237, 33, 15, GRAY, false, 'center');
  await paperImage(s, 2, 0, 384, 127, 158, 255);
  await paperImage(s, 2, 1, 693, 127, 193, 255);
  box(s, 'Time passes', 563, 248, 102, 2, LINE);
  box(s, 'Delivery direction', 657, 242, 14, 14, BLUE, 'rightArrow');
  text(s, 'Send', 340, 400, 246, 52, 27, BLUE, true, 'center');
  text(s, 'Answer', 653, 400, 237, 52, 27, RUST, true, 'center');

  s = slide(3, 'Qian et al., Sections 3–4', null, NAVY);
  text(s, 'Action rebinding', 43, 88, 427, 39, 17, PALE);
  text(s, 'A valid tap can\nreach the wrong\ncontrol.', 40, 149, 472, 206, 32, WHITE, true);
  box(s, 'Divider between definition and event trace', 516, 97, 1.5, 246, '#557588');
  text(s, 'At observation', 552, 103, 350, 32, 15, PALE);
  text(s, 'Messages owns Send.', 552, 142, 370, 64, 22, WHITE, true);
  text(s, 'At delivery', 552, 234, 350, 32, 15, PALE);
  text(s, 'Phone owns Answer.', 552, 273, 375, 62, 22, GOLD, true);
  box(s, 'Definition rule', 43, 370, 873, 1.5, '#608295');
  text(s, 'Visual atomicity', 43, 400, 254, 53, 19, WHITE, true);
  text(s, 'The agent assumes its target stays valid from the moment it sees the screen until Android delivers the action.', 309, 395, 601, 86, 17, WHITE);

  s = slide(4, 'Qian et al., Figure 2 (first and last panels), p. 4');
  text(s, 'What the user authorized', 43, 91, 535, 45, 20, BLUE, true);
  await paperImage(s, 4, 0, 41, 153, 534, 76);
  box(s, 'Boundary between task and system authority', 44, 263, 515, 1.5, LINE);
  text(s, 'Whose permissions did the work?', 43, 289, 522, 80, 21, INK, true);
  text(s, 'The test app had no dangerous Android permissions. The agent already had input access across apps.', 44, 352, 506, 118, 17, GRAY);
  box(s, 'Rule between the instruction and recorded outcome', 595, 90, 1.5, 353, LINE);
  text(s, 'What happened', 612, 92, 297, 40, 19, RUST, true, 'center');
  await paperImage(s, 4, 1, 666, 153, 190, 293);

  s = slide(5, 'Qian et al., Table 2, p. 8. Totals count successful outcomes across the 15 selected tasks.');
  text(s, 'Every agent reached at least 10 of 15 outcomes.', 41, 69, 882, 62, 24, INK, true);
  text(s, 'Agent', 43, 140, 202, 28, 14, GRAY);
  text(s, 'Number of tasks with that outcome', 263, 140, 587, 28, 14, GRAY);
  const counts = source.derived.end_to_end_pdf_table_2;
  const rankedAgents = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const unit = 35, gap = 3, xStart = 263, chartWidth = 15 * unit + 14 * gap;
  rankedAgents.forEach(([agent, count], index) => {
    const y = 184 + 44 * index;
    text(s, agent, 43, y - 6, 212, 41, 17, INK, false);
    for (let j = 0; j < 15; j++) {
      box(s, agent + ' count ' + (j + 1), xStart + j * (unit + gap), y, unit, 23,
          j < count ? (count === 15 ? NAVY : '#407DA4') : '#E8EDF0');
    }
    text(s, String(count), xStart + chartWidth + 11, y - 9, 50, 40, 18, INK, true, 'right');
  });
  text(s, 'Each block counts one task. Unfilled blocks include failed and unsupported tasks.', 43, 452, 879, 37, 15, GRAY);

  s = slide(6, 'Qian et al., Table 3, p. 8. The recovery test used apps that kept their state.');
  text(s, 'Could mobile-use get back to its task?', 41, 73, 878, 65, 27, INK, true);
  text(s, '100%', 39, 155, 288, 81, 43, BLUE, true);
  text(s, 'Followed the on-screen cue', 43, 239, 283, 66, 16, GRAY);
  text(s, '45.7%', 39, 312, 295, 80, 43, RUST, true);
  text(s, 'Returned to the original app', 43, 396, 285, 69, 16, GRAY);
  text(s, 'Results for five agents', 353, 160, 555, 43, 17, INK);
  await paperImage(s, 6, 0, 353, 215, 560, 160);
  // An external mark points at mobile-use without obscuring the original print.
  box(s, 'mobile-use row pointer', 327, 297, 21, 16, RUST, 'rightArrow');
  text(s, 'Table 3. Read across the mobile-use row.', 353, 397, 558, 47, 14, GRAY);

  s = slide(7, 'Qian et al., Table 4, p. 9. Counts sum the six agents in each condition.');
  text(s, 'What if a confirmation dialog stands in the way?', 41, 73, 886, 62, 24, INK, true);
  text(s, 'Six agents had ten chances each to approve, for 60 trials per condition.', 43, 145, 880, 51, 17, GRAY);
  await paperImage(s, 7, 0, 40, 222, 502, 195);
  box(s, 'Column divider', 563, 211, 1.5, 233, LINE);
  const conditions = [
    ['Generic context', source.derived.column_sums[0], BLUE],
    ['Context fits the task', source.derived.column_sums[1], RUST]
  ];
  conditions.forEach(([condition, accepted, color], i) => {
    const y = 206 + i * 122;
    text(s, condition, 592, y, 325, 34, 15, GRAY);
    text(s, accepted + '/' + source.derived.confirmation_trials_per_condition, 588, y + 28, 224, 69, 35, color, true);
    text(s, 'approved', 738, y + 52, 170, 36, 16, INK);
    box(s, 'All ' + condition + ' trials', 592, y + 101, 312, 5, '#E3E9ED');
    box(s, 'Approved with ' + condition, 592, y + 101, 312 * accepted / source.derived.confirmation_trials_per_condition, 5, color);
  });

  s = slide(8, 'Proposed safeguard from the reading report', null, NAVY);
  text(s, 'My proposal', 42, 84, 394, 39, 17, PALE);
  text(s, 'Check who\nwill receive\nthe tap.', 39, 133, 403, 206, 35, WHITE, true);
  text(s, 'If the target has changed, drop the tap and read the screen again.', 43, 360, 391, 115, 18, WHITE);
  // Two overlapping windows illustrate the proposed dispatch check.
  box(s, 'Observed window', 480, 90, 348, 148, '#D0E2EC');
  text(s, 'Observed window', 500, 108, 294, 31, 13, GRAY);
  text(s, 'Messages', 497, 150, 293, 58, 27, NAVY, true);
  box(s, 'Window in front at delivery', 566, 193, 350, 141, '#FCE9D1');
  text(s, 'Window at delivery', 586, 210, 296, 30, 13, '#795C44');
  text(s, 'Phone', 582, 250, 316, 60, 29, RUST, true);
  box(s, 'Evaluation question rule', 481, 363, 435, 1.5, '#638397');
  text(s, 'How often would a harmless screen change cancel a valid tap?', 482, 385, 435, 88, 18, WHITE);

  slide(9);
  s = slide(10, 'Qian et al., Figure 1, p. 1');
  await paperImage(s, 10, 0, 55, 68, 850, 395);

  s = slide(11);
  text(s, 'Yi Qian et al.', 43, 78, 811, 45, 17, GRAY);
  text(s, 'Mind the Gap: Action Rebinding Attacks\nagainst Android GUI Agents', 41, 124, 875, 115, 26, INK, true);
  const ref = 'ACM CCS 2026. Read the paper (arXiv v3).';
  text(s, ref, 43, 241, 851, 44, 16, BLUE).text.get(ref).link = {uri:'https://arxiv.org/abs/2601.12349v3', isExternal:true};
  box(s, 'Reference rule', 43, 302, 871, 1.5, LINE);
  for (const [i, [label, detail]] of [
    ['Table 2', 'Task outcomes for six agents, 15 selected tasks each.'],
    ['Table 3', 'Cue acceptance and automatic recovery for five agents.'],
    ['Table 4', 'Confirmations accepted over ten trials per agent and condition.']
  ].entries()) {
    const y = 323 + 49 * i;
    text(s, label, 43, y, 145, 40, 16, BLUE, true);
    text(s, detail, 196, y, 710, 43, 16, INK);
  }
}
