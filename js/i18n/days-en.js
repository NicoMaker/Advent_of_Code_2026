/* Titoli e descrizioni dei giorni in inglese */
const DAYEN = {
  1: {
    t: "Reindeer loads",
    d: "Each group (separated by a blank line) is one reindeer’s load. <b>P1:</b> the heaviest load. <b>P2:</b> the sum of the 3 heaviest.",
  },
  2: {
    t: "The sleigh skids",
    d: "Instructions like <code>R5</code> (R/E, L/W, U/N, D/S). <b>P1:</b> final Manhattan distance. <b>P2:</b> distance of the first point visited twice.",
  },
  3: {
    t: "Nice and naughty words",
    d: '<b>P1:</b> "nice" if it has ≥3 vowels, a double letter and none of <i>ab, cd, pq, xy</i>. <b>P2:</b> nice if it has a pair of letters appearing twice and a letter repeated with one letter between.',
  },
  4: {
    t: "Overlapping shifts",
    d: "Each row: two elf shifts <code>a-b,c-d</code>. <b>P1:</b> pairs where one shift fully contains the other. <b>P2:</b> pairs that overlap.",
  },
  5: {
    t: "Slalom through the firs",
    d: "Map repeating endlessly to the right: <code>#</code> is a fir. <b>P1:</b> firs hit with slope (3,1). <b>P2:</b> product of the counts for (1,1) (3,1) (5,1) (7,1) (1,2).",
  },
  6: {
    t: "The gift budget",
    d: "Find the numbers that add up to <b>50</b>. <b>P1:</b> product of the two. <b>P2:</b> product of the three.",
  },
  7: {
    t: "Gift-box brackets",
    d: "Rows of <code>()[]{}</code>. <b>P1:</b> balanced rows. <b>P2:</b> among incomplete rows (no errors), the median number of missing brackets.",
  },
  8: {
    t: "Rising snow",
    d: "Snow depth every hour. <b>P1:</b> how many times it exceeds the previous reading. <b>P2:</b> the same on sliding sums of 3 readings.",
  },
  9: {
    t: "Gift hills",
    d: "Height map (0-9). A <i>low point</i> is lower than its 4 neighbours. <b>P1:</b> how many there are. <b>P2:</b> sum of (height+1).",
  },
  10: {
    t: "Jingle-bell frequency",
    d: "Changes like <code>+3</code>, <code>-2</code>… <b>P1:</b> final frequency starting from 0. <b>P2:</b> first frequency reached twice (the list repeats).",
  },
  11: {
    t: "The reindeer race",
    d: "First line: duration in seconds. Then <code>Name speed run rest</code>. <b>P1:</b> distance of the winner. <b>P2:</b> winner’s points if the leader gets 1 point every second.",
  },
  12: {
    t: "Santa’s route",
    d: "Each line is a leg: <code>Roma to Milano = 464</code> (km). Santa starts in any city and visits all of them exactly once (max 9 cities). <b>P1:</b> length of the shortest route. <b>P2:</b> length of the longest.",
  },
};
