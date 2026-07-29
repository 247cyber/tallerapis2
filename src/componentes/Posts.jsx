import { useState, useEffect } from 'react';
import axios from 'axios';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Petición GET con Axios al endpoint de publicaciones
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        // Axios almacena la respuesta parseada en response.data
        setPosts(response.data);
        setLoading(false);
      })
      .catch((err) => {
        // Captura de errores de red o HTTP (404, 500, etc.)
        console.error("Error al obtener los posts:", err);
        setError("No se pudieron cargar las publicaciones.");
        setLoading(false);
      });
  }, []);

  // Manejo de estado de carga
  if (loading) return <p style={{ fontStyle: 'italic', color: '#555' }}>Cargando publicaciones...</p>;
  
  // Manejo de error
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px' }}>
      <h2>Lista de Publicaciones (Posts)</h2>
      <ul style={{ listStyleType: 'square', paddingLeft: '20px' }}>
        {posts.slice(0, 15).map((post) => ( // Mostramos los primeros 15 resultados
          <li key={post.id} style={{ marginBottom: '12px' }}>
            <strong style={{ textTransform: 'capitalize' }}>{post.title}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;