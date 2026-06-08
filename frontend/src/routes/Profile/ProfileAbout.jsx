import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAbout() {
  const { username } = useParams();
  const { headers } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [bio, setBio] = useState(null);

  useEffect(() => {
    setLoading(true);
    getProfile({ headers, username })
      .then((profile) => {
        setBio(profile?.bio || null);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      });
  }, [username, headers, navigate]);

  if (loading) {
    return (
      <div className="article-preview">
        <em>Loading {username} profile...</em>
      </div>
    );
  }

  if (!bio) {
    return (
      <div className="article-preview">
        {username} doesn't have an about section.
      </div>
    );
  }

  return (
    <div className="article-preview">
      <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
    </div>
  );
}

export default ProfileAbout;
