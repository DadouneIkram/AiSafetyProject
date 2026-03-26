import { ChangeEvent, useState } from "react";
import ActionButton from "../../../components/home/action-button";
import { TUserProfile } from "../../../types/slices";
import { useAppSelector } from "../../../hooks/store";
import SettingsInput from "../../../components/home/settings-input";

const Settings = () => {
  const { firstName, lastName, email, profilePic } = useAppSelector(
    (state) => state.userProfile
  );
  const [userProfile, setUserProfile] = useState<
    TUserProfile & { password: string }
  >({
    firstName,
    lastName,
    email,
    profilePic,
    password: "",
  });

  const handleUserProfileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setUserProfile({ ...userProfile, [event.target.name]: event.target.value });
  };

  const updateProfile = async (profile: TUserProfile) => {
    // TODO: send a request to update the user profile (without password)
    console.log(profile);
  };

  const updatePassword = async (password: string) => {
    // TODO: send a request to update the user password
    console.log(password);
  };

  const submit = async () => {
    await updateProfile({
      firstName: userProfile.firstName,
      lastName: userProfile.lastName,
      email: userProfile.email,
      profilePic: userProfile.profilePic,
    });
    if (userProfile.password) {
      await updatePassword(userProfile.password);
    }
  };

  return (
    <section className="w-full h-fit min-h-svh p-10 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-y-12 w-[90%] max-w-2xl">
        <img
          src={profilePic}
          alt="profile picture"
          className="w-27 aspect-square rounded-full"
        />
        <form className="w-full flex flex-col gap-y-6">
          <div className="w-full flex items-center gap-x-11.5">
            <SettingsInput
              label="First Name"
              name="firstName"
              value={userProfile.firstName}
              onChange={handleUserProfileChange}
            />
            <SettingsInput
              label="Last Name"
              name="lastName"
              value={userProfile.lastName}
              onChange={handleUserProfileChange}
            />
          </div>
          <div className="flex flex-col gap-y-2">
            <SettingsInput
              label="email"
              name="email"
              type="email"
              value={userProfile.email}
              onChange={handleUserProfileChange}
            />
          </div>
          <SettingsInput
            label="password"
            name="password"
            type="password"
            placeholder="At leas 8 chars"
            value={userProfile.password}
            onChange={handleUserProfileChange}
          />
          <ActionButton label="Update Profile" onClick={submit} />
        </form>
      </div>
    </section>
  );
};

export default Settings;
