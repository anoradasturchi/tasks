import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const Home = () => {
  // 1. Dastlabki ma'lumotlarni localStorage dan olamiz (agar bo'sh bo'lsa, default holat)
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("kanban_tasks");
    return savedTasks ? JSON.parse(savedTasks) : {
      todo: { title: "К выполнению", items: [] },
      inProgress: { title: "В работе", items: [] },
      done: { title: "Готово", items: [] }
    };
  });

  const [allUsers, setAllUsers] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [taskText, setTaskText] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUsers, setShowUsers] = useState(false);
  const [notification, setNotification] = useState('');

  // 2. Har safar tasks o'zgarganda uni localStorage ga saqlaymiz
  useEffect(() => {
    localStorage.setItem("kanban_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Login qilgan foydalanuvchilarni olish
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("allUsers") || "[]");
    setAllUsers(users);
  }, []);

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    if (source.droppableId !== destination.droppableId || source.index !== destination.index) {
      const sourceCol = tasks[source.droppableId];
      const destCol = tasks[destination.droppableId];
      const sourceItems = [...sourceCol.items];
      const destItems = [...destCol.items];
      
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);

      setTasks({
        ...tasks,
        [source.droppableId]: { ...sourceCol, items: sourceItems },
        [destination.droppableId]: { ...destCol, items: destItems }
      });
      notify("O'zgarish saqlandi! ✅");
    }
  };

  const handleAddTask = () => {
    if (!taskText.trim()) return;

    const newTask = {
      id: Math.random().toString(),
      content: taskText,
      date: selectedDate,
      user: selectedUser
    };

    setTasks({
      ...tasks,
      todo: { ...tasks.todo, items: [...tasks.todo.items, newTask] }
    });

    setTaskText('');
    setSelectedDate('');
    setSelectedUser(null);
    setIsCreating(false);
    notify("Vazifa qo'shildi! ➕");
  };

  return (
    <div style={styles.container}>
      {notification && <div style={styles.toast}>{notification}</div>}

      <DragDropContext onDragEnd={onDragEnd}>
        <div style={styles.board}>
          {Object.entries(tasks).map(([colId, col]) => (
            <div key={colId} style={styles.column}>
              <div style={styles.columnHeader}>
                <span style={{fontWeight: 'bold'}}>{col.title}</span>
                <span style={styles.badge}>{col.items.length}</span>
              </div>

              <Droppable droppableId={colId}>
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} style={{ minHeight: '120px' }}>
                    {col.items.map((item, index) => (
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(p) => (
                          <div ref={p.innerRef} {...p.draggableProps} {...p.dragHandleProps} style={{...styles.taskCard, ...p.draggableProps.style}}>
                            <p style={{ margin: '0 0 10px 0', fontSize: '14px' }}>{item.content}</p>
                            <div style={styles.cardFooter}>
                              {item.date && <span>📅 {item.date}</span>}
                              {item.user && <span style={{ color: '#4c82f7', fontWeight: 'bold' }}>👤 {item.user}</span>}
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}

                    {colId === 'todo' && (
                      <div style={{ marginTop: '12px' }}>
                        {!isCreating ? (
                          <button onClick={() => setIsCreating(true)} style={styles.createBtn}>+ Create</button>
                        ) : (
                          <div style={styles.inputBox}>
                            <textarea 
                              placeholder="Vazifa nomi..." 
                              style={styles.textarea}
                              onChange={(e) => setTaskText(e.target.value)}
                            />
                            <div style={styles.controls}>
                              <div style={styles.iconsRow}>
                                <input type="checkbox" readOnly checked style={{width: '16px'}} />
                                <input type="date" style={styles.datePicker} onChange={(e) => setSelectedDate(e.target.value)} />
                                
                                <div style={{ position: 'relative' }}>
                                  <button onClick={() => setShowUsers(!showUsers)} style={styles.userBtn}>👤</button>
                                  {showUsers && (
                                    <div style={styles.userMenu}>
                                      {allUsers.map((u, i) => (
                                        <div key={i} style={styles.userItem} onClick={() => {setSelectedUser(u); setShowUsers(false)}}>
                                          {u}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                                {selectedUser && <span style={styles.selectedName}>{selectedUser}</span>}
                              </div>
                              <button onClick={handleAddTask} style={styles.enterBtn}>↵</button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
};

const styles = {
  container: { padding: '40px', backgroundColor: '#e2f4ff', minHeight: '100vh', fontFamily: 'sans-serif' },
  board: { display: 'flex', gap: '20px', alignItems: 'flex-start' },
  column: { backgroundColor: '#ccebff', width: '310px', borderRadius: '18px', padding: '18px' },
  columnHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '18px' },
  badge: { backgroundColor: '#b3d9f2', padding: '2px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold' },
  taskCard: { backgroundColor: '#fff', padding: '16px', borderRadius: '14px', marginBottom: '12px', boxShadow: '0 3px 6px rgba(0,0,0,0.04)' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#778' },
  createBtn: { border: 'none', background: 'none', color: '#556', cursor: 'pointer', fontSize: '16px' },
  inputBox: { backgroundColor: '#fff', borderRadius: '14px', padding: '12px', border: '2px solid #4c82f7' },
  textarea: { width: '100%', border: 'none', outline: 'none', resize: 'none', fontSize: '14px', minHeight: '40px' },
  controls: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' },
  iconsRow: { display: 'flex', gap: '10px', alignItems: 'center' },
  datePicker: { border: 'none', width: '24px', cursor: 'pointer', background: 'transparent' },
  userBtn: { border: 'none', background: '#f1f3f5', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer' },
  userMenu: { position: 'absolute', top: '35px', left: '0', background: '#fff', border: '1px solid #eee', borderRadius: '8px', zIndex: 20, width: '150px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' },
  userItem: { padding: '8px 12px', fontSize: '13px', cursor: 'pointer', borderBottom: '1px solid #f9f9f9' },
  selectedName: { fontSize: '12px', color: '#4c82f7', fontWeight: '600' },
  enterBtn: { backgroundColor: '#4c82f7', color: '#fff', border: 'none', borderRadius: '6px', padding: '2px 10px', cursor: 'pointer', fontSize: '20px' },
  toast: { position: 'fixed', top: '25px', right: '25px', background: '#2c3e50', color: '#fff', padding: '12px 24px', borderRadius: '12px', zIndex: 100 }
};

export default Home;