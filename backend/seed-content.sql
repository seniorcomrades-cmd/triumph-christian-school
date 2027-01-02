CREATE TABLE IF NOT EXISTS site_content (key text PRIMARY KEY, title text, content jsonb NOT NULL DEFAULT '{}', updated_at timestamp DEFAULT now());
INSERT INTO site_content (key, title, content, updated_at) VALUES (
  'history-purpose',
  'History & Purpose',
  '{
    "founded_date": "19 May 2019",
    "founding_story": "Triumph Christian School was founded on the 19 May 2019 with a goal of providing Quality and Affordable Education to the people of Gayaza and surrounding areas (Central Uganda). The school opened with seven (7) learners and currently has a population of 150 pupils.",
    "opening_learners": 7,
    "current_pupils": 150,
    "location": "Gayaza and surrounding areas (Central Uganda)",
    "purpose": "Building resilient disciples of Christ through Christian education.",
    "why_text": "Outstanding academics are an important part of a child’s life, as are social skills, physical health, character development, and faith. At Triumph Christian School, we are committed to mentoring pupils and equipping them to pursue higher education, careers, and family life that gives glory to God.",
    "vision": "A community where All Children feel loved, respected, and encouraged to grow to their full potential.",
    "mission": "To provide high quality education and childcare in a safe, respectful, and inclusive environment that builds a foundation for lifelong learning.",
    "motto": "Our God Reigns!",
    "core_values": ["Fear of God","Professionalism","Integrity","Honesty","Inclusiveness","Accountability"],
    "pillars": [
      {"title":"1. Christian Formation","text":"We teach, mentor, equip, and disciple the Triumph community to be in relationship with Jesus Christ."},
      {"title":"2. Academic Excellence","text":"We deliver excellence in education through academics and extra-curricular programs."},
      {"title":"3. Caring Community","text":"We cultivate relationships where the Triumph community is recognized and valued as image bearers of God."},
      {"title":"4. Solid Rock Foundation","text":"We steward and strengthen resources that fulfill the mission and vision of Triumph and provide for sustainability."}
    ]
  }'::jsonb,
  NOW()
) ON CONFLICT (key) DO UPDATE SET content = EXCLUDED.content, updated_at = NOW();
