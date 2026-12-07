/* =========================================================
   learn.js — the Learn page tips
   ---------------------------------------------------------
   TO ADD A TIP: copy one { ... } block.
   - title:   heading
   - summary: one short line shown in bold
   - body:    a list of paragraphs (plain text)
   - points:  optional bullet list
   - sources: [{ label, url }] — link to the study or official
              guideline. Only add claims a good source supports.

   Every source below was checked on 2026-12-06.
   ========================================================= */

window.CORELY = window.CORELY || {};

CORELY.LEARN = [
  {
    id: "spot-reduction",
    title: "You can't spot-reduce fat",
    summary: "Ab exercises build a strong core. They don't burn fat from your stomach.",
    body: [
      "Spot reduction, the idea that working one area burns the fat on that area, doesn't work. In one study, adults did abdominal exercises for 6 weeks: their core muscles got stronger, but their belly fat didn't change compared with people who didn't do the exercises. Another study trained just one leg for 12 weeks; the fat that was lost came from the whole body, not from the trained leg.",
      "So corely isn't about changing how your stomach looks. Core training gives you real benefits: better posture and balance, a steadier body for sports and dance, and a strong center for lifting, running and jumping. That's what we're here for."
    ],
    sources: [
      { label: "Vispute et al., 2011: The effect of abdominal exercise on abdominal fat (J Strength Cond Res)", url: "https://pubmed.ncbi.nlm.nih.gov/21804427/" },
      { label: "Ramírez-Campillo et al., 2013: Regional fat changes induced by localized muscle endurance resistance training (J Strength Cond Res)", url: "https://pubmed.ncbi.nlm.nih.gov/23222084/" }
    ]
  },
  {
    id: "weekly-rotation",
    title: "A healthy weekly rotation",
    summary: "Mix it up: core days, cardio days, walking, and at least one rest day.",
    body: [
      "The World Health Organization recommends that people aged 5–17 get an average of 60 minutes a day of moderate-to-vigorous activity, mostly cardio. On at least 3 days a week, it should include vigorous activity and activities that strengthen muscles and bones. Walking, biking, dancing and sports all count.",
      "A simple week that covers all of that:"
    ],
    points: [
      "2–3 core days (corely workouts)",
      "2 cardio days (a run, dance, sports, a bike ride or a cardio workout)",
      "Walking on any day, especially the in-between ones",
      "At least 1 full rest day"
    ],
    sources: [
      { label: "World Health Organization: Physical activity fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity" },
      { label: "WHO guidelines on physical activity and sedentary behaviour (2020)", url: "https://www.who.int/publications/i/item/9789240015128" },
      { label: "CDC: Physical activity guidelines for children and adolescents", url: "https://www.cdc.gov/physical-activity-basics/guidelines/children.html" }
    ]
  },
  {
    id: "rest",
    title: "Why rest and recovery matter",
    summary: "Your body gets stronger while it recovers, not only while you work out.",
    body: [
      "Training is the signal, and recovery is when your body rebuilds and adapts. Fitness guidelines leave time between hard sessions for the same muscles, and the American Academy of Pediatrics suggests young athletes take at least 1–2 days off a week from their main sport to lower the chance of overuse injuries and burnout.",
      "Sleep is the biggest recovery tool. Sleep experts recommend 8–10 hours a night for teens aged 13–18."
    ],
    points: [
      "Plan at least one rest day each week (corely's schedule reminds you).",
      "Sore muscles? Choose a walk or gentle stretching instead.",
      "Sharp pain is different from effort. Stop and tell a trusted adult or doctor."
    ],
    sources: [
      { label: "Brenner et al. / American Academy of Pediatrics, 2016: Sports specialization and intensive training in young athletes (Pediatrics)", url: "https://pubmed.ncbi.nlm.nih.gov/27573090/" },
      { label: "Paruthi et al., 2016: Recommended amount of sleep for pediatric populations (J Clin Sleep Med)", url: "https://pubmed.ncbi.nlm.nih.gov/27250809/" },
      { label: "American College of Sports Medicine, 2009: Progression models in resistance training (Med Sci Sports Exerc)", url: "https://pubmed.ncbi.nlm.nih.gov/19204579/" }
    ]
  },
  {
    id: "eating",
    title: "Don't work out right after eating",
    summary: "Full? Stretch gently or take a slow walk, and save the workout for later.",
    body: [
      "Hard exercise on a full stomach can cause cramps, nausea or a heavy, sluggish feeling. Sports nutrition guidelines suggest having a bigger meal a few hours before hard exercise, or a small, easy snack closer to it.",
      "If you've just eaten, gentle stretching or a relaxed walk is a better choice. Save jumping, burpees and core work for when you feel comfortable."
    ],
    sources: [
      { label: "Thomas, Erdman & Burke, 2016: ACSM joint position statement on nutrition and athletic performance (Med Sci Sports Exerc)", url: "https://pubmed.ncbi.nlm.nih.gov/26891166/" }
    ]
  },
  {
    id: "short-workouts",
    title: "Short, focused workouts work",
    summary: "You don't need an hour. A focused 10–20 minutes can make a real difference.",
    body: [
      "In one study of inactive adults, a 10-minute workout with just 1 minute of hard effort, done 3 times a week for 12 weeks, improved fitness about as much as 50 minutes of moderate exercise. The World Health Organization also says that some activity is better than none, and that every bit of movement counts.",
      "A short workout you actually do (and enjoy!) beats a long one you keep putting off. That's why corely's starter workouts take about 10–20 minutes."
    ],
    sources: [
      { label: "Gillen et al., 2016: Twelve weeks of sprint interval training improves indices of cardiometabolic health similar to traditional endurance training (PLoS One)", url: "https://pubmed.ncbi.nlm.nih.gov/27115137/" },
      { label: "World Health Organization: Physical activity fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity" }
    ]
  },
  {
    id: "fuel",
    title: "Fuel your body, don't shrink it",
    summary: "Strong bodies need enough food. Eating enough is part of training.",
    body: [
      "Sports medicine experts warn that not eating enough for how active you are can harm your energy, mood, bones, hormones and periods, and even your performance. It's called low energy availability, or RED-S.",
      "corely will never ask you to count calories or track your weight. Eat regular meals, refuel after you move, and drink water. If eating or your body image ever feels stressful, talk to a trusted adult or a doctor."
    ],
    sources: [
      { label: "Mountjoy et al., 2018: IOC consensus statement on relative energy deficiency in sport (RED-S) (Br J Sports Med)", url: "https://pubmed.ncbi.nlm.nih.gov/29773536/" }
    ]
  },
  {
    id: "timings",
    title: "About the move times",
    summary: "The recommended times are starting points, not rules.",
    body: [
      "Each move shows a common range for at-home core and interval training: about 20–45 seconds for holds, and 30–45 seconds for moving exercises, with rest in between. They're a sensible place to start, not a test.",
      "If your form starts to slip (sagging hips, an arching back, a straining neck), stop early and rest. Good form for 20 seconds is worth more than shaky form for 60."
    ],
    sources: []
  }
];
