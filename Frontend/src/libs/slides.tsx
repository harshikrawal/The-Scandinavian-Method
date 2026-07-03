import React from "react"

import { SlideInterface } from "@/libs/interfaces"

const optionsBinary = [
  {
    label: "No",
    value: "no"
  },
  {
    label: "Yes",
    value: "yes"
  }
]

const optionsBread = [
  {
    label: "White",
    value: "white"
  },
  {
    label: "Wholemeal",
    value: "wholemeal"
  },
  {
    label: "Rye",
    value: "rye"
  },
  {
    label: "Gluten free",
    value: "gluten free"
  }
]

const optionsCount = [
  {
    label: "1",
    value: "1"
  },
  {
    label: "2",
    value: "2"
  },
  {
    label: "3",
    value: "3"
  },
  {
    label: "4",
    value: "4"
  },
  {
    label: "5",
    value: "5"
  },
  {
    label: "6",
    value: "6"
  },
  {
    label: "7",
    value: "7"
  },
  {
    label: "8",
    value: "8"
  }
]

const optionsExercise = [
  {
    label: "Low intensity",
    value: "low"
  },
  {
    label: "Medium intensity",
    value: "medium"
  },
  {
    label: "High intensity",
    value: "high"
  }
]

const optionsExperience = [
  {
    label: "Beginner",
    value: "beginner"
  },
  {
    label: "Intermediate",
    value: "intermediate"
  },
  {
    label: "Advanced",
    value: "advanced"
  }
]

const optionsHours = [
  {
    label: "0-1 hour",
    value: "0-1"
  },
  {
    label: "1-2 hours",
    value: "1-2"
  },
  {
    label: "2-6 hours",
    value: "2-6"
  },
  {
    label: "6-12 hours",
    value: "6-12"
  },
  {
    label: "Over 12",
    value: "12+"
  }
]

const optionsMinutes = [
  {
    label: "0-30",
    value: "0-30"
  },
  {
    label: "30-90",
    value: "30-90"
  },
  {
    label: "90-180",
    value: "90-180"
  },
  {
    label: "Over 180",
    value: "180+"
  }
]

const optionsWeek = [
  {
    label: "None",
    value: "0"
  },
  {
    label: "1-3",
    value: "1-3"
  },
  {
    label: "4-6",
    value: "4-6"
  },
  {
    label: "Everyday",
    value: "7"
  }
]

const optionsPain = [
  {
    label: "0",
    value: "0"
  },
  {
    label: "1-2",
    value: "1-2"
  },
  {
    label: "3-4",
    value: "3-4"
  },
  {
    label: "5-6",
    value: "5-6"
  },
  {
    label: "7-8",
    value: "7-8"
  },
  {
    label: "9-10",
    value: "9-10"
  }
]

const explainationPain = (
  <>
    0 (No pain)
    <br />
    1-2 (Mild, annoying pain)
    <br />
    3-4 (Nagging, uncomfortable, troublesome pain)
    <br />
    5-6 (Distressing, miserable pain)
    <br />
    7-8 (Intense, dreadful, horrible pain)
    <br />
    9-10 (Worst possible, unbearable, excrutiating pain)
  </>
)

export const slidesBody: SlideInterface[] = [
  {
    index: 0,
    section: "Location of complaints",
    question: "Do you have migraines/headaches?",
    options: optionsBinary,
    skip: 4
  },
  {
    index: 1,
    section: "Location of complaints",
    question: "How many days per week are you suffering from headaches/Migraine?",
    options: optionsWeek
  },
  {
    index: 2,
    section: "Location of complaints",
    question: "Do you have several attacks during the day?",
    options: optionsBinary
  },
  {
    index: 3,
    section: "Location of complaints",
    question: "How would you rate your current migraine problems?",
    explaination: explainationPain,
    options: optionsPain
  },
  {
    index: 4,
    section: "Location of complaints",
    question: "Do you have complaints in other areas of your body?",
    options: optionsBinary,
    skip: 13
  },
  {
    index: 5,
    section: "Location of complaints",
    question: "Do you have complaints in your neck?",
    options: optionsBinary,
    skip: 7
  },
  {
    index: 6,
    section: "Location of complaints",
    subquestion: "Do you have complaints in your neck?",
    question: "Please rate your pain.",
    explaination: explainationPain,
    options: optionsPain
  },
  {
    index: 7,
    section: "Location of complaints",
    question: "Do you have complaints in your shoulders?",
    options: optionsBinary,
    skip: 9
  },
  {
    index: 8,
    section: "Location of complaints",
    subquestion: "Do you have complaints in your shoulders?",
    question: "Please rate your pain.",
    explaination: explainationPain,
    options: optionsPain
  },
  {
    index: 9,
    section: "Location of complaints",
    question: "Do you have complaints in your upper back?",
    options: optionsBinary,
    skip: 11
  },
  {
    index: 10,
    section: "Location of complaints",
    subquestion: "Do you have complaints in your upper back?",
    question: "Please rate your pain.",
    explaination: explainationPain,
    options: optionsPain
  },
  {
    index: 11,
    section: "Location of complaints",
    question: "Do you have complaints in your lower back?",
    options: optionsBinary,
    skip: 13
  },
  {
    index: 12,
    section: "Location of complaints",
    subquestion: "Do you have complaints in your lower back?",
    question: "Please rate your pain.",
    explaination: explainationPain,
    options: optionsPain
  },
  {
    index: 13,
    section: "Location of complaints",
    question: "Do you have issues with constipation?",
    options: optionsBinary
  },
  {
    index: 14,
    section: "Physique",
    question: "What is your height",
    options: [
      {
        label: "150cm",
        value: "150"
      },
      {
        label: "155cm",
        value: "155"
      }
    ]
  },
  {
    index: 15,
    section: "Physique",
    question: "What is your weight",
    options: [
      {
        label: "50kg",
        value: "50"
      },
      {
        label: "55kg",
        value: "55"
      }
    ]
  },
  {
    index: 16,
    section: "Quick Posture Test",
    subquestion: "Test 1: Thumbs",
    question: "Do you have rounded shoulders? ",
    subtext:
      "To tell if your shoulders are rounded forward, stand in a regular posture and let your arms hang by your side. Take note of your palms or thumbs. If your thumbs are pointed in toward your body and your palms are facing backwards, it is likely you have rounded shoulders.",
    options: optionsBinary
  },
  {
    index: 17,
    section: "Quick Posture Test",
    subquestion: "Test 2: Wall Contact",
    question: "Do you have rounded shoulders? ",
    subtext:
      "Stand with your back against a wall. Your seat, mid-back, and back of your head should be able to maintain contact with the wall simultaneously. If it is difficult for one or both of your shoulder blades to make complete contact with the wall, you may have forward shoulders.",
    options: optionsBinary
  },
  {
    index: 18,
    section: "Quick Posture Test",
    subquestion: "Test 3: Wall Contact",
    question: "Do you have rounded shoulders? ",
    subtext:
      "While doing this test, your head and eyes should remain level. If you feel the need to tip your eyes up to reach the wall, you may have a forward head posture.",
    options: optionsBinary
  }
]

export const slidesMind: SlideInterface[] = [
  {
    index: 0,
    section: "Stress",
    question: "Do you struggle with excessive stress?",
    options: optionsBinary
  },
  {
    index: 1,
    section: "Stress",
    question: "How many days per week are you feeling stressed",
    options: optionsWeek
  },
  {
    index: 2,
    section: "Stress",
    question: "How would you rate your current stress problems?",
    explaination: explainationPain,
    options: optionsPain
  },
  {
    index: 3,
    section: "Sleep",
    question: "Do you struggle with sleep?",
    options: optionsBinary,
    skip: 5
  },
  {
    index: 4,
    section: "Sleep",
    question: "How many days per week do you struggle falling asleep?",
    options: optionsWeek
  },
  {
    index: 5,
    section: "Sleep",
    question: "How would you rate your sleep quality?",
    explaination: <>0 being the worse and 10 being the best</>,
    options: optionsPain
  },
  {
    index: 6,
    section: "Sleep",
    question: "How many days per week do you feel fatigued?",
    options: optionsWeek
  }
]

export const slidesExercise: SlideInterface[] = [
  {
    index: 0,
    section: "Exercise",
    question: "How many days per week are you exercising?",
    options: optionsWeek
  },
  {
    index: 1,
    section: "Exercise",
    question: "How many minutes do you exercise each time?",
    options: optionsMinutes
  },
  {
    index: 2,
    section: "Exercise",
    question: "Level of exercise when you exercise",
    options: optionsExercise
  },
  {
    index: 3,
    section: "Exercise",
    question: "Please rate your form towards muscular exercise",
    options: optionsExperience
  },
  {
    index: 4,
    section: "Exercise",
    question: "How many hours do you spend in front of a computer daily?",
    options: optionsHours
  },
  {
    index: 5,
    section: "Exercise",
    question: "Are you doing any heavy lifting?",
    options: optionsBinary
  },
  {
    index: 6,
    section: "Exercise",
    question: "How many hours do you spend on your phone every day?",
    options: optionsHours
  }
]

export const slidesNutrition: SlideInterface[] = [
  {
    index: 0,
    section: "Drinks",
    question: "How many cups of coffee do you drink daily?",
    options: optionsCount
  },
  {
    index: 1,
    section: "Drinks",
    question: "How many times per week do you drink alcohol?",
    options: optionsWeek
  },
  {
    index: 2,
    section: "Drinks",
    question: "How many units do you drink when you consume alcohol?",
    options: optionsCount
  },
  {
    index: 3,
    section: "Drinks",
    question: "How many days a week do you drink the suggested amount (4L)?",
    options: optionsWeek
  },
  {
    index: 4,
    section: "Drinks",
    question: "How many days per week do you drink carbonated energy drinks?",
    options: optionsWeek
  },
  {
    index: 5,
    section: "Food",
    question: "How many days per week do you consume ultra processed food?",
    options: optionsWeek
  },
  {
    index: 6,
    section: "Food",
    question: "How many days per week do you make dinner from scratch (non-processed food)?",
    options: optionsWeek
  },
  {
    index: 7,
    section: "Food",
    question: "How many days per week do you consume fatty fish like for instance salmon?",
    options: optionsWeek
  },
  {
    index: 8,
    section: "Food",
    question: "How many days per week do you consume vegetables/fruits?",
    options: optionsWeek
  },
  {
    index: 9,
    section: "Food",
    question: "How many days per week do you consume cereal with added sugar?",
    options: optionsWeek
  },
  {
    index: 10,
    section: "Food",
    question: "How many days per week do you consume cookies, potato chips and other types of premade snacks?",
    options: optionsWeek
  },
  {
    index: 11,
    section: "Food",
    question: "How many days per week do you consume candy like chocolate or candy?",
    options: optionsWeek
  },
  {
    index: 12,
    section: "Food",
    question: "Are you consuming bread?",
    options: optionsBinary
  },
  {
    index: 13,
    section: "Food",
    subquestion: "Are you consuming bread?",
    question: "What kind?",
    options: optionsBread
  },
  {
    index: 14,
    section: "Medicines and tobacco",
    question: "Do you use any sorts of tobacco?",
    options: optionsBinary
  },
  {
    index: 15,
    section: "Medicines and tobacco",
    question: "How many days per week do you use some sort of medication?",
    options: optionsWeek,
    explaination: <>E.g. venlafaxine, verapamil, marvelon</>
  },
  {
    index: 16,
    section: "Medicines and tobacco",
    question: "Are you taking D-vitamin supplements?",
    options: optionsBinary
  }
]
