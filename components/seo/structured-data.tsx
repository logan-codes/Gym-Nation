export function StructuredData() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "GymOrFitnessCenter",
        "@id": "https://www.gymnationtrichy.com/#gym-kk-nagar",
        "name": "GYM NATION Trichy — KK Nagar Branch",
        "alternateName": "Gym Nation KK Nagar",
        "url": "https://www.gymnationtrichy.com",
        "logo": "https://www.gymnationtrichy.com/images/logo.png",
        "image": "https://www.gymnationtrichy.com/images/about/ourstory.jpg",
        "description": "The biggest and premier gym in KK Nagar, Trichy. Features 30+ imported fitness machines, certified personal training by Coach Dharun, bodybuilding, and 90-day transformation programs.",
        "telephone": "+91-7338775274",
        "priceRange": "₹₹",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "KK Nagar Main Road, Near Sundar Nagar",
          "addressLocality": "Tiruchirappalli",
          "addressRegion": "Tamil Nadu",
          "postalCode": "620021",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 10.7625443,
          "longitude": 78.6808598
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ],
            "opens": "05:30",
            "closes": "22:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Sunday",
            "opens": "06:00",
            "closes": "12:00"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "320",
          "bestRating": "5",
          "worstRating": "1"
        },
        "founder": {
          "@type": "Person",
          "name": "Dharneshvar Vetrivelan",
          "alternateName": "Coach Dharun",
          "jobTitle": "Head Coach & Founder",
          "description": "Former Bishop Heber College Fitness Trainer, sponsored athlete by Myprotein India, FuelOne, and The Dr Choice with 300+ successful client transformations."
        },
        "sameAs": [
          "https://www.youtube.com/@COACHDHARUN",
          "https://www.instagram.com/powerhouse_of_coachdharun/",
          "https://www.instagram.com/gymnation_trichy/"
        ]
      },
      {
        "@type": "GymOrFitnessCenter",
        "@id": "https://www.gymnationtrichy.com/#gym-puthur",
        "name": "GYM NATION Trichy — Puthur Branch",
        "alternateName": "Gym Nation Puthur",
        "url": "https://www.gymnationtrichy.com",
        "telephone": "+91-9597762773",
        "priceRange": "₹₹",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Puthur High Road, Near Bishop Heber College",
          "addressLocality": "Tiruchirappalli",
          "addressRegion": "Tamil Nadu",
          "postalCode": "620017",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday"
            ],
            "opens": "05:30",
            "closes": "22:00"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.gymnationtrichy.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are the gym timings at GYM NATION Trichy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "GYM NATION KK Nagar and Puthur branches are open Monday through Saturday from 5:30 AM to 10:00 PM, and Sunday mornings from 6:00 AM to 12:00 PM."
            }
          },
          {
            "@type": "Question",
            "name": "What programs are offered at GYM NATION Trichy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer the Flagship 90-Day Fat-to-Fit Body Transformation, 1-on-1 Certified Personal Training, Strength & Hypertrophy Training, Weight Loss & Recomp, Contest Prep & Bodybuilding, and Nutrition Coaching by Coach Dharun."
            }
          },
          {
            "@type": "Question",
            "name": "Where is GYM NATION located in Trichy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We have two branches in Trichy: KK Nagar (Biggest Gym in KK Nagar) and Puthur (Near Bishop Heber College)."
            }
          },
          {
            "@type": "Question",
            "name": "Can I book a free trial session at GYM NATION?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! You can book a free fitness assessment and trial session directly on our website or by contacting +91 733 877 5274."
            }
          }
        ]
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
