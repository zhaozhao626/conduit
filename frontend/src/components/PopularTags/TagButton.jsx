import { useFeedContext } from "../../context/FeedContext";

function TagButton({ tagsList }) {
  const { changeTab } = useFeedContext();

  const handleClick = (e) => {
    changeTab(e, "tag");
  };

  return tagsList.slice(0, 50).map((name, index) => (
    <button className={index < 5 ? "tag-pill tag-default tag-top" : "tag-pill tag-default"} key={name} onClick={handleClick}>
      {name}
    </button>
  ));
}

export default TagButton;
