import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import getProfile from "../../services/getProfile";
import { useAuth } from "../../context/AuthContext";

function ProfileAbout() {
  const { state } = useLocation();
  const { username } = useParams();
  const [bio, setBio] = useState(state?.bio || "");
  const { headers } = useAuth();

  useEffect(() => {
    if (state?.bio !== undefined) return;

    getProfile({ username, headers })
      .then((profile) => setBio(profile.bio || ""))
      .catch(console.error);
  }, [username, state, headers]);

  if (!bio) {
    return <div className="article-preview">This user hasn't set a bio yet.</div>;
  }

  return (
    <div className="article-preview">
      <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
    </div>
  );
}

export default ProfileAbout;
