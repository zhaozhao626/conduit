import { useFeedContext } from "../../context/FeedContext";

function TagButton({ tagsList }) {
  const { changeTab } = useFeedContext();

  const handleClick = (e) => {
    changeTab(e, "tag");
  };

  return tagsList.slice(0, 50).map((name, index) => (
    <button className="tag-pill tag-default" key={name} onClick={handleClick}>
      {index < 5 && <span className="tag-badge">{index + 1}</span>}
      {name}
    </button>
  ));
}

export default TagButton;
