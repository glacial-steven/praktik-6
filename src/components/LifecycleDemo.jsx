import React, { useState, useEffect } from 'react';

const LifecycleDemo = () => {
  // State untuk Counter dan Visibility
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  // 1. Effect tanpa dependencies - run setelah setiap render
  useEffect(() => {
    console.log('Effect tanpa dependencies - dijalankan setelah setiap render'); // cite: Screenshot 2025-12-08 215431.png
  });

  // 2. Effect dengan empty dependencies (['']) - run sekali setelah mount
  useEffect(() => {
    console.log('Component mounted - effect dengan [ ]'); // cite: Screenshot 2025-12-08 215431.png

    return () => {
      // Cleanup function - dijalankan sebelum unmount
      console.log('Cleanup dari effect dengan [ ] - component akan unmount'); // cite: Screenshot 2025-12-08 215431.png
    };
  }, []);

  // 3. Effect dengan dependency count - run ketika count berubah
  useEffect(() => {
    console.log('Count berubah:', count); // cite: Screenshot 2025-12-08 215431.png

    // Update document title
    document.title = `Count: ${count}`; // cite: Screenshot 2025-12-08 215431.png

    return () => {
      // Cleanup function - dijalankan sebelum effect dijalankan lagi
      console.log('Cleanup sebelum count effect dijalankan lagi'); // cite: Screenshot 2025-12-08 215431.png
    };
  }, [count]);

  // 4. Effect dengan dependency isVisible
  useEffect(() => {
    console.log('Visibility berubah:', isVisible); // cite: Screenshot 2025-12-08 215431.png
  }, [isVisible]);

  // Handler untuk increment count
  const increment = () => {
    setCount(prev => prev + 1); // cite: Screenshot 2025-12-08 215431.png
  };

  // Handler untuk toggle visibility
  const toggleVisibility = () => {
    setIsVisible(prev => !prev); // cite: Screenshot 2025-12-08 215431.png
  };

  return (
    <div className="lifecycle-demo">
      <h2>Demo Lifecycle dengan useEffect</h2> {/* cite: Screenshot 2025-12-08 215446.jpg */}

      <div className="counter-section">
        <h3>Counter: {count}</h3> {/* cite: Screenshot 2025-12-08 215446.jpg */}
        <button onClick={increment} className="btn-primary"> {/* cite: Screenshot 2025-12-08 215446.jpg */}
          Tambah Count {/* cite: Screenshot 2025-12-08 215446.jpg */}
        </button>
      </div>

      <div className="visibility-section">
        <button onClick={toggleVisibility} className="btn-secondary"> {/* cite: Screenshot 2025-12-08 215446.jpg */}
          {isVisible ? 'Sembunyikan' : 'Tampilkan'} Pesan {/* cite: Screenshot 2025-12-08 215446.jpg */}
        </button>

        {isVisible && (
          <div className="message-box"> {/* cite: Screenshot 2025-12-08 215446.jpg */}
            <p>Pesan ini {isVisible ? 'terlihat' : 'tersembunyi'}</p> {/* cite: Screenshot 2025-12-08 215446.jpg */}
            <p>Count saat ini: {count}</p> {/* cite: Screenshot 2025-12-08 215446.jpg */}
          </div>
        )}
      </div>

      <div className="explanation"> {/* cite: Screenshot 2025-12-08 215446.jpg */}
        <h4>Perhatikan Console Browser:</h4> {/* cite: Screenshot 2025-12-08 215446.jpg */}
        <p>Buka Developer Tools (F12) dan lihat console untuk melihat kapan effects dijalankan</p> {/* cite: Screenshot 2025-12-08 215446.jpg */}
      </div>
    </div>
  );
};

export default LifecycleDemo;