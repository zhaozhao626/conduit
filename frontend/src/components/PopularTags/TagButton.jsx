import { useFeedContext } from "../../context/FeedContext";
import { getTagClassName, getTagDisplayName } from "../../helpers/tagHotClass";

function TagButton({ tagsList }) {
  const { changeTab } = useFeedContext();

  const handleClick = (e) => {
    changeTab(e, "tag");
  };

  return tagsList.slice(0, 50).map((name, index) => (
    <button className={getTagClassName(index)} key={name} onClick={handleClick}>
      {getTagDisplayName(index, name)}
    </button>
  ));
}

export default TagButton;
