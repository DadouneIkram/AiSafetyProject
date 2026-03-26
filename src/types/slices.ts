export type TAuth = {
  accessToken: string | null;
  isAuthenticated: boolean;
};

export type TUserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  profilePic: string;
};
