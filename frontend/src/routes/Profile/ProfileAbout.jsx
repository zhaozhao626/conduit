import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAbout() {
  const { username } = useParams();
  const { headers } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProfile({ headers, username })
      .then(setProfile)
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      })
      .finally(() => setLoading(false));
  }, [username, headers, navigate]);

  if (loading) {
    return (
      <div className="article-preview">
        <em>Loading {username} profile...</em>
      </div>
    );
  }

  return profile?.bio ? (
    <div className="article-preview">
      <Markdown options={{ forceBlock: true }}>{profile.bio}</Markdown>
    </div>
  ) : (
    <div className="article-preview">
      {username} hasn't written a bio yet.
    </div>
  );
}

export default ProfileAbout;
