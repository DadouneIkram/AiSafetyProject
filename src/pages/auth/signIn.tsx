import { ChangeEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import { TUserSignin, TUserSignup } from "../../types/auth";
import { useAppDispatch } from "../../hooks/store";
import { setAuthState } from "../../features/auth/authSlice";
import { setUserProfile } from "../../features/user-profile/userProfileSlice";
import axios from "axios";

const SignInPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const initialMode = location.state?.mode || "signin";
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const isSignIn = mode === "signin";
  const [signinCredentials, setSigninCredentials] = useState<TUserSignin>({
    email: "",
    password: "",
  });
  const [signupCredentials, setSignupCredentials] = useState<TUserSignup>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const dispatch = useAppDispatch();

  const handleSigninCredentialsChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setSigninCredentials({
      ...signinCredentials,
      [event.target.name]: event.target.value,
    });
  };

  const handleSignupCredentialsChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setSignupCredentials({
      ...signupCredentials,
      [event.target.name]: event.target.value,
    });
  };

  const handleInputChange = isSignIn
    ? handleSigninCredentialsChange
    : handleSignupCredentialsChange;

  const handleModeToggle = () => {
    setMode((prev) => (prev === "signin" ? "signup" : "signin"));
    setSigninCredentials({
      email: "",
      password: "",
    });
    setSignupCredentials({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    });
  };

  const signin = async () => {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/users/token",
      {
        username: signinCredentials.email,
        password: signinCredentials.password,
      },
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    if (response.status === 200) {
      console.log(response.data.access_token)
      dispatch(
        setAuthState({
          accessToken: response.data.access_token,
          isAuthenticated: true,
        })
      );
      const user = await axios.get("http://127.0.0.1:8000/api/users/me", {
        headers: {
          Authorization: `Bearer ${response.data.access_token}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });
      dispatch(
        setUserProfile({
          firstName: user.data.name.split(" ")[0],
          lastName: user.data.name.split(" ")[1],
          email: user.data.email,
          profilePic: "/src/assets/images/home/dump-user.png",
        })
      );
      navigate("/home");
    }
  };

  const signup = async () => {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/users/signup",
      {
        name: `${signupCredentials.firstName} ${signupCredentials.lastName}`,
        email: signupCredentials.email,
        password: signupCredentials.password,
      }
    );
    if (response.status === 200) {
      dispatch(
        setAuthState({
          accessToken: response.data.token.accessToken,
          isAuthenticated: true,
        })
      );
      dispatch(
        setUserProfile({
          firstName: response.data.user.name.split(" ")[0],
          lastName: response.data.user.name.split(" ")[1],
          email: response.data.user.email,
          profilePic: "/src/assets/images/home/dump-user.png",
        })
      );
      navigate("/home");
    }
  };

  const submit = isSignIn ? signin : signup;

  return (
    <main className="flex items-center justify-center max-h-screen overflow-hidden">
      <div
        className={`relative  flex w-full px-5  mx-auto transition-all duration-500 shadow-[0_6px_32px_0_rgb(31_41_55_/_7%)] ${
          isSignIn ? "flex-row" : "flex-row-reverse"
        }`}
      >
        <div className="hidden md:flex flex-1 items-center justify-center overflow-hidden transition-all duration-500 ease-in-out">
          <img
            src="/src/assets/images/auth/safety-equipment.png"
            alt="Safety Equipment"
            className="w-full max-w-[480px] h-[520px] object-cover rounded-2xl my-8 transition-all duration-500 shadow"
            style={{ boxShadow: "0 2px 18px 0 rgb(31 41 55 / 7%)" }}
          />
        </div>
        <div className="flex-1 flex items-center justify-center p-8 transition-all duration-500 ease-in-out">
          <div className="w-full mx-auto space-y-4">
            <div className="flex items-center space-x-2 mt-2">
              <Link to="/">
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </Link>
              <h1 className="text-xl font-semibold">
                {isSignIn ? "Sign in" : "Sign up"}
              </h1>
            </div>
            <p className="mb-2 text-gray-600 text-base">
              Welcome to AiSafety, the first step towards your Company Security
            </p>
            {!isSignIn && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 text-base">
                    First Name
                  </label>
                  <input
                    name="firstName"
                    id="firstName"
                    type="text"
                    value={signupCredentials.firstName}
                    onChange={handleInputChange}
                    placeholder="First name"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2 outline-none text-sm  focus:ring-2 focus:ring-[#2149cc]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 text-base">
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    id="lastName"
                    type="text"
                    value={signupCredentials.lastName}
                    onChange={handleInputChange}
                    placeholder="Last name"
                    className="w-full rounded-lg border border-gray-200 px-4 py-2 outline-none text-sm focus:ring-2 focus:ring-[#2149cc]"
                  />
                </div>
              </div>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-1 text-base">
                  Email
                </label>
                <input
                  name="email"
                  id="email"
                  type="email"
                  value={
                    isSignIn ? signinCredentials.email : signupCredentials.email
                  }
                  onChange={handleInputChange}
                  placeholder="Example@email.com"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2 outline-none text-sm focus:ring-2 focus:ring-[#2149cc]"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1 text-base">
                  Password
                </label>
                <input
                  name="password"
                  id="password"
                  type="password"
                  value={
                    isSignIn
                      ? signinCredentials.password
                      : signupCredentials.password
                  }
                  onChange={handleInputChange}
                  placeholder="At least 8 characters"
                  className="w-full rounded-lg border border-gray-200 px-4 py-2 outline-none text-sm focus:ring-2 focus:ring-[#2149cc]"
                />
              </div>
            </div>
            <button
              className="cursor-pointer w-full bg-[#2149cc] text-white rounded-lg text-base font-medium px-4 py-3 mt-1 shadow-sm hover:bg-[#16388b] transition-colors focus:ring-2 focus:ring-[#2149cc] outline-none"
              onClick={submit}
            >
              {isSignIn ? "Sign in" : "Continue"}
            </button>
            <div className="relative flex items-center">
              <div className="flex-grow border-t border-gray-200"></div>
              <span className="mx-2 text-gray-400 text-sm">Or</span>
              <div className="flex-grow border-t border-gray-200"></div>
            </div>
            <button className="cursor-pointer w-full bg-[#f5fafd] hover:bg-gray-100 border border-gray-200 flex items-center gap-2 rounded-lg px-4 py-3 justify-center transition">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-base text-gray-600 font-medium">
                {isSignIn ? "Sign in with Google" : "Sign up with Google"}
              </span>
            </button>
            <div className="text-base mt-2 text-center text-gray-700">
              {isSignIn ? (
                <>
                  {"Don't have an account? "}
                  <span
                    className="text-[#2149cc] font-medium hover:underline cursor-pointer"
                    onClick={handleModeToggle}
                  >
                    Sign up
                  </span>
                </>
              ) : (
                <>
                  {"Already have an account? "}
                  <span
                    className="text-[#2149cc] font-medium hover:underline cursor-pointer"
                    onClick={handleModeToggle}
                  >
                    Sign in
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SignInPage;
