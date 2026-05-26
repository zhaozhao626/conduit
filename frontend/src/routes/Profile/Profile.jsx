import { useEffect, useState } from "react";
import { Outlet, useLocation, useParams } from "react-router-dom";
import AuthorInfo from "../../components/AuthorInfo";
import ArticlesPreview from "../../components/ArticlesPreview";
import ContainerRow from "../../components/ContainerRow";
import NavItem from "../../components/NavItem";
import { useAuth } from "../../context/AuthContext";
import getArticles from "../../services/getArticles";
import getProfile from "../../services/getProfile";

function Profile() {
  const { state } = useLocation();
  const location = useLocation();
  const { username } = useParams();
  const { headers, loggedUser } = useAuth();
  const [showAbout, setShowAbout] = useState(false);
  const [showDrafts, setShowDrafts] = useState(false);
  const [profile, setProfile] = useState(state || {});
  const [drafts, setDrafts] = useState([]);
  const [draftsLoading, setDraftsLoading] = useState(false);

  useEffect(() => {
    if (state && state.bio !== undefined) return;

    getProfile({ headers, username })
      .then(setProfile)
      .catch(console.error);
  }, [username, headers, state]);

  // Reset about/drafts tabs when navigating to article tabs
  useEffect(() => {
    setShowAbout(false);
    setShowDrafts(false);
  }, [location.pathname]);

  // Fetch drafts when drafts tab is shown
  useEffect(() => {
    if (!showDrafts || !isOwnProfile) return;

    setDraftsLoading(true);
    getArticles({ author: username, status: "draft", headers })
      .then(({ articles }) => {
        setDrafts(articles);
        setDraftsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setDraftsLoading(false);
      });
  }, [showDrafts, username, headers, loggedUser]);

  const isOwnProfile = loggedUser && loggedUser.username === username;

  return (
    <div className="profile-page">
      <div className="user-info">
        <ContainerRow>
          <AuthorInfo />
        </ContainerRow>
      </div>

      <ContainerRow>
        <div className="col-xs-12 col-md-10 offset-md-1">
          <div className="articles-toggle">
            <ul className="nav nav-pills outline-active">
              <NavItem text="My Articles" url="" state={state} />
              <NavItem text="Favorited Articles" url="favorites" state={state} />
              <li className="nav-item">
                <a
                  className={`nav-link${showAbout ? " active" : ""}`}
                  onClick={() => { setShowAbout(true); setShowDrafts(false); }}
                  style={{ cursor: "pointer" }}
                >
                  About Me
                </a>
              </li>
              {isOwnProfile && (
                <li className="nav-item">
                  <a
                    className={`nav-link${showDrafts ? " active" : ""}`}
                    onClick={() => { setShowDrafts(true); setShowAbout(false); }}
                    style={{ cursor: "pointer" }}
                  >
                    Drafts
                  </a>
                </li>
              )}
            </ul>
          </div>
          {showAbout ? (
            <div className="about-me">
              <p>{profile.bio || "This user has not added a bio yet."}</p>
            </div>
          ) : showDrafts ? (
            <div className="drafts-section">
              <ArticlesPreview
                articles={drafts}
                loading={draftsLoading}
                updateArticles={({ articles }) => setDrafts(articles)}
              />
            </div>
          ) : (
            <Outlet />
          )}
        </div>
      </ContainerRow>
    </div>
  );
}

export default Profile;
