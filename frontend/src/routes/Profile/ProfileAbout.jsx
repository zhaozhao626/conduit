import Markdown from "markdown-to-jsx";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import getProfile from "../../services/getProfile";

function ProfileAbout() {
  const { state } = useLocation();
  const [profile, setProfile] = useState(state || {});
  const { bio } = profile;
  const { headers } = useAuth();
  const { username } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (state && state.bio !== undefined) return;

    getProfile({ headers, username })
      .then(setProfile)
      .catch((error) => {
        console.error(error);
        navigate("/not-found", { replace: true });
      });
  }, [username, headers, state, navigate]);

  return (
    <div className="profile-about">
      {bio ? (
        <div className="card">
          <div className="card-block">
            <Markdown options={{ forceBlock: true }}>{bio}</Markdown>
          </div>
        </div>
      ) : (
        <div className="article-preview">No bio available.</div>
      )}
    </div>
  );
}

export default ProfileAbout;
