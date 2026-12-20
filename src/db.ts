export interface User {
  id: number;
  email: string;
  name: string;
}

const users: User[] = [
  { id: 1, email: 'ada@example.com', name: 'Ada' },
  { id: 2, email: 'linus@example.com', name: 'Linus' },
];

/** Returns the user with the given id, or undefined when there is none. */
export function findUserById(id: number): User | undefined {
  return users.find((u) => u.id === id);
}

/** Returns users whose name contains the given text, case-insensitively. */
export function searchUsers(text: string): User[] {
  const needle = text.toLowerCase();
  return users.filter((u) => u.name.toLowerCase().includes(needle));
}
