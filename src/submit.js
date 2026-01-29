// import { useState } from 'react';
// import { useStore } from './store';

// export const SubmitButton = () => {

//   const nodes = useStore((state) => state.nodes);
//   const edges = useStore((state) => state.edges);
//   const [Isalert,setIsAlert] = useState(true)
//   const handleSubmit = async () => {

//     // console.log("Nodes being sent:", nodes);
//     // console.log("Edges being sent:", edges);

//     try {
//       const response = await fetch('http://localhost:8000/pipelines/parse', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ nodes, edges }), 
//       });

//       const data = await response.json();
//       alert(`Nodes: ${data.num_nodes}, Edges: ${data.num_edges}, DAG: ${data.is_dag}`);
//       setIsAlert(true)
//       console.log(Isalert);

//     } catch (error) {
//       console.error("Fetch error:", error);
//       setIsAlert(false)
//     }
//   };

//   return (
//     <div>

//       <button onClick={handleSubmit}>Submit Pipeline</button>
//     </div>
//   );
// };


import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [showPopup, setShowPopup] = useState(false);
  const [popupData, setPopupData] = useState(null);

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      setPopupData(data);
      setShowPopup(true);
      document.body.style.overflow = 'hidden'; // scroll lock

    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  const closePopup = () => {
    setShowPopup(false);
    document.body.style.overflow = 'auto'; // scroll unlock
  };

  return (
    <div className='btn-section-wrap'>
      <button className='submit-btn' onClick={handleSubmit}>Submit Pipeline</button>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-modal fancy">
            <div className="popup-header">
              <h2>🚀 Pipeline Result</h2>
            </div>

            <div className="popup-body">
              <div className="result-card">
                <span>Nodes</span>
                <b>{popupData.num_nodes}</b>
              </div>

              <div className="result-card">
                <span>Edges</span>
                <b>{popupData.num_edges}</b>
              </div>

              <div className="result-card">
                <span>DAG</span>
                <b className={popupData.is_dag ? 'yes' : 'no'}>
                  {popupData.is_dag ? 'Yes' : 'No'}
                </b>
              </div>
            </div>

            <button className="close-btn fancy-btn" onClick={closePopup}>
              ✖ Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
