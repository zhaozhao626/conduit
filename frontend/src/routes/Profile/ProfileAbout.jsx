import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAbout() {
  const { username } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { headers } = useAuth();
  const [profile, setProfile] = useState(location.state?.profile || null);
  const [loading, setLoading] = useState(!profile);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (profile) return;

    setLoading(true);
    getProfile({ headers, username })
      .then(setProfile)
      .catch((err) => {
        console.error(err);
        navigate("/not-found", { replace: true });
      })
      .finally(() => setLoading(false));
  }, [username, headers, profile, navigate]);

  if (loading) {
    return (
      <div className="article-preview">
        <em>Loading...</em>
      </div>
    );
  }

  if (error) {
    return (
      <div className="article-preview">
        <em>Error: {error}</em>
      </div>
    );
  }

  if (!profile?.bio) {
    return (
      <div className="about-empty">
        <p>This user hasn't written a bio yet.</p>
      </div>
    );
  }

  return (
    <div className="about-content">
      <Markdown options={{ forceBlock: true }}>{profile.bio}</Markdown>
    </div>
  );
}

export default ProfileAbout;
