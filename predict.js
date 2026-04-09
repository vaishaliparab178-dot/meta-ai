
export default function handler(req, res) {
  const { input } = req.body;

  const dataset = [
    ["Global war tensions rising", "World"],
    ["UN climate change summit", "World"],
    ["Election results announced", "World"],

    ["Cricket world cup match", "Sports"],
    ["Football league final", "Sports"],
    ["Olympics updates", "Sports"],

    ["Stock market crashes today", "Business"],
    ["Startup raises funding", "Business"],
    ["Banking sector growth", "Business"],

    ["AI technology booming", "Technology"],
    ["New smartphone launch", "Technology"],
    ["Cybersecurity threats rising", "Technology"]
  ];

  let scores = {};

  dataset.forEach(([text, label]) => {
    const score = similarity(text, input);

    if (!scores[label]) scores[label] = 0;
    scores[label] += score;
  });

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  res.status(200).json({
    prediction: sorted[0][0],
    scores: sorted
  });
}

function similarity(a, b) {
  const wordsA = a.toLowerCase().split(" ");
  const wordsB = b.toLowerCase().split(" ");

  return wordsA.filter(word => wordsB.includes(word)).length;
}
