import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAbout() {
  const { username } = useParams();
  const { headers } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProfile({ headers, username })
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [headers, username]);

  if (loading) {
    return <p>Loading profile...</p>;
  }

  const bio = profile?.bio;

  return (
    <div className="profile-about">
      {bio ? (
        <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
      ) : (
        <p>No bio available.</p>
      )}
    </div>
  );
}

export default ProfileAbout;
