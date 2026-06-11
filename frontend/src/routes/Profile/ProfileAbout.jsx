import { useParams } from "react-router-dom";

function ProfileAbout() {
  const { username } = useParams();

  return (
    <div className="article-preview">
      <p>This is {username}'s profile page. More details coming soon.</p>
    </div>
  );
}

export default ProfileAbout;
