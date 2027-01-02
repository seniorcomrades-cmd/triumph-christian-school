CREATE TABLE IF NOT EXISTS about_content (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL DEFAULT 'history-purpose',
  founded_date TEXT NOT NULL,
  founding_story TEXT NOT NULL,
  opening_learners INT NOT NULL,
  current_pupils INT NOT NULL,
  location TEXT NOT NULL,
  purpose TEXT NOT NULL,
  why_text TEXT NOT NULL,
  vision TEXT NOT NULL,
  mission TEXT NOT NULL,
  motto TEXT NOT NULL,
  core_values TEXT[] NOT NULL,
  pillars JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
INSERT INTO about_content (slug, founded_date, founding_story, opening_learners, current_pupils, location, purpose, why_text, vision, mission, motto, core_values, pillars)
VALUES (
  'history-purpose',
  '19 May 2019',
  'Triumph Christian School was founded on the 19 May 2019 with a goal of providing Quality and Affordable Education to the people of Gayaza and surrounding areas (Central Uganda). The school opened with seven (7) learners and currently has a population of 150 pupils.',
  7, 150,
  'Gayaza and surrounding areas (Central Uganda)',
  'Building resilient disciples of Christ through Christian education.',
  'Outstanding academics are an important part of a child’s life, as are social skills, physical health, character development, and faith. At Triumph Christian School, we are committed to mentoring pupils and equipping them to pursue higher education, careers, and family life that gives glory to God.',
  'A community where All Children feel loved, respected, and encouraged to grow to their full potential.',
  'To provide high quality education and childcare in a safe, respectful, and inclusive environment that builds a foundation for lifelong learning.',
  'Our God Reigns!',
  ARRAY['Fear of God','Professionalism','Integrity','Honesty','Inclusiveness','Accountability'],
  '[{"title":"1. Christian Formation","text":"We teach, mentor, equip, and disciple the Triumph community to be in relationship with Jesus Christ."},{"title":"2. Academic Excellence","text":"We deliver excellence in education through academics and extra-curricular programs."},{"title":"3. Caring Community","text":"We cultivate relationships where the Triumph community is recognized and valued as image bearers of God."},{"title":"4. Solid Rock Foundation","text":"We steward and strengthen resources that fulfill the mission and vision of Triumph and provide for sustainability."}]'::jsonb
)
ON CONFLICT (slug) DO NOTHING;
