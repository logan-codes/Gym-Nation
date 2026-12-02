export function StructuredData() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.gymnationtrichy.com/#person",
        "name": "Dharneshvar Vetrivelan",
        "alternateName": ["Coach Dharun", "The Golden Boy of Trichy"],
        "jobTitle": "Fitness Author, Transformation Coach & Educator",
        "description": "Fitness author, transformation coach, and digital creator known as 'The Golden Boy of Trichy'. 300+ documented client case studies, partner of Myprotein India, FuelOne, and The Dr Choice.",
        "url": "https://www.gymnationtrichy.com",
        "image": "https://www.gymnationtrichy.com/images/about/story.png",
        "sameAs": [
          "https://www.instagram.com/powerhouse_of_coachdharun/"
        ],
        "knowsAbout": [
          "Strength Training",
          "Hypertrophy Mechanics",
          "Progressive Overload",
          "Body Recomposition",
          "Nutrition Science",
          "TDEE & Caloric Programming"
        ]
      },
      {
        "@type": "Blog",
        "@id": "https://www.gymnationtrichy.com/#blog",
        "name": "Coach Dharun — The Golden Boy of Trichy Fitness Blog",
        "alternateName": "Coach Dharun Fitness Blog",
        "url": "https://www.gymnationtrichy.com",
        "description": "Science-backed fitness articles, transformation case studies, workout breakdowns, and free physique calculation tools by Coach Dharun.",
        "author": {
          "@id": "https://www.gymnationtrichy.com/#person"
        },
        "publisher": {
          "@type": "Person",
          "name": "Dharneshvar Vetrivelan"
        },
        "inLanguage": "en-IN"
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  )
}
