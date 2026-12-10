export const routes = {
  foyer: {
    name: "Foyer passage",
    door: "F",
    metres: 35,
    companions: 1,
    section: "Front stalls",
    seats: "F1 + F2",
    directions: [
      "Enter the south doors from Lantern Square.",
      "Continue straight through the foyer passage.",
      "Turn left into the front stalls at door F.",
    ],
  },
  east: {
    name: "East arcade",
    door: "E",
    metres: 95,
    companions: 2,
    section: "East stalls",
    seats: "E1 + E2 + E3",
    directions: [
      "From the south doors, turn right into the arcade.",
      "Follow the outer passage to the east doors.",
      "Turn left into the east stalls at door E.",
    ],
  },
};
export function usableRoute(companions) {
  return Object.entries(routes)
    .filter(([, r]) => r.companions >= companions)
    .sort((a, b) => a[1].metres - b[1].metres)[0]?.[0];
}
