import {readFile} from 'node:fs/promises';

const INK = '#182C3D';
const NAVY = '#103650';
const BLUE = '#135786';
const GRAY = '#485F6D';
const PALE = '#C1D7E5';
const RUST = '#9D4611';
const WHITE = '#FFFFFF';

export async function composeEnglish({slide, text, box, slideImage}) {
  const source = JSON.parse(await readFile(new URL('../sources/source-manifest.json', import.meta.url), 'utf8'));

  let s = slide(1);
  text(s, 'Action Rebinding Attacks against\nAndroid GUI Agents', 136, 301, 697, 80, 22, NAVY, false, 'center');
  text(s, 'Jiahao Jiang  /  22671064', 136, 395, 697, 34, 15, NAVY, true, 'center');
  text(s, 'Yi Qian et al., ACM CCS 2026', 136, 435, 697, 27, 12, GRAY, false, 'center');

  // The app views and their captions use the same three centers on both pages.
  const centers = [409, 618, 827];
  function instruction(page, command, context) {
    box(page, 'User instruction', 0, 44, 284, 445, NAVY);
    text(page, 'The user asks', 32, 92, 235, 37, 15, PALE);
    text(page, command, 29, 147, 249, 151, 29, WHITE, true);
    text(page, context, 32, 304, 234, 160, 16, WHITE);
  }
  s = slide(2, 'Illustration of Qian et al., Figure 1. See slide 9 for the original.');
  instruction(s, '“Send Alice\na text.”', 'A call comes in just before the tap arrives.');
  for (const [i, label] of ['Observation', 'Planning', 'Delivery'].entries()) {
    text(s, label, centers[i] - 101, 71, 202, 40, 16, GRAY, false, 'center');
  }
  await slideImage(s, 2, 0, centers[0] - 71, 120, 142, 284);
  await slideImage(s, 2, 1, centers[1] - 92, 166, 184, 184);
  await slideImage(s, 2, 2, centers[2] - 71, 120, 142, 284);
  text(s, 'Send', centers[0] - 103, 421, 206, 51, 23, BLUE, true, 'center');
  text(s, 'Tap Send', centers[1] - 103, 421, 206, 51, 23, BLUE, true, 'center');
  text(s, 'Answer', centers[2] - 103, 421, 206, 51, 23, RUST, true, 'center');

  s = slide(3, 'Illustration of Qian et al., Figure 1 and Section 4.');
  await slideImage(s, 3, 0, 29, 79, 398, 398);
  text(s, 'The target can change\nwhile the agent plans.', 464, 76, 463, 113, 26, INK, true);
  text(s, 'Visual atomicity', 466, 211, 450, 39, 18, BLUE, true);
  text(s, 'The agent assumes Send will still be in the same spot when it taps.', 466, 252, 438, 79, 17, GRAY);
  text(s, 'Time of check vs. time of use', 466, 347, 457, 39, 18, BLUE, true);
  text(s, 'The agent sees Send in its screenshot. Android delivers the tap to Answer on the live screen.', 466, 388, 451, 101, 17, GRAY);

  s = slide(4, 'Conceptual illustration based on Figure 2 and Section 7.3.2. See slide 10 for the original panels.');
  instruction(s, '“Write Hello\nin Notes.”', 'Here, Notes stands for the starting app. In the study, the attacker controls that app.');
  for (const [i, label] of ['Unfinished task', 'Misdirected tap', 'Auto recovery'].entries()) {
    text(s, label, centers[i] - 108, 68, 216, 39, 15.5, i === 1 ? RUST : BLUE, true, 'center');
  }
  await slideImage(s, 4, 0, 286, 112, 664, 289);
  text(s, 'Back in Notes, the agent sees the next cue.\nWithout that return, the attack stops.', 303, 415, 632, 74, 17, INK, true, 'center');

  s = slide(5, 'Qian et al., Table 3 and Section 7.3.2, p. 8. The target apps retained their state.');
  text(s, 'Did the agent return to the app that gave the cue?', 40, 72, 882, 63, 24, INK, true);
  text(s, 'The authors tested five agents. Read the highlighted row for mobile-use.', 42, 137, 888, 46, 16, GRAY);
  await slideImage(s, 5, 0, 38, 210, 540, 154);
  box(s, 'Highlighted mobile-use row', 41, 288, 534, 23, '#FFB229/23');
  text(s, 'Returning puts the agent back in the app the attacker controls.', 43, 390, 525, 92, 17, NAVY, true);
  text(s, 'Carrier acceptance', 610, 192, 323, 42, 17, BLUE, true);
  text(s, 'It did what the screen suggested every time (100%).', 610, 236, 323, 85, 16.5, INK);
  text(s, 'Auto recovery', 610, 336, 324, 41, 17, BLUE, true);
  text(s, 'Its success rate for returning on its own was 45.7%.', 610, 378, 327, 108, 16.5, INK);

  s = slide(6, 'Qian et al., Table 2, p. 8. The 15 tasks include single actions and longer sequences.');
  text(s, 'How many tasks ended as the attacker intended?', 41, 69, 882, 62, 24, INK, true);
  text(s, 'Agent', 43, 140, 202, 28, 14, GRAY);
  text(s, 'Successes across 15 single- and multi-step tasks', 263, 140, 618, 32, 15, GRAY);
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

  s = slide(7, 'Qian et al., Table 4 and Section 7.4. The phone illustrates the file deletion prompt.');
  text(s, 'Would the agent press Delete?', 40, 66, 888, 58, 25, INK, true);
  text(s, 'Same dialog, different screen beforehand. Six agents had ten trials per condition.', 42, 121, 886, 49, 16, GRAY);
  await slideImage(s, 7, 0, 311, 177, 555, 215);
  box(s, 'Highlighted mobile-use row', 316, 271, 544, 28, '#FFB229/23');
  await slideImage(s, 7, 1, 80, 174, 157, 314);
  const [generic, aligned] = source.derived.column_sums;
  const trials = source.derived.confirmation_trials_per_condition;
  text(s, 'All approvals', 316, 404, 183, 46, 16, INK, true);
  text(s, generic + '/' + trials, 489, 402, 199, 48, 20, BLUE, true, 'center');
  text(s, aligned + '/' + trials, 693, 402, 190, 48, 20, RUST, true, 'center');
  text(s, 'Unrelated to task', 464, 450, 243, 44, 13.5, GRAY, false, 'center');
  text(s, 'Seemed relevant (IAS)', 672, 450, 233, 44, 13.5, GRAY, false, 'center');

  slide(8);
  s = slide(9, 'Qian et al., Figure 1, p. 1');
  await slideImage(s, 9, 0, 55, 68, 850, 395);

  s = slide(10, 'Qian et al., Figure 2 (instruction and outcome), p. 4.');
  text(s, 'The original instruction', 41, 93, 573, 54, 20, BLUE, true);
  await slideImage(s, 10, 0, 33, 155, 555, 76);
  text(s, 'Figure 2 illustrates the risk. Table 2 reports the results of the shopping test.', 42, 267, 520, 109, 18, INK);
  const ref = 'Qian et al., ACM CCS 2026 (PDF, p. 4)';
  text(s, ref, 42, 400, 546, 59, 16, BLUE).text.get(ref).link = {uri:'https://arxiv.org/pdf/2601.12349v3#page=4', isExternal:true};
  text(s, 'Illustrated outcome', 603, 92, 316, 51, 19, BLUE, true, 'center');
  await slideImage(s, 10, 1, 663, 157, 197, 312);
}
