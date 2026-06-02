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
      .then((data) => {
        setProfile(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      });
  }, [headers, username, navigate]);

  return loading ? (
    <div className="article-preview">
      <em>Loading {username} profile...</em>
    </div>
  ) : (
    <div className="article-preview">
      {profile?.bio ? profile.bio : "No bio available."}
    </div>
  );
}

export default ProfileAbout;
