import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import Markdown from "markdown-to-jsx";
import getProfile from "../../services/getProfile";

export default function ProfileAbout() {
  const { username } = useParams();
  const { state } = useLocation();
  const [bio, setBio] = useState(state?.bio || "");
  const [loading, setLoading] = useState(!state?.bio);

  useEffect(() => {
    if (state?.bio) return;
    setLoading(true);
    getProfile({ username })
      .then((data) => setBio(data?.bio || ""))
      .catch(() => setBio(""))
      .finally(() => setLoading(false));
  }, [username, state?.bio]);

  if (loading) return <p>Loading...</p>;
  if (!bio) return <p>No bio available.</p>;

  return (
    <div className="profile-about">
      <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
    </div>
  );
}
