import { useState, useEffect } from 'react';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [editId, setEditId] = useState(null);

  const API_URL = 'http://localhost:3000/students';

  // ૧. બધા સ્ટુડન્ટ્સ લાવો (GET)
  const fetchStudents = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ૨. નવો સ્ટુડન્ટ ઉમેરો (POST) અથવા જૂનો અપડેટ કરો (PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !course) return;

    if (editId) {
      await fetch(`${API_URL}/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, course }),
      });
      setEditId(null);
    } else {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, course }),
      });
    }

    setName('');
    setCourse('');
    fetchStudents();
  };

  // ૩. Edit બટન દબાવતા ફોર્મમાં ડેટા ભરો
  const handleEdit = (student) => {
    setEditId(student._id);
    setName(student.name);
    setCourse(student.course);
  };

  // ૪. સ્ટુડન્ટ ડિલીટ કરો (DELETE)
  const deleteStudent = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchStudents();
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', maxWidth: '550px', margin: 'auto' }}>
      <h2>Student Records Manager (Mini Project)</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: ' 8px', marginRight: '10px' }}
        />
        <input
          type="text"
          placeholder="Course (e.g. MCA)"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>
          {editId ? 'Update' : 'Add'}
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {students.map((s) => (
          <li
            key={s._id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px',
              borderBottom: '1px solid #ccc',
            }}
          >
            <span>
              <strong>{s.name}</strong> - {s.course}
            </span>
            <div>
              <button
                onClick={() => handleEdit(s)}
                style={{ background: '#f0ad4e', color: 'white', border: 'none', padding: '5px 10px', marginRight: '5px', cursor: 'pointer' }}
              >
                Edit
              </button>
              <button
                onClick={() => deleteStudent(s._id)}
                style={{ background: '#d9534f', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;


