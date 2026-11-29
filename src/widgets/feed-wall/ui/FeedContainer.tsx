import { FeedContent } from "./FeedContent";
import styles from './FeedContainer.module.scss'

export const FeedContainer = () => {
  return (
    <div className={styles.feedContainer}>
      <FeedContent />
    </div>
  );
};
