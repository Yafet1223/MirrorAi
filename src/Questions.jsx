
const questions = [
  {
    id: "focusArea",
    question: "What's the main thing you're trying to get better at right now?",
    type: "radio-with-other",
    options: [
      "Career/work",
      "Health & fitness",
      "Learning a skill",
      "Personal project",
      "Life admin/organization",
      "Other"
    ]
  },
  {
    id: "typicalWeek",
    question: "What does a typical week look like for you?",
    type: "textarea",
    placeholder: "Describe your work/school hours, fixed commitments, or days that are busier than others..."
  },
  {
    id: "timeCommitment",
    question: "Realistically, how much time can you give this per day or week?",
    type: "text",
    placeholder: "e.g., 30 min/day, 2 hrs on weekends, varies..."
  },
  {
    id: "focusTime",
    question: "When do you usually feel most focused?",
    type: "radio",
    options: [
      "Mornings",
      "Afternoons",
      "Evenings",
      "It changes a lot"
    ]
  },
  {
    id: "obstacles",
    question: "What's gotten in the way of this before?",
    type: "textarea",
    placeholder: "Share what usually derails you or blocks your progress (e.g., procrastination, energy levels)..."
  },
  {
    id: "deadlines",
    question: "Do you have any deadlines or milestones already on the calendar for this?",
    type: "text",
    placeholder: "e.g., A specific date, or 'no rush'..."
  },
  {
    id: "aiPushPreference",
    question: "How do you want the AI to push you?",
    type: "radio",
    options: [
      "Gentle nudges",
      "Direct accountability",
      "Mostly hands-off unless I ask"
    ]
  }
];

export { questions };

