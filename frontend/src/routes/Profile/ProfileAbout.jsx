import { useEffect, useState } from "react";
import Markdown from "markdown-to-jsx";
import { useParams } from "react-router-dom";
import getProfile from "../../services/getProfile";
import { useAuth } from "../../context/AuthContext";

function ProfileAbout() {
  const { username } = useParams();
  const { headers } = useAuth();
  const [bio, setBio] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    getProfile({ headers, username })
      .then((profile) => setBio(profile.bio || ""))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [username, headers]);

  if (loading) {
    return (
      <div className="article-preview">
        <em>Loading {username}'s bio...</em>
      </div>
    );
  }

  if (!bio) {
    return (
      <div className="article-preview profile-about-empty">
        No bio provided.
      </div>
    );
  }

  return (
    <div className="profile-about">
      <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
    </div>
  );
}

export default ProfileAbout;
