export type TUserSignin = {
  email: string;
  password: string;
};

export type TUserSignup = TUserSignin & { firstName: string; lastName: string };
