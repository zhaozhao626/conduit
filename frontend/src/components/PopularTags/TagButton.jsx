import { useFeedContext } from "../../context/FeedContext";

function TagButton({ tagsList }) {
  const { changeTab } = useFeedContext();

  const handleClick = (e) => {
    changeTab(e, "tag");
  };

  return tagsList.slice(0, 50).map((name, index) => (
    <button
      className={`tag-pill tag-default${index < 5 ? ' tag-top' : ''}`}
      key={name}
      onClick={handleClick}
    >
      {index < 5 && <i className="ion-star"></i>}
      {' '}{name}
    </button>
  ));
}

export default TagButton;
