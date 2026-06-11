import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAboutMe() {
  const { username } = useParams();
  const { headers } = useAuth();
  const navigate = useNavigate();
  const [bio, setBio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProfile({ headers, username })
      .then((profile) => {
        setBio(profile.bio);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      });
  }, [username, headers, navigate]);

  if (loading) return <p>Loading {username} profile...</p>;

  if (!bio) return <p>{username} hasn't added a bio yet.</p>;

  return (
    <div className="profile-about">
      <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
    </div>
  );
}

export default ProfileAboutMe;
