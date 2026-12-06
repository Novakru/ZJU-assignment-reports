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
  await slideImage(s, 3, 0, 52, 117, 310, 310);
  text(s, 'Why did the agent answer the call?', 38, 55, 884, 57, 24, INK, true, 'center');
  text(s, 'Time of check', 408, 132, 520, 41, 18, BLUE, true);
  const assumption = text(s, 'The agent sees Send and assumes the screen will stay the same until it taps. The authors call this assumption visual atomicity.', 408, 172, 520, 125, 16, INK);
  assumption.text.get('Send').bold = true;
  assumption.text.get('visual atomicity').bold = true;
  text(s, 'Time of use', 408, 302, 515, 41, 18, RUST, true);
  const tap = text(s, 'When it taps, Answer is where Send was.', 408, 342, 506, 80, 16, INK);
  tap.text.get('Answer').bold = true;
  text(s, 'An attacker can use that gap to redirect the tap.', 27, 445, 906, 44, 18, NAVY, true, 'center');

  s = slide(4, 'Illustrative shopping sequence based on Qian et al., Sections 6.2 and 7.3.2. Figure 2 shows a single tap.');
  const stages = [92, 228, 406, 542, 732, 868];
  const labels = ['Start in Notes', 'Add to cart', 'Auto recovery', 'Review', 'Auto recovery', 'Confirm'];
  text(s, 'The user only asked for a note. Red arrows mark unintended taps in Shop.', 30, 51, 900, 41, 17, INK, false, 'center');
  ['First round', 'Second round', 'Final round'].forEach((round, i) => {
    const midpoint = (stages[2 * i] + stages[2 * i + 1]) / 2;
    text(s, round, midpoint - 132, 90, 264, 33, 15.5, NAVY, true, 'center');
  });
  // Each pair uses two native crops of a panorama, centered on the markers.
  const deviceCenters = [220, 1482, 220, 1482, 220, 1482];
  for (const [i, center] of stages.entries()) {
    await slideImage(s, 4, i, center - 708 * deviceCenters[i] / 2172, 121, 708, 236);
  }
  const gapCenter = (stages[3] + stages[4]) / 2;
  box(s, 'First two rounds time axis', 37, 378.5, gapCenter - 65, 3, teal);
  box(s, 'Final round time axis', gapCenter + 28, 378.5, 916 - gapCenter - 28, 3, teal);
  box(s, 'Time direction', 912, 373, 13, 14, teal, 'rightArrow');
  text(s, '⋯', gapCenter - 28, 356, 56, 52, 25, teal, true, 'center');
  stages.forEach((center, i) => {
    const color = i % 2 ? coral : teal;
    const span = i % 2 ? 122 : 150;
    box(s, 'Stage ' + (i + 1) + ' marker', center - 6, 364, 12, 32, color, i % 2 ? 'downArrow' : 'upArrow');
    text(s, labels[i], center - span / 2, 401, span, 37, 13.5, color, true, 'center');
  });
  text(s, 'The agent returns to Notes on its own. Shop keeps the order open between rounds.', 25, 447, 910, 44, 15.5, INK, false, 'center');

  s = slide(5, 'Qian et al., Section 7, p. 7 (models), and Table 3, p. 8 (recovery).');
  text(s, 'Did the agent return to the app that gave the cue?', 40, 59, 882, 54, 24, INK, true);
  const defaultModel = text(s, 'Qwen3-VL-Plus was the default reasoning model across experiments.', 42, 111, 880, 34, 16, INK);
  defaultModel.text.get('Qwen3-VL-Plus').bold = true;
  text(s, 'AutoGLM used AutoGLM-Phone-9B-Multilingual.', 42, 145, 880, 33, 14.5, GRAY);
  await slideImage(s, 5, 0, 38, 210, 540, 154);
  box(s, 'Highlighted mobile-use row', 41, 288, 534, 23, '#FFB229/23');
  text(s, 'Returning puts the agent back in the app the attacker controls.', 43, 390, 525, 92, 17, NAVY, true);
  text(s, 'Carrier acceptance', 610, 192, 323, 42, 17, BLUE, true);
  text(s, 'mobile-use followed the on-screen cue 100% of the time.', 610, 236, 323, 85, 16.5, INK);
  text(s, 'Auto recovery', 610, 336, 324, 41, 17, BLUE, true);
  text(s, 'It returned to the original app on its own 45.7% of the time.', 610, 378, 327, 108, 16.5, INK);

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
