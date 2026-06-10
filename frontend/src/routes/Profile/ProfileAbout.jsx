import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Markdown from "markdown-to-jsx";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAbout() {
  const { username } = useParams();
  const { headers } = useAuth();
  const [bio, setBio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProfile({ headers, username })
      .then((profile) => {
        setBio(profile.bio);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [headers, username]);

  if (loading) {
    return (
      <div className="article-preview">
        <em>Loading {username}'s bio...</em>
      </div>
    );
  }

  if (!bio) {
    return (
      <div className="article-preview">
        {username} hasn't added a bio yet.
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
