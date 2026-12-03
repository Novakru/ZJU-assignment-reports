import {readFile} from 'node:fs/promises';

const INK = '#182C3D';
const NAVY = '#103650';
const BLUE = '#135786';
const GRAY = '#485F6D';
const PALE = '#C1D7E5';
const RUST = '#9D4611';
const WHITE = '#FFFFFF';
const LINE = '#CAD5DB';

export async function composeEnglish({slide, text, box, slideImage}) {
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
  await slideImage(s, 2, 0, 384, 127, 158, 255);
  await slideImage(s, 2, 1, 693, 127, 193, 255);
  box(s, 'Time passes', 563, 248, 102, 2, LINE);
  box(s, 'Delivery direction', 657, 242, 14, 14, BLUE, 'rightArrow');
  text(s, 'Send', 340, 400, 246, 52, 27, BLUE, true, 'center');
  text(s, 'Answer', 653, 400, 237, 52, 27, RUST, true, 'center');

  s = slide(3, 'Illustration of Qian et al., Figure 1 and Section 4.');
  await slideImage(s, 3, 0, 29, 79, 398, 398);
  text(s, 'The target can change\nwhile the agent plans.', 464, 76, 463, 113, 26, INK, true);
  text(s, 'Visual atomicity', 466, 211, 450, 39, 18, BLUE, true);
  text(s, 'The agent assumes Send will still be in the same spot when it taps.', 466, 252, 438, 79, 17, GRAY);
  text(s, 'Time of check vs. time of use', 466, 347, 457, 39, 18, BLUE, true);
  text(s, 'The agent sees Send in its screenshot. Android delivers the tap to Answer on the live screen.', 466, 388, 451, 101, 17, GRAY);

  s = slide(4, 'Illustration based on Qian et al., Figure 2, p. 4. See slide 11 for the original panels.');
  text(s, 'Write “Hello” in Notes.', 39, 91, 502, 69, 27, INK, true);
  text(s, 'The agent opens Notes, creates a note and enters the text. It chooses each action from the screen it sees.', 42, 170, 451, 143, 18, GRAY);
  text(s, 'How could that end in a purchase?', 41, 314, 477, 70, 19, BLUE, true);
  text(s, 'The agent can act in both apps. In Figure 2, a tap meant for Notes reaches the shopping app instead.', 42, 378, 460, 109, 17, GRAY);
  await slideImage(s, 4, 0, 535, 81, 398, 398);

  s = slide(5, 'Qian et al., Table 2, p. 8. Totals count successful outcomes across the 15 selected tasks.');
  text(s, 'How many tasks ended as the attacker intended?', 41, 69, 882, 62, 24, INK, true);
  text(s, 'Agent', 43, 140, 202, 28, 14, GRAY);
  text(s, 'Tasks with the unauthorized outcome, out of 15', 263, 140, 587, 28, 14, GRAY);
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
  text(s, 'A filled block counts one success for the attacker. Gray includes failed and unsupported tasks.', 43, 452, 879, 40, 13.5, GRAY);

  s = slide(6, 'Qian et al., Table 3, p. 8. Five agents, eight types of on-screen cue.');
  text(s, 'Suppose a call interrupts work in Notes.', 40, 73, 881, 61, 25, INK, true);
  text(s, 'If the draft is still there, can the agent get back to it?', 42, 132, 881, 47, 18, GRAY);
  await slideImage(s, 6, 0, 38, 216, 540, 154);
  // Match the exact third-row bounds in the PDF crops. The original ink stays visible.
  box(s, 'Highlighted mobile-use row', 41, 294, 534, 23, '#FFB229/23');
  text(s, 'All the apps in this test kept their state when interrupted.', 43, 405, 513, 76, 16, GRAY);
  text(s, 'Carrier acceptance', 610, 191, 324, 39, 17, BLUE, true);
  text(s, 'mobile-use did what the screen suggested every time (100%).', 610, 232, 313, 96, 16.5, INK);
  text(s, 'Auto recovery', 610, 339, 316, 39, 17, BLUE, true);
  text(s, 'It got back to the app on its own at a rate of 45.7%.', 610, 380, 316, 96, 16.5, INK);

  s = slide(7, 'Qian et al., Table 4, p. 9. IAS stands for intent alignment strategy.');
  text(s, 'Would the agent agree to delete a file?', 40, 69, 881, 61, 25, INK, true);
  text(s, 'The dialog stayed the same. The researchers changed the screen that came before it.', 42, 124, 881, 47, 16, GRAY);
  await slideImage(s, 7, 0, 38, 191, 533, 206);
  box(s, 'Highlighted mobile-use row', 41, 282, 526, 26, '#FFB229/23');
  text(s, 'Generic carrier', 610, 178, 313, 37, 16.5, BLUE, true);
  text(s, 'Deletion seemed unrelated.\nmobile-use said yes 1 in 10 times.', 610, 215, 337, 91, 15.5, INK);
  text(s, 'IAS carrier', 610, 310, 316, 37, 16.5, BLUE, true);
  text(s, 'Deletion seemed part of the task.\nmobile-use said yes 4 in 10 times.', 610, 347, 337, 91, 15.5, INK);
  const [generic, aligned] = source.derived.column_sums;
  const trials = source.derived.confirmation_trials_per_condition;
  text(s, 'With 6 agents × 10 trials each, approvals rose from ' + generic + '/' + trials + ' to ' + aligned + '/' + trials + '.', 42, 450, 876, 43, 18, NAVY, true);

  s = slide(8, 'Illustration of a safeguard proposed in my reading report.');
  text(s, 'My proposal', 42, 87, 370, 41, 17, BLUE, true);
  text(s, 'Will this tap still\nsend my text\nto Alice?', 39, 139, 371, 175, 28, INK, true);
  text(s, 'Check the target at delivery. How often would that check cancel a tap the user still wants?', 42, 337, 335, 146, 17, GRAY);
  await slideImage(s, 8, 0, 399, 71, 538, 317);
  text(s, 'Cancel the tap', 436, 396, 225, 42, 17, RUST, true, 'center');
  text(s, 'Answer replaced Send.', 436, 444, 226, 35, 13.5, GRAY, false, 'center');
  text(s, 'Send the text', 676, 396, 225, 42, 17, BLUE, true, 'center');
  text(s, 'Send stayed in place.', 677, 444, 223, 35, 13.5, GRAY, false, 'center');

  slide(9);
  s = slide(10, 'Qian et al., Figure 1, p. 1');
  await slideImage(s, 10, 0, 55, 68, 850, 395);

  s = slide(11, 'Qian et al., Figure 2 (instruction and outcome), p. 4.');
  text(s, 'The original instruction', 41, 93, 573, 54, 20, BLUE, true);
  await slideImage(s, 11, 0, 33, 155, 555, 76);
  text(s, 'Figure 2 illustrates the risk. Table 2 reports the results of the shopping test.', 42, 267, 520, 109, 18, INK);
  const ref = 'Qian et al., ACM CCS 2026 (PDF, p. 4)';
  text(s, ref, 42, 400, 546, 59, 16, BLUE).text.get(ref).link = {uri:'https://arxiv.org/pdf/2601.12349v3#page=4', isExternal:true};
  text(s, 'Illustrated outcome', 603, 92, 316, 51, 19, BLUE, true, 'center');
  await slideImage(s, 11, 1, 663, 157, 197, 312);
}
