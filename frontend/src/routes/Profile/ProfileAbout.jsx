import { useState, useEffect } from "react";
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
      .then((data) => setProfile(data))
      .catch(() => setProfile(null))
      .finally(() => setLoading(false));
  }, [headers, username]);

  if (loading) return <div className="article-preview">Loading profile...</div>;

  return (
    <div className="profile-about">
      <p>{profile?.bio || "No bio available."}</p>
    </div>
  );
}

export default ProfileAbout;
