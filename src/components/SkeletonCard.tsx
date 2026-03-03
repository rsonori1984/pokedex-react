import { Skeleton } from "primereact/skeleton";
import "./SkeletonCard.scss";

export default function SkeletonCard() {
  return (
    <div className="m-2 pokemon-card">
      <div className="p-card p-component skeleton-card">
        <div className="p-card-body text-center">
          
          <Skeleton width="40%" height="1rem" className="mb-2" />
          
          <Skeleton
            shape="circle"
            size="120px"
            className="mb-3 pokemon-skeleton-image"
          />
          
          <Skeleton width="60%" height="2rem" />
        </div>
      </div>
    </div>
  );
}