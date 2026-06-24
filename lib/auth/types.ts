export type PublicUser = {
  id: string;
  name: string;
  createdAt: string;
};

export type StoredUser = PublicUser & {
  email: string;
  mobile: string;
  passwordHash: string;
  passwordSalt: string;
};

