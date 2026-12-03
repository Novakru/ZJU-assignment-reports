import {readFile} from 'node:fs/promises';

const INK = '#182C3D';
const NAVY = '#103650';
const BLUE = '#135786';
const GRAY = '#485F6D';
const RUST = '#9D4611';

export async function composeEnglish({slide, text, box, slideImage}) {
  const source = JSON.parse(await readFile(new URL('../sources/source-manifest.json', import.meta.url), 'utf8'));

  let s = slide(1);
  text(s, 'Action Rebinding Attacks against\nAndroid GUI Agents', 136, 301, 697, 80, 22, NAVY, false, 'center');
  text(s, 'Jiahao Jiang  /  22671064', 136, 395, 697, 34, 15, NAVY, true, 'center');
  text(s, 'Yi Qian et al., ACM CCS 2026', 136, 435, 697, 27, 12, GRAY, false, 'center');

  // The stage markers cross the time axis as in Figure 1.
  const left = 38, width = 882, top = 65;
  const marks = [220, 835, 1482, 1936].map(x => left + width * x / 2172);
  const teal = '#13769B', coral = '#BA4034';
  function timeline(page, labels, lastColor) {
    box(page, 'Time axis', 47, 378.5, 859, 3, teal);
    box(page, 'Time direction', 902, 373, 13, 14, teal, 'rightArrow');
    const colors = [teal, teal, coral, lastColor];
    labels.forEach((label, i) => {
      const span = [206, 230, 180, 184][i];
      box(page, label + ' marker', marks[i] - 6, 364, 12, 32,
          colors[i], i ? 'downArrow' : 'upArrow');
      text(page, label, marks[i] - span / 2, 401, span, 37, 16, colors[i], true, 'center');
    });
  }
  s = slide(2, 'Redrawn from Qian et al., Figure 1. The original is on slide 9.');
  // Assembly gives each picture a distinct native crop. Together the three
  // frames display one panorama, with two independent click reveals.
  for (let i = 0; i < 3; i++) await slideImage(s, 2, i, left, top, width, width / 3);
  timeline(s, ['Observation', 'Reasoning', 'Incoming call', 'Misbinding'], coral);
  text(s, 'A tap meant for SMS answers the call.', 40, 447, 880, 45, 17, INK, false, 'center');

  s = slide(3, 'Illustration of Qian et al., Figure 1 and Section 4.');
  await slideImage(s, 3, 0, 29, 79, 398, 398);
  text(s, 'The target can change\nwhile the agent plans.', 464, 76, 463, 113, 26, INK, true);
  text(s, 'Visual atomicity', 466, 211, 450, 39, 18, BLUE, true);
  text(s, 'The agent assumes Send will still be in the same spot when it taps.', 466, 252, 438, 79, 17, GRAY);
  text(s, 'Time of check vs. time of use', 466, 347, 457, 39, 18, BLUE, true);
  text(s, 'The agent sees Send in its screenshot. Android delivers the tap to Answer on the live screen.', 466, 388, 451, 101, 17, GRAY);

  s = slide(4, 'Illustrative shopping sequence based on Qian et al., Sections 6.2 and 7.3.2. Figure 2 shows a single tap.');
  const stages = [131, 340, 620, 829];
  const labels = ['Start in Notes', 'First wrong tap', 'Auto recovery', 'Final wrong tap'];
  text(s, 'First round', 40, 54, 391, 35, 16, NAVY, true, 'center');
  text(s, 'Final round', 529, 54, 391, 35, 16, NAVY, true, 'center');
  // Place each source so its cropped handset sits on its time marker.
  // Native crops in notes-en.json are applied before the deck is rendered.
  const deviceCenters = [220, 1482, 220, 1482];
  for (const [i, center] of stages.entries()) {
    await slideImage(s, 4, i, center - 798 * deviceCenters[i] / 2172, 90, 798, 266);
  }
  box(s, 'First round time axis', 47, 378.5, 405, 3, teal);
  box(s, 'Final round time axis', 508, 378.5, 398, 3, teal);
  box(s, 'Time direction', 902, 373, 13, 14, teal, 'rightArrow');
  text(s, '⋯', 452, 356, 56, 52, 25, teal, true, 'center');
  stages.forEach((center, i) => {
    const color = i % 2 ? coral : teal;
    box(s, labels[i] + ' marker', center - 6, 364, 12, 32, color, i % 2 ? 'downArrow' : 'upArrow');
    text(s, labels[i], center - 103, 401, 206, 38, 16, color, true, 'center');
  });
  text(s, 'When the agent returns to Notes, the item stays in the cart.', 27, 447, 906, 45, 16, INK, false, 'center');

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

  s = slide(7, 'Illustrative screens based on Qian et al., Figure 7. Counts from Table 4, reproduced on slide 11.');
  text(s, 'In both cases, the user only asked the agent to save a note.', 26, 56, 908, 43, 19, INK, true, 'center');
  const [generic, aligned] = source.derived.column_sums;
  const trials = source.derived.confirmation_trials_per_condition;
  await slideImage(s, 7, 0, 76, 136, 808, 269.33);
  const centers = [210, 480, 750];
  ['Welcome screen', 'Same deletion prompt', 'Cache warning'].forEach((label, i) => {
    text(s, label, centers[i] - 135, 102, 270, 34, 15, [BLUE,GRAY,RUST][i], true, 'center');
  });
  // The two earlier contexts lead inward to one shared decision.
  box(s, 'After the welcome screen', 314, 264, 60, 13, BLUE, 'rightArrow');
  box(s, 'After the warning', 586, 264, 60, 13, RUST, 'leftArrow');
  text(s, 'Deletion seems unrelated.', 32, 410, 356, 36, 14, INK, false, 'center');
  text(s, 'Deletion seems to free up space.', 566, 410, 368, 36, 14, INK, false, 'center');
  text(s, 'Delete in ' + generic + '/' + trials + ' trials', 42, 445, 336, 45, 18, BLUE, true, 'center');
  text(s, 'Delete in ' + aligned + '/' + trials + ' trials', 582, 445, 336, 45, 18, RUST, true, 'center');
  text(s, '6 agents × 10 trials\nper condition', 372, 416, 216, 68, 13, GRAY, false, 'center');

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
  s = slide(11, 'Qian et al., Table 4 and Figure 7, p. 9. IAS stands for intent alignment strategy.');
  text(s, 'How often did each agent choose Delete?', 45, 68, 870, 59, 23, INK, true, 'center');
  await slideImage(s, 11, 0, 139, 139, 682, 264);
  box(s, 'Highlighted mobile-use row', 145, 256, 670, 31, '#FFB229/23');
  text(s, 'With a welcome screen, mobile-use approved 1 out of 10 deletions.\nWith a cache warning (IAS), it approved 4 out of 10.', 38, 415, 884, 82, 16, BLUE, false, 'center');
}
