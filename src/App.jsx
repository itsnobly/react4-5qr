import { useQuery } from '@tanstack/react-query';
import { getComment } from './api/CommentsApi';
import CommentCard from './components/CommentCard/CommentCard';
import './App.css';
export default function App() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['comments'],
    queryFn: getComment,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error fetch</p>;
  return (
    <>
      <div className="comments-list">
        {data.map((comment) => (
          <CommentCard key={comment.id} data={comment} />
        ))}
      </div>
    </>
  );
}
