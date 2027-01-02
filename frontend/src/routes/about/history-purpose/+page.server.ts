import { PUBLIC_API_URL } from '$env/static/public';
const FALLBACK = {
  history: "Triumph Christian School was founded on the 19 May 2019 with a goal of providing Quality and Affordable Education to the people of Gayaza and surrounding areas(Central Uganda). The school opened with seven(7) learners and currently has a population of 150 pupils.",
  vision: "A community where All Children feel loved, respected, and encouraged to grow to their full potential.",
  mission: "To provide high quality education and childcare in a safe, respectful, and inclusive environment that builds a foundation for lifelong learning.",
  motto: "Our God Reigns!",
  core_values: ["Fear of God","Professionalism","Integrity","Honesty","Inclusiveness","Accountability"],
  director_name: "Luke Muhwezi (PhD)",
  director_title: "Director, Triumph Christian School",
  director_photo: "/images/director.jpg",
  director_greeting: "Dear parents, guardians, Pupils and Visitors.",
  director_message: "Welcome to Triumph Christian School! Thank you for visiting our website and taking time to learn more about our learning community.\n\nAt Triumph Christian School, our mission is to provide high quality education and child care that builds a foundation for life long learning. We believe education works best when the school, family and community move forward together- supporting every child's academic growth, character and personal talents.\n\nWhether you are a returning family, prospective parent exploring options, a pupil stepping into a new chapter; we are glad you are here. Our dedicated teachers and staff work every day to create a safe, engaging and welcoming space where every learner can shine.\n\nPlease explore our site to discover our programs, values, and upcoming events. If you have questions, or would like to connect with our team, please reach out any time . We look forward to welcoming you."
};
export async function load({ fetch }) {
  try {
    const res = await fetch(`${PUBLIC_API_URL}/api/content/history-purpose`);
    if (!res.ok) return { about: FALLBACK };
    const about = await res.json();
    if (!about || !about.history) return { about: FALLBACK };
    return { about: { ...FALLBACK, ...about } };
  } catch {
    return { about: FALLBACK };
  }
}
