import { useQuery } from '@tanstack/react-query';

async function fetchPosts() {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=12');
  if (!response.ok) {
    throw new Error('Не удалось загрузить посты. Попробуйте ещё раз.');
  }
  return response.json();
}

export default function App() {
  const { data: posts, isPending, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['posts'],
    queryFn: fetchPosts,
  });

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">React Query · JSONPlaceholder</p>
        <h1>Посты</h1>
        <p className="intro">Данные загружаются с публичного API и кешируются React Query.</p>
      </header>

      {isPending ? (
        <p className="message" role="status">Загружаем посты…</p>
      ) : isError ? (
        <section className="message error" role="alert">
          <p>{error.message}</p>
          <button onClick={() => refetch()}>Повторить</button>
        </section>
      ) : (
        <>
          <div className="toolbar">
            <span>{posts.length} постов</span>
            <button onClick={() => refetch()} disabled={isFetching}>
              {isFetching ? 'Обновляем…' : 'Обновить'}
            </button>
          </div>
          <section className="grid" aria-label="Список постов">
            {posts.map((post) => (
              <article className="card" key={post.id}>
                <span className="post-id">Пост #{post.id}</span>
                <h2>{post.title}</h2>
                <p>{post.body}</p>
                <span className="author">Автор: {post.userId}</span>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
