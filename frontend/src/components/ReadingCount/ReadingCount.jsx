import readingCountFromSlug from "../../helpers/readingCountFromSlug";

function ReadingCount({ slug }) {
  const readingCount = readingCountFromSlug(slug);

  return (
    <button className="btn btn-sm btn-outline-primary pull-xs-right">
      <i className="ion-eye"></i>
      <span className="counter"> ( {readingCount} )</span>
    </button>
  );
}

export default ReadingCount;
