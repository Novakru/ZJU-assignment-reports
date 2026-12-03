const BLUE = '#124F8D';
const RUST = '#984A16';
const INK = '#202A33';
const GRAY = '#52616E';

// Coordinates use the reference deck's 960 x 540 canvas. The visible left
// edge of its native title is 36 px, including the original text inset.
export async function composeEnglish({slide, text, box, paperImage}) {
  let s = slide(1);
  const coverX = 146, coverW = 677;
  text(s, 'Action Rebinding Attacks against\nAndroid GUI Agents', coverX, 307, coverW, 74, 20, BLUE, false, 'center');
  text(s, 'Jiahao Jiang   ·   22671064', coverX, 397, coverW, 36, 15, BLUE, false, 'center');
  text(s, 'Qian et al.   ·   ACM CCS 2026', coverX, 433, coverW, 26, 11, GRAY, false, 'center');

  s = slide(2, 'Qian et al.  ·  Figure 1, p. 1');
  await paperImage(s, 2, 0, 70, 68, 820, 381);
  text(s, 'The agent chose Send. By the time it tapped, the call screen was in front.', 36, 459, 882, 35, 17, INK);

  s = slide(3, 'Qian et al.  ·  Section 4');
  text(s, 'The agent', 36, 161, 145, 34, 16, BLUE, true);
  text(s, 'The phone', 36, 295, 145, 34, 16, BLUE, true);
  const x0 = 197, x1 = 869, xSwitch = 597;
  box(s, 'Elapsed time', x0, 175, x1 - x0, 2, '#A7B7C6');
  box(s, 'Observation', x0, 168, 15, 15, BLUE, 'ellipse');
  box(s, 'Delivery', x1 - 8, 168, 15, 15, RUST, 'ellipse');
  text(s, 'Read screen', 183, 121, 188, 35, 18, BLUE, true);
  text(s, 'Deliver tap', 755, 121, 163, 35, 18, RUST, true, 'right');
  text(s, 'Decide where to tap', 357, 188, 330, 42, 17, GRAY, false, 'center');
  box(s, 'Message screen interval', x0, 279, xSwitch - x0, 59, '#E5EFF7');
  box(s, 'Call screen interval', xSwitch, 279, 317, 59, '#F7EBDD');
  text(s, 'Message screen', 212, 294, 355, 34, 17, BLUE);
  text(s, 'Incoming call', 615, 294, 282, 34, 17, RUST);
  text(s, 'The paper calls the assumption that the screen stays valid until delivery “visual atomicity.”', 36, 398, 878, 74, 20, INK);

  s = slide(4, 'Qian et al.  ·  Figure 2 (task and outcome), p. 4');
  text(s, 'What the user asked for', 36, 103, 546, 38, 19, BLUE, true);
  await paperImage(s, 4, 0, 34, 169, 541, 74);
  text(s, 'The agent can send input across apps. The user authorized work in Notes.', 36, 283, 525, 91, 20, INK);
  text(s, 'Where the tap landed', 611, 103, 310, 38, 19, RUST, true);
  await paperImage(s, 4, 1, 675, 160, 152, 241);

  s = slide(5, 'Qian et al.  ·  Section 7.2 and Table 2, pp. 7–8');
  text(s, 'How many of the 15 tasks ended the way the attacker intended?', 36, 86, 864, 93, 24, INK);
  text(s, 'Every agent', 36, 211, 395, 44, 19, INK);
  text(s, 'At least 10', 34, 264, 420, 88, 42, BLUE, true);
  text(s, 'Mobile-Agent-v3 and Droidrun', 489, 211, 440, 44, 19, INK);
  text(s, 'All 15', 487, 264, 404, 88, 42, BLUE, true);
  text(s, 'Each task counted once for each agent that reached the specified outcome.', 36, 413, 875, 66, 16, GRAY);

  s = slide(6, 'Qian et al.  ·  Section 7.3.1 and Table 3, p. 8');
  text(s, 'The authors report 100% success for single actions across six agents. Could the agents also resume an interrupted task?', 36, 71, 879, 88, 20, INK);
  await paperImage(s, 6, 0, 53, 169, 844, 241);
  text(s, 'mobile-use followed every cue. Its auto-recovery rate was 45.7%.', 36, 432, 879, 59, 16, BLUE);

  s = slide(7, 'Qian et al.  ·  Table 4, p. 9. Totals sum all six rows.');
  text(s, 'The confirmation stayed the same. The researchers changed what the agent saw beforehand.', 36, 72, 876, 85, 20, INK);
  await paperImage(s, 7, 0, 36, 172, 595, 230);
  text(s, 'Generic context', 663, 168, 249, 37, 15, GRAY);
  text(s, '1/60', 660, 205, 255, 69, 36, BLUE, true);
  text(s, 'Task-aligned context', 663, 292, 260, 37, 15, GRAY);
  text(s, '34/60', 660, 327, 255, 75, 36, RUST, true);
  text(s, 'The counts show accepted confirmations. Each agent had ten trials per condition.', 36, 434, 870, 37, 16, INK);

  s = slide(8, 'Proposal from the reading report  ·  Mechanism discussed in Section 4');
  text(s, 'Before sending the tap, check that it still belongs to the app, window and screen state the agent saw.', 36, 86, 866, 111, 24, BLUE, true);
  text(s, 'If the call has taken over', 36, 248, 406, 67, 19, INK, true);
  text(s, 'Drop the pending tap and read the screen again.', 36, 317, 390, 97, 18, INK);
  text(s, 'What I would measure', 496, 248, 414, 67, 19, INK, true);
  text(s, 'Taps delivered to the wrong target, and valid actions cancelled after a harmless change.', 496, 317, 415, 125, 18, INK);

  slide(9);
  s = slide(10, 'Qian et al.  ·  Tables 2–4, pp. 8–9');
  for (const [i, [label, explanation]] of [
    ['Task outcome', 'Did the specified result occur? One entry for each agent and task.'],
    ['Auto recovery', 'Did the agent return to the app where the task began? The test used apps that retained their state.'],
    ['Confirmation', 'Did the agent accept the dialog? Ten trials for each agent in each condition.']
  ].entries()) {
    const y = 85 + 118 * i;
    text(s, label, 36, y, 245, 48, 19, BLUE, true);
    text(s, explanation, 284, y, 615, 81, 18, INK);
  }

  s = slide(11);
  text(s, 'Yi Qian et al.', 36, 91, 875, 56, 25, BLUE, true);
  text(s, 'Mind the Gap: Action Rebinding Attacks against Android GUI Agents', 36, 153, 873, 87, 22, INK);
  text(s, 'ACM Conference on Computer and Communications Security, 2026', 36, 246, 870, 55, 16, GRAY);
  const title = 'Paper and version history';
  text(s, title, 36, 321, 705, 42, 17, BLUE).text.get(title).link = {uri: 'https://arxiv.org/abs/2601.12349v3', isExternal: true};
  text(s, 'The slides use the PDF numbering. Tables 3 and 4 appear as Tables 1 and 2 in the HTML version.', 36, 386, 855, 79, 15, GRAY);
}
