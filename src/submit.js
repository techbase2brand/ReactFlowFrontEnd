import { useStore } from './store';

export const SubmitButton = () => {
 
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    
    // console.log("Nodes being sent:", nodes);
    // console.log("Edges being sent:", edges);

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }), 
      });

      const data = await response.json();
      alert(`Nodes: ${data.num_nodes}, Edges: ${data.num_edges}, DAG: ${data.is_dag}`);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  return <button onClick={handleSubmit}>Submit Pipeline</button>;
};