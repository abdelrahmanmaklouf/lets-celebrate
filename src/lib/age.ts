/**
 * Calculates the age (in completed years) reached on the most recent
 * occurrence of the given date's month/day, relative to "now".
 *
 * If eventDate is a birth date, this returns the person's current age.
 * If today happens to be the anniversary, it returns the age turned today.
 */
export function calculateAge(eventDate: string, now: Date = new Date()): number {
  const birth = new Date(eventDate);
  if (Number.isNaN(birth.getTime())) return 0;

  let age = now.getFullYear() - birth.getFullYear();
  const hasHadBirthdayThisYear =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());

  if (!hasHadBirthdayThisYear) {
    age -= 1;
  }

  return Math.max(age, 0);
}
