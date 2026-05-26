import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileBio() {
  const { username } = useParams();
  const { headers } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile({ headers, username })
      .then(setProfile)
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      })
      .finally(() => setLoading(false));
  }, [username, headers, navigate]);

  if (loading) {
    return <div className="article-preview"><em>Loading...</em></div>;
  }

  if (!profile?.bio) {
    return <div className="article-preview">This user hasn't written a bio yet.</div>;
  }

  return (
    <div className="article-preview" style={{ padding: '20px 0' }}>
      <Markdown options={{ forceBlock: true }}>{profile.bio}</Markdown>
    </div>
  );
}

export default ProfileBio;
