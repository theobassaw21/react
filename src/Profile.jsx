import { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {
  const user = useContext(UserContext);

  return (
    <div>
      <h2>Name: {user.name}</h2>
      <p>Profession: {user.profession}</p>
      <p>Favourite language: {user.language}</p>
    </div>
  );
}

export default Profile;